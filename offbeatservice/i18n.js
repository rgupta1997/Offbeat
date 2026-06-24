/* =========================================================================
   OffBeat Service — i18n + routing + interactions
   - EN / HI / MR translation dictionaries
   - Click-to-switch language with localStorage persistence + browser auto-detect
   - SPA page routing via hash
   - FAQ search filter, contact form, WhatsApp FAB, mobile menu
   Long case-study and blog bodies fall back to English when no key exists.
   ========================================================================= */

const I18N = {
  en: {
    // ----- Navigation -----
    'nav.about': 'About',
    'nav.vision': 'Vision',
    'nav.services': 'Services',
    'nav.views': 'Customer Views',
    'nav.problems': 'Real Problems',
    'nav.faqs': 'Insurance FAQs',
    'nav.contact': 'Contact',
    'cta.talk': 'Talk to a human',

    // ----- Audience tags & toggles -----
    'tag.foryou': 'For you',
    'tag.forinsurers': 'For insurers',
    'svc.tab.customers': 'For you — Customers',
    'svc.tab.insurers': 'For insurance companies',
    'rp.tab.customers': 'Customers',
    'rp.tab.insurers': 'Insurance companies',
    'article.note': 'Educational content only — not financial or insurance advice.',
    'article.cta': 'Ask us about this',

    // ----- Home: Hero -----
    'home.pill': 'Now available in English · हिंदी · मराठी',
    'home.hero.h1.a': 'Insurance, but',
    'home.hero.h1.b': 'in plain English',
    'home.hero.lead': 'We help you understand your policy, prepare for claims, and learn what the fine print really means. Independent. No sales pressure. Education first. Available in English, Hindi, and Marathi.',
    'home.cta.see': 'See how we help',
    'home.trust.1': 'Insurance educators, not agents',
    'home.trust.2': 'No commission · only your fees',
    'home.trust.3': 'Based in Maharashtra',
    'home.hero.card.label': 'Your policy says',
    'home.hero.card.body': '“The Insured shall intimate the Insurer of any loss or damage within seven (7) days of occurrence, failing which the claim may be repudiated.”',
    'home.hero.card.meta': 'page 14 of 32 · Motor TP, clause 4.2',
    'home.hero.plain.label': 'In plain English',
    'home.hero.plain.msg': 'Tell your insurance company within a week. Even a WhatsApp message counts.',
    'home.hero.badge': 'Hundreds of policies explained',

    // ----- Home: What we do -----
    'home.what.eyebrow': 'What we do',
    'home.what.title': 'Two sides of the same problem.',
    'home.what.lead': 'For policyholders, we make insurance easier to understand. For insurance companies, we make their communication clearer. Same skill, two audiences.',
    'home.svc.compare.title': 'Plan comparison',
    'home.svc.compare.body': 'Not sure which plan is right for you? We help you understand how different plans compare — what they cover, what they do not, and what matters for your situation. No sales. No commission.',
    'home.svc.compare.more': 'Learn how it works',
    'home.svc.claim.title': 'Claim guidance',
    'home.svc.claim.body': 'Going through a claim? We walk you through every step — what documents you need, what the timeline looks like, and how to talk to your insurance company. Motor, Health, Marine, Property.',
    'home.svc.claim.more': 'See the process',
    'home.svc.b2b.title': 'Content services for insurers',
    'home.svc.b2b.body': 'We rewrite policy documents, emails, and customer journeys for insurance companies — so their customers actually understand what they are buying.',
    'home.svc.b2b.more': 'For insurance companies',

    // ----- Home: Jargon -----
    'home.jargon.eyebrow': 'In customer language',
    'home.jargon.title': 'This is what we mean by jargon-free.',
    'home.jargon.lead': 'Three lines from real policies. Same meaning. Different respect for your time.',
    'jargon.label.policy': 'Policy says',
    'jargon.label.plain': 'We mean',
    'jargon.1.policy': '“The Insured shall intimate the Insurer of any loss or damage within seven (7) days of occurrence, failing which the claim may be repudiated.”',
    'jargon.1.plain': 'Tell your insurance company within a week. Even a WhatsApp message counts.',
    'jargon.2.policy': '“Sub-limits and co-payment shall apply on the sum insured for room rent, ICU charges, and ailment-specific procedures as specified in the policy schedule.”',
    'jargon.2.plain': 'Your hospital cover has limits on certain things like room charges and specific treatments. We list them all clearly on page one of your summary.',
    'jargon.3.policy': '“The grievance redressal mechanism may be invoked in accordance with the IRDAI regulations notified from time to time.”',
    'jargon.3.plain': 'If your claim is rejected or delayed, there is a proper process to raise a complaint. We show you exactly how to do it, step by step.',

    // ----- Home: How it works -----
    'home.how.eyebrow': 'How it works',
    'home.how.title': 'No confusing forms. Just four simple steps.',
    'how.1.title': 'You message us.',
    'how.1.body': 'WhatsApp, call, or the form on this website. Tell us which language you prefer. That is all we need to start.',
    'how.2.title': 'We study your documents.',
    'how.2.body': 'Send us your policy, claim documents, or hospital bill — whatever you have. We read it and translate the confusing parts into simple language.',
    'how.3.title': 'We guide you.',
    'how.3.body': 'On a call or chat, we explain your options, help you prepare your documents, and tell you what to expect at each step.',
    'how.4.title': 'You pay only when you are satisfied.',
    'how.4.body': 'After we deliver your summary, guide, or comparison — then we send the invoice. No upfront payment. No surprises.',

    // ----- Home: CTA + testimonial -----
    'home.cta.title': 'Ready to understand your insurance?',
    'home.cta.sub': 'A 20-minute call. In English, Hindi, or Marathi. Free first consultation.',
    'home.cta.btn': 'Book a call',
    'home.testimonial': '“I was confused about my mother\'s hospital claim. Offbeat explained every step to me in Marathi — what documents I needed, what the timeline looks like, and what to say to the insurer. I felt prepared and confident.”',
    'home.testimonial.name': 'Anand K.',
    'home.testimonial.role': 'Pune · Health claim guidance',

    // ----- About -----
    'about.eyebrow': 'About us',
    'about.h1': 'We make insurance easier to understand. That is the whole job.',
    'about.p1': 'OffBeat Service is a small, independent platform based in Pune, Maharashtra. We started because we saw a simple problem: insurance documents are written in a language that most people do not understand. Policy terms are confusing. Claim processes are stressful. And nobody explains things in simple words.',
    'about.p2': 'We come from years of experience inside the general insurance industry. We saw how customers struggled with complicated words and long documents. We decided to fix that — not by selling insurance, but by helping people understand it.',
    'about.values': 'Our values',
    'about.v1.title': 'We do not sell insurance.',
    'about.v1.body': 'We are not agents. We are not brokers. We do not earn commission from any insurance company. You pay a small fee for our time, and our only job is to help you understand. That means we are always on your side.',
    'about.v2.title': 'We speak your language.',
    'about.v2.body': 'English, Hindi, Marathi — and one more language we work hard at every day: plain. We take complicated insurance documents and explain them using everyday words that anyone can understand.',
    'about.v3.title': 'We do not disappear after.',
    'about.v3.body': 'Renewal time? Hospital visit? Confusing email from the insurance company? We stay reachable. Send us a WhatsApp message anytime. We are here for the long run, not just a single transaction.',
    'about.stat.1.n': 'Hundreds',
    'about.stat.1.l': 'of policies explained in simple language',
    'about.stat.2.n': '94%',
    'about.stat.2.l': 'of clients said they felt more prepared',
    'about.stat.3.n': '₹0',
    'about.stat.3.l': 'commission from any insurance company — ever',
    'about.stat.4.n': '3',
    'about.stat.4.l': 'languages: English, Hindi, and Marathi',
    'about.founder.q': '“We want to humanise insurance language. We want transparency to be the default — not a feature you have to ask for.”',
    'about.founder.name': 'The founders',
    'about.founder.role': 'OffBeat Service',

    // ----- Vision -----
    'vision.eyebrow': 'Our vision',
    'vision.h1': 'A world where everyone understands their insurance.',
    'vision.problem.title': 'The problem we see',
    'vision.problem.p1': 'Most people in India have insurance, but very few understand what they have bought. They do not know what is covered. They do not know what is excluded. They do not know how to file a claim. And when something goes wrong, they feel helpless.',
    'vision.problem.p2': 'On the other side, insurance companies struggle to communicate clearly. Their policy documents are full of legal language. Their emails confuse customers. Their claim process creates frustration instead of trust.',
    'vision.build.title': 'What we want to build',
    'vision.build.intro': 'We want to build a platform where:',
    'vision.build.b1': 'Every person can read their insurance policy and understand what it means',
    'vision.build.b2': 'Every family knows what to do when they need to make a claim',
    'vision.build.b3': 'Every insurance company can communicate with their customers in clear, simple language',
    'vision.build.b4': 'Insurance awareness is available in the language people actually speak — not just English',
    'vision.mission.label': 'Our mission',
    'vision.mission': 'We want to make insurance language simple and honest. We want transparency to be the default — not a feature you have to ask for. We believe that when people understand their insurance, they make better decisions, feel less stress, and get the protection they deserve.',
    'vision.future.title': 'Where we are going',
    'vision.future.p1': 'Today we help individuals understand their policies and guide them through the claim process. We also help insurance companies rewrite their documents in simple language.',
    'vision.future.p2': 'In the future, we plan to build free educational content in Hindi and Marathi so that insurance awareness reaches everyone — not just people who read English. We believe insurance literacy is a right, not a privilege.',

    // ----- Services -----
    'services.eyebrow': 'What we offer',
    'services.h1': 'Simple help for real insurance problems.',
    'services.lead': 'Whether you are a person trying to understand your policy, or an insurance company trying to reach your customers better — we can help.',
    'services.b2c.title': 'For individuals & families',
    'services.b2c.intro': 'We help everyday people understand insurance. We do not sell policies. We do not work for any insurance company. We work for you.',
    'svc.claim.h': 'Claim guidance',
    'svc.claim.what': 'Going through a claim is stressful. We help you understand the entire process from start to finish.',
    'svc.claim.b1': 'Explain the claim process step by step — what happens, in what order, and how long it usually takes',
    'svc.claim.b2': 'Tell you exactly which documents you need and how to prepare them',
    'svc.claim.b3': 'Show you how to write emails and letters to your insurance company',
    'svc.claim.b4': 'Explain what to do if your claim is rejected — your rights and next steps',
    'svc.claim.b5': 'Available for Motor, Health, Marine, and Property claims',
    'svc.decode.h': 'Policy decode',
    'svc.decode.what': 'Insurance policies are long and confusing. We read yours line by line and give you a short, clear summary.',
    'svc.decode.b1': 'Read your entire policy document',
    'svc.decode.b2': 'Create a 1-page summary in plain language covering what is covered, what is not, waiting periods, limits, and important conditions',
    'svc.decode.b3': 'Highlight the parts that matter most for your situation',
    'svc.decode.b4': 'Delivered as a PDF you can save and refer to anytime',
    'svc.compare.h': 'Plan comparison',
    'svc.compare.what': 'Buying insurance but not sure which plan suits you? We help you understand how different plans compare.',
    'svc.compare.b1': 'Compare 3–5 plans from different companies based on your needs',
    'svc.compare.b2': 'Show you a clear comparison table: coverage, exclusions, premium, and important differences',
    'svc.compare.b3': 'Explain the pros and cons of each option in simple language',
    'svc.compare.b4': 'Help you understand what questions to ask before you decide',
    'svc.aware.h': 'Insurance awareness session',
    'svc.aware.what': 'A 30-minute one-on-one call where we answer your insurance questions in simple language.',
    'svc.aware.b1': 'Explain insurance basics — health, motor, term life, or any type you want to learn about',
    'svc.aware.b2': 'Answer your specific questions about your policy or situation',
    'svc.aware.b3': 'Share tips on what to check before buying or renewing',
    'svc.aware.b4': 'Summary notes sent after the call via WhatsApp',

    'svc.label.format': 'Format',
    'svc.label.price': 'Price',
    'svc.label.time': 'Time',
    'svc.label.for': 'For',

    'svc.cover.title': 'What we cover',
    'svc.cover.motor': 'Motor',
    'svc.cover.motor.sub': 'Private + commercial',
    'svc.cover.health': 'Health',
    'svc.cover.health.sub': 'Individual + family floater',
    'svc.cover.property': 'Property',
    'svc.cover.property.sub': 'Home, shop, fire',
    'svc.cover.travel': 'Travel + others',
    'svc.cover.travel.sub': 'Marine, personal accident',
    'svc.note': 'We provide education and guidance only. We do not sell insurance, settle claims on your behalf, or act as your agent. For buying a policy, please contact a licensed insurance agent or visit the insurance company directly.',

    'services.b2b.title': 'For insurance companies',
    'services.b2b.intro': 'We help insurance companies communicate better. We rewrite your documents, emails, and customer journeys so your customers actually understand your product.',
    'svc.content.h': 'Content writing for insurance',
    'svc.content.what': 'We write clear, simple content for insurance companies and finance brands.',
    'svc.content.b1': 'Social media posts, blog articles, and email sequences',
    'svc.content.b2': 'Policy explainers and product one-pagers in plain English',
    'svc.content.b3': 'Content available in English, Hindi, and Marathi',
    'svc.content.b4': 'Consistent brand voice across all materials',
    'svc.cx.h': 'Customer journey audit',
    'svc.cx.what': 'We map your customer\'s complete experience — from buying a policy to filing a claim — and fix the communication gaps.',
    'svc.cx.b1': 'Full customer lifecycle map: onboarding, renewal, claim, and complaint stages',
    'svc.cx.b2': 'Audit of every touchpoint: emails, SMS, app screens, IVR scripts, chatbot responses',
    'svc.cx.b3': 'Rewritten versions of all customer-facing communication in plain language',
    'svc.cx.b4': 'Hindi and Marathi translations if needed',

    'svc.sample.title': 'See our work first. Send us one policy document.',
    'svc.sample.body': 'Send us any one policy document. We will send back a 5-page rewrite showing the before and after. No charge. No obligation. You will see exactly how we simplify insurance language.',
    'svc.sample.cta': 'Send a policy for free audit',

    // ----- Customer Views / Blog -----
    'views.eyebrow': 'What our clients say',
    'views.h1': 'Real people. Real experiences.',
    'views.lead': 'Here is what our clients have to say about working with us. Below, you will also find our latest educational posts about insurance and finance.',
    'views.t1.body': '“I was confused about my mother\'s hospital claim for three months. Offbeat explained every step to me in Marathi — what documents I needed, what the timeline looked like, and what to say to the insurance company. For the first time, I felt prepared and confident.”',
    'views.t1.name': 'Anand K.',
    'views.t1.city': 'Pune',
    'views.t2.body': '“My agent sold us a health plan without explaining the exclusions. Offbeat read our entire policy and showed me what was NOT covered — it was on page 11. I now understand what questions to ask before choosing a plan. That knowledge is worth more than any discount.”',
    'views.t2.name': 'Priya D.',
    'views.t2.city': 'Aurangabad',
    'views.t3.body': '“I always renewed my car insurance without reading the policy. Offbeat decoded the entire thing for me in 20 minutes on WhatsApp. Turns out I was paying for things I did not need and missing an add-on I should have had. Simple, fast, and no sales pitch.”',
    'views.t3.name': 'Rohan M.',
    'views.t3.city': 'Mumbai',
    'views.t4.body': '“We are an insurance startup. Offbeat rewrote our entire policy welcome email in plain English and Hindi. Our customer complaints about ‘confusing emails\' dropped by half within two months. They understand our brand and our voice.”',
    'views.t4.name': 'Insurance startup team',
    'views.t4.city': 'Mumbai',

    'blog.title': 'Latest from the blog',
    'blog.1.title': '5 Things Your Health Insurance Does NOT Cover',
    'blog.1.body': 'A simple list of common exclusions in health insurance policies that most people do not know about until it is too late.',
    'blog.2.title': 'Your Employer Health Insurance Ends When You Resign. Then What?',
    'blog.2.body': 'What happens to your group cover when you leave a job, and what you should do before your last working day.',
    'blog.3.title': 'Claim Rejected? Here Are 3 Things to Do Before You Panic',
    'blog.3.body': 'A step-by-step guide for anyone whose insurance claim has been rejected. Covers how to understand the reason, how to file an appeal, and when to escalate.',
    'blog.4.title': 'Cashless Does NOT Mean Free: What You Still Pay',
    'blog.4.body': 'Many people think cashless means zero cost. This post explains deductibles, co-pay, and sub-limits that can still cost you money.',
    'blog.5.title': 'The One-Page Insurance Checklist Every Family Needs',
    'blog.5.body': 'A downloadable checklist covering: what documents to keep ready, what to verify in your policy, and what to do in an emergency. Available as a free PDF.',
    'blog.read': 'Read article',

    // ----- Real Problems -----
    'rp.eyebrow': 'Real problems, simple solutions',
    'rp.h1': 'These stories sound familiar? We can help.',
    'rp.lead': 'Insurance problems happen to everyone — individuals and companies alike. Here are some real situations (names changed) and how understanding insurance better can help.',
    'rp.customers.title': 'Problems faced by customers',
    'rp.insurers.title': 'Problems faced by insurance companies',

    'rp.c1.title': '“My health claim was rejected and nobody told me why.”',
    'rp.c2.title': '“I paid for comprehensive car insurance but they deducted 40% of my claim.”',
    'rp.c3.title': '“My father passed away and we do not know how to claim his life insurance.”',
    'rp.i1.title': '“Our customers do not read the policy document. Then they complain.”',
    'rp.i2.title': '“Our renewal rate dropped because customers say they do not understand our emails.”',
    'rp.i3.title': '“Our chatbot makes customers angrier instead of helping them.”',

    'rp.k.situation': 'Situation',
    'rp.k.wrong': 'What went wrong',
    'rp.k.helps': 'How education helps',
    'rp.k.do': 'What we would do',
    'rp.k.result': 'Result',
    'rp.k.howwe': 'How OffBeat Service helps',

    // ----- FAQs -----
    'faq.eyebrow': 'Learn for free',
    'faq.h1': 'Insurance Words, Explained Simply',
    'faq.lead': 'Insurance documents are full of confusing words. This page explains the most common terms in simple, everyday language. Free. No sign-up needed.',
    'faq.search': 'Search a term (e.g. premium, claim, NCB)…',
    'faq.empty': 'No terms match your search. Try a shorter word.',

    // ----- Contact -----
    'contact.eyebrow': 'Get in touch',
    'contact.h1': 'Tell us a little. We will take it from there.',
    'contact.lead': 'Send us a WhatsApp message, fill the form, or email us. We reply in your language — usually within 2 hours.',
    'contact.f.name': 'Your name',
    'contact.f.phone': 'Phone / WhatsApp',
    'contact.f.you': 'You are',
    'contact.f.you.ind': 'Individual / family',
    'contact.f.you.corp': 'Insurance company / business',
    'contact.f.need': 'Primary need',
    'contact.f.need.claim': 'Claim guidance — help understanding the process',
    'contact.f.need.decode': 'Policy decode',
    'contact.f.need.compare': 'Plan comparison',
    'contact.f.need.aware': 'Awareness session',
    'contact.f.need.b2b': 'Content services for business',
    'contact.f.lang': 'Preferred language',
    'contact.f.msg': 'Tell us what you need',
    'contact.f.msg.ph': 'A few lines about your situation — we will take it from there.',
    'contact.f.note': 'We never share your details with insurance companies or anyone else without your permission.',
    'contact.f.submit': 'Send my details',
    'contact.success.h': 'Thank you! We will be in touch — usually within a few hours.',
    'contact.success.p': 'Or WhatsApp us right now if it is urgent.',
    'contact.success.wa': 'Open WhatsApp',
    'contact.success.again': 'Send another message',
    'contact.reach.h': 'Reach us directly',
    'contact.reach.hours': 'Office hours',
    'contact.reach.hours.v': 'Mon — Sat · 10am to 7pm IST',
    'contact.reach.hours.s': 'On Sundays we reply on WhatsApp, just a little slower.',
    'contact.journey.title': 'Complete WhatsApp customer journey',
    'contact.journey.lead': 'This is the step-by-step journey every customer goes through — from first message to service delivery.',

    'j.1.title': 'First contact',
    'j.1.body': 'Customer finds OffBeat Service through Instagram, website, or a friend\'s referral. Auto-greeting fires immediately on WhatsApp.',
    'j.1.time': 'Instant',
    'j.2.title': 'Understanding the need',
    'j.2.body': 'We reply within 2 hours and ask 4 simple questions: type of insurance, situation, urgency, and preferred language.',
    'j.2.time': 'Within 2 hours',
    'j.3.title': 'Service recommendation',
    'j.3.body': 'Based on your answers, we explain the right service, what we will deliver, and how much it costs. You decide if you want to proceed.',
    'j.3.time': 'Same day',
    'j.4.title': 'Payment',
    'j.4.body': 'We send a UPI payment link via WhatsApp (Razorpay / Google Pay / PhonePe). You pay; we confirm receipt.',
    'j.4.time': '5 minutes',
    'j.5.title': 'Document collection',
    'j.5.body': 'You share your policy, claim form, bills — whatever you have — on WhatsApp. We save everything in secure storage.',
    'j.5.time': 'Same day',
    'j.6.title': 'Service delivery',
    'j.6.body': 'We prepare your deliverable (summary, guide, comparison, or call) and walk you through it on WhatsApp. Clear, simple, in your language.',
    'j.6.time': '24–48 hours',
    'j.7.title': 'Follow-up',
    'j.7.body': '48 hours after delivery, we check in to see if everything is clear. Happy clients are invited to leave a Google review or short testimonial.',
    'j.7.time': '48 hours later',
    'j.8.title': 'Long-term relationship',
    'j.8.body': 'With your permission, we send useful reminders — renewal dates, seasonal tips, new educational content. Always reachable when you need us.',
    'j.8.time': 'Ongoing',

    // ----- Footer + Disclaimer -----
    'footer.tagline': 'We make insurance easier to understand. Independent education for individuals. Content services for insurers.',
    'footer.col.services': 'Services',
    'footer.col.company': 'Company',
    'footer.col.reach': 'Reach us',
    'footer.copyright': '© 2026 OffBeat Service. Insurance education and awareness.',
    'footer.privacy': 'Privacy',
    'footer.terms': 'Terms',
    'footer.disclaimer': 'Disclaimer',
    'disclaimer.banner': 'OffBeat Service provides insurance education only. We are not IRDAI-registered and do not sell or recommend insurance products. Consult a licensed professional for insurance decisions.',

    // ----- WhatsApp FAB -----
    'wa.greeting': 'Hi 👋',
    'wa.sub': 'Ask us anything about insurance — we explain in simple language.',
    'wa.tooltip': 'Chat — EN · HI · MR',
    'wa.cta': 'Open WhatsApp',
    'wa.name': 'OffBeat Service',
    'wa.online': 'Typically replies in minutes',
  },

  hi: {
    'nav.about': 'हमारे बारे में',
    'nav.vision': 'विज़न',
    'nav.services': 'सेवाएं',
    'nav.views': 'ग्राहकों के विचार',
    'nav.problems': 'असली समस्याएं',
    'nav.faqs': 'बीमा FAQs',
    'nav.contact': 'संपर्क',
    'cta.talk': 'हमसे बात करें',

    'tag.foryou': 'आपके लिए',
    'tag.forinsurers': 'बीमा कंपनियों के लिए',
    'svc.tab.customers': 'आपके लिए — ग्राहक',
    'svc.tab.insurers': 'बीमा कंपनियों के लिए',
    'rp.tab.customers': 'ग्राहक',
    'rp.tab.insurers': 'बीमा कंपनियां',
    'article.note': 'केवल शैक्षिक सामग्री — वित्तीय या बीमा सलाह नहीं।',
    'article.cta': 'इस बारे में हमसे पूछें',

    'home.pill': 'अब उपलब्ध है English · हिंदी · मराठी में',
    'home.hero.h1.a': 'बीमा, पर',
    'home.hero.h1.b': 'आसान भाषा में',
    'home.hero.lead': 'हम आपकी पॉलिसी समझने, क्लेम के लिए तैयार होने, और बारीक अक्षरों का असली मतलब जानने में मदद करते हैं। स्वतंत्र। कोई बिक्री का दबाव नहीं। पहले शिक्षा। English, Hindi और Marathi में उपलब्ध।',
    'home.cta.see': 'हम कैसे मदद करते हैं',
    'home.trust.1': 'बीमा शिक्षक, एजेंट नहीं',
    'home.trust.2': 'कोई कमीशन नहीं · सिर्फ आपकी फीस',
    'home.trust.3': 'महाराष्ट्र-आधारित',
    'home.hero.card.label': 'आपकी पॉलिसी कहती है',
    'home.hero.card.body': '“The Insured shall intimate the Insurer of any loss or damage within seven (7) days of occurrence, failing which the claim may be repudiated.”',
    'home.hero.card.meta': '32 में से पृष्ठ 14 · Motor TP, खंड 4.2',
    'home.hero.plain.label': 'आसान भाषा में',
    'home.hero.plain.msg': 'एक हफ्ते के अंदर अपनी बीमा कंपनी को बताइए। WhatsApp message भी काफी है।',
    'home.hero.badge': 'सैकड़ों पॉलिसी समझाई गईं',

    'home.what.eyebrow': 'हम क्या करते हैं',
    'home.what.title': 'एक ही समस्या के दो पहलू।',
    'home.what.lead': 'पॉलिसीधारकों के लिए, हम बीमा को समझना आसान बनाते हैं। बीमा कंपनियों के लिए, हम उनका संवाद स्पष्ट बनाते हैं। एक ही कौशल, दो श्रोता।',
    'home.svc.compare.title': 'प्लान की तुलना',
    'home.svc.compare.body': 'आपके लिए कौन-सा प्लान सही है, यह तय करने में मुश्किल हो रही है? हम अलग-अलग प्लानों की तुलना समझाते हैं — क्या कवर है, क्या नहीं, और आपकी स्थिति के लिए क्या मायने रखता है। कोई बिक्री नहीं। कोई कमीशन नहीं।',
    'home.svc.compare.more': 'यह कैसे काम करता है',
    'home.svc.claim.title': 'क्लेम मार्गदर्शन',
    'home.svc.claim.body': 'क्लेम की प्रक्रिया से गुजर रहे हैं? हम हर कदम पर आपका मार्गदर्शन करते हैं — कौन-से दस्तावेज़ चाहिए, कितना समय लगेगा, और बीमा कंपनी से कैसे बात करनी है। Motor, Health, Marine, Property।',
    'home.svc.claim.more': 'प्रक्रिया देखें',
    'home.svc.b2b.title': 'बीमा कंपनियों के लिए कंटेंट सेवाएं',
    'home.svc.b2b.body': 'हम बीमा कंपनियों के पॉलिसी दस्तावेज़, ईमेल, और ग्राहक यात्राओं को फिर से लिखते हैं — ताकि ग्राहक वास्तव में समझ सकें कि वे क्या खरीद रहे हैं।',
    'home.svc.b2b.more': 'बीमा कंपनियों के लिए',

    'home.jargon.eyebrow': 'ग्राहक की भाषा में',
    'home.jargon.title': '“जार्गन-फ्री” का यही मतलब है।',
    'home.jargon.lead': 'असली पॉलिसी से ली गई तीन पंक्तियां। वही मतलब। आपके समय का अलग सम्मान।',
    'jargon.label.policy': 'पॉलिसी कहती है',
    'jargon.label.plain': 'हमारा मतलब',
    'jargon.1.policy': '“The Insured shall intimate the Insurer of any loss or damage within seven (7) days of occurrence, failing which the claim may be repudiated.”',
    'jargon.1.plain': 'एक हफ्ते के अंदर अपनी बीमा कंपनी को बताइए। WhatsApp message भी काफी है।',
    'jargon.2.policy': '“Sub-limits and co-payment shall apply on the sum insured for room rent, ICU charges, and ailment-specific procedures as specified in the policy schedule.”',
    'jargon.2.plain': 'आपके अस्पताल कवर पर कुछ चीज़ों — जैसे कमरे का किराया और खास इलाज — पर सीमाएं हैं। हम उन सबको आपकी सारांश के पहले पन्ने पर साफ़ लिखते हैं।',
    'jargon.3.policy': '“The grievance redressal mechanism may be invoked in accordance with the IRDAI regulations notified from time to time.”',
    'jargon.3.plain': 'अगर आपका क्लेम मना या देरी से हुआ है, तो शिकायत दर्ज करने की एक उचित प्रक्रिया है। हम आपको हर कदम बताते हैं।',

    'home.how.eyebrow': 'यह कैसे काम करता है',
    'home.how.title': 'कोई उलझे फॉर्म नहीं। बस चार आसान कदम।',
    'how.1.title': 'आप हमें संदेश भेजें।',
    'how.1.body': 'WhatsApp, call, या इस वेबसाइट का फॉर्म। हमें बताइए आप कौन-सी भाषा पसंद करते हैं। बस इतना ही चाहिए।',
    'how.2.title': 'हम आपके दस्तावेज़ पढ़ते हैं।',
    'how.2.body': 'अपनी पॉलिसी, क्लेम के दस्तावेज़, या अस्पताल का बिल — जो भी आपके पास है — हमें भेजें। हम पढ़ते हैं और मुश्किल हिस्सों को आसान भाषा में बदल देते हैं।',
    'how.3.title': 'हम आपका मार्गदर्शन करते हैं।',
    'how.3.body': 'call या chat पर, हम आपके विकल्प समझाते हैं, दस्तावेज़ तैयार करने में मदद करते हैं, और हर कदम पर क्या होगा यह बताते हैं।',
    'how.4.title': 'आप संतुष्ट होने पर ही भुगतान करें।',
    'how.4.body': 'हम पहले आपको सारांश, गाइड, या तुलना देते हैं — फिर invoice भेजते हैं। पहले से कोई भुगतान नहीं। कोई आश्चर्य नहीं।',

    'home.cta.title': 'अपना बीमा समझने के लिए तैयार हैं?',
    'home.cta.sub': '20 मिनट का call। English, Hindi या Marathi में। पहली बार free।',
    'home.cta.btn': 'Call book करें',
    'home.testimonial': '“मैं अपनी माँ के अस्पताल claim को लेकर परेशान था। Offbeat ने मुझे Marathi में हर कदम समझाया — कौन-से दस्तावेज़ चाहिए, समयरेखा क्या है, और बीमा कंपनी से क्या कहना है। मैं तैयार और आश्वस्त महसूस करने लगा।”',
    'home.testimonial.name': 'आनंद के.',
    'home.testimonial.role': 'पुणे · Health claim मार्गदर्शन',

    'about.eyebrow': 'हमारे बारे में',
    'about.h1': 'हम बीमा को समझना आसान बनाते हैं। बस यही पूरा काम है।',
    'about.p1': 'OffBeat Service पुणे, महाराष्ट्र में स्थित एक छोटा, स्वतंत्र platform है। हमने शुरुआत इसलिए की क्योंकि हमने एक सीधी समस्या देखी: बीमा दस्तावेज़ ऐसी भाषा में लिखे जाते हैं जो ज़्यादातर लोग नहीं समझते। पॉलिसी की शर्तें उलझी हैं। claim प्रक्रिया तनावपूर्ण है। और कोई भी आसान शब्दों में नहीं समझाता।',
    'about.p2': 'हम सामान्य बीमा उद्योग में सालों के अनुभव से आते हैं। हमने देखा कि कैसे ग्राहक मुश्किल शब्दों और लंबे दस्तावेज़ों में उलझते हैं। हमने तय किया कि इसे ठीक करेंगे — बीमा बेचकर नहीं, बल्कि लोगों को समझने में मदद करके।',
    'about.values': 'हमारे मूल्य',
    'about.v1.title': 'हम बीमा नहीं बेचते।',
    'about.v1.body': 'हम एजेंट नहीं हैं। हम broker नहीं हैं। हम किसी भी बीमा कंपनी से कमीशन नहीं लेते। आप हमारे समय की एक छोटी फीस देते हैं, और हमारा एकमात्र काम है आपकी समझ में मदद करना। यानी हम हमेशा आपके पक्ष में हैं।',
    'about.v2.title': 'हम आपकी भाषा बोलते हैं।',
    'about.v2.body': 'English, हिंदी, मराठी — और एक और भाषा जिस पर हम रोज़ मेहनत करते हैं: आसान। हम जटिल बीमा दस्तावेज़ लेते हैं और रोज़मर्रा के शब्दों में समझाते हैं जो कोई भी समझ सके।',
    'about.v3.title': 'हम बाद में गायब नहीं होते।',
    'about.v3.body': 'Renewal का समय? अस्पताल जाना? बीमा कंपनी से उलझा ईमेल? हम पहुंच में रहते हैं। कभी भी WhatsApp message भेजिए। हम लंबे समय के लिए हैं, सिर्फ एक लेन-देन के लिए नहीं।',
    'about.stat.1.n': 'सैकड़ों',
    'about.stat.1.l': 'पॉलिसियां आसान भाषा में समझाई गईं',
    'about.stat.2.n': '94%',
    'about.stat.2.l': 'ग्राहकों ने कहा वे और तैयार महसूस कर रहे थे',
    'about.stat.3.n': '₹0',
    'about.stat.3.l': 'कमीशन किसी भी बीमा कंपनी से — कभी नहीं',
    'about.stat.4.n': '3',
    'about.stat.4.l': 'भाषाएं: English, हिंदी, और मराठी',
    'about.founder.q': '“हम बीमा की भाषा को इंसानी बनाना चाहते हैं। हम चाहते हैं पारदर्शिता default हो — कोई feature नहीं जिसके लिए मांगना पड़े।”',
    'about.founder.name': 'संस्थापक',
    'about.founder.role': 'OffBeat Service',

    'vision.eyebrow': 'हमारा विज़न',
    'vision.h1': 'एक ऐसी दुनिया जहां हर कोई अपना बीमा समझे।',
    'vision.problem.title': 'समस्या जो हम देखते हैं',
    'vision.problem.p1': 'भारत में ज़्यादातर लोगों के पास बीमा है, लेकिन बहुत कम लोग समझते हैं कि उन्होंने क्या खरीदा है। उन्हें नहीं पता क्या कवर है। उन्हें नहीं पता क्या excluded है। उन्हें नहीं पता claim कैसे file करें। और जब कुछ गलत होता है, वे लाचार महसूस करते हैं।',
    'vision.problem.p2': 'दूसरी तरफ, बीमा कंपनियां स्पष्ट संवाद करने में संघर्ष करती हैं। उनके पॉलिसी दस्तावेज़ कानूनी भाषा से भरे हैं। उनके ईमेल ग्राहकों को उलझाते हैं। उनकी claim प्रक्रिया विश्वास के बजाय निराशा पैदा करती है।',
    'vision.build.title': 'हम क्या बनाना चाहते हैं',
    'vision.build.intro': 'हम एक ऐसा platform बनाना चाहते हैं जहां:',
    'vision.build.b1': 'हर व्यक्ति अपनी बीमा पॉलिसी पढ़ सके और समझ सके कि उसका क्या मतलब है',
    'vision.build.b2': 'हर परिवार जानता हो कि claim करते समय क्या करना है',
    'vision.build.b3': 'हर बीमा कंपनी अपने ग्राहकों से साफ़, आसान भाषा में बात कर सके',
    'vision.build.b4': 'बीमा की जानकारी उस भाषा में उपलब्ध हो जो लोग वास्तव में बोलते हैं — सिर्फ English नहीं',
    'vision.mission.label': 'हमारा मिशन',
    'vision.mission': 'हम बीमा की भाषा को सरल और ईमानदार बनाना चाहते हैं। हम चाहते हैं पारदर्शिता default हो — कोई feature नहीं जिसके लिए मांगना पड़े। हमारा विश्वास है कि जब लोग अपना बीमा समझते हैं, तो वे बेहतर निर्णय लेते हैं, कम तनाव महसूस करते हैं, और जो सुरक्षा वे चाहते हैं वो पाते हैं।',
    'vision.future.title': 'हम कहां जा रहे हैं',
    'vision.future.p1': 'आज हम लोगों को उनकी पॉलिसी समझने में और claim प्रक्रिया में मार्गदर्शन देते हैं। हम बीमा कंपनियों के दस्तावेज़ों को आसान भाषा में फिर से लिखने में भी मदद करते हैं।',
    'vision.future.p2': 'भविष्य में, हम Hindi और Marathi में मुफ्त शैक्षिक सामग्री बनाने की योजना बना रहे हैं ताकि बीमा जागरूकता हर किसी तक पहुंचे — सिर्फ अंग्रेज़ी पढ़ने वालों तक नहीं। हमारा मानना है कि बीमा साक्षरता एक अधिकार है, विशेषाधिकार नहीं।',

    'services.eyebrow': 'हम क्या प्रदान करते हैं',
    'services.h1': 'असली बीमा समस्याओं के लिए आसान मदद।',
    'services.lead': 'चाहे आप अपनी पॉलिसी समझने की कोशिश कर रहे हों, या एक बीमा कंपनी अपने ग्राहकों तक बेहतर पहुंचना चाहती हो — हम मदद कर सकते हैं।',
    'services.b2c.title': 'व्यक्तियों और परिवारों के लिए',
    'services.b2c.intro': 'हम आम लोगों को बीमा समझने में मदद करते हैं। हम पॉलिसी नहीं बेचते। हम किसी भी बीमा कंपनी के लिए काम नहीं करते। हम आपके लिए काम करते हैं।',
    'svc.claim.h': 'क्लेम मार्गदर्शन',
    'svc.claim.what': 'Claim से गुज़रना तनावपूर्ण है। हम पूरी प्रक्रिया शुरू से अंत तक समझने में मदद करते हैं।',
    'svc.claim.b1': 'Claim प्रक्रिया हर कदम समझाते हैं — क्या होता है, किस क्रम में, और कितना समय लगता है',
    'svc.claim.b2': 'बताते हैं कौन-से दस्तावेज़ चाहिए और कैसे तैयार करें',
    'svc.claim.b3': 'दिखाते हैं बीमा कंपनी को ईमेल और पत्र कैसे लिखें',
    'svc.claim.b4': 'समझाते हैं अगर claim मना हुआ तो क्या करें — आपके अधिकार और अगले कदम',
    'svc.claim.b5': 'Motor, Health, Marine, और Property claims के लिए उपलब्ध',
    'svc.decode.h': 'पॉलिसी डिकोड',
    'svc.decode.what': 'बीमा पॉलिसियां लंबी और उलझी होती हैं। हम आपकी पॉलिसी एक-एक पंक्ति पढ़ते हैं और एक छोटा, स्पष्ट सारांश देते हैं।',
    'svc.decode.b1': 'आपका पूरा पॉलिसी दस्तावेज़ पढ़ते हैं',
    'svc.decode.b2': '1-पन्ने का सारांश आसान भाषा में बनाते हैं — क्या कवर है, क्या नहीं, waiting periods, सीमाएं, और महत्वपूर्ण शर्तें',
    'svc.decode.b3': 'आपकी स्थिति के लिए सबसे ज़रूरी हिस्सों को रेखांकित करते हैं',
    'svc.decode.b4': 'PDF के रूप में दिया जाता है जिसे आप कभी भी देख सकते हैं',
    'svc.compare.h': 'प्लान की तुलना',
    'svc.compare.what': 'बीमा खरीद रहे हैं लेकिन कौन-सा प्लान आपके लिए सही है यह तय नहीं कर पा रहे? हम मदद करते हैं।',
    'svc.compare.b1': 'आपकी ज़रूरतों के आधार पर अलग-अलग कंपनियों के 3–5 plans की तुलना',
    'svc.compare.b2': 'साफ़ comparison table: coverage, exclusions, premium, और महत्वपूर्ण अंतर',
    'svc.compare.b3': 'हर विकल्प के फायदे-नुकसान आसान भाषा में',
    'svc.compare.b4': 'फैसले से पहले क्या सवाल पूछने हैं, यह समझाते हैं',
    'svc.aware.h': 'बीमा जागरूकता session',
    'svc.aware.what': '30-मिनट का व्यक्तिगत call जहां हम आपके बीमा सवालों का जवाब आसान भाषा में देते हैं।',
    'svc.aware.b1': 'बीमा की मूल बातें समझाते हैं — health, motor, term life, या कोई भी प्रकार',
    'svc.aware.b2': 'आपकी पॉलिसी या स्थिति के विशेष सवालों का जवाब देते हैं',
    'svc.aware.b3': 'खरीदने या renew करने से पहले क्या जांचें, उसके tips',
    'svc.aware.b4': 'Call के बाद WhatsApp पर सारांश notes भेजते हैं',

    'svc.label.format': 'फॉर्मेट',
    'svc.label.price': 'मूल्य',
    'svc.label.time': 'समय',
    'svc.label.for': 'किसके लिए',

    'svc.cover.title': 'हम क्या कवर करते हैं',
    'svc.cover.motor': 'Motor',
    'svc.cover.motor.sub': 'निजी + व्यावसायिक',
    'svc.cover.health': 'Health',
    'svc.cover.health.sub': 'व्यक्तिगत + family floater',
    'svc.cover.property': 'Property',
    'svc.cover.property.sub': 'घर, दुकान, आग',
    'svc.cover.travel': 'Travel + अन्य',
    'svc.cover.travel.sub': 'Marine, personal accident',
    'svc.note': 'हम केवल शिक्षा और मार्गदर्शन देते हैं। हम बीमा नहीं बेचते, आपकी ओर से claim का निपटारा नहीं करते, और आपके agent के रूप में काम नहीं करते। पॉलिसी खरीदने के लिए, कृपया licensed बीमा agent से संपर्क करें या सीधे बीमा कंपनी जाएं।',

    'services.b2b.title': 'बीमा कंपनियों के लिए',
    'services.b2b.intro': 'हम बीमा कंपनियों को बेहतर संवाद में मदद करते हैं। हम आपके दस्तावेज़, ईमेल, और customer journeys फिर से लिखते हैं ताकि आपके ग्राहक आपके product को वास्तव में समझें।',
    'svc.content.h': 'बीमा के लिए कंटेंट लेखन',
    'svc.content.what': 'हम बीमा कंपनियों और finance brands के लिए साफ़, आसान कंटेंट लिखते हैं।',
    'svc.content.b1': 'Social media posts, blog articles, और ईमेल sequences',
    'svc.content.b2': 'पॉलिसी explainers और product one-pagers आसान भाषा में',
    'svc.content.b3': 'English, Hindi, और Marathi में कंटेंट',
    'svc.content.b4': 'सभी सामग्री में एक जैसी brand voice',
    'svc.cx.h': 'Customer journey audit',
    'svc.cx.what': 'हम आपके ग्राहक के पूरे अनुभव का map बनाते हैं — पॉलिसी खरीदने से लेकर claim file करने तक — और संवाद के अंतर ठीक करते हैं।',
    'svc.cx.b1': 'पूरा customer lifecycle map: onboarding, renewal, claim, complaint',
    'svc.cx.b2': 'हर touchpoint का audit: ईमेल, SMS, app screens, IVR scripts, chatbot',
    'svc.cx.b3': 'सभी customer-facing संवाद को आसान भाषा में फिर से लिखना',
    'svc.cx.b4': 'ज़रूरत हो तो Hindi और Marathi अनुवाद',

    'svc.sample.title': 'पहले हमारा काम देखिए। एक पॉलिसी दस्तावेज़ भेजिए।',
    'svc.sample.body': 'हमें कोई एक पॉलिसी दस्तावेज़ भेजिए। हम आपको 5-पन्ने का rewrite वापस भेजेंगे जो पहले और बाद का अंतर दिखाएगा। कोई शुल्क नहीं। कोई बाध्यता नहीं।',
    'svc.sample.cta': 'मुफ्त audit के लिए पॉलिसी भेजें',

    'views.eyebrow': 'हमारे ग्राहक क्या कहते हैं',
    'views.h1': 'असली लोग। असली अनुभव।',
    'views.lead': 'यहां हमारे ग्राहक हमारे साथ काम करने के बारे में कह रहे हैं। नीचे, आपको बीमा और finance पर हमारी नवीनतम शैक्षिक posts भी मिलेंगी।',
    'views.t1.body': '“मैं अपनी माँ के अस्पताल claim को लेकर तीन महीने से परेशान था। Offbeat ने मुझे Marathi में हर कदम समझाया — कौन-से दस्तावेज़ चाहिए, समयरेखा क्या थी, और बीमा कंपनी से क्या कहना है। पहली बार, मैं तैयार और आश्वस्त महसूस कर रहा था।”',
    'views.t1.name': 'आनंद के.',
    'views.t1.city': 'पुणे',
    'views.t2.body': '“मेरे agent ने हमें health plan बेच दिया बिना exclusions समझाए। Offbeat ने हमारी पूरी पॉलिसी पढ़ी और दिखाया क्या कवर नहीं था — यह पन्ने 11 पर था। अब मैं समझता हूं कि plan चुनने से पहले क्या सवाल पूछूं।”',
    'views.t2.name': 'प्रिया डी.',
    'views.t2.city': 'औरंगाबाद',
    'views.t3.body': '“मैं हमेशा अपनी car insurance बिना पढ़े renew करता था। Offbeat ने पूरी चीज़ 20 मिनट में WhatsApp पर decode कर दी। पता चला मैं ऐसी चीज़ों के लिए भुगतान कर रहा था जिनकी ज़रूरत नहीं थी।”',
    'views.t3.name': 'रोहन एम.',
    'views.t3.city': 'मुंबई',
    'views.t4.body': '“हम एक बीमा startup हैं। Offbeat ने हमारी पूरी पॉलिसी welcome email English और Hindi में फिर से लिखी। दो महीनों में ‘confusing emails\' की शिकायतें आधी हो गईं।”',
    'views.t4.name': 'बीमा startup team',
    'views.t4.city': 'मुंबई',

    'blog.title': 'Blog की नवीनतम posts',
    'blog.1.title': '5 चीज़ें जो आपका Health Insurance कवर नहीं करता',
    'blog.1.body': 'health insurance पॉलिसियों में आम exclusions की एक सीधी सूची जिनके बारे में अधिकांश लोगों को देर होने तक नहीं पता होता।',
    'blog.2.title': 'इस्तीफ़े पर employer का health insurance ख़त्म। फिर क्या?',
    'blog.2.body': 'जब आप नौकरी छोड़ते हैं तो आपके group cover का क्या होता है, और आपको आख़िरी कार्य दिवस से पहले क्या करना चाहिए।',
    'blog.3.title': 'Claim मना हुआ? घबराने से पहले 3 चीज़ें',
    'blog.3.body': 'जिनका बीमा claim मना हुआ है उनके लिए step-by-step मार्गदर्शन।',
    'blog.4.title': 'Cashless का मतलब free नहीं: आप अभी भी क्या भुगतान करते हैं',
    'blog.4.body': 'कई लोग सोचते हैं cashless का मतलब शून्य लागत। यह post deductibles, co-pay, और sub-limits समझाती है।',
    'blog.5.title': 'हर परिवार को चाहिए एक-पन्ने का बीमा checklist',
    'blog.5.body': 'Downloadable checklist: कौन-से दस्तावेज़ तैयार रखें, पॉलिसी में क्या जांचें, और आपात में क्या करें।',
    'blog.read': 'लेख पढ़ें',

    'rp.eyebrow': 'असली समस्याएं, आसान समाधान',
    'rp.h1': 'क्या ये कहानियां जानी-पहचानी लगती हैं? हम मदद कर सकते हैं।',
    'rp.lead': 'बीमा की समस्याएं सबको होती हैं — व्यक्तियों को और कंपनियों को। यहां कुछ असली स्थितियां हैं (नाम बदले गए हैं) और बीमा को बेहतर समझना कैसे मदद कर सकता है।',
    'rp.customers.title': 'ग्राहकों की समस्याएं',
    'rp.insurers.title': 'बीमा कंपनियों की समस्याएं',

    'rp.c1.title': '“मेरा health claim मना हुआ और किसी ने नहीं बताया क्यों।”',
    'rp.c2.title': '“मैंने comprehensive car insurance के लिए भुगतान किया लेकिन उन्होंने 40% काट लिया।”',
    'rp.c3.title': '“मेरे पिता का निधन हो गया और हमें नहीं पता उनका life insurance कैसे claim करें।”',
    'rp.i1.title': '“हमारे ग्राहक पॉलिसी दस्तावेज़ नहीं पढ़ते। फिर शिकायत करते हैं।”',
    'rp.i2.title': '“हमारी renewal दर गिरी क्योंकि ग्राहक कहते हैं वे हमारे ईमेल नहीं समझते।”',
    'rp.i3.title': '“हमारा chatbot ग्राहकों को मदद के बजाय गुस्सा दिलाता है।”',

    'rp.k.situation': 'स्थिति',
    'rp.k.wrong': 'क्या गलत हुआ',
    'rp.k.helps': 'शिक्षा कैसे मदद करती है',
    'rp.k.do': 'हम क्या करते',
    'rp.k.result': 'परिणाम',
    'rp.k.howwe': 'OffBeat Service कैसे मदद करता है',

    'faq.eyebrow': 'मुफ्त में सीखिए',
    'faq.h1': 'बीमा के शब्द, आसान भाषा में',
    'faq.lead': 'बीमा दस्तावेज़ उलझे शब्दों से भरे हैं। यह पन्ना सबसे आम शब्दों को आसान, रोज़मर्रा की भाषा में समझाता है। मुफ्त। कोई sign-up नहीं।',
    'faq.search': 'कोई शब्द खोजें (जैसे premium, claim, NCB)…',
    'faq.empty': 'कोई शब्द आपकी खोज से मेल नहीं खाता।',

    'contact.eyebrow': 'संपर्क करें',
    'contact.h1': 'थोड़ी जानकारी दीजिए। बाकी हम संभाल लेंगे।',
    'contact.lead': 'WhatsApp पर संदेश भेजिए, फॉर्म भरिए, या ईमेल कीजिए। हम आपकी भाषा में जवाब देते हैं — आमतौर पर 2 घंटे में।',
    'contact.f.name': 'आपका नाम',
    'contact.f.phone': 'फ़ोन / WhatsApp',
    'contact.f.you': 'आप हैं',
    'contact.f.you.ind': 'व्यक्ति / परिवार',
    'contact.f.you.corp': 'बीमा कंपनी / व्यवसाय',
    'contact.f.need': 'मुख्य आवश्यकता',
    'contact.f.need.claim': 'Claim मार्गदर्शन — प्रक्रिया समझने में मदद',
    'contact.f.need.decode': 'पॉलिसी decode',
    'contact.f.need.compare': 'Plan की तुलना',
    'contact.f.need.aware': 'जागरूकता session',
    'contact.f.need.b2b': 'व्यवसाय के लिए कंटेंट सेवाएं',
    'contact.f.lang': 'पसंदीदा भाषा',
    'contact.f.msg': 'हमें बताइए क्या चाहिए',
    'contact.f.msg.ph': 'अपनी स्थिति के बारे में कुछ पंक्तियां — बाकी हम संभाल लेंगे।',
    'contact.f.note': 'आपकी अनुमति के बिना हम आपका विवरण कभी किसी से साझा नहीं करते।',
    'contact.f.submit': 'भेजें',
    'contact.success.h': 'धन्यवाद! हम कुछ ही घंटों में संपर्क करेंगे।',
    'contact.success.p': 'या अगर ज़रूरी है तो WhatsApp पर अभी बात कीजिए।',
    'contact.success.wa': 'WhatsApp खोलें',
    'contact.success.again': 'एक और संदेश भेजें',
    'contact.reach.h': 'सीधे पहुंचें',
    'contact.reach.hours': 'कार्यालय के घंटे',
    'contact.reach.hours.v': 'सोम — शनि · सुबह 10 से शाम 7 IST',
    'contact.reach.hours.s': 'रविवार को WhatsApp पर जवाब देते हैं, थोड़ा धीरे।',
    'contact.journey.title': 'पूरी WhatsApp customer journey',
    'contact.journey.lead': 'हर ग्राहक यह step-by-step यात्रा करता है — पहले संदेश से लेकर सेवा देने तक।',

    'j.1.title': 'पहला संपर्क',
    'j.1.body': 'ग्राहक OffBeat Service को Instagram, website, या किसी मित्र की referral से जानता है। WhatsApp पर तुरंत auto-greeting आती है।',
    'j.1.time': 'तुरंत',
    'j.2.title': 'ज़रूरत समझना',
    'j.2.body': 'हम 2 घंटों के अंदर जवाब देते हैं और 4 आसान सवाल पूछते हैं: बीमा का प्रकार, स्थिति, समय की कमी, और पसंदीदा भाषा।',
    'j.2.time': '2 घंटों के अंदर',
    'j.3.title': 'सेवा की सिफ़ारिश',
    'j.3.body': 'आपके जवाबों के आधार पर, हम सही सेवा, क्या देंगे, और कीमत बताते हैं। आप तय करते हैं कि आगे बढ़ना है या नहीं।',
    'j.3.time': 'उसी दिन',
    'j.4.title': 'भुगतान',
    'j.4.body': 'हम WhatsApp पर UPI payment link भेजते हैं (Razorpay / Google Pay / PhonePe)। आप भुगतान करते हैं; हम पुष्टि करते हैं।',
    'j.4.time': '5 मिनट',
    'j.5.title': 'दस्तावेज़ संग्रहण',
    'j.5.body': 'आप अपनी पॉलिसी, claim फॉर्म, बिल — जो भी हो — WhatsApp पर साझा करते हैं। हम सब कुछ सुरक्षित storage में रखते हैं।',
    'j.5.time': 'उसी दिन',
    'j.6.title': 'सेवा वितरण',
    'j.6.body': 'हम आपकी deliverable (सारांश, गाइड, तुलना, या call) तैयार करते हैं और WhatsApp पर समझाते हैं। साफ़, आसान, आपकी भाषा में।',
    'j.6.time': '24–48 घंटे',
    'j.7.title': 'अनुवर्ती',
    'j.7.body': 'वितरण के 48 घंटे बाद, हम जांचते हैं कि सब कुछ साफ़ है। संतुष्ट ग्राहकों को Google review या testimonial छोड़ने के लिए आमंत्रित करते हैं।',
    'j.7.time': '48 घंटे बाद',
    'j.8.title': 'दीर्घकालिक रिश्ता',
    'j.8.body': 'आपकी अनुमति से, हम उपयोगी reminders भेजते हैं — renewal दिनांक, मौसमी tips, नई शैक्षिक सामग्री। जब भी ज़रूरत हो, उपलब्ध।',
    'j.8.time': 'चालू',

    'footer.tagline': 'हम बीमा को समझना आसान बनाते हैं। व्यक्तियों के लिए स्वतंत्र शिक्षा। बीमा कंपनियों के लिए कंटेंट सेवाएं।',
    'footer.col.services': 'सेवाएं',
    'footer.col.company': 'कंपनी',
    'footer.col.reach': 'संपर्क',
    'footer.copyright': '© 2026 OffBeat Service. बीमा शिक्षा और जागरूकता।',
    'footer.privacy': 'गोपनीयता',
    'footer.terms': 'शर्तें',
    'footer.disclaimer': 'अस्वीकरण',
    'disclaimer.banner': 'OffBeat Service केवल बीमा शिक्षा प्रदान करता है। हम IRDAI-पंजीकृत नहीं हैं और बीमा product नहीं बेचते या सिफारिश नहीं करते। बीमा के निर्णयों के लिए licensed पेशेवर से सलाह लें।',

    'wa.greeting': 'नमस्ते 👋',
    'wa.sub': 'बीमा के बारे में कुछ भी पूछिए — हम आसान भाषा में समझाते हैं।',
    'wa.tooltip': 'चैट — EN · HI · MR',
    'wa.cta': 'WhatsApp खोलें',
    'wa.name': 'OffBeat Service',
    'wa.online': 'आमतौर पर मिनटों में जवाब',
  },

  mr: {
    'nav.about': 'आमच्याबद्दल',
    'nav.vision': 'विझन',
    'nav.services': 'सेवा',
    'nav.views': 'ग्राहकांचे मत',
    'nav.problems': 'खऱ्या समस्या',
    'nav.faqs': 'विमा FAQs',
    'nav.contact': 'संपर्क',
    'cta.talk': 'आमच्याशी बोला',

    'tag.foryou': 'तुमच्यासाठी',
    'tag.forinsurers': 'विमा कंपन्यांसाठी',
    'svc.tab.customers': 'तुमच्यासाठी — ग्राहक',
    'svc.tab.insurers': 'विमा कंपन्यांसाठी',
    'rp.tab.customers': 'ग्राहक',
    'rp.tab.insurers': 'विमा कंपन्या',
    'article.note': 'केवळ शैक्षणिक माहिती — आर्थिक किंवा विमा सल्ला नाही.',
    'article.cta': 'याबद्दल आम्हाला विचारा',

    'home.pill': 'आता English · हिंदी · मराठी मध्ये उपलब्ध',
    'home.hero.h1.a': 'विमा, पण',
    'home.hero.h1.b': 'सोप्या भाषेत',
    'home.hero.lead': 'आम्ही तुम्हाला तुमची पॉलिसी समजून घेण्यासाठी, claim साठी तयार होण्यासाठी, आणि बारीक अक्षरांचा खरा अर्थ शिकण्यासाठी मदत करतो. स्वतंत्र. विक्रीचा कोणताही दबाव नाही. प्रथम शिक्षण. English, Hindi आणि Marathi मध्ये उपलब्ध.',
    'home.cta.see': 'आम्ही कशी मदत करतो ते पहा',
    'home.trust.1': 'विमा शिक्षक, agents नाहीत',
    'home.trust.2': 'कमिशन नाही · फक्त तुमची फी',
    'home.trust.3': 'महाराष्ट्र-आधारित',
    'home.hero.card.label': 'तुमची पॉलिसी म्हणते',
    'home.hero.card.body': '“The Insured shall intimate the Insurer of any loss or damage within seven (7) days of occurrence, failing which the claim may be repudiated.”',
    'home.hero.card.meta': '32 पैकी पान 14 · Motor TP, खंड 4.2',
    'home.hero.plain.label': 'सोप्या भाषेत',
    'home.hero.plain.msg': 'एका आठवड्यात तुमच्या विमा कंपनीला सांगा. WhatsApp message देखील चालतो.',
    'home.hero.badge': 'शेकडो पॉलिसी समजावल्या',

    'home.what.eyebrow': 'आम्ही काय करतो',
    'home.what.title': 'एकाच समस्येचे दोन पैलू.',
    'home.what.lead': 'पॉलिसीधारकांसाठी, आम्ही विमा समजणे सोपे करतो. विमा कंपन्यांसाठी, आम्ही त्यांचा संवाद स्पष्ट करतो. एकच कौशल्य, दोन श्रोते.',
    'home.svc.compare.title': 'प्लानची तुलना',
    'home.svc.compare.body': 'कोणता प्लान तुमच्यासाठी योग्य आहे याची खात्री नाही? आम्ही वेगवेगळे plans कसे तुलना करतात ते समजावतो — काय कव्हर आहे, काय नाही, आणि तुमच्या परिस्थितीसाठी काय महत्त्वाचे आहे.',
    'home.svc.compare.more': 'हे कसे चालते',
    'home.svc.claim.title': 'क्लेम मार्गदर्शन',
    'home.svc.claim.body': 'Claim प्रक्रियेतून जात आहात? आम्ही प्रत्येक टप्पा सांगतो — कोणती कागदपत्रे हवीत, वेळेत किती लागेल, आणि विमा कंपनीशी कसे बोलावे. Motor, Health, Marine, Property.',
    'home.svc.claim.more': 'प्रक्रिया पहा',
    'home.svc.b2b.title': 'विमा कंपन्यांसाठी content सेवा',
    'home.svc.b2b.body': 'आम्ही विमा कंपन्यांच्या पॉलिसी कागदपत्रे, ईमेल, आणि customer journeys पुन्हा लिहितो — जेणेकरून त्यांचे ग्राहक खरोखर समजतील ते काय विकत घेत आहेत.',
    'home.svc.b2b.more': 'विमा कंपन्यांसाठी',

    'home.jargon.eyebrow': 'ग्राहकाच्या भाषेत',
    'home.jargon.title': '“Jargon-free” म्हणजे हेच.',
    'home.jargon.lead': 'खऱ्या पॉलिसींमधून घेतलेल्या तीन ओळी. समान अर्थ. तुमच्या वेळेचा वेगळा आदर.',
    'jargon.label.policy': 'पॉलिसी म्हणते',
    'jargon.label.plain': 'आम्ही म्हणतो',
    'jargon.1.policy': '“The Insured shall intimate the Insurer of any loss or damage within seven (7) days of occurrence, failing which the claim may be repudiated.”',
    'jargon.1.plain': 'एका आठवड्यात तुमच्या विमा कंपनीला सांगा. WhatsApp message देखील चालतो.',
    'jargon.2.policy': '“Sub-limits and co-payment shall apply on the sum insured for room rent, ICU charges, and ailment-specific procedures as specified in the policy schedule.”',
    'jargon.2.plain': 'तुमच्या hospital cover वर काही गोष्टींवर मर्यादा आहेत — जसे खोलीचे भाडे आणि विशेष उपचार. आम्ही ते सर्व तुमच्या सारांशाच्या पहिल्या पानावर स्पष्टपणे लिहितो.',
    'jargon.3.policy': '“The grievance redressal mechanism may be invoked in accordance with the IRDAI regulations notified from time to time.”',
    'jargon.3.plain': 'जर तुमचा claim नाकारला किंवा उशीर झाला, तर तक्रार दाखल करण्याची योग्य प्रक्रिया आहे. आम्ही तुम्हाला प्रत्येक टप्पा सांगतो.',

    'home.how.eyebrow': 'हे कसे चालते',
    'home.how.title': 'गोंधळात टाकणारे forms नाहीत. फक्त चार सोपे टप्पे.',
    'how.1.title': 'तुम्ही आम्हाला message करा.',
    'how.1.body': 'WhatsApp, call, किंवा या website वरील form. आम्हाला सांगा तुम्ही कोणती भाषा पसंत करता. इतकेच पुरेसे आहे.',
    'how.2.title': 'आम्ही तुमची कागदपत्रे वाचतो.',
    'how.2.body': 'तुमची पॉलिसी, claim कागदपत्रे, किंवा hospital bill — जे काही असेल — पाठवा. आम्ही वाचतो आणि गुंतागुंतीचे भाग सोप्या भाषेत भाषांतर करतो.',
    'how.3.title': 'आम्ही तुम्हाला मार्गदर्शन करतो.',
    'how.3.body': 'Call किंवा chat वर, आम्ही तुमचे पर्याय समजावतो, कागदपत्रे तयार करण्यात मदत करतो, आणि प्रत्येक टप्प्यात काय अपेक्षा करायची ते सांगतो.',
    'how.4.title': 'समाधानी झाल्यावरच तुम्ही पैसे द्या.',
    'how.4.body': 'आम्ही तुमचा सारांश, मार्गदर्शक, किंवा तुलना दिल्यानंतर — मग invoice पाठवतो. आधी कोणतेही पेमेंट नाही. कोणतेही आश्चर्य नाही.',

    'home.cta.title': 'तुमचा विमा समजण्यासाठी तयार आहात?',
    'home.cta.sub': '20 मिनिटांचा call. English, Hindi किंवा Marathi मध्ये. पहिला विनामूल्य.',
    'home.cta.btn': 'Call book करा',
    'home.testimonial': '“मी माझ्या आईच्या hospital claim बद्दल गोंधळलेला होतो. Offbeat ने मला Marathi मध्ये प्रत्येक टप्पा समजावला — कोणती कागदपत्रे हवीत, वेळ काय आहे, आणि विमा कंपनीला काय सांगायचे. मी तयार आणि आत्मविश्वासी वाटू लागलो.”',
    'home.testimonial.name': 'आनंद के.',
    'home.testimonial.role': 'पुणे · Health claim मार्गदर्शन',

    'about.eyebrow': 'आमच्याबद्दल',
    'about.h1': 'आम्ही विमा समजणे सोपे करतो. हेच पूर्ण काम आहे.',
    'about.p1': 'OffBeat Service हे पुणे, महाराष्ट्र मध्ये असलेले एक छोटे, स्वतंत्र platform आहे. आम्ही सुरुवात केली कारण आम्हाला एक साधी समस्या दिसली: विमा कागदपत्रे अशा भाषेत लिहिली जातात जी बहुतेक लोकांना समजत नाही. पॉलिसीच्या अटी गोंधळात टाकणाऱ्या आहेत. Claim प्रक्रिया तणावपूर्ण आहे. आणि कोणीही सोप्या शब्दात समजावत नाही.',
    'about.p2': 'आम्ही general insurance industry मध्ये वर्षांच्या अनुभवातून आलो आहोत. आम्ही पाहिले की ग्राहक गुंतागुंतीचे शब्द आणि लांब कागदपत्रे यांच्यात कसे संघर्ष करतात. आम्ही ठरवले की हे सुधारू — विमा विकून नाही, तर लोकांना समजण्यात मदत करून.',
    'about.values': 'आमची मूल्ये',
    'about.v1.title': 'आम्ही विमा विकत नाही.',
    'about.v1.body': 'आम्ही agents नाही. आम्ही brokers नाही. आम्ही कोणत्याही विमा कंपनीकडून कमिशन घेत नाही. तुम्ही आमच्या वेळेसाठी एक छोटी फी देता, आणि आमचे एकच काम तुम्हाला समजायला मदत करणे आहे. म्हणजे आम्ही नेहमी तुमच्या बाजूने असतो.',
    'about.v2.title': 'आम्ही तुमची भाषा बोलतो.',
    'about.v2.body': 'English, Hindi, Marathi — आणि अजून एक भाषा ज्यावर आम्ही रोज मेहनत करतो: सोपी. आम्ही गुंतागुंतीची विमा कागदपत्रे घेतो आणि रोजच्या शब्दांत समजावतो जे कोणालाही समजू शकेल.',
    'about.v3.title': 'आम्ही नंतर गायब होत नाही.',
    'about.v3.body': 'Renewal ची वेळ? Hospital भेट? विमा कंपनीचा गोंधळात टाकणारा ईमेल? आम्ही पोहोचण्यायोग्य राहतो. कधीही WhatsApp message पाठवा. आम्ही दीर्घकाळासाठी आहोत, फक्त एका व्यवहारासाठी नाही.',
    'about.stat.1.n': 'शेकडो',
    'about.stat.1.l': 'पॉलिसी सोप्या भाषेत समजावल्या',
    'about.stat.2.n': '94%',
    'about.stat.2.l': 'ग्राहक म्हणाले ते अधिक तयार वाटले',
    'about.stat.3.n': '₹0',
    'about.stat.3.l': 'कमिशन कोणत्याही विमा कंपनीकडून — कधीही नाही',
    'about.stat.4.n': '3',
    'about.stat.4.l': 'भाषा: English, Hindi, आणि Marathi',
    'about.founder.q': '“आम्हाला विमा भाषा मानवी बनवायची आहे. आम्हाला पारदर्शकता default असावी असे वाटते — मागावी लागणारी सुविधा नाही.”',
    'about.founder.name': 'संस्थापक',
    'about.founder.role': 'OffBeat Service',

    'vision.eyebrow': 'आमचे विझन',
    'vision.h1': 'एक जग जिथे प्रत्येकाला त्याचा विमा समजतो.',
    'vision.problem.title': 'आम्हाला दिसणारी समस्या',
    'vision.problem.p1': 'भारतातील बहुतेक लोकांकडे विमा आहे, पण फार कमी लोकांना समजते की त्यांनी काय विकत घेतले आहे. त्यांना माहित नाही काय कव्हर आहे. त्यांना माहित नाही काय excluded आहे. आणि जेव्हा काही चुकीचे होते, ते असहाय वाटतात.',
    'vision.problem.p2': 'दुसऱ्या बाजूला, विमा कंपन्या स्पष्ट संवाद साधण्यासाठी झगडतात. त्यांची पॉलिसी कागदपत्रे कायदेशीर भाषेने भरलेली आहेत. त्यांचे ईमेल ग्राहकांना गोंधळात टाकतात. त्यांची claim प्रक्रिया विश्वासाऐवजी निराशा निर्माण करते.',
    'vision.build.title': 'आम्ही काय बांधू इच्छितो',
    'vision.build.intro': 'आम्ही असे platform बांधू इच्छितो जिथे:',
    'vision.build.b1': 'प्रत्येक व्यक्ती त्याची विमा पॉलिसी वाचू शकेल आणि त्याचा अर्थ समजू शकेल',
    'vision.build.b2': 'प्रत्येक कुटुंबाला माहित असेल claim करताना काय करायचे',
    'vision.build.b3': 'प्रत्येक विमा कंपनी त्यांच्या ग्राहकांशी स्पष्ट, सोप्या भाषेत बोलू शकेल',
    'vision.build.b4': 'विमा जागरूकता त्या भाषेत उपलब्ध असेल जी लोक खरोखर बोलतात — फक्त English नाही',
    'vision.mission.label': 'आमचे मिशन',
    'vision.mission': 'आम्हाला विमा भाषा सोपी आणि प्रामाणिक करायची आहे. आम्हाला पारदर्शकता default असावी असे वाटते — मागावी लागणारी सुविधा नाही. आमचा विश्वास आहे की जेव्हा लोकांना त्यांचा विमा समजतो, तेव्हा ते चांगले निर्णय घेतात, कमी तणाव अनुभवतात, आणि त्यांना हवी असलेली सुरक्षा मिळते.',
    'vision.future.title': 'आम्ही कुठे जात आहोत',
    'vision.future.p1': 'आज आम्ही व्यक्तींना त्यांच्या पॉलिसी समजण्यात आणि claim प्रक्रियेत मार्गदर्शन देतो. आम्ही विमा कंपन्यांना त्यांची कागदपत्रे सोप्या भाषेत पुन्हा लिहिण्यात देखील मदत करतो.',
    'vision.future.p2': 'भविष्यात, आम्ही Hindi आणि Marathi मध्ये मोफत शैक्षणिक सामग्री तयार करण्याची योजना आहे जेणेकरून विमा जागरूकता प्रत्येकापर्यंत पोहोचेल — फक्त English वाचणाऱ्यांपर्यंत नाही. आम्हाला वाटते विमा साक्षरता हा अधिकार आहे, विशेषाधिकार नाही.',

    'services.eyebrow': 'आम्ही काय देतो',
    'services.h1': 'खऱ्या विमा समस्यांसाठी सोपी मदत.',
    'services.lead': 'तुम्ही तुमची पॉलिसी समजून घेण्याचा प्रयत्न करणारी व्यक्ती असाल, किंवा तुमच्या ग्राहकांपर्यंत चांगले पोहोचण्याचा प्रयत्न करणारी विमा कंपनी — आम्ही मदत करू शकतो.',
    'services.b2c.title': 'व्यक्ती आणि कुटुंबांसाठी',
    'services.b2c.intro': 'आम्ही सामान्य लोकांना विमा समजण्यात मदत करतो. आम्ही पॉलिसी विकत नाही. आम्ही कोणत्याही विमा कंपनीसाठी काम करत नाही. आम्ही तुमच्यासाठी काम करतो.',
    'svc.claim.h': 'क्लेम मार्गदर्शन',
    'svc.claim.what': 'Claim मधून जाणे तणावपूर्ण आहे. आम्ही संपूर्ण प्रक्रिया सुरुवातीपासून शेवटपर्यंत समजायला मदत करतो.',
    'svc.claim.b1': 'Claim प्रक्रिया प्रत्येक टप्पा समजावतो — काय होते, कोणत्या क्रमाने, आणि किती वेळ लागतो',
    'svc.claim.b2': 'सांगतो कोणती कागदपत्रे हवीत आणि कशी तयार करायची',
    'svc.claim.b3': 'दाखवतो विमा कंपनीला ईमेल आणि पत्रे कशी लिहावी',
    'svc.claim.b4': 'समजावतो claim नाकारल्यास काय करावे — तुमचे अधिकार आणि पुढचे टप्पे',
    'svc.claim.b5': 'Motor, Health, Marine, आणि Property claims साठी उपलब्ध',
    'svc.decode.h': 'पॉलिसी डिकोड',
    'svc.decode.what': 'विमा पॉलिसी लांब आणि गोंधळात टाकणाऱ्या असतात. आम्ही तुमची ओळीने ओळ वाचतो आणि एक छोटा, स्पष्ट सारांश देतो.',
    'svc.decode.b1': 'तुमचे संपूर्ण पॉलिसी कागदपत्र वाचतो',
    'svc.decode.b2': '1-पानाचा सारांश सोप्या भाषेत — काय कव्हर आहे, काय नाही, waiting periods, मर्यादा, आणि महत्त्वाच्या अटी',
    'svc.decode.b3': 'तुमच्या परिस्थितीसाठी सर्वात महत्त्वाचे भाग ठळक करतो',
    'svc.decode.b4': 'PDF म्हणून दिले जाते जे तुम्ही कधीही पाहू शकता',
    'svc.compare.h': 'प्लानची तुलना',
    'svc.compare.what': 'विमा विकत घेत आहात पण कोणता plan तुमच्यासाठी योग्य आहे ते ठरवू शकत नाही? आम्ही मदत करतो.',
    'svc.compare.b1': 'तुमच्या गरजांच्या आधारे वेगवेगळ्या कंपन्यांच्या 3–5 plans ची तुलना',
    'svc.compare.b2': 'स्पष्ट comparison table: coverage, exclusions, premium, आणि महत्त्वाचे फरक',
    'svc.compare.b3': 'प्रत्येक पर्यायाचे फायदे-तोटे सोप्या भाषेत',
    'svc.compare.b4': 'निर्णय घेण्यापूर्वी कोणते प्रश्न विचारायचे ते समजावतो',
    'svc.aware.h': 'विमा जागरूकता session',
    'svc.aware.what': '30-मिनिटांचा एकास-एक call जिथे आम्ही तुमच्या विमा प्रश्नांना सोप्या भाषेत उत्तर देतो.',
    'svc.aware.b1': 'विमा मूलभूत समजावतो — health, motor, term life, किंवा कोणताही प्रकार',
    'svc.aware.b2': 'तुमच्या पॉलिसी किंवा परिस्थितीच्या विशिष्ट प्रश्नांना उत्तर देतो',
    'svc.aware.b3': 'विकत घेण्यापूर्वी किंवा renew करण्यापूर्वी काय तपासावे यासाठी tips',
    'svc.aware.b4': 'Call नंतर WhatsApp वर सारांश notes पाठवतो',

    'svc.label.format': 'स्वरूप',
    'svc.label.price': 'किंमत',
    'svc.label.time': 'वेळ',
    'svc.label.for': 'कोणासाठी',

    'svc.cover.title': 'आम्ही काय कव्हर करतो',
    'svc.cover.motor': 'Motor',
    'svc.cover.motor.sub': 'खाजगी + व्यावसायिक',
    'svc.cover.health': 'Health',
    'svc.cover.health.sub': 'वैयक्तिक + family floater',
    'svc.cover.property': 'Property',
    'svc.cover.property.sub': 'घर, दुकान, आग',
    'svc.cover.travel': 'Travel + इतर',
    'svc.cover.travel.sub': 'Marine, personal accident',
    'svc.note': 'आम्ही फक्त शिक्षण आणि मार्गदर्शन देतो. आम्ही विमा विकत नाही, तुमच्या वतीने claims settle करत नाही, किंवा तुमचे agent म्हणून काम करत नाही. पॉलिसी विकत घेण्यासाठी, कृपया licensed विमा agent शी संपर्क साधा किंवा थेट विमा कंपनीला भेट द्या.',

    'services.b2b.title': 'विमा कंपन्यांसाठी',
    'services.b2b.intro': 'आम्ही विमा कंपन्यांना चांगला संवाद साधण्यात मदत करतो. आम्ही तुमची कागदपत्रे, ईमेल, आणि customer journeys पुन्हा लिहितो जेणेकरून तुमचे ग्राहक तुमचा product खरोखर समजतील.',
    'svc.content.h': 'विमासाठी content लेखन',
    'svc.content.what': 'आम्ही विमा कंपन्या आणि finance brands साठी स्पष्ट, सोपा content लिहितो.',
    'svc.content.b1': 'Social media posts, blog articles, आणि ईमेल sequences',
    'svc.content.b2': 'पॉलिसी explainers आणि product one-pagers सोप्या भाषेत',
    'svc.content.b3': 'English, Hindi, आणि Marathi मध्ये content',
    'svc.content.b4': 'सर्व साहित्यात एकसारखा brand voice',
    'svc.cx.h': 'Customer journey audit',
    'svc.cx.what': 'आम्ही तुमच्या ग्राहकाच्या संपूर्ण अनुभवाचा map तयार करतो — पॉलिसी विकत घेण्यापासून claim file करण्यापर्यंत — आणि संवादाच्या त्रुटी सुधारतो.',
    'svc.cx.b1': 'संपूर्ण customer lifecycle map: onboarding, renewal, claim, complaint',
    'svc.cx.b2': 'प्रत्येक touchpoint चे audit: ईमेल, SMS, app screens, IVR scripts, chatbot',
    'svc.cx.b3': 'सर्व customer-facing संवाद सोप्या भाषेत पुन्हा लिहिणे',
    'svc.cx.b4': 'गरज असल्यास Hindi आणि Marathi भाषांतर',

    'svc.sample.title': 'आधी आमचे काम पहा. एक पॉलिसी कागदपत्र पाठवा.',
    'svc.sample.body': 'कोणताही एक पॉलिसी कागदपत्र पाठवा. आम्ही 5-पानांचा rewrite परत पाठवू जो आधी आणि नंतरचा फरक दाखवेल. कोणतेही शुल्क नाही. कोणतेही बंधन नाही.',
    'svc.sample.cta': 'मोफत audit साठी पॉलिसी पाठवा',

    'views.eyebrow': 'आमचे ग्राहक काय म्हणतात',
    'views.h1': 'खरे लोक. खरे अनुभव.',
    'views.lead': 'इथे आमचे ग्राहक आमच्यासोबत काम करण्याबद्दल काय म्हणत आहेत. खाली, तुम्हाला विमा आणि finance वर आमच्या नवीनतम शैक्षणिक posts देखील मिळतील.',
    'views.t1.body': '“मी माझ्या आईच्या hospital claim बद्दल तीन महिने गोंधळलेला होतो. Offbeat ने मला Marathi मध्ये प्रत्येक टप्पा समजावला — कोणती कागदपत्रे हवीत, वेळ कसा होता, आणि विमा कंपनीला काय सांगायचे. पहिल्यांदाच, मी तयार आणि आत्मविश्वासी वाटू लागलो.”',
    'views.t1.name': 'आनंद के.',
    'views.t1.city': 'पुणे',
    'views.t2.body': '“माझ्या agent ने आम्हाला health plan विकले exclusions न समजावता. Offbeat ने आमची पूर्ण पॉलिसी वाचली आणि दाखवले काय cover नव्हते — ते पान 11 वर होते. आता मला समजते plan निवडण्यापूर्वी कोणते प्रश्न विचारायचे.”',
    'views.t2.name': 'प्रिया डी.',
    'views.t2.city': 'औरंगाबाद',
    'views.t3.body': '“मी नेहमी माझा car insurance पॉलिसी न वाचता renew करत होतो. Offbeat ने 20 मिनिटांत WhatsApp वर पूर्ण गोष्ट decode केली. कळले मी अशा गोष्टींसाठी पैसे देत होतो ज्यांची गरज नव्हती.”',
    'views.t3.name': 'रोहन एम.',
    'views.t3.city': 'मुंबई',
    'views.t4.body': '“आम्ही एक विमा startup आहोत. Offbeat ने आमचा संपूर्ण पॉलिसी welcome email English आणि Hindi मध्ये पुन्हा लिहिला. दोन महिन्यांत ‘confusing emails\' च्या तक्रारी अर्ध्या झाल्या.”',
    'views.t4.name': 'विमा startup team',
    'views.t4.city': 'मुंबई',

    'blog.title': 'Blog वरील नवीनतम',
    'blog.1.title': '5 गोष्टी ज्या तुमचा Health Insurance Cover करत नाही',
    'blog.1.body': 'Health insurance पॉलिसींमधील सामान्य exclusions ची साधी यादी जी बहुतेकांना उशीर होईपर्यंत कळत नाही.',
    'blog.2.title': 'राजीनाम्यावर employer चा health insurance संपतो. मग काय?',
    'blog.2.body': 'जेव्हा तुम्ही नोकरी सोडता तेव्हा तुमच्या group cover चे काय होते, आणि शेवटच्या कार्य दिवसाआधी काय करावे.',
    'blog.3.title': 'Claim नाकारला? घाबरण्याआधी 3 गोष्टी करा',
    'blog.3.body': 'ज्यांचा विमा claim नाकारला आहे त्यांच्यासाठी step-by-step मार्गदर्शक.',
    'blog.4.title': 'Cashless म्हणजे मोफत नाही: तुम्ही अजूनही काय पैसे देता',
    'blog.4.body': 'अनेकांना वाटते cashless म्हणजे शून्य खर्च. ही post deductibles, co-pay, आणि sub-limits समजावते.',
    'blog.5.title': 'प्रत्येक कुटुंबाला हवी एक-पानाची विमा checklist',
    'blog.5.body': 'Downloadable checklist: कोणती कागदपत्रे तयार ठेवावी, पॉलिसीत काय तपासावे, आणि आपत्कालीन परिस्थितीत काय करावे.',
    'blog.read': 'लेख वाचा',

    'rp.eyebrow': 'खऱ्या समस्या, सोपी उत्तरे',
    'rp.h1': 'या कथा ओळखीच्या वाटतात? आम्ही मदत करू शकतो.',
    'rp.lead': 'विमा समस्या प्रत्येकाला होतात — व्यक्ती आणि कंपन्या दोघांनाही. इथे काही खऱ्या परिस्थिती आहेत (नावे बदलली आहेत) आणि विमा अधिक चांगले समजल्याने कशी मदत होते.',
    'rp.customers.title': 'ग्राहकांना भेडसावणाऱ्या समस्या',
    'rp.insurers.title': 'विमा कंपन्यांना भेडसावणाऱ्या समस्या',

    'rp.c1.title': '“माझा health claim नाकारला आणि कोणी सांगितले नाही का.”',
    'rp.c2.title': '“मी comprehensive car insurance साठी पैसे दिले पण त्यांनी 40% कापले.”',
    'rp.c3.title': '“माझ्या वडिलांचे निधन झाले आणि आम्हाला त्यांचा life insurance कसा claim करायचा माहित नाही.”',
    'rp.i1.title': '“आमचे ग्राहक पॉलिसी कागदपत्र वाचत नाहीत. मग तक्रार करतात.”',
    'rp.i2.title': '“आमचा renewal rate कमी झाला कारण ग्राहक म्हणतात त्यांना आमचे ईमेल समजत नाहीत.”',
    'rp.i3.title': '“आमचा chatbot ग्राहकांना मदत करण्याऐवजी अधिक रागवतो.”',

    'rp.k.situation': 'परिस्थिती',
    'rp.k.wrong': 'काय चुकले',
    'rp.k.helps': 'शिक्षण कशी मदत करते',
    'rp.k.do': 'आम्ही काय केले असते',
    'rp.k.result': 'परिणाम',
    'rp.k.howwe': 'OffBeat Service कशी मदत करते',

    'faq.eyebrow': 'मोफत शिका',
    'faq.h1': 'विमा शब्द, सोप्या भाषेत',
    'faq.lead': 'विमा कागदपत्रे गोंधळात टाकणाऱ्या शब्दांनी भरलेली आहेत. हे पान सर्वात सामान्य संज्ञा सोप्या, रोजच्या भाषेत समजावते. मोफत. कोणताही sign-up नाही.',
    'faq.search': 'एखादी संज्ञा शोधा (उदा. premium, claim, NCB)…',
    'faq.empty': 'कोणतीही संज्ञा तुमच्या शोधाशी जुळत नाही.',

    'contact.eyebrow': 'संपर्क साधा',
    'contact.h1': 'थोडे सांगा. बाकी आम्ही पाहू.',
    'contact.lead': 'WhatsApp message पाठवा, form भरा, किंवा ईमेल करा. आम्ही तुमच्या भाषेत उत्तर देतो — सहसा 2 तासांत.',
    'contact.f.name': 'तुमचे नाव',
    'contact.f.phone': 'फोन / WhatsApp',
    'contact.f.you': 'तुम्ही आहात',
    'contact.f.you.ind': 'व्यक्ती / कुटुंब',
    'contact.f.you.corp': 'विमा कंपनी / व्यवसाय',
    'contact.f.need': 'मुख्य गरज',
    'contact.f.need.claim': 'Claim मार्गदर्शन — प्रक्रिया समजायला मदत',
    'contact.f.need.decode': 'पॉलिसी decode',
    'contact.f.need.compare': 'Plan तुलना',
    'contact.f.need.aware': 'जागरूकता session',
    'contact.f.need.b2b': 'व्यवसायासाठी content सेवा',
    'contact.f.lang': 'पसंतीची भाषा',
    'contact.f.msg': 'आम्हाला सांगा काय हवे',
    'contact.f.msg.ph': 'तुमच्या परिस्थितीबद्दल काही ओळी — बाकी आम्ही पाहू.',
    'contact.f.note': 'तुमच्या परवानगीशिवाय आम्ही तुमचे तपशील कधीही कोणाशीही शेअर करत नाही.',
    'contact.f.submit': 'पाठवा',
    'contact.success.h': 'धन्यवाद! आम्ही काही तासांत संपर्क साधू.',
    'contact.success.p': 'किंवा तातडीचे असल्यास WhatsApp वर आत्ता बोला.',
    'contact.success.wa': 'WhatsApp उघडा',
    'contact.success.again': 'आणखी एक message पाठवा',
    'contact.reach.h': 'थेट संपर्क साधा',
    'contact.reach.hours': 'कार्यालयाचे तास',
    'contact.reach.hours.v': 'सोम — शनि · सकाळी 10 ते संध्या 7 IST',
    'contact.reach.hours.s': 'रविवारी WhatsApp वर उत्तर देतो, थोडे हळू.',
    'contact.journey.title': 'संपूर्ण WhatsApp customer journey',
    'contact.journey.lead': 'प्रत्येक ग्राहक हा step-by-step प्रवास करतो — पहिल्या संदेशापासून सेवा देण्यापर्यंत.',

    'j.1.title': 'पहिला संपर्क',
    'j.1.body': 'ग्राहक OffBeat Service ला Instagram, website, किंवा मित्राच्या referral मधून शोधतो. WhatsApp वर तत्काळ auto-greeting मिळते.',
    'j.1.time': 'तत्काळ',
    'j.2.title': 'गरज समजून घेणे',
    'j.2.body': 'आम्ही 2 तासांत उत्तर देतो आणि 4 सोपे प्रश्न विचारतो: विम्याचा प्रकार, परिस्थिती, तातडी, आणि पसंतीची भाषा.',
    'j.2.time': '2 तासांत',
    'j.3.title': 'सेवेची शिफारस',
    'j.3.body': 'तुमच्या उत्तरांच्या आधारे, आम्ही योग्य सेवा, काय देणार, आणि किती किंमत ते सांगतो. तुम्ही ठरवा पुढे जायचे का.',
    'j.3.time': 'त्याच दिवशी',
    'j.4.title': 'पेमेंट',
    'j.4.body': 'आम्ही WhatsApp वर UPI payment link पाठवतो (Razorpay / Google Pay / PhonePe). तुम्ही पैसे देता; आम्ही पुष्टी करतो.',
    'j.4.time': '5 मिनिटे',
    'j.5.title': 'कागदपत्रे संकलन',
    'j.5.body': 'तुम्ही तुमची पॉलिसी, claim form, बिले — जे काही असेल — WhatsApp वर शेअर करता. आम्ही सर्व सुरक्षित storage मध्ये ठेवतो.',
    'j.5.time': 'त्याच दिवशी',
    'j.6.title': 'सेवा वितरण',
    'j.6.body': 'आम्ही तुमची deliverable (सारांश, मार्गदर्शक, तुलना, किंवा call) तयार करतो आणि WhatsApp वर समजावतो. स्पष्ट, सोपे, तुमच्या भाषेत.',
    'j.6.time': '24–48 तास',
    'j.7.title': 'पाठपुरावा',
    'j.7.body': 'वितरणानंतर 48 तासांनी, सर्व काही स्पष्ट आहे का तपासतो. समाधानी ग्राहकांना Google review किंवा testimonial देण्यास आमंत्रित करतो.',
    'j.7.time': '48 तासांनी',
    'j.8.title': 'दीर्घकालीन नाते',
    'j.8.body': 'तुमच्या परवानगीने, आम्ही उपयुक्त reminders पाठवतो — renewal तारखा, हंगामी tips, नवीन शैक्षणिक content. जेव्हा गरज पडेल तेव्हा उपलब्ध.',
    'j.8.time': 'सुरू',

    'footer.tagline': 'आम्ही विमा समजणे सोपे करतो. व्यक्तींसाठी स्वतंत्र शिक्षण. विमा कंपन्यांसाठी content सेवा.',
    'footer.col.services': 'सेवा',
    'footer.col.company': 'कंपनी',
    'footer.col.reach': 'संपर्क',
    'footer.copyright': '© 2026 OffBeat Service. विमा शिक्षण आणि जागरूकता.',
    'footer.privacy': 'गोपनीयता',
    'footer.terms': 'अटी',
    'footer.disclaimer': 'अस्वीकरण',
    'disclaimer.banner': 'OffBeat Service फक्त विमा शिक्षण देते. आम्ही IRDAI-नोंदणीकृत नाही आणि विमा products विकत किंवा शिफारस करत नाही. विमा निर्णयांसाठी licensed व्यावसायिकाशी सल्ला घ्या.',

    'wa.greeting': 'नमस्कार 👋',
    'wa.sub': 'विम्याबद्दल काहीही विचारा — आम्ही सोप्या भाषेत समजावतो.',
    'wa.tooltip': 'चॅट — EN · HI · MR',
    'wa.cta': 'WhatsApp उघडा',
    'wa.name': 'OffBeat Service',
    'wa.online': 'सहसा मिनिटांत उत्तर',
  },
};

