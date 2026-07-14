'use client'
import Link from 'next/link'
import { Shield, AlertCircle, Heart, ArrowRight } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { useLanguage } from '@/context/LanguageContext'

export default function AboutPage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-bg">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-b from-surface to-bg border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h1 className="font-heading text-5xl sm:text-6xl font-bold text-ink mb-6">{t('about.hero.title')}</h1>
            <p className="text-ink-soft text-xl leading-relaxed">{t('about.hero.subtitle')}</p>
          </Reveal>
        </div>
      </section>

      {/* Disclaimer — prominent */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Reveal>
          <div className="bg-primary text-white rounded-3xl p-8">
            <div className="flex items-start gap-4">
              <Shield className="w-8 h-8 text-accent shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h2 className="font-heading text-2xl font-bold mb-3">{t('about.disclaimer.title')}</h2>
                <p className="text-white/90 text-lg leading-relaxed">{t('about.disclaimer.body')}</p>
                <p className="text-white/70 mt-3 text-sm">{t('about.disclaimer.note')}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Mission */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Reveal>
          <h2 className="font-heading text-3xl font-bold text-ink mb-6">{t('about.mission.heading')}</h2>
          <div className="space-y-4 text-ink-soft text-lg leading-relaxed">
            <p>{t('about.mission.p1')}</p>
            <p>{t('about.mission.p2')}</p>
            <p>{t('about.mission.p3')}</p>
          </div>
        </Reveal>
      </section>

      {/* Values */}
      <section className="py-16 bg-surface border-t border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold text-ink mb-10">{t('about.values.heading')}</h2>
          </Reveal>
          <Stagger className="space-y-6">
            {[
              { icon: <Shield className="w-5 h-5" />, titleKey: 'about.value1.title', bodyKey: 'about.value1.body' },
              { icon: <Heart className="w-5 h-5" />, titleKey: 'about.value2.title', bodyKey: 'about.value2.body' },
              { icon: <AlertCircle className="w-5 h-5" />, titleKey: 'about.value3.title', bodyKey: 'about.value3.body' },
            ].map((item) => (
              <StaggerItem key={item.titleKey}>
                <div className="flex gap-4 bg-bg rounded-2xl border border-border p-6">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-ink mb-2">{t(item.titleKey)}</h3>
                    <p className="text-ink-soft text-sm leading-relaxed">{t(item.bodyKey)}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Road safety case */}
      <section className="py-16 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-heading text-3xl font-bold text-ink mb-6">{t('about.roadsafety.heading')}</h2>
          <div className="bg-surface rounded-2xl border border-border p-8">
            <div className="grid grid-cols-2 gap-6">
              {[
                { number: '1,72,890', labelKey: 'about.stat1.label', source: 'MoRTH 2023' },
                { number: '68.1%',   labelKey: 'about.stat2.label', source: 'MoRTH 2023' },
                { number: '66.4%',   labelKey: 'about.stat3.label', source: 'MoRTH 2023' },
                { number: '~92%',    labelKey: 'about.stat4.label', source: 'NSS 2025' },
              ].map((stat) => (
                <div key={stat.number} className="text-center p-4">
                  <p className="font-heading text-3xl font-bold text-primary mb-1">{stat.number}</p>
                  <p className="text-ink-soft text-sm">{t(stat.labelKey)}</p>
                  <p className="text-xs text-ink/40 mt-1">{t('common.source')}: {stat.source}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="py-16 bg-bg">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold text-ink mb-4">{t('about.cta.heading')}</h2>
            <p className="text-ink-soft mb-8">{t('about.cta.subheading')}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/pathways" className="px-8 py-4 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-all flex items-center gap-2 justify-center">
                {t('about.cta.explore')} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/support" className="px-8 py-4 rounded-xl border-2 border-border text-ink font-semibold hover:border-primary hover:text-primary transition-all">
                {t('about.cta.support')}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
