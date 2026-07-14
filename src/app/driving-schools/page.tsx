'use client'
import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { Star, CheckCircle, X, Shield } from 'lucide-react'
import { schools, Transmission } from '@/content/schools'
import Reveal from '@/components/motion/Reveal'
import { useLanguage } from '@/context/LanguageContext'

const cities = ['All', ...Array.from(new Set(schools.map((s) => s.city))).sort()]
const transmissions: ('All' | Transmission)[] = ['All', 'Manual', 'Automatic', 'Both']

export default function DrivingSchoolsPage() {
  const [cityFilter, setCityFilter] = useState<string>('All')
  const [womenFilter, setWomenFilter] = useState(false)
  const [dualFilter, setDualFilter] = useState(false)
  const [transFilter, setTransFilter] = useState<'All' | Transmission>('All')
  const [enquirySchool, setEnquirySchool] = useState<string | null>(null)
  const [tooltipId, setTooltipId] = useState<string | null>(null)
  const [formState, setFormState] = useState({ name: '', phone: '', message: '', consent: false, submitted: false, errors: {} as Record<string, string> })
  const reduced = useReducedMotion()
  const { t } = useLanguage()

  const filtered = schools.filter((s) => {
    if (cityFilter !== 'All' && s.city !== cityFilter) return false
    if (womenFilter && !s.womenInstructor) return false
    if (dualFilter && !s.dualControl) return false
    if (transFilter !== 'All' && s.transmission !== transFilter && s.transmission !== 'Both') return false
    return true
  })

  const validateForm = () => {
    const errs: Record<string, string> = {}
    if (!formState.name.trim()) errs.name = t('schools.err.name')
    if (!formState.phone.trim() || !/^\+?[\d\s-]{8,}$/.test(formState.phone)) errs.phone = t('schools.err.phone')
    if (!formState.consent) errs.consent = t('schools.err.consent')
    return errs
  }

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validateForm()
    if (Object.keys(errs).length) { setFormState((f) => ({ ...f, errors: errs })); return }
    setFormState((f) => ({ ...f, submitted: true, errors: {} }))
  }

  const openSchool = schools.find((s) => s.id === enquirySchool)

  return (
    <div className="min-h-screen bg-bg">
      {/* Hero */}
      <section className="py-16 bg-gradient-to-b from-surface to-bg border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h1 className="font-heading text-5xl font-bold text-ink mb-4">{t('schools.hero.title')}</h1>
            <p className="text-ink-soft text-xl max-w-2xl mx-auto">
              {t('schools.hero.subtitle')}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-16 z-40 bg-surface/95 backdrop-blur-md border-b border-border py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 items-center">
            {/* City */}
            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="px-4 py-2 rounded-xl border border-border bg-bg text-ink text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              aria-label="Filter by city"
            >
              {cities.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>

            {/* Transmission */}
            <select
              value={transFilter}
              onChange={(e) => setTransFilter(e.target.value as 'All' | Transmission)}
              className="px-4 py-2 rounded-xl border border-border bg-bg text-ink text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              aria-label="Filter by transmission"
            >
              {transmissions.map((t) => <option key={t} value={t}>{t === 'All' ? 'All transmission' : `${t} only`}</option>)}
            </select>

            {/* Toggles */}
            <button
              onClick={() => setWomenFilter((f) => !f)}
              className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${womenFilter ? 'bg-primary text-white border-primary' : 'border-border bg-bg text-ink-soft hover:text-ink'}`}
              aria-pressed={womenFilter}
            >
              ✨ {t('schools.filter.women')}
            </button>
            <button
              onClick={() => setDualFilter((f) => !f)}
              className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${dualFilter ? 'bg-primary text-white border-primary' : 'border-border bg-bg text-ink-soft hover:text-ink'}`}
              aria-pressed={dualFilter}
            >
              🛞 {t('schools.filter.dual')}
            </button>
          </div>
          <p className="mt-2 text-xs text-ink-soft" aria-live="polite">
            {filtered.length} {t('schools.results')}
          </p>
        </div>
      </section>

      {/* Schools grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <motion.div layout={!reduced} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((school) => (
              <motion.div
                key={school.id}
                layout={!reduced}
                initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="bg-surface rounded-2xl border border-border p-6 flex flex-col"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-heading font-bold text-ink">{school.name}</h3>
                      {school.verificationBadge && (
                        <div className="relative">
                          <button
                            onMouseEnter={() => setTooltipId(school.id)}
                            onMouseLeave={() => setTooltipId(null)}
                            onFocus={() => setTooltipId(school.id)}
                            onBlur={() => setTooltipId(null)}
                            aria-label={`Verified: ${school.verified_details}`}
                            className="text-primary"
                          >
                            <Shield className="w-4 h-4" />
                          </button>
                          <AnimatePresence>
                            {tooltipId === school.id && (
                              <motion.div
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-52 bg-ink text-white text-xs p-2.5 rounded-lg shadow-lg z-10 text-center"
                                role="tooltip"
                              >
                                <strong className="block mb-1">Verified school</strong>
                                {school.verified_details}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-ink-soft">{school.area}, {school.city}</p>
                  </div>
                  <div className="text-right shrink-0 ml-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-accent text-accent" aria-hidden="true" />
                      <span className="font-bold text-ink">{school.rating}</span>
                    </div>
                    <p className="text-xs text-ink-soft">{school.reviews.toLocaleString()} reviews</p>
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {school.womenInstructor && (
                    <span className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium">{t('schools.filter.women')}</span>
                  )}
                  {school.dualControl && (
                    <span className="text-xs px-2.5 py-1 rounded-full bg-success/10 text-success font-medium">{t('schools.filter.dual')}</span>
                  )}
                  <span className="text-xs px-2.5 py-1 rounded-full bg-bg border border-border text-ink-soft">{school.transmission}</span>
                </div>

                {/* Details */}
                <div className="text-sm text-ink-soft mb-2">
                  <span className="font-medium text-ink">Languages: </span>
                  {school.languages.join(', ')}
                </div>
                <div className="text-sm text-ink-soft mb-4">
                  <span className="font-medium text-ink">Vehicles: </span>
                  {school.vehicleClasses.join(', ')}
                </div>

                <div className="mt-auto flex items-center justify-between">
                  <span className="text-sm font-medium text-ink">{school.priceRange}</span>
                  <button
                    onClick={() => { setEnquirySchool(school.id); setFormState({ name: '', phone: '', message: '', consent: false, submitted: false, errors: {} }) }}
                    className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-dark transition-all hover:scale-[1.02]"
                  >
                    {t('schools.enquire')}
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-ink-soft">
            <p className="text-4xl mb-4">🔍</p>
            <p className="text-lg font-medium">{t('schools.noResults')}</p>
          </div>
        )}
      </section>

      {/* Enquiry modal */}
      <AnimatePresence>
        {enquirySchool && openSchool && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={() => setEnquirySchool(null)} />
            <motion.div
              className="relative bg-surface rounded-3xl p-8 max-w-md w-full shadow-2xl"
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.25 }}
            >
              <button
                onClick={() => setEnquirySchool(null)}
                className="absolute top-4 right-4 p-2 rounded-lg text-ink-soft hover:text-ink hover:bg-bg transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              {formState.submitted ? (
                <div className="text-center py-8">
                  <CheckCircle className="w-16 h-16 text-success mx-auto mb-4" aria-hidden="true" />
                  <h3 className="font-heading text-2xl font-bold text-ink mb-2">{t('schools.modal.success')}</h3>
                  <p className="text-ink-soft">{openSchool.name}</p>
                  <button onClick={() => setEnquirySchool(null)} className="mt-6 px-6 py-3 rounded-xl bg-primary text-white font-semibold">
                    {t('schools.modal.close')}
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="font-heading text-2xl font-bold text-ink mb-1">{t('schools.modal.heading')}: {openSchool.name}</h3>
                  <p className="text-ink-soft text-sm mb-6">{openSchool.area}, {openSchool.city}</p>

                  <form onSubmit={handleEnquiry} noValidate className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-ink mb-1" htmlFor="enq-name">{t('schools.modal.name')}</label>
                      <input
                        id="enq-name" type="text" value={formState.name}
                        onChange={(e) => setFormState((f) => ({ ...f, name: e.target.value }))}
                        className={`w-full px-4 py-2.5 rounded-xl border ${formState.errors.name ? 'border-danger' : 'border-border'} bg-bg text-ink focus:outline-none focus:ring-2 focus:ring-primary/30`}
                        placeholder="Anita Sharma"
                      />
                      {formState.errors.name && <p className="text-xs text-danger mt-1" role="alert">{formState.errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-ink mb-1" htmlFor="enq-phone">{t('schools.modal.phone')}</label>
                      <input
                        id="enq-phone" type="tel" value={formState.phone}
                        onChange={(e) => setFormState((f) => ({ ...f, phone: e.target.value }))}
                        className={`w-full px-4 py-2.5 rounded-xl border ${formState.errors.phone ? 'border-danger' : 'border-border'} bg-bg text-ink focus:outline-none focus:ring-2 focus:ring-primary/30`}
                        placeholder="+91 98XXX XXXXX"
                      />
                      {formState.errors.phone && <p className="text-xs text-danger mt-1" role="alert">{formState.errors.phone}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-ink mb-1" htmlFor="enq-msg">{t('schools.modal.message')}</label>
                      <textarea
                        id="enq-msg" value={formState.message} rows={3}
                        onChange={(e) => setFormState((f) => ({ ...f, message: e.target.value }))}
                        className="w-full px-4 py-2.5 rounded-xl border border-border bg-bg text-ink focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                        placeholder="e.g. I'd like a women instructor..."
                      />
                    </div>
                    <div>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox" checked={formState.consent}
                          onChange={(e) => setFormState((f) => ({ ...f, consent: e.target.checked }))}
                          className="mt-0.5 accent-primary"
                        />
                        <span className="text-sm text-ink-soft">
                          {t('schools.modal.consent')}
                        </span>
                      </label>
                      {formState.errors.consent && <p className="text-xs text-danger mt-1" role="alert">{formState.errors.consent}</p>}
                    </div>
                    <button type="submit" className="w-full py-3.5 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-all">
                      {t('schools.modal.submit')}
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
