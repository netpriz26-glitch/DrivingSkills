'use client'
import { useParams, notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Clock, CheckCircle, ArrowRight } from 'lucide-react'
import { pathways } from '@/content/pathways'
import Reveal from '@/components/motion/Reveal'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { useLanguage } from '@/context/LanguageContext'

export default function PathwayDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const pathway = pathways.find((p) => p.slug === slug)
  const { language } = useLanguage()
  const isHi = language === 'hi'

  if (!pathway) return notFound()

  return (
    <div className="min-h-screen bg-bg">
      {/* Back */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Link href="/pathways" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-primary transition-colors">
          <ArrowLeft className="w-4 h-4" /> {isHi ? 'सभी पाठ्यक्रम' : 'All pathways'}
        </Link>
      </div>

      {/* Hero */}
      <section className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex items-start gap-6">
            <span className="text-6xl">{pathway.icon}</span>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                  <Clock className="w-3.5 h-3.5" /> {pathway.duration}
                </span>
                {pathway.womenFirstCallout && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-accent-soft text-primary text-sm font-medium rounded-full">
                    ✨ {isHi ? 'महिला-प्रथम' : 'Women-first'}
                  </span>
                )}
              </div>
              <h1 className="font-heading text-4xl sm:text-5xl font-bold text-ink mb-3">{pathway.title}</h1>
              <p className="text-ink-soft text-xl">{pathway.subtitle}</p>
            </div>
          </div>
          <p className="text-ink-soft text-lg leading-relaxed mt-6 max-w-2xl">{pathway.description}</p>
        </Reveal>
      </section>

      {/* Women-first callout */}
      {pathway.womenFirstCallout && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <Reveal>
            <div className="bg-gradient-to-r from-primary to-primary-dark text-white rounded-2xl p-6">
              <div className="flex items-start gap-3">
                <span className="text-2xl">✨</span>
                <div>
                  <h2 className="font-heading font-bold text-lg mb-2">{isHi ? 'यह महिला-प्रथम क्यों है?' : 'What makes this women-first?'}</h2>
                  <p className="text-white/80 leading-relaxed">{pathway.womenFirstCallout}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* Course outline */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <Reveal>
          <h2 className="font-heading text-3xl font-bold text-ink mb-8">{isHi ? 'पाठ्यक्रम रूपरेखा' : 'Course outline'}</h2>
        </Reveal>
        <Stagger className="space-y-6">
          {pathway.modules.map((mod, i) => (
            <StaggerItem key={mod.week}>
              <div className="bg-surface rounded-2xl border border-border p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary text-white font-bold text-sm flex items-center justify-center font-heading">
                    {i + 1}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-primary uppercase tracking-wider">{mod.week}</p>
                    <h3 className="font-heading font-bold text-ink">{mod.title}</h3>
                  </div>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {mod.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2 text-sm text-ink-soft">
                      <CheckCircle className="w-4 h-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold text-white mb-4">{isHi ? 'शुरू करने के लिए तैयार?' : 'Ready to start?'}</h2>
            <p className="text-white/80 mb-8">
              {isHi ? 'यातायात संकेत रिफ्रेशर से शुरू करें या सीधे LL मॉक टेस्ट पर जाएं।' : 'Begin with a traffic signs refresher or jump straight to the LL mock test.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/traffic-signs" className="px-8 py-4 rounded-xl bg-white text-primary font-semibold hover:bg-white/90 transition-all hover:scale-[1.02]">
                {isHi ? 'यातायात संकेत देखें' : 'Explore traffic signs'}
              </Link>
              <Link href="/learners-licence/mock-test" className="px-8 py-4 rounded-xl bg-accent text-ink font-semibold hover:bg-accent/90 transition-all hover:scale-[1.02] flex items-center gap-2 justify-center">
                {isHi ? 'मॉक टेस्ट दें' : 'Take mock test'} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
