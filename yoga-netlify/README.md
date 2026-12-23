# Shoonya Foundation: Vikasa Registration: Netlify Functions + Supabase + Razorpay

frontend/            static site (index.html, policies.html, css, js, images/hero.jpg)
netlify/functions/   courses.js, register.js, verify.js, _shared.js, courses.json
supabase/schema.sql  database table
netlify.toml         publish folder, functions folder, /api/* redirect

## 1. Supabase
1. Create a project at supabase.com.
2. SQL Editor > paste `supabase/schema.sql` > Run.
3. Project Settings > API: copy the **Project URL** and the **service_role** key.
   The service_role key is a secret. Use it only in Netlify env vars, never in frontend code.

## 2. Razorpay Test Mode (optional while Vikasa is free)
Vikasa has fee 0, so registrations confirm directly and Razorpay is not called. Set up Razorpay when you add a paid course (set its `fee` in rupees in courses.json).

Dashboard > toggle Test Mode > Account & Settings > API Keys > Generate Test Key.
Test with UPI `success@razorpay` or Razorpay's test cards.

## 3. Run locally on Windows
1. Install Node.js 20+ and run `npm install -g netlify-cli`.
2. In this folder: `npm install`
3. `copy .env.example .env` and fill in the four values.
4. `netlify dev` then open http://localhost:8888

## 4. Deploy on Netlify
1. Push this folder to GitHub (.env is git-ignored).
2. Netlify > Add new site > Import from Git. Build command: leave empty. Publish directory: `frontend` (netlify.toml sets it).
3. Site settings > Environment variables: add RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY.
4. Deploy, then test a payment in Test Mode.

## Go live
Complete Razorpay KYC, generate Live keys (rzp_live_...), and replace the two Razorpay env vars in Netlify. Redeploy. Have a legal professional review `frontend/policies.html`.

## Edit courses
Edit `netlify/functions/courses.json` and redeploy. `fee: 0` means free (status CONFIRMED); any fee above 0 uses Razorpay. Fees are read on the server.

## View registrations
Supabase > Table Editor > registrations. Status PAID means the payment signature was verified.

## Not included
Razorpay webhook (backup confirmation if the user closes the tab after paying), confirmation emails, admin dashboard.
