'use client'
import Link from 'next/link'
import { ArrowRight, Shield, Lock, Users, Heart } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { useLanguage } from '@/context/LanguageContext'

export default function WomensProgrammePage() {
  const { language, t } = useLanguage()
  const isHi = language === 'hi'

  const stages = [
    {
      icon: '😰',
      label: isHi ? 'भय और हिचकिचाहट' : 'Fear & hesitation',
      desc: isHi ? 'घबराना ठीक है। लाखों महिलाएं ठीक ऐसा ही महसूस करती हैं।' : "It's okay to be nervous. Millions of women feel exactly this way.",
    },
    {
      icon: '📚',
      label: isHi ? 'ज्ञान की नींव' : 'Knowledge foundation',
      desc: isHi ? 'सिद्धांत, संकेत और नियम — अपनी भाषा में, अपनी गति से।' : 'Theory, signs, and rules — in your own language, at your own pace.',
    },
    {
      icon: '🌱',
      label: isHi ? 'पहली हल्की ड्राइव' : 'First gentle drives',
      desc: isHi ? 'शांत सड़कें, महिला प्रशिक्षक, दोहरे नियंत्रण वाला वाहन। कोई दबाव नहीं।' : 'Quiet roads, women instructor, dual-control vehicle. No pressure.',
    },
    {
      icon: '🏙️',
      label: isHi ? 'वास्तविक दुनिया का अनुभव' : 'Real-world exposure',
      desc: isHi ? 'शहर का यातायात, हॉर्न, तंग जगहें — हर कदम पर सहायता के साथ।' : 'City traffic, honking, tight spaces — with support every step.',
    },
    {
      icon: '✨',
      label: isHi ? 'आत्मविश्वास और स्वतंत्रता' : 'Confidence & independence',
      desc: isHi ? 'अकेले ड्राइव करना। जहां चाहें। अपनी शर्तों पर।' : 'Driving alone. Wherever you want. On your terms.',
    },
  ]

  const privacyPromises = [
    { icon: <Users className="w-5 h-5" />, titleKey: 'women.promise1.title', descKey: 'women.promise1.desc' },
    { icon: <Lock className="w-5 h-5" />,  titleKey: 'women.promise2.title', descKey: 'women.promise2.desc' },
    { icon: <Shield className="w-5 h-5" />, titleKey: 'women.promise3.title', descKey: 'women.promise3.desc' },
    { icon: <Heart className="w-5 h-5" />,  titleKey: 'women.promise4.title', descKey: 'women.promise4.desc' },
  ]

  const testimonials = [
    {
      name: 'Kavitha R.', city: 'Chennai',
      quote: isHi
        ? 'मैंने पहले दो बार सीखने की कोशिश की और दोनों बार छोड़ दिया। महिला प्रशिक्षक ने मुझे सुरक्षित महसूस कराया। कोई डांट नहीं, कोई अधीरता नहीं। बस शांत मार्गदर्शन।'
        : 'I had tried to learn twice before and gave up both times. The women instructor made me feel safe. No scolding, no impatience. Just calm guidance.',
    },
    {
      name: 'Zara M.', city: 'Mumbai',
      quote: isHi
        ? 'शादी के बाद मुंबई आई और यातायात में पूरी तरह खो गई। रिफ्रेशर पाठ्यक्रम ने ठीक वही समझा जो मुझे चाहिए था — कौशल नहीं, आत्मविश्वास फिर से बनाना।'
        : "I moved to Mumbai after marriage and was completely lost in the traffic. The refresher pathway understood exactly what I needed — rebuilding confidence, not just skills.",
    },
    {
      name: 'Sunita D.', city: 'Jaipur',
      quote: isHi
        ? 'जब भी मैं धीरे चलाती या गलती करती तो हमेशा आलोचना होती। यहां कोई आलोचना नहीं। पिछले हफ्ते पहली बार 5 साल में अकेले बाजार गई।'
        : 'I always felt judged when I drove slowly or made mistakes. Here, there is no judgment. I drove to the market alone last week for the first time in 5 years.',
    },
    {
      name: 'Preethi N.', city: 'Bengaluru',
      quote: isHi
        ? 'मॉक टेस्ट मेरे असली LL टेस्ट से लगभग एक जैसे थे। पहली बार में पास! और यातायात संकेत गाइड वाकई मजेदार था।'
        : "The mock tests were almost identical to my actual LL test. Passed first try! And the traffic signs guide was genuinely fun to use.",
    },
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-ink text-white">
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <div className="absolute top-10 right-20 w-80 h-80 rounded-full bg-accent" />
          <div className="absolute bottom-10 left-10 w-60 h-60 rounded-full bg-white" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-sm font-medium mb-8">
              ✨ {t('women.hero.badge')}
            </div>
            <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              {isHi ? 'आप स्टीयरिंग व्हील\nपर हैं।' : <>You belong<br />behind the wheel.</>}
            </h1>
            <p className="text-white/80 text-xl leading-relaxed mb-8 max-w-2xl">{t('women.hero.subtitle')}</p>
            <Link
              href="/pathways/confident-woman-driver"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-accent text-ink font-bold text-lg hover:bg-accent/90 transition-all hover:scale-[1.02]"
            >
              {t('women.hero.cta')} <ArrowRight className="w-5 h-5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Honest statement */}
      <section className="py-16 bg-accent-soft border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <blockquote className="font-heading text-2xl sm:text-3xl font-bold text-ink leading-snug">
              &ldquo;{t('women.quote').replace(/^"/, '').replace(/"$/, '')}&rdquo;
            </blockquote>
            <p className="text-ink-soft mt-4 text-sm">{t('women.quote.author')}</p>
          </Reveal>
        </div>
      </section>

      {/* Fear → Confidence progression */}
      <section className="py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-heading text-4xl font-bold text-ink mb-4 text-center">{t('women.journey.heading')}</h2>
          <p className="text-ink-soft text-center text-lg mb-16 max-w-xl mx-auto">{t('women.journey.subheading')}</p>
        </Reveal>
        <div className="relative">
          <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-border hidden sm:block" aria-hidden="true" />
          <Stagger className="space-y-6">
            {stages.map((stage, i) => (
              <StaggerItem key={stage.label}>
                <div className="flex items-start gap-6">
                  <div className="relative z-10 w-16 h-16 rounded-2xl bg-surface border-2 border-border flex items-center justify-center text-2xl shrink-0">
                    {stage.icon}
                    <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">
                      {i + 1}
                    </div>
                  </div>
                  <div className="bg-surface rounded-2xl border border-border p-5 flex-1">
                    <h3 className="font-heading font-bold text-ink mb-1">{stage.label}</h3>
                    <p className="text-ink-soft text-sm">{stage.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Privacy promises */}
      <section className="py-20 bg-surface border-t border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-4xl font-bold text-ink mb-4 text-center">{t('women.promises.heading')}</h2>
            <p className="text-ink-soft text-center text-lg mb-12">{t('women.promises.subheading')}</p>
          </Reveal>
          <Stagger className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {privacyPromises.map((promise) => (
              <StaggerItem key={promise.titleKey}>
                <div className="bg-bg rounded-2xl border border-border p-6">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                    {promise.icon}
                  </div>
                  <h3 className="font-heading font-bold text-ink mb-2">{t(promise.titleKey)}</h3>
                  <p className="text-ink-soft text-sm leading-relaxed">{t(promise.descKey)}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* What women say */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-heading text-3xl font-bold text-ink mb-10 text-center">{t('women.testimonials.heading')}</h2>
        </Reveal>
        <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial) => (
            <StaggerItem key={testimonial.name}>
              <div className="bg-surface rounded-2xl border border-border p-6">
                <blockquote className="text-ink-soft italic leading-relaxed mb-4">&ldquo;{testimonial.quote}&rdquo;</blockquote>
                <p className="font-semibold text-ink text-sm">{testimonial.name}</p>
                <p className="text-xs text-ink-soft">{testimonial.city}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="font-heading text-4xl font-bold mb-4">{t('women.cta2.heading')}</h2>
            <p className="text-white/80 text-lg mb-8">{t('women.cta2.subtitle')}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/pathways/confident-woman-driver" className="px-8 py-4 rounded-xl bg-accent text-ink font-bold hover:bg-accent/90 transition-all hover:scale-[1.02] flex items-center gap-2 justify-center">
                {t('women.cta2.btn1')} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/traffic-signs" className="px-8 py-4 rounded-xl border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition-all hover:scale-[1.02]">
                {t('women.cta2.btn2')}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
