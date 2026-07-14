'use client'
import Link from 'next/link'
import { ArrowRight, AlertCircle, CheckCircle, Clock, FileText } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { useLanguage } from '@/context/LanguageContext'

export default function LearnersLicencePage() {
  const { language, t } = useLanguage()
  const isHi = language === 'hi'

  const steps = [
    {
      step: '01',
      title: isHi ? 'पात्रता जांचें' : 'Check eligibility',
      desc: isHi
        ? 'आपकी आयु कम से कम 18 वर्ष होनी चाहिए (गियरलेस वाहनों के लिए 50cc तक 16)। आपको आयु और पते का प्रमाण चाहिए।'
        : 'You must be at least 18 years old (16 for gearless vehicles up to 50cc). You need proof of age and address.',
      icon: <CheckCircle className="w-5 h-5" />,
    },
    {
      step: '02',
      title: isHi ? 'दस्तावेज़ इकट्ठा करें' : 'Gather documents',
      desc: isHi
        ? 'आयु प्रमाण (आधार, पासपोर्ट, 10वीं की मार्कशीट), पते का प्रमाण, पासपोर्ट फोटो और फॉर्म 1।'
        : 'Age proof (Aadhaar, passport, 10th mark sheet), address proof, passport photos, and Form 1.',
      icon: <FileText className="w-5 h-5" />,
    },
    {
      step: '03',
      title: isHi ? 'ऑनलाइन या RTO में आवेदन करें' : 'Apply online or at RTO',
      desc: isHi
        ? 'sarathi.parivahan.gov.in या निकटतम RTO पर जाएं। शुल्क (लगभग ₹200) भरें और टेस्ट स्लॉट बुक करें।'
        : 'Visit sarathi.parivahan.gov.in or your nearest RTO. Pay the fee (approx. ₹200) and book a test slot.',
      icon: <ArrowRight className="w-5 h-5" />,
    },
    {
      step: '04',
      title: isHi ? 'सिद्धांत परीक्षा पास करें' : 'Pass the theory test',
      desc: isHi
        ? 'यातायात संकेत, सड़क नियम और सुरक्षित ड्राइविंग व्यवहार पर 15–20 बहुविकल्पीय प्रश्न। पास अंक राज्य के अनुसार भिन्न होते हैं।'
        : '15–20 multiple choice questions on traffic signs, road rules, and safe driving behaviour. Pass mark varies by state.',
      icon: <CheckCircle className="w-5 h-5" />,
    },
    {
      step: '05',
      title: isHi ? 'LL प्राप्त करें' : 'Receive your LL',
      desc: isHi
        ? 'आपका लर्नर लाइसेंस 6 महीने के लिए वैध है। "L" बोर्ड प्रदर्शित करें और हमेशा लाइसेंसधारी चालक के साथ ड्राइव करें।'
        : "Your Learner's Licence is valid for 6 months. Display an \"L\" board and always drive with a licensed driver present.",
      icon: <Clock className="w-5 h-5" />,
    },
    {
      step: '06',
      title: isHi ? 'स्थायी लाइसेंस के लिए आवेदन करें' : 'Apply for Permanent Licence',
      desc: isHi
        ? 'न्यूनतम 30 दिन की सीखने की अवधि के बाद, RTO में अपने स्थायी ड्राइविंग लाइसेंस के लिए आवेदन करें।'
        : 'After a minimum 30-day learning period, apply for your Permanent Driving Licence at the RTO.',
      icon: <CheckCircle className="w-5 h-5" />,
    },
  ]

  const faqs = [
    {
      q: isHi ? 'क्या मैं लर्नर लाइसेंस के साथ अकेले ड्राइव कर सकता/सकती हूं?' : "Can I drive alone with a Learner's Licence?",
      a: isHi ? 'नहीं। आपको हमेशा वैध स्थायी ड्राइविंग लाइसेंस रखने वाले व्यक्ति के साथ होना चाहिए।' : 'No. You must always be accompanied by a person holding a valid Permanent Driving Licence.',
    },
    {
      q: isHi ? 'लर्नर लाइसेंस कितने समय के लिए वैध है?' : "How long is a Learner's Licence valid?",
      a: isHi ? 'जारी होने की तारीख से छह महीने।' : 'Six months from the date of issue.',
    },
    {
      q: isHi ? 'अगर स्थायी लाइसेंस मिलने से पहले LL समाप्त हो जाए तो क्या होगा?' : 'What happens if my LL expires before I get my Permanent Licence?',
      a: isHi ? 'आपको नए लर्नर लाइसेंस के लिए आवेदन करना और भुगतान करना होगा। कोई अनुग्रह अवधि नहीं है।' : "You will need to apply and pay for a new Learner's Licence. There is no grace period.",
    },
    {
      q: isHi ? 'क्या मुझे "L" बोर्ड प्रदर्शित करना होगा?' : 'Do I need to display an "L" board?',
      a: isHi ? 'हां। "L" बोर्ड जिस वाहन को आप चला रहे हैं उसके आगे और पीछे स्पष्ट रूप से प्रदर्शित होना चाहिए।' : 'Yes. The "L" board must be displayed clearly on the front and back of the vehicle you are driving.',
    },
    {
      q: isHi ? 'क्या LL परीक्षा क्षेत्रीय भाषाओं में उपलब्ध है?' : 'Is the LL test available in regional languages?',
      a: isHi ? 'हां। परीक्षा अधिकांश RTO और Sarathi पोर्टल पर कई भारतीय क्षेत्रीय भाषाओं में उपलब्ध है।' : 'Yes. The test is available in many Indian regional languages at most RTOs and on the Sarathi portal.',
    },
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Disclaimer banner */}
      <div className="bg-accent-soft border-b border-accent/20 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-3">
          <AlertCircle className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
          <p className="text-sm text-ink-soft">
            <strong className="text-ink">{t('ll.disclaimer.bold')}</strong> {t('ll.disclaimer.rest')}
          </p>
        </div>
      </div>

      {/* Hero */}
      <section className="py-20 bg-gradient-to-b from-surface to-bg border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <FileText className="w-4 h-4" /> {t('ll.hero.badge')}
            </div>
            <h1 className="font-heading text-5xl sm:text-6xl font-bold text-ink mb-6">{t('ll.hero.title')}</h1>
            <p className="text-ink-soft text-xl leading-relaxed mb-8 max-w-2xl">{t('ll.hero.subtitle')}</p>
            <Link
              href="/learners-licence/mock-test"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-white font-semibold text-lg hover:bg-primary-dark transition-all hover:scale-[1.02] shadow-lg shadow-primary/20"
            >
              {t('ll.hero.cta')} <ArrowRight className="w-5 h-5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Steps */}
      <section className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-heading text-3xl font-bold text-ink mb-12">{t('ll.steps.heading')}</h2>
        </Reveal>
        <Stagger className="space-y-6">
          {steps.map((step, i) => (
            <StaggerItem key={step.step}>
              <div className="flex gap-6 bg-surface rounded-2xl p-6 border border-border">
                <div className="flex flex-col items-center gap-2 shrink-0">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    {step.icon}
                  </div>
                  {i < steps.length - 1 && <div className="w-px flex-1 bg-border min-h-4" />}
                </div>
                <div>
                  <span className="text-xs font-mono text-ink/30 block mb-1">{t('ll.steps.step')} {step.step}</span>
                  <h3 className="font-heading font-bold text-ink text-lg mb-2">{step.title}</h3>
                  <p className="text-ink-soft">{step.desc}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-surface border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold text-ink mb-8">{t('ll.faq.heading')}</h2>
          </Reveal>
          <Stagger className="space-y-4">
            {faqs.map((item) => (
              <StaggerItem key={item.q}>
                <div className="bg-bg rounded-xl border border-border p-5">
                  <h3 className="font-semibold text-ink mb-2">{item.q}</h3>
                  <p className="text-ink-soft text-sm">{item.a}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="font-heading text-4xl font-bold mb-4">{t('ll.cta.heading')}</h2>
            <p className="text-white/80 text-lg mb-8">{t('ll.cta.subtitle')}</p>
            <Link
              href="/learners-licence/mock-test"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-accent text-ink font-bold text-lg hover:bg-accent/90 transition-all hover:scale-[1.02]"
            >
              {t('ll.cta.btn')} <ArrowRight className="w-5 h-5" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
