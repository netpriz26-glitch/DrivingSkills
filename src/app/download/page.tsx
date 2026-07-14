'use client'
import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { CheckCircle, Smartphone, Bell } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { useLanguage } from '@/context/LanguageContext'

export default function DownloadPage() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const reduced = useReducedMotion()
  const { t } = useLanguage()

  const features = [
    { icon: '📚', titleKey: 'download.features.f1.title', descKey: 'download.features.f1.desc' },
    { icon: '📝', titleKey: 'download.features.f2.title', descKey: 'download.features.f2.desc' },
    { icon: '🗺️', titleKey: 'download.features.f3.title', descKey: 'download.features.f3.desc' },
    { icon: '📈', titleKey: 'download.features.f4.title', descKey: 'download.features.f4.desc' },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim() || !email.includes('@')) { setError(t('download.hero.emailError')); return }
    setError('')
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Hero */}
      <section className="py-24 bg-gradient-to-br from-primary via-primary-dark to-ink text-white overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <Reveal className="flex-1">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-sm font-medium mb-6">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  {t('download.hero.badge')}
                </div>
                <h1 className="font-heading text-5xl sm:text-6xl font-bold mb-6 leading-tight">
                  DriveConfident<br />{t('download.hero.subtitle').split('.')[0]}
                </h1>
                <p className="text-white/80 text-xl leading-relaxed mb-8">
                  {t('download.hero.subtitle')}
                </p>

                {submitted ? (
                  <motion.div
                    initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-3 bg-white/10 rounded-2xl px-6 py-4"
                  >
                    <CheckCircle className="w-6 h-6 text-accent" />
                    <p className="text-white">{t('download.hero.success')}</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md">
                    <div className="flex-1">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t('download.hero.emailPlaceholder')}
                        className={`w-full px-5 py-3.5 rounded-xl bg-white/10 border ${error ? 'border-accent' : 'border-white/20'} text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-accent/50`}
                        aria-label="Email for app notification"
                        aria-describedby={error ? 'email-error' : undefined}
                      />
                      {error && <p id="email-error" className="text-xs text-accent mt-1" role="alert">{error}</p>}
                    </div>
                    <button type="submit" className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-accent text-ink font-bold hover:bg-accent/90 transition-all shrink-0">
                      <Bell className="w-4 h-4" /> {t('download.hero.notifyBtn')}
                    </button>
                  </form>
                )}
                <p className="text-white/40 text-xs mt-3">{t('download.hero.noSpam')}</p>
              </div>
            </Reveal>

            {/* Phone mockup SVG */}
            <Reveal delay={0.2} className="flex-1 flex justify-center">
              <motion.div
                animate={reduced ? {} : { y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <svg viewBox="0 0 240 480" className="w-48 h-auto drop-shadow-2xl" aria-hidden="true">
                  {/* Phone body */}
                  <rect x="10" y="10" width="220" height="460" rx="32" fill="#1a1a2e" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                  {/* Screen */}
                  <rect x="20" y="30" width="200" height="420" rx="24" fill="#0E7C7B" />
                  {/* Status bar */}
                  <rect x="80" y="35" width="80" height="6" rx="3" fill="rgba(0,0,0,0.3)" />
                  {/* Logo area */}
                  <circle cx="120" cy="100" r="30" fill="rgba(255,255,255,0.15)" />
                  <text x="120" y="107" textAnchor="middle" fontSize="22" fill="white" fontFamily="system-ui">🚗</text>
                  <text x="120" y="145" textAnchor="middle" fontSize="11" fontWeight="bold" fill="white" fontFamily="system-ui">DriveConfident</text>
                  {/* Content bars */}
                  <rect x="35" y="165" width="170" height="8" rx="4" fill="rgba(255,255,255,0.3)" />
                  <rect x="35" y="182" width="130" height="6" rx="3" fill="rgba(255,255,255,0.15)" />
                  {/* Cards */}
                  <rect x="35" y="205" width="80" height="60" rx="10" fill="rgba(255,255,255,0.2)" />
                  <rect x="125" y="205" width="80" height="60" rx="10" fill="rgba(244,162,89,0.4)" />
                  <text x="75" y="230" textAnchor="middle" fontSize="18" fill="white">📋</text>
                  <text x="165" y="230" textAnchor="middle" fontSize="18" fill="white">🚦</text>
                  <text x="75" y="247" textAnchor="middle" fontSize="8" fill="rgba(255,255,255,0.8)">Mock Test</text>
                  <text x="165" y="247" textAnchor="middle" fontSize="8" fill="rgba(255,255,255,0.8)">Signs</text>
                  {/* Progress bar */}
                  <rect x="35" y="285" width="170" height="8" rx="4" fill="rgba(0,0,0,0.2)" />
                  <rect x="35" y="285" width="110" height="8" rx="4" fill="rgba(255,255,255,0.8)" />
                  <text x="35" y="307" fontSize="8" fill="rgba(255,255,255,0.6)" fontFamily="system-ui">Day 15 of 30 — 65% complete</text>
                  {/* Bottom nav */}
                  <rect x="20" y="400" width="200" height="50" rx="0" fill="rgba(0,0,0,0.2)" />
                  {['🏠', '📚', '🏆', '👤'].map((icon, i) => (
                    <text key={i} x={50 + i * 50} y="427" textAnchor="middle" fontSize="16" fill="rgba(255,255,255,0.7)">{icon}</text>
                  ))}
                  {/* Home button */}
                  <rect x="95" y="450" width="50" height="6" rx="3" fill="rgba(255,255,255,0.3)" />
                </svg>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-heading text-3xl font-bold text-ink mb-10 text-center">{t('download.features.heading')}</h2>
        </Reveal>
        <Stagger className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <StaggerItem key={f.titleKey}>
              <div className="bg-surface rounded-2xl border border-border p-6 text-center">
                <span className="text-3xl block mb-3">{f.icon}</span>
                <h3 className="font-heading font-bold text-ink text-sm mb-2">{t(f.titleKey)}</h3>
                <p className="text-ink-soft text-xs leading-relaxed">{t(f.descKey)}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal delay={0.3}>
          <p className="text-center text-sm text-ink-soft mt-10">
            <Smartphone className="inline w-4 h-4 mr-1" aria-hidden="true" />
            {t('download.footer')}
          </p>
        </Reveal>
      </section>
    </div>
  )
}
