'use client'
import { useState, useMemo, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { CheckCircle, XCircle, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react'
import { quizQuestions } from '@/content/quiz'
import { useLanguage } from '@/context/LanguageContext'

const QUESTION_COUNT = 10

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

type AnswerMap = Record<string, number>

function ScoreRing({ score, total }: { score: number; total: number }) {
  const reduced = useReducedMotion()
  const pct = score / total
  const radius = 54
  const circumference = 2 * Math.PI * radius
  const dash = pct * circumference

  const color = pct >= 0.8 ? 'var(--success)' : pct >= 0.6 ? 'var(--accent)' : 'var(--danger)'

  return (
    <svg viewBox="0 0 120 120" className="w-36 h-36" aria-hidden="true">
      <circle cx="60" cy="60" r={radius} fill="none" stroke="var(--border)" strokeWidth="8" />
      <motion.circle
        cx="60" cy="60" r={radius}
        fill="none"
        stroke={color}
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: reduced ? circumference - dash : circumference - dash }}
        transition={reduced ? { duration: 0 } : { duration: 1.2, ease: 'easeOut', delay: 0.3 }}
        style={{ transform: 'rotate(-90deg)', transformOrigin: '60px 60px' }}
      />
      <text x="60" y="55" textAnchor="middle" fontSize="22" fontWeight="bold" fill="var(--ink)" fontFamily="system-ui">
        {score}/{total}
      </text>
      <text x="60" y="74" textAnchor="middle" fontSize="11" fill="var(--ink-soft)" fontFamily="system-ui">
        {Math.round(pct * 100)}%
      </text>
    </svg>
  )
}

