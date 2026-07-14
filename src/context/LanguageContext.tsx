'use client'
import { createContext, useContext, useState, ReactNode } from 'react'

type Language = 'en' | 'hi'
interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations: Record<string, Record<Language, string>> = {
  // ── NAV ──────────────────────────────────────────────────────
  'nav.home': { en: 'Home', hi: 'होम' },
  'nav.pathways': { en: 'Pathways', hi: 'पाठ्यक्रम' },
  'nav.learners': { en: "Learner's Licence", hi: 'लर्नर लाइसेंस' },
  'nav.signs': { en: 'Traffic Signs', hi: 'यातायात संकेत' },
  'nav.skills': { en: 'Practical Skills', hi: 'व्यावहारिक कौशल' },
  'nav.women': { en: "Women's Programme", hi: 'महिला कार्यक्रम' },
  'nav.schools': { en: 'Driving Schools', hi: 'ड्राइविंग स्कूल' },
  'nav.guides': { en: 'Guides', hi: 'गाइड' },
  'nav.about': { en: 'About', hi: 'हमारे बारे में' },
  'lang.toggle': { en: 'हिन्दी', hi: 'English' },

  // ── HERO (HOME) ───────────────────────────────────────────────
  'hero.badge': { en: "India's women-first driving education platform", hi: 'भारत का महिला-प्रथम ड्राइविंग शिक्षा मंच' },
  'hero.headline1': { en: 'Drive with', hi: 'विश्वास के साथ' },
  'hero.headline2': { en: 'confidence.', hi: 'ड्राइव करें।' },
  'hero.subtitle': { en: 'Learn theory, build confidence, and practise safely. A calm, modern approach to driving education — designed for every Indian learner.', hi: 'सिद्धांत सीखें, आत्मविश्वास बनाएं, और सुरक्षित अभ्यास करें। ड्राइविंग शिक्षा का एक शांत, आधुनिक दृष्टिकोण — हर भारतीय शिक्षार्थी के लिए।' },
  'hero.cta1': { en: 'Start your free pathway', hi: 'मुफ्त पाठ्यक्रम शुरू करें' },
  'hero.cta2': { en: 'Take a mock test', hi: 'मॉक टेस्ट दें' },

  // ── HOME — STATS ──────────────────────────────────────────────
  'home.stats.heading': { en: 'Why road safety education matters in India', hi: 'भारत में सड़क सुरक्षा शिक्षा क्यों जरूरी है' },

  // ── HOME — PILLARS ────────────────────────────────────────────
  'home.pillars.heading': { en: 'How DriveConfident works', hi: 'DriveConfident कैसे काम करता है' },
  'home.pillars.subheading': { en: 'Three layers of learning that build on each other — theory, confidence, and practice.', hi: 'तीन परतों में सीखना जो एक दूसरे पर बनते हैं — सिद्धांत, आत्मविश्वास और अभ्यास।' },
  'home.pillar1.title': { en: 'Learn Theory', hi: 'सिद्धांत सीखें' },
  'home.pillar1.desc': { en: "Master traffic signs, road rules, and the Learner's Licence curriculum with interactive guides and mock tests.", hi: 'इंटरैक्टिव गाइड और मॉक टेस्ट के साथ यातायात संकेत, सड़क नियम और लर्नर लाइसेंस पाठ्यक्रम में महारत हासिल करें।' },
  'home.pillar2.title': { en: 'Build Confidence', hi: 'आत्मविश्वास बनाएं' },
  'home.pillar2.desc': { en: 'Follow structured pathways designed for your level. We address anxiety, habits, and real-world scenarios step by step.', hi: 'अपने स्तर के लिए डिज़ाइन किए गए संरचित पाठ्यक्रम का पालन करें। हम चिंता, आदतें और वास्तविक परिदृश्यों को चरण दर चरण संबोधित करते हैं।' },
  'home.pillar3.title': { en: 'Practise Safely', hi: 'सुरक्षित अभ्यास करें' },
  'home.pillar3.desc': { en: 'Find verified driving schools with women instructors, dual-control vehicles, and transparent ratings.', hi: 'महिला प्रशिक्षकों, दोहरे नियंत्रण वाले वाहनों और पारदर्शी रेटिंग के साथ सत्यापित ड्राइविंग स्कूल खोजें।' },

  // ── HOME — WOMEN'S BAND ───────────────────────────────────────
  'home.women.badge': { en: 'Women-first programme', hi: 'महिला-प्रथम कार्यक्रम' },
  'home.women.heading': { en: 'Designed with women, for women', hi: 'महिलाओं के साथ, महिलाओं के लिए' },
  'home.women.desc': { en: 'We built this programme after listening to 500+ Indian women learners. It addresses real barriers — from anxiety in traffic to dealing with judgment — with honest, respectful guidance.', hi: 'हमने यह कार्यक्रम 500+ भारतीय महिला शिक्षार्थियों की बात सुनकर बनाया। यह वास्तविक बाधाओं को संबोधित करता है — यातायात में चिंता से लेकर आलोचना से निपटने तक।' },
  'home.women.f1': { en: 'Women instructors available', hi: 'महिला प्रशिक्षक उपलब्ध' },
  'home.women.f2': { en: 'Private progress — never public', hi: 'निजी प्रगति — कभी सार्वजनिक नहीं' },
  'home.women.f3': { en: 'No judgment, no pressure', hi: 'कोई आलोचना नहीं, कोई दबाव नहीं' },
  'home.women.f4': { en: 'Go at your own pace', hi: 'अपनी गति से आगे बढ़ें' },
  'home.women.cta': { en: 'Explore the programme', hi: 'कार्यक्रम देखें' },

  // ── HOME — PATHWAYS TEASER ───────────────────────────────────
  'home.pathways.heading': { en: 'Find your pathway', hi: 'अपना पाठ्यक्रम खोजें' },
  'home.pathways.subheading': { en: '7 structured journeys from beginner to confident driver.', hi: 'शुरुआत से आत्मविश्वासी चालक तक 7 संरचित यात्राएं।' },
  'home.pathways.viewAll': { en: 'View all', hi: 'सभी देखें' },
  'home.pathways.viewAllFull': { en: 'View all pathways', hi: 'सभी पाठ्यक्रम देखें' },
  'home.pathway.firstTime': { en: 'First-Time Car Driver', hi: 'पहली बार कार चालक' },
  'home.pathway.woman': { en: 'Confident Woman Driver', hi: 'आत्मविश्वासी महिला चालक' },
  'home.pathway.scooter': { en: 'Scooter & Two-Wheeler', hi: 'स्कूटर और दोपहिया' },
  'home.pathway.rto': { en: 'RTO Licence Prep', hi: 'RTO लाइसेंस तैयारी' },
  'home.pathway.30days': { en: '30 days', hi: '30 दिन' },
  'home.pathway.21days': { en: '21 days', hi: '21 दिन' },
  'home.pathway.7days': { en: '7 days', hi: '7 दिन' },

  // ── HOME — SIGNS TEASER ──────────────────────────────────────
  'home.signs.heading': { en: 'Know your signs', hi: 'संकेत जानें' },
  'home.signs.subheading': { en: 'Flip each card to reveal meaning and what to do. Our full library has 30+ signs across 3 categories.', hi: 'अर्थ और क्या करना है यह जानने के लिए प्रत्येक कार्ड पलटें। हमारी पूरी लाइब्रेरी में 3 श्रेणियों में 30+ संकेत हैं।' },
  'home.signs.cta': { en: 'Explore all 30 signs', hi: 'सभी 30 संकेत देखें' },

  // ── HOME — TESTIMONIALS ──────────────────────────────────────
  'home.testimonials.heading': { en: 'Learners like you', hi: 'आप जैसे शिक्षार्थी' },
  'home.testimonials.subheading': { en: 'Moderated stories from DriveConfident learners.', hi: 'DriveConfident शिक्षार्थियों की समीक्षित कहानियां।' },

  // ── HOME — TRUST STRIP ───────────────────────────────────────
  'home.trust.educational': { en: 'Educational content only.', hi: 'केवल शैक्षणिक सामग्री।' },
  'home.trust.notGovt': { en: 'DriveConfident does not issue licences and is not a government authority.', hi: 'DriveConfident लाइसेंस जारी नहीं करता और सरकारी प्राधिकरण नहीं है।' },
  'home.trust.reviewed': { en: 'Law and fine content is', hi: 'कानून और जुर्माने की सामग्री' },
  'home.trust.reviewedBold': { en: 'reviewed monthly', hi: 'मासिक समीक्षित' },
  'home.trust.reviewedEnd': { en: 'for accuracy.', hi: 'सटीकता के लिए है।' },

  // ── HOME — DOWNLOAD BAND ─────────────────────────────────────
  'home.download.badge': { en: 'Coming soon', hi: 'जल्द आ रहा है' },
  'home.download.heading': { en: 'DriveConfident on your phone', hi: 'आपके फोन पर DriveConfident' },
  'home.download.desc': { en: 'The mobile app is in development. Get notified when it launches — practise on the go, track your progress, and access your pathways anywhere.', hi: 'मोबाइल ऐप विकास में है। लॉन्च होने पर सूचना प्राप्त करें — चलते-फिरते अभ्यास करें, प्रगति ट्रैक करें और कहीं भी पाठ्यक्रम तक पहुंचें।' },
  'home.download.cta': { en: 'Join the waiting list', hi: 'प्रतीक्षा सूची में शामिल हों' },

  // ── FOOTER ───────────────────────────────────────────────────
  'footer.brand.desc': { en: "India's women-first driving education platform. Learn theory, build confidence, practise safely.", hi: 'भारत का महिला-प्रथम ड्राइविंग शिक्षा मंच। सिद्धांत सीखें, आत्मविश्वास बनाएं, सुरक्षित अभ्यास करें।' },
  'footer.learn': { en: 'Learn', hi: 'सीखें' },
  'footer.platform': { en: 'Platform', hi: 'मंच' },
  'footer.info': { en: 'Info', hi: 'जानकारी' },
  'footer.mocktest': { en: 'Mock Test', hi: 'मॉक टेस्ट' },
  'footer.downloadApp': { en: 'Download App', hi: 'ऐप डाउनलोड करें' },
  'footer.disclaimer': { en: 'DriveConfident educates and prepares learners. It does not issue licences and is not a government authority.', hi: 'DriveConfident शिक्षार्थियों को शिक्षित और तैयार करता है। यह लाइसेंस जारी नहीं करता और सरकारी प्राधिकरण नहीं है।' },
  'footer.reviewed': { en: 'Law content reviewed monthly', hi: 'कानून सामग्री मासिक समीक्षित' },
  'footer.copyright': { en: '© 2025 DriveConfident. Educational use only.', hi: '© 2025 DriveConfident। केवल शैक्षणिक उपयोग।' },

  // ── ABOUT PAGE ───────────────────────────────────────────────
  'about.hero.title': { en: 'About DriveConfident', hi: 'DriveConfident के बारे में' },
  'about.hero.subtitle': { en: 'An education platform. A safety resource. A women-first community. Not a government authority, not a licence issuer — just honest, useful help for every Indian driver.', hi: 'एक शिक्षा मंच। एक सुरक्षा संसाधन। एक महिला-प्रथम समुदाय। कोई सरकारी प्राधिकरण नहीं — बस हर भारतीय चालक के लिए ईमानदार, उपयोगी मदद।' },
  'about.disclaimer.title': { en: 'Important disclaimer', hi: 'महत्वपूर्ण अस्वीकरण' },
  'about.disclaimer.body': { en: 'DriveConfident educates and prepares learners. It does not issue licences and is not a government authority. We are not affiliated with any RTO, the Ministry of Road Transport and Highways, or any state transport department.', hi: 'DriveConfident शिक्षार्थियों को शिक्षित और तैयार करता है। यह लाइसेंस जारी नहीं करता। हम किसी भी RTO, सड़क परिवहन और राजमार्ग मंत्रालय, या किसी राज्य परिवहन विभाग से संबद्ध नहीं हैं।' },
  'about.disclaimer.note': { en: 'All content is for educational purposes only. Driving regulations vary by state. Always verify current requirements at your local RTO.', hi: 'सभी सामग्री केवल शैक्षणिक उद्देश्यों के लिए है। ड्राइविंग नियम राज्य के अनुसार भिन्न होते हैं। अपने स्थानीय RTO पर वर्तमान आवश्यकताओं की हमेशा जांच करें।' },
  'about.mission.heading': { en: 'Our mission', hi: 'हमारा मिशन' },
  'about.mission.p1': { en: 'India has 1,72,890 road deaths per year — among the highest in the world. Research consistently shows that better driver education, particularly for new and nervous drivers, reduces accidents significantly.', hi: 'भारत में प्रति वर्ष 1,72,890 सड़क मौतें होती हैं — दुनिया में सबसे अधिक में से एक। शोध लगातार दिखाता है कि बेहतर चालक शिक्षा दुर्घटनाओं को काफी हद तक कम करती है।' },
  'about.mission.p2': { en: 'Yet driver education in India remains fragmented, inconsistent, and often inaccessible — especially for women, who face additional barriers: anxiety, lack of appropriate instruction environments, and social judgment.', hi: 'फिर भी भारत में चालक शिक्षा खंडित और अक्सर दुर्गम बनी हुई है — विशेष रूप से महिलाओं के लिए, जो अतिरिक्त बाधाओं का सामना करती हैं: चिंता, उचित निर्देश वातावरण की कमी, और सामाजिक आलोचना।' },
  'about.mission.p3': { en: 'DriveConfident exists to bridge that gap. We provide structured, honest, research-informed driving education that any Indian learner can access — free of charge, in their language, at their own pace.', hi: 'DriveConfident उस अंतर को पाटने के लिए मौजूद है। हम संरचित, ईमानदार ड्राइविंग शिक्षा प्रदान करते हैं जिसे कोई भी भारतीय शिक्षार्थी मुफ्त में, अपनी भाषा में, अपनी गति से एक्सेस कर सकता है।' },
  'about.values.heading': { en: 'How we operate', hi: 'हम कैसे काम करते हैं' },
  'about.value1.title': { en: 'Accuracy over comprehensiveness', hi: 'व्यापकता से अधिक सटीकता' },
  'about.value1.body': { en: 'We would rather publish fewer guides that are correct and current than many guides that might mislead. All law and fine content shows jurisdiction and a "last reviewed" date.', hi: 'हम ऐसे कम गाइड प्रकाशित करना पसंद करते हैं जो सही और वर्तमान हों। सभी कानून और जुर्माने की सामग्री "अंतिम समीक्षा" तारीख दिखाती है।' },
  'about.value2.title': { en: 'Women-first, not women-only', hi: 'महिला-प्रथम, महिला-मात्र नहीं' },
  'about.value2.body': { en: "Our women's programme is designed specifically for the barriers Indian women face. But all our resources are free and available to every learner.", hi: 'हमारा महिला कार्यक्रम विशेष रूप से उन बाधाओं के लिए डिज़ाइन किया गया है जिनका सामना भारतीय महिलाएं करती हैं। लेकिन हमारे सभी संसाधन हर शिक्षार्थी के लिए मुफ्त हैं।' },
  'about.value3.title': { en: 'Honesty about limits', hi: 'सीमाओं के बारे में ईमानदारी' },
  'about.value3.body': { en: "We tell you when features are coming soon. We tell you when content is informational only. We don't pretend to be something we're not.", hi: 'हम आपको बताते हैं जब सुविधाएं जल्द आ रही हैं। हम आपको बताते हैं जब सामग्री केवल सूचनात्मक है। हम वह नहीं बनने का नाटक नहीं करते जो हम नहीं हैं।' },
  'about.roadsafety.heading': { en: 'The road-safety case', hi: 'सड़क सुरक्षा का मामला' },
  'about.stat1.label': { en: 'Road deaths per year (India, 2023)', hi: 'प्रति वर्ष सड़क मौतें (भारत, 2023)' },
  'about.stat2.label': { en: 'Deaths involving over-speeding', hi: 'ओवर-स्पीडिंग से जुड़ी मौतें' },
  'about.stat3.label': { en: 'Victims aged 18–45', hi: '18–45 आयु के पीड़ित' },
  'about.stat4.label': { en: 'Internet use, 15–29 yr olds (India)', hi: 'इंटरनेट उपयोग, 15–29 वर्ष (भारत)' },
  'about.cta.heading': { en: 'Start learning today', hi: 'आज ही सीखना शुरू करें' },
  'about.cta.subheading': { en: 'Free, honest, and designed for you.', hi: 'मुफ्त, ईमानदार, और आपके लिए।' },
  'about.cta.explore': { en: 'Explore pathways', hi: 'पाठ्यक्रम देखें' },
  'about.cta.support': { en: 'Get support', hi: 'सहायता प्राप्त करें' },

  // ── SUPPORT PAGE ─────────────────────────────────────────────
  'support.hero.title': { en: 'Support & FAQ', hi: 'सहायता और FAQ' },
  'support.hero.subtitle': { en: 'Answers to common questions, and a contact form for anything else.', hi: 'सामान्य प्रश्नों के उत्तर, और बाकी सब के लिए एक संपर्क फॉर्म।' },
  'support.faq.heading': { en: 'Frequently asked questions', hi: 'अक्सर पूछे जाने वाले प्रश्न' },
  'support.contact.heading': { en: 'Contact us', hi: 'हमसे संपर्क करें' },
  'support.contact.note': { en: 'This form is non-functional in the current demo — no data is sent. In production, messages would be handled by our support team.', hi: 'यह फॉर्म वर्तमान डेमो में गैर-कार्यात्मक है — कोई डेटा नहीं भेजा जाता।' },
  'support.form.name': { en: 'Name', hi: 'नाम' },
  'support.form.email': { en: 'Email', hi: 'ईमेल' },
  'support.form.message': { en: 'Message', hi: 'संदेश' },
  'support.form.namePlaceholder': { en: 'Your name', hi: 'आपका नाम' },
  'support.form.emailPlaceholder': { en: 'you@email.com', hi: 'you@email.com' },
  'support.form.messagePlaceholder': { en: 'Describe your question or feedback...', hi: 'अपना प्रश्न या प्रतिक्रिया बताएं...' },
  'support.form.consent': { en: 'I consent to DriveConfident storing my contact details to respond to this enquiry. (This form sends no data in the demo.)', hi: 'मैं DriveConfident को इस पूछताछ के जवाब के लिए मेरे संपर्क विवरण संग्रहीत करने की अनुमति देता/देती हूं। (यह फॉर्म डेमो में कोई डेटा नहीं भेजता।)' },
  'support.form.submit': { en: 'Send message', hi: 'संदेश भेजें' },
  'support.form.success.title': { en: 'Message received!', hi: 'संदेश प्राप्त हुआ!' },
  'support.form.success.body': { en: "(Demo only — no data was sent.) In production, we'd respond within 2 business days.", hi: '(केवल डेमो — कोई डेटा नहीं भेजा गया।) प्रोडक्शन में, हम 2 कार्य दिवसों में जवाब देंगे।' },
  'support.form.success.btn': { en: 'Send another', hi: 'और भेजें' },
  'support.err.name': { en: 'Please enter your name', hi: 'कृपया अपना नाम दर्ज करें' },
  'support.err.email': { en: 'Please enter a valid email', hi: 'कृपया एक वैध ईमेल दर्ज करें' },
  'support.err.message': { en: 'Please enter a message', hi: 'कृपया एक संदेश दर्ज करें' },
  'support.err.consent': { en: 'Please confirm your consent', hi: 'कृपया अपनी सहमति की पुष्टि करें' },

  // ── WOMEN'S PROGRAMME ────────────────────────────────────────
  'women.hero.badge': { en: 'Women-first programme', hi: 'महिला-प्रथम कार्यक्रम' },
  'women.hero.subtitle': { en: "Millions of Indian women want to drive. Anxiety, lack of support, and judgment hold many back. We're here to change that — with real education, real respect, and real results.", hi: 'लाखों भारतीय महिलाएं ड्राइव करना चाहती हैं। चिंता, समर्थन की कमी और आलोचना कई को रोकती है। हम इसे बदलने के लिए यहां हैं।' },
  'women.hero.cta': { en: 'Start the programme', hi: 'कार्यक्रम शुरू करें' },
  'women.quote': { en: '"We built this programme after listening to 500+ Indian women learners. The goal is confidence — not speed, not perfection."', hi: '"हमने यह कार्यक्रम 500+ भारतीय महिला शिक्षार्थियों की बात सुनकर बनाया। लक्ष्य आत्मविश्वास है — गति नहीं, परिपूर्णता नहीं।"' },
  'women.quote.author': { en: 'DriveConfident research team, 2024', hi: 'DriveConfident अनुसंधान टीम, 2024' },
  'women.journey.heading': { en: 'From fear to confidence', hi: 'भय से आत्मविश्वास तक' },
  'women.journey.subheading': { en: "A gradual, supported journey. Every step is optional — you progress when you're ready.", hi: 'एक क्रमिक, समर्थित यात्रा। हर कदम वैकल्पिक है — आप आगे बढ़ते हैं जब आप तैयार हों।' },
  'women.promises.heading': { en: 'Our promises to you', hi: 'आपसे हमारे वादे' },
  'women.promises.subheading': { en: 'Not marketing copy — actual commitments about how this platform works.', hi: 'मार्केटिंग कॉपी नहीं — इस मंच के काम करने के बारे में वास्तविक प्रतिबद्धताएं।' },
  'women.testimonials.heading': { en: 'What learners say', hi: 'शिक्षार्थी क्या कहते हैं' },
  'women.cta2.heading': { en: "Begin when you're ready.", hi: 'जब तैयार हों, शुरू करें।' },
  'women.cta2.subtitle': { en: 'No deadlines. No pressure. Start with a traffic signs quiz or go straight to the full pathway.', hi: 'कोई समय सीमा नहीं। कोई दबाव नहीं। यातायात संकेत क्विज़ से शुरू करें या सीधे पूरे पाठ्यक्रम में जाएं।' },
  'women.cta2.btn1': { en: 'Start the pathway', hi: 'पाठ्यक्रम शुरू करें' },
  'women.cta2.btn2': { en: 'Explore signs first', hi: 'पहले संकेत देखें' },
  'women.promise1.title': { en: 'Women instructors', hi: 'महिला प्रशिक्षक' },
  'women.promise1.desc': { en: 'Request a woman instructor at any partnered driving school. Your comfort is not negotiable.', hi: 'किसी भी पार्टनर ड्राइविंग स्कूल में महिला प्रशिक्षक का अनुरोध करें। आपका आराम समझौते योग्य नहीं है।' },
  'women.promise2.title': { en: 'Private progress', hi: 'निजी प्रगति' },
  'women.promise2.desc': { en: 'Your learning progress is never public. No leaderboards, no sharing without your consent.', hi: 'आपकी सीखने की प्रगति कभी सार्वजनिक नहीं होती। कोई लीडरबोर्ड नहीं, आपकी सहमति के बिना कोई साझाकरण नहीं।' },
  'women.promise3.title': { en: 'No public profiles', hi: 'कोई सार्वजनिक प्रोफाइल नहीं' },
  'women.promise3.desc': { en: 'You control what, if anything, others can see. This platform is not social media.', hi: 'आप नियंत्रित करती हैं कि दूसरे क्या देख सकते हैं। यह मंच सोशल मीडिया नहीं है।' },
  'women.promise4.title': { en: 'Judgement-free zone', hi: 'आलोचना-मुक्त क्षेत्र' },
  'women.promise4.desc': { en: 'We never shame slow learners, nervous drivers, or anyone who takes extra time.', hi: 'हम कभी धीमे शिक्षार्थियों, घबराए हुए चालकों, या किसी ऐसे व्यक्ति को शर्मिंदा नहीं करते जो अतिरिक्त समय लेता है।' },

  // ── LEARNER'S LICENCE ────────────────────────────────────────
  'll.disclaimer.bold': { en: 'Informational only', hi: 'केवल सूचनात्मक' },
  'll.disclaimer.rest': { en: "— DriveConfident does not issue licences and is not connected to any RTO or government body. Always verify requirements at your state's official RTO.", hi: '— DriveConfident लाइसेंस जारी नहीं करता। अपने राज्य के आधिकारिक RTO पर आवश्यकताओं की जांच करें।' },
  'll.hero.badge': { en: 'RTO Licence Prep', hi: 'RTO लाइसेंस तैयारी' },
  'll.hero.title': { en: "Your Learner's Licence Guide", hi: 'आपकी लर्नर लाइसेंस गाइड' },
  'll.hero.subtitle': { en: "A clear, honest walkthrough of the LL process in India — from eligibility to passing your test. Plus, practise with our mock test before you go.", hi: 'भारत में LL प्रक्रिया का एक स्पष्ट, ईमानदार वॉकथ्रू — पात्रता से लेकर परीक्षा पास करने तक। साथ ही, जाने से पहले हमारे मॉक टेस्ट से अभ्यास करें।' },
  'll.hero.cta': { en: 'Take the mock test', hi: 'मॉक टेस्ट दें' },
  'll.steps.heading': { en: "How to get your Learner's Licence", hi: 'लर्नर लाइसेंस कैसे प्राप्त करें' },
  'll.steps.step': { en: 'Step', hi: 'चरण' },
  'll.faq.heading': { en: 'Common questions', hi: 'सामान्य प्रश्न' },
  'll.cta.heading': { en: 'Ready to practise?', hi: 'अभ्यास करने के लिए तैयार?' },
  'll.cta.subtitle': { en: "Our mock test uses official-style questions. Pass it, and you're well prepared for the real thing.", hi: 'हमारा मॉक टेस्ट आधिकारिक-शैली के प्रश्नों का उपयोग करता है। इसे पास करें, और आप वास्तविक परीक्षा के लिए अच्छी तरह तैयार होंगे।' },
  'll.cta.btn': { en: 'Start mock test', hi: 'मॉक टेस्ट शुरू करें' },

  // ── PATHWAYS PAGE ────────────────────────────────────────────
  'pathways.hero.title': { en: 'Choose your pathway', hi: 'अपना पाठ्यक्रम चुनें' },
  'pathways.hero.subtitle': { en: '7 structured journeys — from first-time beginner to confident driver. Select what matches you best.', hi: '7 संरचित यात्राएं — पहली बार शुरुआत से आत्मविश्वासी चालक तक। वह चुनें जो आपसे सबसे अच्छे से मेल खाए।' },
  'pathways.selector.heading': { en: 'Which best describes you?', hi: 'आप इनमें से किसके साथ सबसे अच्छे से मेल खाते हैं?' },
  'pathways.selector.subheading': { en: 'Pick one to see a tailored pathway preview', hi: 'अनुकूलित पाठ्यक्रम पूर्वावलोकन देखने के लिए एक चुनें' },
  'pathways.preview.viewFull': { en: 'View full pathway', hi: 'पूरा पाठ्यक्रम देखें' },
  'pathways.all.heading': { en: 'All pathways', hi: 'सभी पाठ्यक्रम' },
  'pathways.womenFirst': { en: 'Women-first programme', hi: 'महिला-प्रथम कार्यक्रम' },
  'pathways.viewPathway': { en: 'View pathway', hi: 'पाठ्यक्रम देखें' },
  'pathways.type.firstTime': { en: 'First-time driver', hi: 'पहली बार चालक' },
  'pathways.type.woman': { en: 'Confident woman driver', hi: 'आत्मविश्वासी महिला चालक' },
  'pathways.type.scooter': { en: 'Scooter / two-wheeler', hi: 'स्कूटर / दोपहिया' },
  'pathways.type.parking': { en: 'Parking & manoeuvres', hi: 'पार्किंग और युद्धाभ्यास' },
  'pathways.type.licence': { en: 'Licence exam prep', hi: 'लाइसेंस परीक्षा तैयारी' },
  'pathways.type.refresher': { en: 'Refresher driver', hi: 'रिफ्रेशर चालक' },
  'pathways.type.fleet': { en: 'Fleet / professional', hi: 'बेड़ा / पेशेवर' },

  // ── TRAFFIC SIGNS PAGE ───────────────────────────────────────
  'signs.hero.title': { en: 'Traffic Signs Library', hi: 'यातायात संकेत लाइब्रेरी' },
  'signs.hero.subtitle1': { en: 'Flip each card to reveal the meaning and what to do.', hi: 'अर्थ और क्या करना है यह जानने के लिए प्रत्येक कार्ड पलटें।' },
  'signs.hero.subtitle2': { en: '30 signs across 3 categories. Tap or press Enter to flip.', hi: '3 श्रेणियों में 30 संकेत। पलटने के लिए टैप करें या Enter दबाएं।' },
  'signs.search.placeholder': { en: 'Search signs...', hi: 'संकेत खोजें...' },
  'signs.search.label': { en: 'Search traffic signs', hi: 'यातायात संकेत खोजें' },
  'signs.filter.all': { en: 'All', hi: 'सभी' },
  'signs.filter.mandatory': { en: 'Mandatory', hi: 'अनिवार्य' },
  'signs.filter.cautionary': { en: 'Cautionary', hi: 'सावधानी' },
  'signs.filter.informatory': { en: 'Informatory', hi: 'सूचनात्मक' },
  'signs.noResults.title': { en: 'No signs match your search', hi: 'आपकी खोज से कोई संकेत मेल नहीं खाता' },
  'signs.noResults.subtitle': { en: 'Try a different word or clear the filter', hi: 'कोई अलग शब्द आज़माएं या फ़िल्टर साफ़ करें' },
  'signs.legend.heading': { en: 'Sign categories explained', hi: 'संकेत श्रेणियाँ समझाई गईं' },
  'signs.legend.mandatory.shape': { en: 'Red circle', hi: 'लाल वृत्त' },
  'signs.legend.mandatory.desc': { en: 'You MUST obey these. They are legal requirements. Violations attract fines.', hi: 'आपको इनका पालन अवश्य करना चाहिए। ये कानूनी आवश्यकताएं हैं। उल्लंघन पर जुर्माना लगता है।' },
  'signs.legend.cautionary.shape': { en: 'Yellow triangle', hi: 'पीला त्रिभुज' },
  'signs.legend.cautionary.desc': { en: 'These warn you of hazards ahead. Slow down, stay alert, adjust your driving.', hi: 'ये आगे के खतरों के बारे में चेतावनी देते हैं। धीमे करें, सतर्क रहें, अपनी ड्राइविंग समायोजित करें।' },
  'signs.legend.informatory.shape': { en: 'Blue rectangle', hi: 'नीला आयत' },
  'signs.legend.informatory.desc': { en: 'These provide useful information about facilities, routes, and distances.', hi: 'ये सुविधाओं, मार्गों और दूरियों के बारे में उपयोगी जानकारी प्रदान करते हैं।' },

  // ── DRIVING SCHOOLS PAGE ─────────────────────────────────────
  'schools.hero.title': { en: 'Find a Driving School', hi: 'ड्राइविंग स्कूल खोजें' },
  'schools.hero.subtitle': { en: 'Verified schools with transparent ratings. Filter for women instructors, dual-control vehicles, and your city.', hi: 'पारदर्शी रेटिंग वाले सत्यापित स्कूल। महिला प्रशिक्षकों, दोहरे नियंत्रण वाले वाहनों और अपने शहर के लिए फ़िल्टर करें।' },
  'schools.filter.city': { en: 'City', hi: 'शहर' },
  'schools.filter.women': { en: 'Women instructor', hi: 'महिला प्रशिक्षक' },
  'schools.filter.dual': { en: 'Dual control', hi: 'दोहरा नियंत्रण' },
  'schools.filter.transmission': { en: 'Transmission', hi: 'ट्रांसमिशन' },
  'schools.results': { en: 'schools found', hi: 'स्कूल मिले' },
  'schools.noResults': { en: 'No schools match your filters', hi: 'आपके फ़िल्टर से कोई स्कूल मेल नहीं खाता' },
  'schools.enquire': { en: 'Enquire', hi: 'पूछताछ करें' },
  'schools.verified': { en: 'Verified', hi: 'सत्यापित' },
  'schools.modal.heading': { en: 'Enquire about', hi: 'के बारे में पूछताछ करें' },
  'schools.modal.name': { en: 'Name', hi: 'नाम' },
  'schools.modal.phone': { en: 'Phone', hi: 'फोन' },
  'schools.modal.message': { en: 'Message (optional)', hi: 'संदेश (वैकल्पिक)' },
  'schools.modal.namePlaceholder': { en: 'Your name', hi: 'आपका नाम' },
  'schools.modal.phonePlaceholder': { en: '+91 98765 43210', hi: '+91 98765 43210' },
  'schools.modal.messagePlaceholder': { en: 'Any specific questions or requirements...', hi: 'कोई विशिष्ट प्रश्न या आवश्यकताएं...' },
  'schools.modal.consent': { en: 'I agree to be contacted by this school regarding my enquiry. (Demo — no data sent.)', hi: 'मैं इस स्कूल द्वारा मेरी पूछताछ के बारे में संपर्क किए जाने के लिए सहमत हूं। (डेमो — कोई डेटा नहीं भेजा गया।)' },
  'schools.modal.submit': { en: 'Send enquiry', hi: 'पूछताछ भेजें' },
  'schools.modal.success': { en: 'Enquiry sent! (Demo — no data transmitted.)', hi: 'पूछताछ भेजी गई! (डेमो — कोई डेटा नहीं भेजा गया।)' },
  'schools.modal.close': { en: 'Close', hi: 'बंद करें' },
  'schools.err.name': { en: 'Please enter your name', hi: 'कृपया अपना नाम दर्ज करें' },
  'schools.err.phone': { en: 'Please enter a valid phone number', hi: 'कृपया एक वैध फोन नंबर दर्ज करें' },
  'schools.err.consent': { en: 'Please agree to be contacted', hi: 'कृपया संपर्क किए जाने के लिए सहमत हों' },

  // ── DOWNLOAD PAGE ────────────────────────────────────────────
  'download.hero.badge': { en: 'Coming soon', hi: 'जल्द आ रहा है' },
  'download.hero.subtitle': { en: 'The mobile app is in development. Learn on the go, track your progress, and access every pathway offline — anywhere in India.', hi: 'मोबाइल ऐप विकास में है। चलते-फिरते सीखें, प्रगति ट्रैक करें और हर पाठ्यक्रम ऑफलाइन एक्सेस करें — भारत में कहीं भी।' },
  'download.hero.emailPlaceholder': { en: 'Your email address', hi: 'आपका ईमेल पता' },
  'download.hero.notifyBtn': { en: 'Notify me', hi: 'मुझे सूचित करें' },
  'download.hero.noSpam': { en: 'No spam. Only a notification when the app launches.', hi: 'कोई स्पैम नहीं। केवल ऐप लॉन्च होने पर एक सूचना।' },
  'download.hero.success': { en: "You're on the list. We'll email you when the app launches!", hi: 'आप सूची में हैं। ऐप लॉन्च होने पर हम आपको ईमेल करेंगे!' },
  'download.hero.emailError': { en: 'Please enter a valid email address', hi: 'कृपया एक वैध ईमेल पता दर्ज करें' },
  'download.features.heading': { en: 'What to expect in the app', hi: 'ऐप में क्या उम्मीद करें' },
  'download.features.f1.title': { en: 'All pathways offline', hi: 'सभी पाठ्यक्रम ऑफलाइन' },
  'download.features.f1.desc': { en: 'Download your learning pathway and access it without internet.', hi: 'अपना सीखने का पाठ्यक्रम डाउनलोड करें और इंटरनेट के बिना एक्सेस करें।' },
  'download.features.f2.title': { en: 'Mock tests on the go', hi: 'चलते-फिरते मॉक टेस्ट' },
  'download.features.f2.desc': { en: 'Practise LL questions during your commute.', hi: 'अपनी यात्रा के दौरान LL प्रश्नों का अभ्यास करें।' },
  'download.features.f3.title': { en: 'Signs quick reference', hi: 'संकेत त्वरित संदर्भ' },
  'download.features.f3.desc': { en: "Look up any traffic sign in seconds while you're learning.", hi: 'सीखते समय किसी भी यातायात संकेत को सेकंड में देखें।' },
  'download.features.f4.title': { en: 'Progress tracking', hi: 'प्रगति ट्रैकिंग' },
  'download.features.f4.desc': { en: "See how far you've come and what's next in your pathway.", hi: 'देखें आप कितनी दूर आए हैं और आपके पाठ्यक्रम में आगे क्या है।' },
  'download.footer': { en: 'Available for Android and iOS. Coming soon.', hi: 'Android और iOS के लिए उपलब्ध। जल्द आ रहा है।' },

  // ── PRACTICAL SKILLS PAGE ─────────────────────────────────────
  'skills.hero.title': { en: 'Practical Driving Skills', hi: 'व्यावहारिक ड्राइविंग कौशल' },
  'skills.hero.subtitle': { en: 'Step-by-step illustrated guides for the manoeuvres that matter most.', hi: 'सबसे महत्वपूर्ण युद्धाभ्यासों के लिए चरण-दर-चरण सचित्र गाइड।' },
  'skills.openGuide': { en: 'Open guide', hi: 'गाइड खोलें' },
  'skills.closeGuide': { en: 'Close', hi: 'बंद करें' },
  'skills.steps': { en: 'Steps', hi: 'चरण' },
  'skills.tips': { en: 'Tips', hi: 'सुझाव' },

  // ── GUIDES PAGE ──────────────────────────────────────────────
  'guides.hero.title': { en: 'Guides & Resources', hi: 'गाइड और संसाधन' },
  'guides.hero.subtitle': { en: 'In-depth guides on traffic rules, fines, and safe driving practices in India.', hi: 'भारत में यातायात नियमों, जुर्मानों और सुरक्षित ड्राइविंग प्रथाओं पर गहन गाइड।' },
  'guides.minRead': { en: 'min read', hi: 'मिनट पढ़ें' },
  'guides.lastReviewed': { en: 'Last reviewed', hi: 'अंतिम समीक्षा' },
  'guides.readGuide': { en: 'Read guide', hi: 'गाइड पढ़ें' },
  'guides.back': { en: '← All guides', hi: '← सभी गाइड' },
  'guides.disclaimer': { en: 'This content is for informational purposes only. Fines and rules vary by state and change over time.', hi: 'यह सामग्री केवल सूचनात्मक उद्देश्यों के लिए है। जुर्माना और नियम राज्य के अनुसार भिन्न होते हैं।' },

  // ── MOCK TEST ────────────────────────────────────────────────
  'mocktest.heading': { en: 'LL Mock Test', hi: 'LL मॉक टेस्ट' },
  'mocktest.subtitle': { en: '10 official-style questions. Takes about 5 minutes.', hi: '10 आधिकारिक-शैली के प्रश्न। लगभग 5 मिनट लगते हैं।' },
  'mocktest.progress': { en: 'Question', hi: 'प्रश्न' },
  'mocktest.results.heading': { en: 'Your result', hi: 'आपका परिणाम' },
  'mocktest.results.pass': { en: 'Pass — well done!', hi: 'पास — बहुत अच्छे!' },
  'mocktest.results.fail': { en: 'Keep practising', hi: 'अभ्यास जारी रखें' },
  'mocktest.results.retake': { en: 'Retake test', hi: 'टेस्ट फिर दें' },
  'mocktest.results.review': { en: 'Review wrong answers', hi: 'गलत उत्तर देखें' },

  // ── COMMON UI ────────────────────────────────────────────────
  'common.source': { en: 'Source', hi: 'स्रोत' },
  'common.mockTest': { en: 'Mock Test', hi: 'मॉक टेस्ट' },
  'common.viewAll': { en: 'View all', hi: 'सभी देखें' },
  'common.close': { en: 'Close', hi: 'बंद करें' },
  'common.back': { en: 'Back', hi: 'वापस' },
  'common.next': { en: 'Next', hi: 'अगला' },
  'common.comingSoon': { en: 'Coming soon', hi: 'जल्द आ रहा है' },
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: (key) => key,
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')
  const t = (key: string): string => translations[key]?.[language] ?? key
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
