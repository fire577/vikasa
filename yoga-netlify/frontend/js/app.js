const $ = s => document.querySelector(s);
let courses = [], modal, order = null;
const rupee = n => Number(n) === 0 ? 'Free' : '₹' + Number(n).toLocaleString('en-IN');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function notify(msg, type = 'danger') { const a = $('#alertBox'); a.className = 'alert alert-' + type; a.textContent = msg; a.scrollIntoView({block:'nearest'}); }
function clearNotice() { $('#alertBox').className = 'alert d-none'; }

async function init() {
  modal = new bootstrap.Modal('#regModal');
  try {
    const r = await fetch('/api/courses'); courses = await r.json();
    if (!r.ok || !Array.isArray(courses)) throw new Error('bad response');
  } catch { $('#courseList').innerHTML = '<p class="text-center text-danger">Could not load courses. Please refresh.</p>'; return; }
  $('#courseList').innerHTML = courses.map(c => `<div class="col-md-8 col-lg-5"><div class="course-card">
    <h3>${esc(c.name)}</h3><div class="meta">${esc(c.duration)} · ${esc(c.mode)}</div>${c.start ? `<div class="meta">Starts ${esc(c.start)}</div>` : ''}
    <p>${esc(c.description)}</p><div class="fee">${rupee(c.fee)}</div>${c.regularFee ? `<div class="mb-1">Regular fee: <s>${rupee(c.regularFee)}</s></div>` : ''}${c.offer ? `<div class="offer mb-3">${esc(c.offer)}</div>` : ''}
    ${c.note ? `<p class="small">${esc(c.note)}</p>` : ''}<button class="btn btn-sage" data-id="${esc(c.id)}">Register Now</button></div></div>`).join('');
  $('#courseSel').innerHTML = '<option value="">Select a course</option>' + courses.map(c => `<option value="${esc(c.id)}">${esc(c.name)} (${esc(c.duration)}) - ${rupee(c.fee)}</option>`).join('');
  $('#courseList').addEventListener('click', e => { const id = e.target.dataset.id; if (id) openForm(id); });
  document.querySelectorAll('a[href="#courses"].btn').forEach(b => b.addEventListener('click', () => {}));
}

function openForm(id) {
  clearNotice(); order = null;
  $('#regForm').classList.remove('d-none', 'was-validated'); $('#summary').classList.add('d-none'); $('#receipt').classList.add('d-none');
  $('#modalTitle').textContent = 'Register for a course'; $('#courseSel').value = id; modal.show();
}

$('#regForm').addEventListener('submit', async e => {
  e.preventDefault(); const f = e.target; clearNotice();
  if (!f.checkValidity()) { f.classList.add('was-validated'); return notify('Please correct the highlighted fields. Mobile numbers must be 10 digits starting with 6-9.'); }
  const data = Object.fromEntries(new FormData(f)); const btn = $('#submitBtn'); btn.disabled = true;
  try {
    const r = await fetch('/api/register', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data) });
    const j = await r.json(); if (!r.ok) throw new Error(j.error);
    if (j.free) return showReceipt(j.receipt, true);
    order = j; showSummary(data);
  } catch (err) { notify(err.message || 'Something went wrong. Please try again.'); }
  btn.disabled = false;
});

function showSummary(d) {
  $('#regForm').classList.add('d-none'); $('#modalTitle').textContent = 'Review and pay';
  $('#summary').classList.remove('d-none');
  $('#summary').innerHTML = `<dl class="row">
   <dt class="col-sm-4">Course</dt><dd class="col-sm-8">${esc(order.courseName)}</dd>
   <dt class="col-sm-4">Name</dt><dd class="col-sm-8">${esc(d.fullName)}</dd>
   <dt class="col-sm-4">Email</dt><dd class="col-sm-8">${esc(d.email)}</dd>
   <dt class="col-sm-4">Mobile</dt><dd class="col-sm-8">${esc(d.mobile)}</dd>
   <dt class="col-sm-4">Batch and mode</dt><dd class="col-sm-8">${esc(d.batch)}, ${esc(d.modePref)}</dd>
   <dt class="col-sm-4">Total payable</dt><dd class="col-sm-8"><b>${rupee(order.amount / 100)}</b></dd></dl>
   <button class="btn btn-gold w-100" id="payBtn">Pay Now</button>`;
  $('#payBtn').addEventListener('click', () => pay(d));
}

function pay(d) {
  clearNotice();
  const rz = new Razorpay({
    key: order.keyId, amount: order.amount, currency: 'INR', order_id: order.orderId,
    name: 'Shoonya Foundation', description: order.courseName,
    prefill: { name: d.fullName, email: d.email, contact: d.mobile }, theme: { color: '#7d9471' },
    handler: async resp => {
      try {
        const r = await fetch('/api/verify', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(resp) });
        const j = await r.json(); if (!r.ok) throw new Error(j.error); showReceipt(j);
      } catch (err) { notify(err.message + ' If money was deducted, contact us with your registration ID ' + order.regId + '.'); }
    },
    modal: { ondismiss: () => notify('Payment was not completed. Select Pay Now to try again.', 'warning') }
  });
  rz.on('payment.failed', r => notify('Payment failed: ' + (r.error.description || 'please try again') + '. Select Pay Now to retry.'));
  rz.open();
}

function showReceipt(r, free) {
  $('#regForm').classList.add('d-none'); $('#summary').classList.add('d-none'); $('#modalTitle').textContent = 'Registration confirmed';
  clearNotice(); notify(free ? 'Registration successful.' : 'Payment successful. Your registration is confirmed.', 'success');
  const el = $('#receipt'); el.classList.remove('d-none');
  el.innerHTML = `<div class="receipt-box"><h3 class="mt-0">Registration receipt</h3><dl class="row mb-0">
   <dt class="col-sm-4">Participant</dt><dd class="col-sm-8">${esc(r.full_name)}</dd>
   <dt class="col-sm-4">Course</dt><dd class="col-sm-8">${esc(r.course_name)}</dd>
   <dt class="col-sm-4">${free ? 'Fee' : 'Amount paid'}</dt><dd class="col-sm-8">${free ? 'Free (New Year offer)' : rupee(r.amount)}</dd>
   ${free ? '' : `<dt class="col-sm-4">Payment ID</dt><dd class="col-sm-8">${esc(r.payment_id)}</dd>`}
   <dt class="col-sm-4">Registration ID</dt><dd class="col-sm-8">${esc(r.reg_id)}</dd>
   <dt class="col-sm-4">Date</dt><dd class="col-sm-8">${new Date(r.paid_at).toLocaleString('en-IN')}</dd></dl>
   <p class="mt-3 mb-0">Thank you for joining us. We will contact you on WhatsApp with program details.</p></div>
   <button class="btn btn-sage w-100 mt-3 no-print" onclick="window.print()">Print or save as PDF</button>`;
}
init();