/* ---------- Blog articles (opened in a popup modal) ------------------- */
/* Full educational reads. English for now — titles/teasers are translated
   via I18N; article bodies show in English for all languages.            */
const ARTICLES = {
  '1': {
    tag: 'Health',
    title: '5 Things Your Health Insurance Does NOT Cover',
    meta: '6 min read · Health insurance',
    body: `
      <p>Most people buy health insurance and assume it covers everything. It does not. Knowing the gaps <em>before</em> you are in a hospital bed is what saves families from nasty surprises. Here are five common exclusions, in plain language.</p>
      <h4>1. The waiting period for pre-existing diseases</h4>
      <p>If you already had diabetes, blood pressure, thyroid or any chronic condition when you bought the policy, most plans will not cover treatment for it for the first 2–4 years. Always check this number in your policy schedule.</p>
      <h4>2. Anything in the first 30 days</h4>
      <p>Except accidents, almost nothing is covered in the first 30 days of a brand-new policy. This is the "initial waiting period". Buying cover the week before a planned surgery rarely works.</p>
      <h4>3. Room-rent above your sub-limit</h4>
      <p>Many policies cap room rent (say ₹5,000/day). Pick a ₹8,000 room and you do not just pay the extra ₹3,000 — the whole bill can be scaled down proportionately. This single clause causes a huge number of "why did they cut my claim?" complaints.</p>
      <h4>4. Consumables and non-medical items</h4>
      <p>Gloves, syringes, administrative charges, and dozens of small "non-payable" items are often excluded unless you have a consumables add-on.</p>
      <h4>5. Lifestyle and cosmetic treatment</h4>
      <p>Cosmetic surgery, most dental and vision care, and treatment for self-inflicted harm or substance abuse are standard exclusions.</p>
      <p><strong>What to do:</strong> ask us for a Policy Decode. We read your document and put every exclusion, waiting period and sub-limit on one clear page — so there are no surprises later.</p>`
  },
  '2': {
    tag: 'Career',
    title: 'Your Employer Health Insurance Ends When You Resign. Then What?',
    meta: '5 min read · Group cover',
    body: `
      <p>Group health cover from your employer is real and useful — but it usually stops the day you leave. If you have no personal policy, you and your family are uninsured from day one of your notice period ending.</p>
      <h4>Why this matters</h4>
      <p>If you wait until after you resign to buy a personal policy, you start all the waiting periods again. Any condition you developed while employed may now be a "pre-existing disease" with a 2–4 year wait.</p>
      <h4>Do this before your last working day</h4>
      <ul>
        <li>Buy a personal health policy <em>while still employed and healthy</em>, so waiting periods are already ticking.</li>
        <li>Ask HR whether your group plan can be <strong>ported</strong> to an individual plan with the same insurer — sometimes waiting-period credit carries over.</li>
        <li>Note your current sum insured and any claims made this year.</li>
      </ul>
      <p><strong>What to do:</strong> a 30-minute awareness session with us covers exactly what to buy, how much cover, and how to avoid restarting your waiting periods.</p>`
  },
  '3': {
    tag: 'Claims',
    title: 'Claim Rejected? Here Are 3 Things to Do Before You Panic',
    meta: '7 min read · Claims',
    body: `
      <p>A rejected claim is not the end of the road. Insurers reject for specific, written reasons — and you have a clear, legal process to push back. Do these three things first.</p>
      <h4>1. Read the exact reason (not the summary)</h4>
      <p>Ask for the repudiation letter in writing. It must quote the specific clause used to reject. Nine times out of ten the reason is a waiting period, a documentation gap, or a sub-limit — all of which can be addressed.</p>
      <h4>2. File a written grievance with the insurer</h4>
      <p>Every insurer has a Grievance Redressal Officer (GRO). Submit a calm, factual complaint with your policy number, claim number and supporting documents. They are bound to respond within a fixed timeline.</p>
      <h4>3. Escalate to the Insurance Ombudsman</h4>
      <p>If the insurer does not resolve it within 30 days (or you are not satisfied), you can approach the Insurance Ombudsman — a free, independent body. No lawyer needed.</p>
      <p><strong>What to do:</strong> with Claim Guidance we read your rejection, tell you whether it is worth contesting, and draft the exact emails and complaint letters for you — in your language.</p>`
  },
  '4': {
    tag: 'Health',
    title: 'Cashless Does NOT Mean Free: What You Still Pay',
    meta: '5 min read · Health insurance',
    body: `
      <p>"Cashless" only means you do not pay the hospital upfront — the insurer settles directly with a network hospital. It does <strong>not</strong> mean the treatment costs you nothing. Here is what still comes out of your pocket.</p>
      <h4>Deductible</h4>
      <p>A fixed amount you pay before the insurer pays anything. If your deductible is ₹10,000, the first ₹10,000 of every claim is yours.</p>
      <h4>Co-payment</h4>
      <p>A percentage of every bill you share. A 20% co-pay on a ₹2 lakh bill means ₹40,000 is yours — even in a cashless claim.</p>
      <h4>Sub-limits & non-payables</h4>
      <p>Room-rent caps, disease-wise limits, and dozens of "non-medical" items (gloves, admin fees) are deducted at settlement.</p>
      <p><strong>What to do:</strong> before admission, ask the hospital insurance desk for an estimate and check your policy's co-pay and room limit. We can decode these for you in minutes on WhatsApp.</p>`
  },
  '5': {
    tag: 'Free PDF',
    title: 'The One-Page Insurance Checklist Every Family Needs',
    meta: '4 min read · Free resource',
    body: `
      <p>If something happened to you tomorrow, would your family know which policies exist, where the documents are, and who to call? Most do not. This one-page checklist fixes that in an evening.</p>
      <h4>Keep these ready</h4>
      <ul>
        <li>List of every policy: insurer, policy number, type, sum insured, renewal date.</li>
        <li>Who the <strong>nominee</strong> is on each policy — and confirm it is current.</li>
        <li>Soft copies of all policy documents in one shared folder.</li>
        <li>The insurer's claim helpline and your agent's number.</li>
        <li>For health: your network-hospital list and any co-pay / room-rent limits.</li>
      </ul>
      <h4>Check once a year</h4>
      <p>At renewal, confirm nominee details, update phone numbers, and re-check whether your cover is still enough for today's medical costs.</p>
      <p><strong>What to do:</strong> message us on WhatsApp and we will send the editable one-page checklist free — no sign-up.</p>`
  }
};

