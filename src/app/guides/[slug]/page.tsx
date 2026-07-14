'use client'
import { useParams, notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Clock, Calendar, Shield } from 'lucide-react'
import { guides } from '@/content/guides'
import { useLanguage } from '@/context/LanguageContext'

export default function GuideDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const guide = guides.find((g) => g.slug === slug)
  const { language } = useLanguage()
  const isHi = language === 'hi'

  if (!guide) return notFound()

  const contentLines = guide.content.split('\n')

  return (
    <div className="min-h-screen bg-bg">
      {/* Back */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Link href="/guides" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-primary transition-colors">
          <ArrowLeft className="w-4 h-4" /> {isHi ? 'सभी गाइड' : 'All guides'}
        </Link>
      </div>

      {/* Header */}
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">{guide.category}</span>
            <span className="text-xs text-ink-soft flex items-center gap-1">
              <Clock className="w-3 h-3" /> {guide.readTime}
            </span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-ink mb-4 leading-tight">{guide.title}</h1>
          <p className="text-ink-soft text-lg">{guide.excerpt}</p>

          {/* Trust badges */}
          <div className="mt-6 flex flex-wrap gap-3">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border text-sm text-ink-soft">
              <Shield className="w-4 h-4 text-primary" aria-hidden="true" />
              <span>{isHi ? 'अधिकार क्षेत्र:' : 'Jurisdiction:'} <strong className="text-ink">{guide.jurisdiction}</strong></span>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border text-sm text-ink-soft">
              <Calendar className="w-4 h-4 text-primary" aria-hidden="true" />
              <span>{isHi ? 'अंतिम समीक्षा:' : 'Last reviewed:'} <strong className="text-ink">{guide.lastReviewed}</strong></span>
            </div>
          </div>

          <div className="mt-4 p-4 bg-accent-soft rounded-xl border border-accent/20 text-sm text-ink-soft">
            <strong className="text-ink">{isHi ? 'केवल सूचनात्मक।' : 'Informational only.'}</strong>{' '}
            {isHi
              ? 'यह गाइड शैक्षणिक उद्देश्यों के लिए है। कानून और जुर्माने राज्य के अनुसार भिन्न होते हैं। हमेशा अपने स्थानीय RTO से वर्तमान आवश्यकताओं की जांच करें।'
              : 'This guide is for educational purposes. Laws and fines vary by state and are subject to change. Always verify current requirements with your local RTO or relevant authority.'}
          </div>
        </header>

        {/* Content */}
        <div className="prose max-w-none">
          {contentLines.map((line, i) => {
            if (line.startsWith('## ')) return <h2 key={i} className="font-heading text-2xl font-bold text-ink mt-10 mb-4">{line.replace('## ', '')}</h2>
            if (line.startsWith('### ')) return <h3 key={i} className="font-heading text-xl font-bold text-ink mt-8 mb-3">{line.replace('### ', '')}</h3>
            if (line.startsWith('**') && line.endsWith('**')) return <p key={i} className="font-semibold text-ink mt-4 mb-2">{line.replace(/\*\*/g, '')}</p>
            if (line.startsWith('- ')) return <p key={i} className="text-ink-soft flex items-start gap-2 mb-1"><span className="text-primary shrink-0 mt-1">•</span>{line.replace('- ', '')}</p>
            if (line.startsWith('| ')) {
              const cells = line.split('|').filter(Boolean).map(c => c.trim())
              if (i === 0 || contentLines[i - 1].startsWith('| ---')) return null
              if (line.includes('---')) return null
              return (
                <div key={i} className="grid grid-cols-3 gap-2 py-2 border-b border-border text-sm">
                  {cells.map((cell, ci) => <span key={ci} className={ci === 0 ? 'font-medium text-ink' : 'text-ink-soft'}>{cell}</span>)}
                </div>
              )
            }
            if (!line.trim()) return <div key={i} className="h-2" />
            return <p key={i} className="text-ink-soft leading-relaxed mb-4">{line}</p>
          })}
        </div>
      </article>
    </div>
  )
}
