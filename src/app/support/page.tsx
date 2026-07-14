'use client'
import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { ChevronDown, CheckCircle } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { useLanguage } from '@/context/LanguageContext'

export default function SupportPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [form, setForm] = useState({ name: '', email: '', message: '', consent: false, submitted: false, errors: {} as Record<string, string> })
  const reduced = useReducedMotion()
  const { language, t } = useLanguage()
  const isHi = language === 'hi'

  const faqs = [
    {
      q: isHi ? 'क्या DriveConfident ड्राइविंग लाइसेंस जारी करता है?' : 'Does DriveConfident issue driving licences?',
      a: isHi ? 'नहीं। DriveConfident केवल एक शैक्षणिक मंच है। हम लाइसेंस जारी नहीं करते, किसी भी RTO से संबद्ध नहीं हैं, और किसी भी सरकारी लाइसेंसिंग प्राधिकरण से हमारा कोई संबंध नहीं है।' : 'No. DriveConfident is an educational platform only. We do not issue licences, are not affiliated with any RTO, and have no connection to any government licensing authority.',
    },
    {
      q: isHi ? 'क्या सामग्री सटीक और अद्यतित है?' : 'Is the content accurate and up to date?',
      a: isHi ? 'हम कानून और जुर्माने की सामग्री को सटीक रखने का हर संभव प्रयास करते हैं। कानून से संबंधित प्रत्येक सामग्री पर "अंतिम समीक्षा" तारीख दिखाई जाती है।' : 'We make every effort to keep law and fine content accurate. Each piece of law-related content shows a "last reviewed" date. However, traffic laws vary by state and change over time — always verify critical information at your local RTO.',
    },
    {
      q: isHi ? 'मैं अपने पास ड्राइविंग स्कूल कैसे खोजूं?' : 'How do I find a driving school near me?',
      a: isHi ? 'हमारे ड्राइविंग स्कूल डायरेक्टरी का उपयोग करें और शहर के अनुसार फ़िल्टर करें। वहां सूचीबद्ध स्कूल केवल संदर्भ के लिए हैं — बुकिंग से पहले हमेशा स्वतंत्र रूप से सत्यापित करें।' : 'Use our Driving Schools directory and filter by city. Schools listed there are for reference only — we cannot guarantee their current status. Always verify independently before booking.',
    },
    {
      q: isHi ? 'क्या मॉक टेस्ट असली RTO टेस्ट जैसा है?' : 'Is the mock test the same as the real RTO test?',
      a: isHi ? 'हमारा मॉक टेस्ट आधिकारिक LL टेस्ट की शैली और विषय कवरेज पर आधारित है, लेकिन यह आधिकारिक रूप से समर्थित नहीं है। इसे अभ्यास और तैयारी के रूप में उपयोग करें।' : "Our mock test is based on the style and topic coverage of the official LL test, but it is not officially endorsed or guaranteed to match any specific state's test. Use it as practice and preparation, not as a guarantee.",
    },
    {
      q: isHi ? 'क्या मंच मुफ्त है?' : 'Is the platform free?',
      a: isHi ? 'हां। सभी शैक्षणिक सामग्री, मॉक टेस्ट, यातायात संकेत लाइब्रेरी और पाठ्यक्रम गाइड मुफ्त हैं।' : 'Yes. All educational content, mock tests, traffic sign library, and pathway guides are free. We may introduce optional paid features in the future, but will always say so clearly.',
    },
    {
      q: isHi ? 'मैं गलत जानकारी की रिपोर्ट कैसे करूं?' : 'How do I report inaccurate information?',
      a: isHi ? 'नीचे दिए गए संपर्क फॉर्म का उपयोग करें और समस्या का वर्णन करें। हम सटीकता को गंभीरता से लेते हैं।' : 'Use the contact form below and describe the issue. We take accuracy seriously and will review and update content promptly.',
    },
    {
      q: isHi ? 'क्या मोबाइल ऐप है?' : 'Is there a mobile app?',
      a: isHi ? 'मोबाइल ऐप विकास में है और अभी तक उपलब्ध नहीं है। इस साइट पर "डाउनलोड" प्रॉम्प्ट केवल प्रतीक्षा सूची में शामिल होने के लिए हैं।' : 'The mobile app is in development and is not yet available. Any "download" prompts on this site are for joining a waiting list only.',
    },
    {
      q: isHi ? 'क्या मेरा व्यक्तिगत डेटा सुरक्षित है?' : 'Is my personal data safe?',
      a: isHi ? 'यह एक डेमो/शैक्षणिक साइट है। प्रोडक्शन संस्करण में, हम DPDP अनुपालन के तहत काम करेंगे। इस पृष्ठ पर संपर्क फॉर्म गैर-कार्यात्मक है — कोई डेटा प्रसारित नहीं होता।' : 'This is a demo/educational site. In a production version, we would operate under DPDP compliance. The contact form on this page is non-functional — no data is transmitted.',
    },
  ]

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = t('support.err.name')
    if (!form.email.trim() || !form.email.includes('@')) e.email = t('support.err.email')
    if (!form.message.trim()) e.message = t('support.err.message')
    if (!form.consent) e.consent = t('support.err.consent')
    return e
  }

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setForm((f) => ({ ...f, errors: errs })); return }
    setForm((f) => ({ ...f, submitted: true, errors: {} }))
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Hero */}
      <section className="py-16 bg-gradient-to-b from-surface to-bg border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h1 className="font-heading text-5xl font-bold text-ink mb-4">{t('support.hero.title')}</h1>
            <p className="text-ink-soft text-xl max-w-xl mx-auto">{t('support.hero.subtitle')}</p>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Reveal>
          <h2 className="font-heading text-3xl font-bold text-ink mb-8">{t('support.faq.heading')}</h2>
        </Reveal>
        <Stagger className="space-y-3">
          {faqs.map((faq, i) => (
            <StaggerItem key={i}>
              <div className="bg-surface rounded-2xl border border-border overflow-hidden">
                <button
                  className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-bg transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                >
                  <span className="font-medium text-ink">{faq.q}</span>
                  <motion.div animate={{ rotate: openFaq === i ? 180 : 0 }} transition={{ duration: 0.2 }}>
                    <ChevronDown className="w-5 h-5 text-ink-soft shrink-0" aria-hidden="true" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduced ? 0 : 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-ink-soft text-sm leading-relaxed border-t border-border pt-3">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Contact form */}
      <section className="py-16 bg-surface border-t border-border">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold text-ink mb-4">{t('support.contact.heading')}</h2>
            <p className="text-ink-soft mb-8 text-sm">{t('support.contact.note')}</p>
          </Reveal>

          {form.submitted ? (
            <motion.div
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-bg rounded-2xl border border-success/30 p-8 text-center"
            >
              <CheckCircle className="w-12 h-12 text-success mx-auto mb-4" aria-hidden="true" />
              <h3 className="font-heading text-xl font-bold text-ink mb-2">{t('support.form.success.title')}</h3>
              <p className="text-ink-soft text-sm">{t('support.form.success.body')}</p>
              <button
                onClick={() => setForm({ name: '', email: '', message: '', consent: false, submitted: false, errors: {} })}
                className="mt-6 px-6 py-3 rounded-xl bg-primary text-white font-semibold"
              >
                {t('support.form.success.btn')}
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="bg-bg rounded-2xl border border-border p-8 space-y-5">
              <div>
                <label className="block text-sm font-medium text-ink mb-1" htmlFor="sup-name">{t('support.form.name')}</label>
                <input
                  id="sup-name" type="text" value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className={`w-full px-4 py-2.5 rounded-xl border ${form.errors.name ? 'border-danger' : 'border-border'} bg-surface text-ink focus:outline-none focus:ring-2 focus:ring-primary/30`}
                  placeholder={t('support.form.namePlaceholder')}
                />
                {form.errors.name && <p className="text-xs text-danger mt-1" role="alert">{form.errors.name}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-1" htmlFor="sup-email">{t('support.form.email')}</label>
                <input
                  id="sup-email" type="email" value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className={`w-full px-4 py-2.5 rounded-xl border ${form.errors.email ? 'border-danger' : 'border-border'} bg-surface text-ink focus:outline-none focus:ring-2 focus:ring-primary/30`}
                  placeholder={t('support.form.emailPlaceholder')}
                />
                {form.errors.email && <p className="text-xs text-danger mt-1" role="alert">{form.errors.email}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-1" htmlFor="sup-msg">{t('support.form.message')}</label>
                <textarea
                  id="sup-msg" rows={4} value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  className={`w-full px-4 py-2.5 rounded-xl border ${form.errors.message ? 'border-danger' : 'border-border'} bg-surface text-ink focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none`}
                  placeholder={t('support.form.messagePlaceholder')}
                />
                {form.errors.message && <p className="text-xs text-danger mt-1" role="alert">{form.errors.message}</p>}
              </div>
              <div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => setForm((f) => ({ ...f, consent: e.target.checked }))}
                    className="mt-0.5 accent-primary"
                  />
                  <span className="text-sm text-ink-soft">{t('support.form.consent')}</span>
                </label>
                {form.errors.consent && <p className="text-xs text-danger mt-1" role="alert">{form.errors.consent}</p>}
              </div>
              <button type="submit" className="w-full py-3.5 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-all">
                {t('support.form.submit')}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