/* ---------- Apply translations ---------------------------------------- */
function applyLanguage(lang) {
  if (!I18N[lang]) lang = 'en';
  document.documentElement.lang = lang;
  document.documentElement.dataset.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const val = I18N[lang]?.[key];
    if (val) el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.dataset.i18nPh;
    const val = I18N[lang]?.[key];
    if (val) el.setAttribute('placeholder', val);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.dataset.i18nAria;
    const val = I18N[lang]?.[key];
    if (val) el.setAttribute('aria-label', val);
  });

  // Update language badges visual state
  document.querySelectorAll('.lang-badge .l').forEach(l =>
    l.classList.toggle('active', l.dataset.lang === lang));
  document.querySelectorAll('.wa-lang-pills button').forEach(b =>
    b.classList.toggle('active', b.dataset.lang === lang));

  localStorage.setItem('offbeat-lang', lang);
}

/* ---------- SPA Routing ---------------------------------------------- */
function setRoute(name) {
  const validRoutes = ['home', 'about', 'vision', 'services', 'views', 'problems', 'faqs', 'contact'];
  if (!validRoutes.includes(name)) name = 'home';
  document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id === name));
  document.querySelectorAll('header.site nav a').forEach(a => a.classList.toggle('active', a.dataset.route === name));
  document.querySelectorAll('.mobile-menu').forEach(m => m.classList.remove('open'));
  window.scrollTo({ top: 0, behavior: 'auto' });
  if (location.hash !== '#' + name) history.replaceState(null, '', '#' + name);
}

