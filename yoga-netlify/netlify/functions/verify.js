const crypto = require('crypto');
const { supabase, json } = require('./_shared');

exports.handler = async event => {
  if (event.httpMethod !== 'POST') return json(405, { error: 'Method not allowed.' });
  let b; try { b = JSON.parse(event.body || '{}'); } catch { return json(400, { error: 'Invalid request.' }); }
  const { razorpay_order_id: o, razorpay_payment_id: p, razorpay_signature: s } = b;
  if (!o || !p || !s) return json(400, { error: 'Missing payment details.' });
  const expected = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET).update(o + '|' + p).digest('hex');
  const ok = expected.length === s.length && crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(s));
  if (!ok) return json(400, { error: 'Payment verification failed.' });
  const { data, error } = await supabase().from('registrations')
    .update({ status: 'PAID', payment_id: p, paid_at: new Date().toISOString() })
    .eq('order_id', o).select('reg_id,full_name,course_name,amount,payment_id,paid_at').single();
  if (error) { console.error(error); return json(500, { error: 'Payment received but saving failed.' }); }
  return json(200, data);
};
