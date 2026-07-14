'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ChevronDown, Car } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { motion, AnimatePresence } from 'motion/react'

const navLinks = [
  { href: '/pathways', labelKey: 'nav.pathways' },
  { href: '/learners-licence', labelKey: 'nav.learners' },
  { href: '/traffic-signs', labelKey: 'nav.signs' },
  { href: '/practical-skills', labelKey: 'nav.skills' },
  { href: '/womens-programme', labelKey: 'nav.women' },
  { href: '/driving-schools', labelKey: 'nav.schools' },
  { href: '/guides', labelKey: 'nav.guides' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const { language, setLanguage, t } = useLanguage()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  const toggleLang = () => setLanguage(language === 'en' ? 'hi' : 'en')

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-surface/95 backdrop-blur-md shadow-sm border-b border-border'
          : 'bg-surface/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center group-hover:bg-primary-dark transition-colors">
              <Car className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-heading font-bold text-lg text-ink tracking-tight">
              Drive<span className="text-primary">Confident</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  pathname?.startsWith(link.href)
                    ? 'bg-accent-soft text-primary font-semibold'
                    : 'text-ink-soft hover:text-ink hover:bg-bg'
                }`}
              >
                {t(link.labelKey)}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleLang}
              className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-lg border border-border text-sm font-medium text-ink-soft hover:text-primary hover:border-primary transition-colors"
              aria-label={`Switch to ${language === 'en' ? 'Hindi' : 'English'}`}
            >
              {t('lang.toggle')}
            </button>
            <Link
              href="/learners-licence/mock-test"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-dark transition-colors"
            >
              Mock Test
            </Link>
            <button
              className="lg:hidden p-2 rounded-lg text-ink-soft hover:text-ink hover:bg-bg transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-surface border-t border-border overflow-hidden"
          >
            <nav className="px-4 py-4 flex flex-col gap-1" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    pathname?.startsWith(link.href)
                      ? 'bg-accent-soft text-primary font-semibold'
                      : 'text-ink-soft hover:text-ink hover:bg-bg'
                  }`}
                >
                  {t(link.labelKey)}
                </Link>
              ))}
              <div className="pt-3 border-t border-border flex items-center gap-2">
                <button
                  onClick={toggleLang}
                  className="flex-1 py-2 rounded-lg border border-border text-sm font-medium text-ink-soft hover:text-primary transition-colors"
                >
                  {t('lang.toggle')}
                </button>
                <Link
                  href="/learners-licence/mock-test"
                  className="flex-1 py-2 rounded-xl bg-primary text-white text-sm font-semibold text-center hover:bg-primary-dark transition-colors"
                >
                  Mock Test
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