/* ---------- Initialization (runs on DOMContentLoaded) ---------------- */
document.addEventListener('DOMContentLoaded', () => {
  // Language: localStorage > browser > english
  const saved = localStorage.getItem('offbeat-lang');
  const browserLang = (navigator.language || 'en').slice(0, 2);
  const initialLang = saved || (['hi', 'mr'].includes(browserLang) ? browserLang : 'en');
  applyLanguage(initialLang);

  // Routing: initial hash
  const initialRoute = (location.hash || '#home').slice(1);
  setRoute(initialRoute);

  // Click handler: nav links + service card data-route
  document.addEventListener('click', e => {
    const route = e.target.closest('[data-route]');
    if (route) {
      e.preventDefault();
      closeArticle();                       // close article modal if open
      const waWrapEl = document.getElementById('wa-wrap');
      if (waWrapEl) waWrapEl.classList.remove('open');  // close chat if open
      setRoute(route.dataset.route);
      return;
    }
    const langEl = e.target.closest('.lang-badge .l[data-lang]');
    if (langEl) {
      e.preventDefault();
      applyLanguage(langEl.dataset.lang);
      return;
    }
  });

  // ----- Customer / Insurer segmented toggles (Services + Real Problems) -----
  document.querySelectorAll('.seg-toggle button[data-switch]').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.dataset.switch;       // 'services' | 'problems'
      const target = btn.dataset.target;      // 'customers' | 'insurers'
      document.querySelectorAll(`.seg-toggle button[data-switch="${group}"]`).forEach(b => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      document.querySelectorAll(`.switch-panel[data-panel^="${group}-"]`).forEach(p => {
        p.classList.toggle('active', p.dataset.panel === `${group}-${target}`);
      });
    });
  });

  // ----- Blog article modal -----
  const modal = document.getElementById('article-modal');
  function openArticle(id) {
    const a = ARTICLES[id];
    if (!a || !modal) return;
    document.getElementById('article-tag').textContent = a.tag;
    document.getElementById('article-title').textContent = a.title;
    document.getElementById('article-meta').textContent = a.meta;
    document.getElementById('article-body').innerHTML = a.body;
    modal.classList.add('open');
    document.body.classList.add('modal-open');
    modal.scrollTop = 0;
    const closeBtn = document.getElementById('article-close');
    if (closeBtn) closeBtn.focus();
  }
  function closeArticle() {
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    document.body.classList.remove('modal-open');
  }
  document.querySelectorAll('.blog-card[data-article]').forEach(card =>
    card.addEventListener('click', () => openArticle(card.dataset.article)));
  const articleClose = document.getElementById('article-close');
  if (articleClose) articleClose.addEventListener('click', closeArticle);
  if (modal) modal.addEventListener('click', e => { if (e.target === modal) closeArticle(); });

  // ----- Chat close (X) -----
  const waClose = document.getElementById('wa-close');
  if (waClose) waClose.addEventListener('click', () => {
    const w = document.getElementById('wa-wrap');
    if (w) w.classList.remove('open');
  });

  // Escape closes the modal, then the chat
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (modal && modal.classList.contains('open')) { closeArticle(); return; }
    const w = document.getElementById('wa-wrap');
    if (w) w.classList.remove('open');
  });

  // Mobile menu open/close
  document.querySelectorAll('[data-action="open-menu"]').forEach(b =>
    b.addEventListener('click', () => document.querySelector('.mobile-menu').classList.add('open')));
  document.querySelectorAll('[data-action="close-menu"]').forEach(b =>
    b.addEventListener('click', () => document.querySelector('.mobile-menu').classList.remove('open')));

  // WhatsApp FAB
  const waWrap = document.getElementById('wa-wrap');
  const waFab = document.getElementById('wa-fab');
  if (waFab) waFab.addEventListener('click', () => waWrap.classList.toggle('open'));
  document.querySelectorAll('.wa-lang-pills button').forEach(btn =>
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      applyLanguage(lang);
    }));

  // Contact form (placeholder submit — replace endpoint with Google Form URL)
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      // To wire to Google Forms: replace this with fetch() to your form's formResponse URL,
      // or replace with a Formspree endpoint. See README.md.
      document.getElementById('contact-form').style.display = 'none';
      document.getElementById('form-success').style.display = 'flex';
    });
  }
  const resetBtn = document.getElementById('reset-form');
  if (resetBtn) resetBtn.addEventListener('click', () => {
    form.reset();
    form.style.display = 'flex';
    document.getElementById('form-success').style.display = 'none';
  });

  // FAQ search filter
  const faqSearch = document.getElementById('faq-search');
  if (faqSearch) {
    faqSearch.addEventListener('input', e => {
      const q = e.target.value.trim().toLowerCase();
      let anyVisible = false;
      document.querySelectorAll('.faq-card').forEach(card => {
        const text = card.textContent.toLowerCase();
        const match = !q || text.includes(q);
        card.hidden = !match;
        if (match) anyVisible = true;
      });
      const empty = document.getElementById('faq-empty');
      if (empty) empty.classList.toggle('visible', !anyVisible);
    });
  }
});
