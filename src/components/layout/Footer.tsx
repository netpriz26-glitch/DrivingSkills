'use client'
import Link from 'next/link'
import { Car, Shield, Clock } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-ink text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Car className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              <span className="font-heading font-bold text-lg">
                Drive<span className="text-accent">Confident</span>
              </span>
            </Link>
            <p className="text-sm text-white/60 leading-relaxed">
              {t('footer.brand.desc')}
            </p>
          </div>

          {/* Learn */}
          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-white/40 mb-4">{t('footer.learn')}</h3>
            <ul className="space-y-2">
              {[
                { href: '/pathways',                  labelKey: 'nav.pathways' },
                { href: '/learners-licence',          labelKey: 'nav.learners' },
                { href: '/traffic-signs',             labelKey: 'nav.signs' },
                { href: '/practical-skills',          labelKey: 'nav.skills' },
                { href: '/learners-licence/mock-test', labelKey: 'footer.mocktest' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/60 hover:text-white transition-colors">
                    {t(link.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-white/40 mb-4">{t('footer.platform')}</h3>
            <ul className="space-y-2">
              {[
                { href: '/womens-programme', labelKey: 'nav.women' },
                { href: '/driving-schools',  labelKey: 'nav.schools' },
                { href: '/guides',           labelKey: 'nav.guides' },
                { href: '/download',         labelKey: 'footer.downloadApp' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/60 hover:text-white transition-colors">
                    {t(link.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-white/40 mb-4">{t('footer.info')}</h3>
            <ul className="space-y-2">
              {[
                { href: '/about',   labelKey: 'nav.about' },
                { href: '/support', labelKey: 'support.hero.title' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/60 hover:text-white transition-colors">
                    {t(link.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-10 pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row gap-4 sm:items-start">
            <div className="flex items-start gap-2 flex-1">
              <Shield className="w-4 h-4 text-accent mt-0.5 shrink-0" />
              <p className="text-xs text-white/50 leading-relaxed">
                {t('footer.disclaimer')}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Clock className="w-3.5 h-3.5 text-white/40" />
              <span className="text-xs text-white/40">{t('footer.reviewed')}</span>
            </div>
          </div>
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <p className="text-xs text-white/30">{t('footer.copyright')}</p>
            <p className="text-xs text-white/30">Source: MoRTH 2023 / NSS 2025</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
