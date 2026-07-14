'use client'
import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { Search } from 'lucide-react'
import { signs, SignCategory } from '@/content/signs'
import SignCard from '@/components/ui/SignCard'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'

const categories: ('All' | SignCategory)[] = ['All', 'Mandatory', 'Cautionary', 'Informatory']

export default function TrafficSignsPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | SignCategory>('All')
  const [query, setQuery] = useState('')
  const reduced = useReducedMotion()
  const { t } = useLanguage()

  const categoryLabels: Record<string, string> = {
    All: t('signs.filter.all'),
    Mandatory: t('signs.filter.mandatory'),
    Cautionary: t('signs.filter.cautionary'),
    Informatory: t('signs.filter.informatory'),
  }

  const filtered = signs.filter((s) => {
    const matchCat = activeCategory === 'All' || s.category === activeCategory
    const matchSearch = s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.meaning.toLowerCase().includes(query.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <div className="min-h-screen bg-bg">
      {/* Hero */}
      <section className="py-16 bg-gradient-to-b from-surface to-bg border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h1 className="font-heading text-5xl font-bold text-ink mb-4">{t('signs.hero.title')}</h1>
            <p className="text-ink-soft text-xl mb-2">{t('signs.hero.subtitle1')}</p>
            <p className="text-ink-soft text-sm">{t('signs.hero.subtitle2')}</p>
          </Reveal>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-16 z-40 bg-surface/95 backdrop-blur-md border-b border-border py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-soft" aria-hidden="true" />
              <input
                type="search"
                placeholder={t('signs.search.placeholder')}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-bg text-ink placeholder-ink-soft/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary text-sm"
                aria-label={t('signs.search.label')}
              />
            </div>

            {/* Category tabs */}
            <div className="flex gap-2 flex-wrap" role="tablist" aria-label="Filter by category">
              {categories.map((cat) => {
                const colorMap: Record<string, string> = {
                  All: 'bg-ink text-white',
                  Mandatory: 'bg-danger text-white',
                  Cautionary: 'bg-amber-500 text-white',
                  Informatory: 'bg-primary text-white',
                }
                const isActive = activeCategory === cat
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    role="tab"
                    aria-selected={isActive}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? colorMap[cat]
                        : 'bg-bg border border-border text-ink-soft hover:text-ink hover:border-ink-soft'
                    }`}
                  >
                    {categoryLabels[cat] ?? cat}
                  </button>
                )
              })}
            </div>
          </div>

          <p className="mt-2 text-xs text-ink-soft" aria-live="polite">
            Showing {filtered.length} sign{filtered.length !== 1 ? 's' : ''}
          </p>
        </div>
      </section>

      {/* Signs grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          layout={!reduced}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((sign) => (
              <motion.div
                key={sign.id}
                layout={!reduced}
                initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
              >
                <SignCard sign={sign} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-ink-soft">
            <p className="text-5xl mb-4">🔍</p>
            <p className="text-lg font-medium">{t('signs.noResults.title')}</p>
            <p className="text-sm mt-2">{t('signs.noResults.subtitle')}</p>
          </div>
        )}
      </section>

      {/* Legend */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <Reveal>
          <div className="bg-surface rounded-2xl border border-border p-8">
            <h2 className="font-heading text-xl font-bold text-ink mb-6">{t('signs.legend.heading')}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { cat: 'Mandatory',  shapeKey: 'signs.legend.mandatory.shape',  descKey: 'signs.legend.mandatory.desc',  color: 'bg-danger/10 text-danger' },
                { cat: 'Cautionary', shapeKey: 'signs.legend.cautionary.shape', descKey: 'signs.legend.cautionary.desc', color: 'bg-amber-50 text-amber-700' },
                { cat: 'Informatory',shapeKey: 'signs.legend.informatory.shape',descKey: 'signs.legend.informatory.desc',color: 'bg-primary/10 text-primary' },
              ].map((item) => (
                <div key={item.cat} className="flex gap-3">
                  <span className={`inline-flex px-2 py-1 rounded-lg text-xs font-semibold shrink-0 h-fit ${item.color}`}>{categoryLabels[item.cat] ?? item.cat}</span>
                  <div>
                    <p className="font-semibold text-sm text-ink mb-1">{t(item.shapeKey)}</p>
                    <p className="text-sm text-ink-soft">{t(item.descKey)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
