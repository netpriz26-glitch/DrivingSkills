'use client'
import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { TrafficSign } from '@/content/signs'

function SignSVG({ sign }: { sign: TrafficSign }) {
  const cat = sign.category
  if (cat === 'Mandatory') {
    return (
      <svg viewBox="0 0 100 100" className="w-20 h-20" role="img" aria-labelledby={`sign-title-${sign.id}`}>
        <title id={`sign-title-${sign.id}`}>{sign.name} — {sign.category} sign</title>
        {sign.shape === 'octagon' ? (
          <polygon
            points="30,10 70,10 90,30 90,70 70,90 30,90 10,70 10,30"
            fill="#D7484B" stroke="white" strokeWidth="3"
          />
        ) : (
          <circle cx="50" cy="50" r="42" fill="white" stroke="#D7484B" strokeWidth="6" />
        )}
        <text x="50" y="57" textAnchor="middle" fontSize={sign.symbol.length > 3 ? '10' : '18'} fontWeight="bold" fill={sign.shape === 'octagon' ? 'white' : '#D7484B'} fontFamily="system-ui">
          {sign.symbol}
        </text>
      </svg>
    )
  }
  if (cat === 'Cautionary') {
    return (
      <svg viewBox="0 0 100 100" className="w-20 h-20" role="img" aria-labelledby={`sign-title-${sign.id}`}>
        <title id={`sign-title-${sign.id}`}>{sign.name} — {sign.category} sign</title>
        <polygon points="50,8 92,88 8,88" fill={sign.id === 'M02' ? 'white' : '#FFF9C4'} stroke="#F4A259" strokeWidth="5" />
        <text x="50" y="72" textAnchor="middle" fontSize={sign.symbol.length > 2 ? '10' : '20'} fontWeight="bold" fill="#D97706" fontFamily="system-ui">
          {sign.symbol}
        </text>
      </svg>
    )
  }
  // Informatory — blue rectangle
  return (
    <svg viewBox="0 0 100 80" className="w-20 h-16" role="img" aria-labelledby={`sign-title-${sign.id}`}>
      <title id={`sign-title-${sign.id}`}>{sign.name} — {sign.category} sign</title>
      <rect x="4" y="4" width="92" height="72" rx="8" fill="#0E7C7B" />
      <text x="50" y="48" textAnchor="middle" fontSize={sign.symbol.length > 3 ? '12' : '24'} fontWeight="bold" fill="white" fontFamily="system-ui">
        {sign.symbol}
      </text>
    </svg>
  )
}

interface SignCardProps {
  sign: TrafficSign
}

export default function SignCard({ sign }: SignCardProps) {
  const [flipped, setFlipped] = useState(false)
  const reduced = useReducedMotion()

  const toggle = () => setFlipped((f) => !f)

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle() }
  }

  const categoryColor = {
    Mandatory: 'text-danger bg-danger/10',
    Cautionary: 'text-amber-700 bg-amber-50',
    Informatory: 'text-primary bg-primary/10',
  }[sign.category]

  return (
    <div className="h-64" style={{ perspective: '1000px' }}>
      <motion.div
        className="relative w-full h-full cursor-pointer"
        style={{ transformStyle: 'preserve-3d' }}
        animate={reduced ? {} : { rotateY: flipped ? 180 : 0 }}
        initial={{ rotateY: 0 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        onClick={toggle}
        onKeyDown={handleKey}
        tabIndex={0}
        role="button"
        aria-pressed={flipped}
        aria-label={`${sign.name} sign. ${flipped ? 'Showing meaning. Press to flip back.' : 'Press to reveal meaning.'}`}
      >
        {/* Front */}
        <div
          className="absolute inset-0 bg-surface rounded-2xl border border-border p-6 flex flex-col items-center justify-between shadow-sm hover:shadow-md transition-shadow"
          style={{ backfaceVisibility: 'hidden' }}
          aria-hidden={flipped}
        >
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColor}`}>
            {sign.category}
          </span>
          <SignSVG sign={sign} />
          <div className="text-center">
            <p className="font-heading font-semibold text-ink text-sm">{sign.name}</p>
            <p className="text-xs text-ink-soft mt-1">Tap to reveal meaning</p>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 bg-ink rounded-2xl p-6 flex flex-col justify-between text-white shadow-sm"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          aria-hidden={!flipped}
        >
          <div>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColor} inline-block mb-3`}>
              {sign.category}
            </span>
            <h4 className="font-heading font-bold text-base mb-2">{sign.name}</h4>
            <p className="text-white/70 text-sm leading-relaxed mb-3">{sign.meaning}</p>
          </div>
          <div className="border-t border-white/10 pt-3">
            <p className="text-xs text-white/50 font-medium uppercase tracking-wider mb-1">What to do</p>
            <p className="text-sm text-accent leading-relaxed">{sign.whatToDo}</p>
          </div>
        </div>
      </motion.div>

      {/* Reduced motion fallback */}
      {reduced && flipped && (
        <div className="absolute inset-0 bg-ink rounded-2xl p-6 flex flex-col justify-between text-white">
          <div>
            <h4 className="font-heading font-bold text-base mb-2">{sign.name}</h4>
            <p className="text-white/70 text-sm leading-relaxed">{sign.meaning}</p>
          </div>
          <p className="text-sm text-accent">{sign.whatToDo}</p>
        </div>
      )}
    </div>
  )
}
