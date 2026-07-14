'use client'
import Link from 'next/link'
import { Clock, ChevronRight, Calendar } from 'lucide-react'
import { guides } from '@/content/guides'
import Reveal from '@/components/motion/Reveal'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { useLanguage } from '@/context/LanguageContext'

export default function GuidesPage() {
  const { language } = useLanguage()
  const isHi = language === 'hi'
  return (
    <div className="min-h-screen bg-bg">
      <section className="py-16 bg-gradient-to-b from-surface to-bg border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h1 className="font-heading text-5xl font-bold text-ink mb-4">{isHi ? 'गाइड' : 'Guides'}</h1>
            <p className="text-ink-soft text-xl max-w-2xl mx-auto">
              {isHi ? 'भारतीय यातायात कानूनों, सड़क सुरक्षा और ड्राइविंग कौशल पर व्यावहारिक, ईमानदार गाइड। सभी कानून सामग्री अधिकार क्षेत्र और अंतिम-समीक्षा तारीख दिखाती है।' : 'Practical, honest guides on Indian traffic laws, road safety, and driving skills. All law content shows jurisdiction and last-reviewed date.'}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Stagger className="space-y-4">
          {guides.map((guide) => (
            <StaggerItem key={guide.slug}>
              <Link href={`/guides/${guide.slug}`} className="group block bg-surface rounded-2xl border border-border p-6 hover:border-primary/30 hover:shadow-md transition-all duration-300">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium">{guide.category}</span>
                      <span className="text-xs text-ink-soft flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {guide.readTime}
                      </span>
                    </div>
                    <h2 className="font-heading font-bold text-ink text-lg mb-2 group-hover:text-primary transition-colors">{guide.title}</h2>
                    <p className="text-ink-soft text-sm mb-3">{guide.excerpt}</p>
                    <div className="flex items-center gap-3 text-xs text-ink-soft">
                      <span className="bg-bg border border-border px-2 py-0.5 rounded">📍 {guide.jurisdiction}</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {isHi ? 'समीक्षित:' : 'Reviewed:'} {guide.lastReviewed}
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-ink-soft shrink-0 mt-1 group-hover:text-primary group-hover:translate-x-1 transition-all" aria-hidden="true" />
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
    </div>
  )
}