export default function MockTestPage() {
  const reduced = useReducedMotion()
  const { language } = useLanguage()
  const isHi = language === 'hi'
  const questions = useMemo(() => shuffle(quizQuestions).slice(0, QUESTION_COUNT), [])
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<AnswerMap>({})
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [done, setDone] = useState(false)
  const [expandedReview, setExpandedReview] = useState<string | null>(null)
  const [announcement, setAnnouncement] = useState('')

  const q = questions[current]
  const isAnswered = q ? answers[q.id] !== undefined : false
  const isCorrect = q && answers[q.id] === q.correctIndex

  const score = useMemo(
    () => questions.filter((q) => answers[q.id] === q.correctIndex).length,
    [questions, answers]
  )

  const handleSelect = (idx: number) => {
    if (showFeedback) return
    setSelectedOption(idx)
    setShowFeedback(true)
    setAnswers((prev) => ({ ...prev, [q.id]: idx }))
    const correct = idx === q.correctIndex
    setAnnouncement(correct
      ? (isHi ? `सही! ${q.explanation}` : `Correct! ${q.explanation}`)
      : (isHi ? `गलत। सही उत्तर: ${q.options[q.correctIndex]}। ${q.explanation}` : `Incorrect. The correct answer is: ${q.options[q.correctIndex]}. ${q.explanation}`))
  }

  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent((c) => c + 1)
      setSelectedOption(null)
      setShowFeedback(false)
    } else {
      setDone(true)
    }
  }

  const handleRetake = () => {
    setCurrent(0)
    setAnswers({})
    setSelectedOption(null)
    setShowFeedback(false)
    setDone(false)
  }

  const wrongAnswers = questions.filter((q) => answers[q.id] !== undefined && answers[q.id] !== q.correctIndex)

  if (done) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center py-12 px-4">
        <motion.div
          className="max-w-lg w-full bg-surface rounded-3xl border border-border p-10 text-center shadow-xl"
          initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-heading text-3xl font-bold text-ink mb-6">{isHi ? 'आपके परिणाम' : 'Your Results'}</h2>
          <div className="flex justify-center mb-6">
            <ScoreRing score={score} total={QUESTION_COUNT} />
          </div>

          <p className="text-ink-soft mb-2">
            {score >= 8
              ? (isHi ? '🎉 बहुत बढ़िया! आप LL टेस्ट के लिए अच्छी तरह तैयार हैं।' : '🎉 Excellent! You\'re well prepared for the LL test.')
              : score >= 6
              ? (isHi ? '👍 अच्छा प्रयास। थोड़ा और अभ्यास और आप तैयार होंगे।' : '👍 Good effort. A bit more practice and you\'ll be ready.')
              : (isHi ? '📚 अभ्यास जारी रखें — नीचे गलत उत्तर देखें।' : '📚 Keep practising — review the wrong answers below.')}
          </p>
          <p className="text-xs text-ink-soft mb-8">
            {isHi ? 'वास्तविक LL टेस्ट का पास मार्क आमतौर पर 60% है — अपने राज्य RTO से जांचें।' : 'Pass mark for the actual LL test is typically 60% — check with your state RTO.'}
          </p>

          {wrongAnswers.length > 0 && (
            <div className="mb-8 text-left">
              <h3 className="font-heading font-bold text-ink mb-4">{isHi ? `गलत उत्तर देखें (${wrongAnswers.length})` : `Review wrong answers (${wrongAnswers.length})`}</h3>
              <div className="space-y-3">
                {wrongAnswers.map((q) => (
                  <div key={q.id} className="rounded-xl border border-danger/20 bg-danger/5 overflow-hidden">
                    <button
                      className="w-full flex items-center justify-between p-4 text-left"
                      onClick={() => setExpandedReview(expandedReview === q.id ? null : q.id)}
                      aria-expanded={expandedReview === q.id}
                    >
                      <p className="font-medium text-sm text-ink pr-4">{q.question}</p>
                      {expandedReview === q.id ? <ChevronUp className="w-4 h-4 shrink-0 text-ink-soft" /> : <ChevronDown className="w-4 h-4 shrink-0 text-ink-soft" />}
                    </button>
                    <AnimatePresence>
                      {expandedReview === q.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4 space-y-2 border-t border-danger/10">
                            <p className="text-xs text-danger mt-3">{isHi ? 'आपका उत्तर:' : 'Your answer:'} {q.options[answers[q.id]]}</p>
                            <p className="text-xs text-success">{isHi ? 'सही उत्तर:' : 'Correct:'} {q.options[q.correctIndex]}</p>
                            <p className="text-xs text-ink-soft mt-1">{q.explanation}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={handleRetake}
            className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-all"
          >
            <RotateCcw className="w-4 h-4" /> {isHi ? 'टेस्ट फिर दें' : 'Retake test'}
          </button>
        </motion.div>
      </div>
    )
  }

  if (!q) return null

  const progress = ((current + (showFeedback ? 1 : 0)) / QUESTION_COUNT) * 100

  return (
    <div className="min-h-screen bg-bg py-8 px-4">
      {/* Aria live region */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </div>

      <div className="max-w-2xl mx-auto">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-ink-soft mb-2">
            <span>{isHi ? `प्रश्न ${current + 1} / ${QUESTION_COUNT}` : `Question ${current + 1} of ${QUESTION_COUNT}`}</span>
            <span className="font-medium text-ink">{isHi ? `${current} उत्तर दिए` : `${current} answered`}</span>
          </div>
          <div className="h-2 bg-border rounded-full overflow-hidden" role="progressbar" aria-valuenow={current} aria-valuemin={0} aria-valuemax={QUESTION_COUNT}>
            <motion.div
              className="h-full bg-primary rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 100, damping: 20 }}
            />
          </div>
        </div>

        {/* Question card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={q.id}
            initial={reduced ? { opacity: 0 } : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="bg-surface rounded-3xl border border-border p-8 shadow-sm"
          >
            <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary mb-4 capitalize">
              {q.category.replace('-', ' ')}
            </div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-ink mb-8 leading-snug">
              {q.question}
            </h2>

            <div className="space-y-3" role="group" aria-label="Answer options">
              {q.options.map((option, idx) => {
                let variant = 'default'
                if (showFeedback) {
                  if (idx === q.correctIndex) variant = 'correct'
                  else if (idx === answers[q.id]) variant = 'wrong'
                }
                const styles: Record<string, string> = {
                  default: 'border-border bg-bg hover:border-primary/40 hover:bg-primary/5',
                  correct: 'border-success bg-success/10',
                  wrong: 'border-danger bg-danger/10',
                  selected: 'border-primary/40 bg-primary/5',
                }

                return (
                  <motion.button
                    key={idx}
                    onClick={() => handleSelect(idx)}
                    disabled={showFeedback}
                    className={`w-full flex items-center gap-3 p-4 rounded-xl border text-left transition-all ${styles[variant] || styles.default} ${!showFeedback ? 'cursor-pointer' : 'cursor-default'}`}
                    whileTap={reduced || showFeedback ? {} : { scale: 0.98 }}
                    animate={
                      !reduced && variant === 'wrong'
                        ? { x: [0, -8, 8, -6, 6, -4, 4, 0] }
                        : !reduced && variant === 'correct'
                        ? { scale: [1, 1.02, 1] }
                        : {}
                    }
                    transition={
                      variant === 'wrong' ? { duration: 0.5 } :
                      variant === 'correct' ? { duration: 0.3 } : {}
                    }
                    aria-label={`${isHi ? 'विकल्प' : 'Option'} ${idx + 1}: ${option}${variant === 'correct' ? (isHi ? ' — सही' : ' — Correct') : variant === 'wrong' ? (isHi ? ' — गलत' : ' — Incorrect') : ''}`}
                  >
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      variant === 'correct' ? 'border-success bg-success' :
                      variant === 'wrong' ? 'border-danger bg-danger' :
                      'border-border'
                    }`}>
                      {variant === 'correct' && <CheckCircle className="w-4 h-4 text-white" />}
                      {variant === 'wrong' && <XCircle className="w-4 h-4 text-white" />}
                    </div>
                    <span className={`text-sm font-medium ${
                      variant === 'correct' ? 'text-success' :
                      variant === 'wrong' ? 'text-danger' :
                      'text-ink'
                    }`}>{option}</span>
                  </motion.button>
                )
              })}
            </div>

            {/* Feedback */}
            <AnimatePresence>
              {showFeedback && (
                <motion.div
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`mt-6 p-4 rounded-xl border ${isCorrect ? 'bg-success/5 border-success/20' : 'bg-danger/5 border-danger/20'}`}
                >
                  <div className="flex items-start gap-3">
                    {isCorrect
                      ? <CheckCircle className="w-5 h-5 text-success shrink-0 mt-0.5" aria-hidden="true" />
                      : <XCircle className="w-5 h-5 text-danger shrink-0 mt-0.5" aria-hidden="true" />
                    }
                    <div>
                      <p className={`font-semibold text-sm mb-1 ${isCorrect ? 'text-success' : 'text-danger'}`}>
                        {isCorrect ? (isHi ? 'सही!' : 'Correct!') : (isHi ? 'गलत।' : 'Not quite.')}
                      </p>
                      <p className="text-sm text-ink-soft">{q.explanation}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {showFeedback && (
              <motion.button
                onClick={handleNext}
                className="mt-6 w-full py-4 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-all"
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: 0.1 }}
              >
                {current < questions.length - 1 ? (isHi ? 'अगला प्रश्न →' : 'Next question →') : (isHi ? 'परिणाम देखें' : 'See results')}
              </motion.button>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
