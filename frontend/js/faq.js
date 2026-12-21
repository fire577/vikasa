const FAQ = [
[
"What is Vikasa?",
"Vikasa is an Experiential Yoga Program designed by Sri Hari Ji that helps you to come out of all your limitations and build a newer, positive perspective towards life."
],
[
"Who can do this?",
"Anyone from 13 to 80 years of age with minimum physical fitness. If you are under 18, your parents should register you for this program."
],
[
"What will I learn here?",
"<b>Step 1:</b> You will learn three things. <i>Insight</i> towards life; <i>Yoga</i> postures designed by Guruji; and <i>Kriya</i>, special meditative kriyas that take you to deep states of meditation.<br><b>Step 2: Shiva Meditation.</b> A very special and intensive meditative process initiated by Guruji."
],
[
"What are the prerequisites to attend the program?",
"If you are attending online: a quiet private area with good ventilation and a Wi-Fi connection; an anti-skid yoga mat, preferably cotton (plastic mats and mattresses are not advisable); earphones for better audio quality; and an empty stomach, with at least 1 hour after any liquid and at least 3 hours after solid food."
],
[
"Does the program demand a certain level of fitness or prior experience?",
"It is open to everyone, even without any prior experience of yoga. If you already have some basic yogic practice, that is an added advantage."
],
[
"Is a private space necessary?",
"Yes. It helps you understand the concepts better and gives you the confidence to practise the sessions."
],
[
"What do I need to register for the program?",
"Select Register Now on this page and fill in the form."
],
[
"Is any post program support given?",
"Yes. Practice sessions are given along with co-participants."
],
[
"I am not able to register for the program.",
"Please contact us using the phone, email or WhatsApp details in the Contact section."
],
[
"I am facing issues while attending the program.",
"Please contact us using the phone, email or WhatsApp details in the Contact section."
],
[
"Which devices are compatible to attend online?",
"All Android and iOS devices are compatible. Windows and Mac are supported."
],
[
"Is this program available offline?",
"Currently Vikasa is conducted online on Zoom. Offline batches will be announced when they are scheduled."
],
[
"Do I need to attend any part in person?",
"Yes. Shiva Dhyana is held in person. The venue and place will be intimated during the program or in the public group of Vikasa. Food and accommodation charges apply for it."
],
[
"What is Shiva Meditation?",
"An intensive meditative process initiated by Guruji, and a lifetime opportunity to experience a deep sense of happiness and clarity of mind."
],
[
"Can I take this program with my family and friends?",
"Since every individual is different and has their own views and perception, it is better to have a private space while attending the program."
],
[
"What if I don't attend Shiva Meditation?",
"If you attend Vikasa but miss Shiva Meditation, it is like digging a deep well but giving up just before you reach the water. The entire process of Vikasa is designed to lead along a path that is completed only when the final step is completed. Please don't miss the occasion to experience something wonderful."
],
[
"Is the online part sufficient, or is it compulsory to attend Shiva Meditation?",
"Why would you give up your whole journey before finding the real treasure that will be unlocked by Guruji? Shiva Meditation opens newer dimensions and possibilities that can take you to different heights. Please do not miss it."
],
[
"Which is more beneficial, online or offline?",
"Both are equally effective. It depends on your involvement and your willingness to open up to new things."
],
[
"What batches and timings are available?",
"Vikasa runs in different batches with the same content. Choose any batch that is comfortable for you. Batch timings (IST): 5:00 AM - 7:00 AM, 7:00 AM - 9:00 AM, 9:00 AM - 11:00 AM, 11:00 AM - 1:00 PM, 1:00 PM - 3:00 PM, 3:00 PM - 5:00 PM, 5:00 PM - 7:00 PM, 7:00 PM - 9:00 PM."
],
[
"Is it available in my regional language?",
"Currently it is available only in English and Kannada."
],
[
"How do I get my doubts and questions answered?",
"Post your questions in our group, or to get answers personally, visit our Ashram on full moon days."
],
[
"What is the program structure?",
"The program has two main parts and runs 7 days in total: 6 days of 2-hour classes plus Shiva Dhyana.<br><b>Stage A:</b> Insight, Yoga and Kriya. You learn different yoga asanas and pre and post yoga techniques specially designed by Guruji. It is the preparatory phase for the final step.<br><b>Stage B (Initiation):</b> All Vikasa participants are initiated into Shiva Meditation, an intensive process designed by Guruji. It is a single opportunity for a lifetime."
],
[
"Aren't spiritual programs offered free of cost?",
"The process and experience offered by Guruji are priceless. Shoonya Foundation takes only the expenses required for the preparation and execution of the program. Vikasa is free of cost during the New Year offer. Food and accommodation for Shiva Dhyana are charged separately."
],
[
"Is there any discount for students?",
"There is a 30% discount on the regular fee for all students, doctors, soldiers, police cadets and social servants."
],
[
"I am not a Hindu or Indian and have no prior experience of yoga or spirituality. Can I attend?",
"Yes. You do not need to be Indian or Hindu, or have any experience of yoga or spirituality. If you are open to new experiences and want to see a new life with meaning, Vikasa is for you."
],
[
"I suffer from chronic conditions like diabetes or hypertension. Can I do Vikasa?",
"Everyone can attend, unless you have had major surgery that affects your mobility, very severe injuries, or are pregnant."
],
[
"Can women practise the yoga asanas taught in Vikasa?",
"There are no differences of gender, caste, religion or nationality to attend yoga and Vikasa. If you are a human being, that is enough."
],
[
"I am on my menstrual cycle. Can I attend Vikasa and Shiva Meditation?",
"Yes. If you are healthy enough and able to do all the postures except those that are contraindicated, you can attend Vikasa and Shiva Meditation. It is equally effective during menstruation."
]
];
document.getElementById('faqList').innerHTML = FAQ.map((f, i) => `<div class="accordion-item"><h3 class="accordion-header m-0"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#f${i}">${i + 1}. ${f[0]}</button></h3><div id="f${i}" class="accordion-collapse collapse" data-bs-parent="#faqList"><div class="accordion-body">${f[1]}</div></div></div>`).join('');
