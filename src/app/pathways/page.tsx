'use client'
import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { ArrowRight, Clock, ChevronRight } from 'lucide-react'
import { pathways } from '@/content/pathways'
import Reveal from '@/components/motion/Reveal'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { useLanguage } from '@/context/LanguageContext'

export default function PathwaysPage() {
  const [selectedType, setSelectedType] = useState<string | null>(null)
  const reduced = useReducedMotion()
  const { t } = useLanguage()

  const learnerTypes = [
    { id: 'first-time', labelKey: 'pathways.type.firstTime', icon: '🚗', pathwaySlug: 'first-time-car-driver' },
    { id: 'woman',      labelKey: 'pathways.type.woman',     icon: '✨', pathwaySlug: 'confident-woman-driver' },
    { id: 'scooter',    labelKey: 'pathways.type.scooter',   icon: '🛵', pathwaySlug: 'scooter-two-wheeler-safety' },
    { id: 'parking',    labelKey: 'pathways.type.parking',   icon: '🅿️', pathwaySlug: 'urban-parking-reversing' },
    { id: 'licence',    labelKey: 'pathways.type.licence',   icon: '📋', pathwaySlug: 'rto-learners-licence-prep' },
    { id: 'refresher',  labelKey: 'pathways.type.refresher', icon: '🌱', pathwaySlug: 'refresher-fearful-drivers' },
    { id: 'fleet',      labelKey: 'pathways.type.fleet',     icon: '🚐', pathwaySlug: 'fleet-safety-basics' },
  ]

  const matchedPathway = selectedType
    ? pathways.find((p) => p.slug === learnerTypes.find((t) => t.id === selectedType)?.pathwaySlug)
    : null

  return (
    <div className="min-h-screen bg-bg">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-b from-surface to-bg border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h1 className="font-heading text-5xl sm:text-6xl font-bold text-ink mb-4">
              {t('pathways.hero.title')}
            </h1>
            <p className="text-ink-soft text-xl max-w-2xl mx-auto">
              {t('pathways.hero.subtitle')}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Selector */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-heading text-2xl font-bold text-ink mb-2 text-center">{t('pathways.selector.heading')}</h2>
          <p className="text-ink-soft text-center mb-8">{t('pathways.selector.subheading')}</p>
        </Reveal>

        <Stagger className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-10">
          {learnerTypes.map((type) => (
            <StaggerItem key={type.id}>
              <motion.button
                onClick={() => setSelectedType(selectedType === type.id ? null : type.id)}
                whileTap={reduced ? {} : { scale: 0.96 }}
                className={`w-full p-4 rounded-2xl border text-left transition-all ${
                  selectedType === type.id
                    ? 'border-primary bg-primary/10 shadow-sm'
                    : 'border-border bg-surface hover:border-primary/30 hover:bg-primary/5'
                }`}
                aria-pressed={selectedType === type.id}
              >
                <span className="text-2xl block mb-2">{type.icon}</span>
                <p className="font-medium text-sm text-ink">{t(type.labelKey)}</p>
              </motion.button>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Pathway preview */}
        <AnimatePresence mode="wait">
          {matchedPathway && (
            <motion.div
              key={matchedPathway.slug}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-surface rounded-3xl border border-primary/20 p-8 shadow-sm"
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <span className="text-4xl block mb-3">{matchedPathway.icon}</span>
                  <h3 className="font-heading text-2xl font-bold text-ink mb-1">{matchedPathway.title}</h3>
                  <p className="text-ink-soft">{matchedPathway.subtitle}</p>
                </div>
                <div className="flex items-center gap-1 px-3 py-1.5 bg-primary/10 rounded-lg shrink-0">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-primary">{matchedPathway.duration}</span>
                </div>
              </div>
              <p className="text-ink-soft mb-6 leading-relaxed">{matchedPathway.description}</p>

              {/* Module preview */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {matchedPathway.modules.slice(0, 2).map((mod) => (
                  <div key={mod.week} className="bg-bg rounded-xl p-4 border border-border">
                    <p className="text-xs font-medium text-primary uppercase tracking-wider mb-1">{mod.week}</p>
                    <p className="font-semibold text-ink text-sm mb-2">{mod.title}</p>
                    <ul className="space-y-1">
                      {mod.topics.slice(0, 2).map((t) => (
                        <li key={t} className="text-xs text-ink-soft flex items-center gap-1.5">
                          <span className="w-1 h-1 rounded-full bg-primary/40 shrink-0" />
                          {t}
                        </li>
                      ))}
                      {mod.topics.length > 2 && (
                        <li className="text-xs text-primary/60">+{mod.topics.length - 2} more</li>
                      )}
                    </ul>
                  </div>
                ))}
              </div>

              <Link
                href={`/pathways/${matchedPathway.slug}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-all hover:scale-[1.02]"
              >
                {t('pathways.preview.viewFull')} <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* All pathways grid */}
      <section className="py-16 bg-surface border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold text-ink mb-10">{t('pathways.all.heading')}</h2>
          </Reveal>
          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pathways.map((pathway) => (
              <StaggerItem key={pathway.slug}>
                <motion.div whileHover={reduced ? {} : { y: -4 }} className="h-full">
                  <Link href={`/pathways/${pathway.slug}`} className="group block h-full bg-bg rounded-2xl border border-border p-6 hover:border-primary/30 hover:shadow-md transition-all duration-300">
                    <div className="flex items-start justify-between mb-4">
                      <span className="text-3xl">{pathway.icon}</span>
                      <div className="flex items-center gap-1 text-xs text-ink-soft">
                        <Clock className="w-3.5 h-3.5" />
                        {pathway.duration}
                      </div>
                    </div>
                    <h3 className="font-heading font-bold text-ink text-lg mb-2 group-hover:text-primary transition-colors">
                      {pathway.title}
                    </h3>
                    <p className="text-ink-soft text-sm mb-4">{pathway.subtitle}</p>
                    {pathway.womenFirstCallout && (
                      <div className="flex items-center gap-1.5 text-xs text-primary bg-primary/5 px-2.5 py-1.5 rounded-lg mb-4">
                        <span>✨</span> {t('pathways.womenFirst')}
                      </div>
                    )}
                    <div className="flex items-center gap-1 text-primary text-sm font-medium group-hover:gap-2 transition-all">
                      {t('pathways.viewPathway')} <ChevronRight className="w-4 h-4" />
                    </div>
                  </Link>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </div>
  )
}
