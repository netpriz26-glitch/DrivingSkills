'use client'
import Link from 'next/link'
import { motion, useReducedMotion, useInView } from 'motion/react'
import { useRef, useEffect, useState } from 'react'
import { ArrowRight, BookOpen, ShieldCheck, Map, Star, ChevronRight } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import HeroAnimation from '@/components/ui/HeroAnimation'
import { stats } from '@/content/stats'
import { signs } from '@/content/signs'
import SignCard from '@/components/ui/SignCard'
import { useLanguage } from '@/context/LanguageContext'

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!inView) return
    if (reduced) { setCount(target); return }
    const duration = 1800
    const steps = 60
    const increment = target / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(current))
    }, duration / steps)
    return () => clearInterval(timer)
  }, [inView, target, reduced])

  const formatted = target >= 1000
    ? count.toLocaleString('en-IN')
    : count % 1 !== 0 ? count.toFixed(1) : count.toString()

  return <span ref={ref}>{formatted}{suffix}</span>
}

export default function HomePage() {
  const reduced = useReducedMotion()
  const { language, t } = useLanguage()
  const isHi = language === 'hi'

  const h1Words = t('hero.headline1').split(' ')
  const h2Words = t('hero.headline2').split(' ')
  const heroWords = [
    ...h1Words.map((w) => ({ word: w, primary: false })),
    ...h2Words.map((w) => ({ word: w, primary: true })),
  ]

  const testimonials = [
    {
      name: 'Priya Sharma',
      city: 'Bengaluru',
      quote: isHi
        ? 'मैं शहर के यातायात से बहुत डरती थी। कॉन्फिडेंट वुमन प्रोग्राम पर 3 हफ्ते बाद, पहली बार अकेले काम पर गई। महिला प्रशिक्षक ने पूरा फर्क किया।'
        : "I was terrified of city traffic. After 3 weeks on the Confident Woman programme, I drove to work alone for the first time. The women instructor made all the difference.",
      rating: 5,
      pathway: isHi ? 'आत्मविश्वासी महिला चालक' : 'Confident Woman Driver',
    },
    {
      name: 'Meera Nair',
      city: 'Kochi',
      quote: isHi
        ? 'सिर्फ एक हफ्ते की तैयारी के बाद पहली बार में LL टेस्ट पास किया। मॉक टेस्ट असली RTO टेस्ट से लगभग एक जैसे थे।'
        : 'Passed my LL test first try after just one week of prep. The mock tests were almost identical to the actual RTO test. Highly recommend!',
      rating: 5,
      pathway: isHi ? 'RTO लाइसेंस तैयारी' : 'RTO Licence Prep',
    },
    {
      name: 'Anita Gupta',
      city: 'Delhi',
      quote: isHi
        ? 'मेरे पास 10 साल का लाइसेंस था लेकिन नए शहर में आने के बाद शायद ही ड्राइव किया। रिफ्रेशर पाठ्यक्रम ने धीरे-धीरे आत्मविश्वास फिर बनाया।'
        : 'I had a licence for 10 years but barely drove after moving to a new city. The Refresher pathway helped me rebuild confidence gradually. No judgment, just support.',
      rating: 5,
      pathway: isHi ? 'रिफ्रेशर कार्यक्रम' : 'Refresher Programme',
    },
  ]

  const pillars = [
    {
      icon: <BookOpen className="w-6 h-6" />,
      step: '01',
      titleKey: 'home.pillar1.title',
      descKey: 'home.pillar1.desc',
      color: 'text-primary',
      bg: 'bg-primary/10',
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      step: '02',
      titleKey: 'home.pillar2.title',
      descKey: 'home.pillar2.desc',
      color: 'text-accent',
      bg: 'bg-accent/10',
    },
    {
      icon: <Map className="w-6 h-6" />,
      step: '03',
      titleKey: 'home.pillar3.title',
      descKey: 'home.pillar3.desc',
      color: 'text-lilac',
      bg: 'bg-lilac/10',
    },
  ]

  const womenFeatures = [
    t('home.women.f1'),
    t('home.women.f2'),
    t('home.women.f3'),
    t('home.women.f4'),
  ]

  const pathwayCards = [
    { icon: '🚗', titleKey: 'home.pathway.firstTime', slug: 'first-time-car-driver', durationKey: 'home.pathway.30days' },
    { icon: '✨', titleKey: 'home.pathway.woman',     slug: 'confident-woman-driver',      durationKey: 'home.pathway.30days' },
    { icon: '🛵', titleKey: 'home.pathway.scooter',   slug: 'scooter-two-wheeler-safety',  durationKey: 'home.pathway.21days' },
    { icon: '📋', titleKey: 'home.pathway.rto',       slug: 'rto-learners-licence-prep',   durationKey: 'home.pathway.7days' },
  ]

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-bg via-surface to-accent-soft">
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-20 right-10 w-64 h-64 rounded-full opacity-20"
            style={{ background: 'radial-gradient(circle, var(--primary), transparent)' }}
            animate={reduced ? {} : { scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute bottom-20 left-10 w-48 h-48 rounded-full opacity-15"
            style={{ background: 'radial-gradient(circle, var(--accent), transparent)' }}
            animate={reduced ? {} : { scale: [1, 1.15, 1], opacity: [0.15, 0.25, 0.15] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-xl">
              {/* Pill badge */}
              <motion.div
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-soft border border-accent/30 text-sm font-medium text-primary mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-accent inline-block" />
                {t('hero.badge')}
              </motion.div>

              {/* Headline — words stagger in */}
              <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-ink mb-6 leading-tight">
                {heroWords.map(({ word, primary }, i) => (
                  <motion.span
                    key={word + i}
                    className={primary ? 'text-primary' : ''}
                    initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.15, ease: 'easeOut' }}
                    style={{ display: 'inline-block', marginRight: '0.25em' }}
                  >
                    {word}
                  </motion.span>
                ))}
              </h1>

              <motion.p
                className="text-lg sm:text-xl text-ink-soft mb-10 max-w-lg leading-relaxed"
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
              >
                {t('hero.subtitle')}
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-4"
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.9 }}
              >
                <Link
                  href="/pathways"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-primary text-white font-semibold text-base hover:bg-primary-dark transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-primary/20"
                >
                  {t('hero.cta1')} <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/learners-licence/mock-test"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-border bg-surface text-ink font-semibold text-base hover:border-primary hover:text-primary transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  {t('hero.cta2')}
                </Link>
              </motion.div>
            </div>

            {/* Hero animation — right column */}
            <div className="hidden lg:flex items-center justify-center">
              <HeroAnimation />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-ink text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-center text-white/50 text-sm font-medium uppercase tracking-wider mb-12">
              {t('home.stats.heading')}
            </p>
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <Reveal key={stat.display} delay={i * 0.1}>
                <div className="text-center">
                  <div className="font-heading text-4xl sm:text-5xl font-bold text-accent mb-2">
                    <AnimatedCounter target={stat.value} />
                    {stat.display.includes('%') ? '%' : ''}
                  </div>
                  <p className="text-white/70 text-sm font-medium">{stat.label}</p>
                  <p className="text-white/40 text-xs mt-1">{stat.sublabel}</p>
                  <p className="text-white/30 text-xs mt-2">{t('common.source')}: {stat.source}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3-pillar model */}
      <section className="py-24 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <h2 className="font-heading text-4xl sm:text-5xl font-bold text-ink mb-4">
                {t('home.pillars.heading')}
              </h2>
              <p className="text-ink-soft text-lg max-w-2xl mx-auto">
                {t('home.pillars.subheading')}
              </p>
            </div>
          </Reveal>
          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar) => (
              <StaggerItem key={pillar.step}>
                <motion.div
                  className="relative bg-surface rounded-2xl p-8 border border-border shadow-sm hover:shadow-lg transition-all duration-300"
                  whileHover={reduced ? {} : { y: -4 }}
                >
                  <div className={`w-12 h-12 ${pillar.bg} rounded-xl flex items-center justify-center mb-6 ${pillar.color}`}>
                    {pillar.icon}
                  </div>
                  <span className="text-xs font-mono text-ink/30 mb-2 block">{pillar.step}</span>
                  <h3 className="font-heading text-xl font-bold text-ink mb-3">{t(pillar.titleKey)}</h3>
                  <p className="text-ink-soft leading-relaxed">{t(pillar.descKey)}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Women's programme band */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <Reveal className="flex-1">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-sm font-medium mb-6">
                  <span>✨</span> {t('home.women.badge')}
                </div>
                <h2 className="font-heading text-4xl sm:text-5xl font-bold mb-4">
                  {t('home.women.heading')}
                </h2>
                <p className="text-white/80 text-lg leading-relaxed mb-8 max-w-lg">
                  {t('home.women.desc')}
                </p>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {womenFeatures.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-white/90 text-sm">
                      <div className="w-5 h-5 rounded-full bg-accent/30 flex items-center justify-center shrink-0">
                        <span className="text-accent text-xs">✓</span>
                      </div>
                      {feature}
                    </div>
                  ))}
                </div>
                <Link
                  href="/womens-programme"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-accent text-ink font-semibold hover:bg-accent/90 transition-all hover:scale-[1.02]"
                >
                  {t('home.women.cta')} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>

            {/* Confidence visual */}
            <Reveal delay={0.2} className="flex-1 flex justify-center">
              <div className="relative w-80">
                <svg viewBox="0 0 320 320" className="w-full" aria-hidden="true">
                  <circle cx="160" cy="160" r="140" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                  <circle cx="160" cy="160" r="100" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                  <circle cx="160" cy="160" r="60" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                  <circle cx="160" cy="130" r="24" fill="rgba(255,255,255,0.8)" />
                  <path d="M120 200 Q160 160 200 200 Q210 230 160 240 Q110 230 120 200Z" fill="rgba(255,255,255,0.8)" />
                  <circle cx="160" cy="195" r="22" stroke="var(--accent)" strokeWidth="3" fill="none" />
                  <circle cx="160" cy="195" r="8" stroke="var(--accent)" strokeWidth="2" fill="none" />
                  <line x1="160" y1="173" x2="160" y2="187" stroke="var(--accent)" strokeWidth="2" />
                  <line x1="138" y1="195" x2="152" y2="195" stroke="var(--accent)" strokeWidth="2" />
                  <line x1="168" y1="195" x2="182" y2="195" stroke="var(--accent)" strokeWidth="2" />
                </svg>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Pathways teaser */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="font-heading text-4xl sm:text-5xl font-bold text-ink mb-3">
                  {t('home.pathways.heading')}
                </h2>
                <p className="text-ink-soft text-lg">{t('home.pathways.subheading')}</p>
              </div>
              <Link href="/pathways" className="hidden sm:flex items-center gap-1 text-primary font-semibold hover:gap-2 transition-all">
                {t('home.pathways.viewAll')} <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
          <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {pathwayCards.map((pathway) => (
              <StaggerItem key={pathway.slug}>
                <motion.div whileHover={reduced ? {} : { y: -4 }} className="group">
                  <Link href={`/pathways/${pathway.slug}`} className="block bg-bg rounded-2xl p-6 border border-border hover:border-primary/30 hover:shadow-md transition-all duration-300">
                    <div className="text-3xl mb-4">{pathway.icon}</div>
                    <h3 className="font-heading font-semibold text-ink mb-2 group-hover:text-primary transition-colors">{t(pathway.titleKey)}</h3>
                    <p className="text-ink-soft text-sm">{t(pathway.durationKey)}</p>
                  </Link>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.3}>
            <div className="mt-6 text-center sm:hidden">
              <Link href="/pathways" className="inline-flex items-center gap-1 text-primary font-semibold">
                {t('home.pathways.viewAllFull')} <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Traffic signs teaser */}
      <section className="py-24 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-12">
              <h2 className="font-heading text-4xl sm:text-5xl font-bold text-ink mb-4">
                {t('home.signs.heading')}
              </h2>
              <p className="text-ink-soft text-lg max-w-xl mx-auto">
                {t('home.signs.subheading')}
              </p>
            </div>
          </Reveal>
          <Stagger className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {signs.slice(0, 3).map((sign, i) => (
              <StaggerItem key={sign.id}>
                <SignCard sign={sign} />
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.4}>
            <div className="text-center mt-10">
              <Link
                href="/traffic-signs"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-all hover:scale-[1.02]"
              >
                {t('home.signs.cta')} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-ink mb-4 text-center">
              {t('home.testimonials.heading')}
            </h2>
            <p className="text-ink-soft text-center text-lg mb-12">{t('home.testimonials.subheading')}</p>
          </Reveal>
          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <StaggerItem key={testimonial.name}>
                <div className="bg-bg rounded-2xl p-8 border border-border">
                  <div className="flex gap-1 mb-4" aria-label={`${testimonial.rating} stars`}>
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <blockquote className="text-ink-soft leading-relaxed mb-6 italic">&ldquo;{testimonial.quote}&rdquo;</blockquote>
                  <div>
                    <p className="font-semibold text-ink">{testimonial.name}</p>
                    <p className="text-sm text-ink-soft">{testimonial.city} · {testimonial.pathway}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Trust strip */}
      <section className="py-12 bg-accent-soft border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-primary shrink-0" />
              <span className="text-sm text-ink-soft">
                <strong className="text-ink">{t('home.trust.educational')}</strong> {t('home.trust.notGovt')}
              </span>
            </div>
            <div className="w-px h-8 bg-border hidden sm:block" />
            <div className="flex items-center gap-3">
              <span className="text-sm text-ink-soft">
                {t('home.trust.reviewed')} <strong className="text-ink">{t('home.trust.reviewedBold')}</strong> {t('home.trust.reviewedEnd')}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* App download band */}
      <section className="py-24 bg-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-lilac/10 text-lilac text-sm font-medium mb-6">
              {t('home.download.badge')}
            </div>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-ink mb-4">
              {t('home.download.heading')}
            </h2>
            <p className="text-ink-soft text-lg mb-8 max-w-xl mx-auto">
              {t('home.download.desc')}
            </p>
            <Link
              href="/download"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-border bg-surface text-ink font-semibold hover:border-primary hover:text-primary transition-all hover:scale-[1.02]"
            >
              {t('home.download.cta')}
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
