const { createClient } = require('@supabase/supabase-js');
const Razorpay = require('razorpay');
const courses = require('./courses.json');
// Created only when needed, so a missing env var cannot break /api/courses.
let _sb;
const supabase = () => (_sb ||= createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } }));
const razorpay = () => new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET });
const json = (statusCode, body) => ({ statusCode, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
module.exports = { supabase, razorpay, courses, json };
