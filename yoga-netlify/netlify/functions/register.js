const crypto = require('crypto');
const { supabase, razorpay, courses, json } = require('./_shared');
const FIELDS = ['modePref','language','fullName','dob','gender','mobile','whatsapp','email','address','city','state','country','batch','experience','emergency'];

const row = (b, course) => ({ course_id: course.id, course_name: course.name,
  full_name: b.fullName, dob: b.dob, gender: b.gender, mobile: b.mobile, whatsapp: b.whatsapp, email: b.email,
  address: b.address, city: b.city, state: b.state, country: b.country, batch: b.batch, mode_pref: b.modePref, language: b.language,
  experience: b.experience, emergency: b.emergency });

exports.handler = async event => {
  if (event.httpMethod !== 'POST') return json(405, { error: 'Method not allowed.' });
  let b; try { b = JSON.parse(event.body || '{}'); } catch { return json(400, { error: 'Invalid request.' }); }
  const course = courses.find(c => c.id === b.courseId);
  if (!course || FIELDS.some(k => !String(b[k] || '').trim())) return json(400, { error: 'Please fill in all required fields.' });
  if (!/^[6-9]\d{9}$/.test(b.mobile) || !/^[6-9]\d{9}$/.test(b.whatsapp) || !/^\S+@\S+\.\S+$/.test(b.email))
    return json(400, { error: 'Enter a valid email and 10-digit mobile numbers.' });
  try {
    if (course.fee === 0) { // Free course: no Razorpay order, confirm directly
      const regId = 'SHN-' + new Date().getFullYear() + '-' + crypto.randomBytes(3).toString('hex').toUpperCase();
      const now = new Date().toISOString();
      const { error } = await supabase().from('registrations').insert({ ...row(b, course), reg_id: regId, order_id: 'FREE-' + regId, status: 'CONFIRMED', amount: 0, paid_at: now });
      if (error) throw error;
      return json(200, { free: true, receipt: { reg_id: regId, full_name: b.fullName, course_name: course.name, amount: 0, payment_id: null, paid_at: now } });
    }
    // Fee comes from courses.json on the server, never from the browser.
    const regId = 'SHN-' + new Date().getFullYear() + '-' + crypto.randomBytes(3).toString('hex').toUpperCase();
    const order = await razorpay().orders.create({ amount: course.fee * 100, currency: 'INR', receipt: regId });
    const { error } = await supabase().from('registrations').insert({ ...row(b, course), reg_id: regId, order_id: order.id, amount: course.fee });
    if (error) throw error;
    return json(200, { regId, orderId: order.id, amount: order.amount, keyId: process.env.RAZORPAY_KEY_ID, courseName: course.name });
  } catch (e) { console.error(e); return json(500, { error: 'Could not start payment. Please try again.' }); }
};
