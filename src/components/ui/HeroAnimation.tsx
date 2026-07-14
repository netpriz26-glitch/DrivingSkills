'use client'
import { motion, useReducedMotion } from 'motion/react'
import { ShieldCheck, Star, BookOpen } from 'lucide-react'

function RealisticWheel({ cx, cy, r, reduced }: {
  cx: number; cy: number; r: number; reduced: boolean
}) {
  const rm = r - 4
  const ri = Math.round(r * 0.28)

  return (
    <g transform={`translate(${cx},${cy})`}>
      {/* Tyre */}
      <circle r={r} fill="#151515" />
      {/* Tyre sidewall gloss */}
      <path
        d={`M ${-r * 0.6},${-r * 0.8} A ${r} ${r} 0 0 1 ${r * 0.6},${-r * 0.8}`}
        stroke="rgba(255,255,255,0.06)" strokeWidth="4" fill="none"
      />
      {/* Rim face */}
      <circle r={rm} fill="#232E3C" />
      {/* Brake disc */}
      <circle r={ri + 8} fill="#181F2C" />
      <circle r={ri + 8} fill="none" stroke="#222A38" strokeWidth="1.5" />
      {/* Rotating 5-spoke alloy */}
      <motion.g
        animate={reduced ? {} : { rotate: 360 }}
        transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
      >
        {[0, 72, 144, 216, 288].map((deg, i) => {
          const aL = ((deg - 90 - 14) * Math.PI) / 180
          const aR = ((deg - 90 + 14) * Math.PI) / 180
          const x1L = Math.cos(aL) * (ri + 1),  y1L = Math.sin(aL) * (ri + 1)
          const x1R = Math.cos(aR) * (ri + 1),  y1R = Math.sin(aR) * (ri + 1)
          const x2L = Math.cos(aL) * (rm - 2),  y2L = Math.sin(aL) * (rm - 2)
          const x2R = Math.cos(aR) * (rm - 2),  y2R = Math.sin(aR) * (rm - 2)
          return (
            <path
              key={i}
              d={`M${x1L},${y1L} L${x2L},${y2L} A${rm - 2},${rm - 2} 0 0 1 ${x2R},${y2R} L${x1R},${y1R} A${ri + 1},${ri + 1} 0 0 0 ${x1L},${y1L}Z`}
              fill="#5A6370"
              stroke="#6A7380"
              strokeWidth="0.5"
            />
          )
        })}
        {/* Rim ring */}
        <circle r={rm - 1} fill="none" stroke="#343E4C" strokeWidth="1.5" />
      </motion.g>
      {/* Center cap layers */}
      <circle r={ri - 1} fill="#2E3844" />
      <circle r={ri - 3} fill="#4E5866" />
      <circle r={ri - 6} fill="#808898" />
      <circle r="2.5" fill="#BCC0C8" />
    </g>
  )
}

export default function HeroAnimation() {
  const reduced = useReducedMotion() === true

  return (
    <div className="relative w-full max-w-[540px] mx-auto select-none" aria-hidden="true">

      {/* ── Scene SVG ──────────────────────────────────── */}
      <svg viewBox="0 0 520 372" className="w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="haSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#96CECE" />
            <stop offset="55%"  stopColor="#D9F0F0" />
            <stop offset="100%" stopColor="#EFF9F9" />
          </linearGradient>
          <linearGradient id="haRoad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stopColor="#1C2632" />
            <stop offset="45%"  stopColor="#374151" />
            <stop offset="100%" stopColor="#1C2632" />
          </linearGradient>
          <linearGradient id="haCarBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#14A8A6" />
            <stop offset="55%"  stopColor="#0A8280" />
            <stop offset="100%" stopColor="#054E4C" />
          </linearGradient>
          <linearGradient id="haCarRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#0E8A88" />
            <stop offset="100%" stopColor="#064E4C" />
          </linearGradient>
        </defs>

        {/* Sky */}
        <rect width="520" height="372" fill="url(#haSky)" />

        {/* Sun */}
        <circle cx="432" cy="64" r="48" fill="#FBBF24" opacity="0.18" />
        <circle cx="432" cy="64" r="30" fill="#FDE68A" opacity="0.5" />

        {/* Drifting clouds */}
        <motion.g
          animate={reduced ? {} : { x: [0, 540] }}
          transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
          opacity="0.82"
        >
          <g transform="translate(-100,48)">
            <ellipse cx="32" cy="0"  rx="38" ry="20" fill="white" />
            <ellipse cx="64" cy="5"  rx="28" ry="16" fill="white" />
            <ellipse cx="0"  cy="5"  rx="23" ry="14" fill="white" />
          </g>
          <g transform="translate(180,34)">
            <ellipse cx="36" cy="0"  rx="46" ry="23" fill="white" />
            <ellipse cx="76" cy="6"  rx="32" ry="18" fill="white" />
            <ellipse cx="-4" cy="7"  rx="26" ry="15" fill="white" />
          </g>
        </motion.g>

        {/* City silhouette */}
        <g opacity="0.36" fill="#2D7070">
          <rect x="-4"  y="216" width="52" height="66" rx="2" />
          <rect x="18"  y="200" width="24" height="82" rx="2" />
          <rect x="48"  y="226" width="42" height="56" rx="2" />
          <rect x="64"  y="208" width="18" height="74" rx="2" />
          <g transform="translate(118,202)">
            <path d="M0,80 L0,28 Q0,0 22,0 Q44,0 44,28 L44,80Z" />
            <rect x="-4" y="78" width="52" height="5" rx="1" />
            <rect x="17" y="3"  width="10" height="7"  rx="1" fill="#3D8080" />
          </g>
          <rect x="182" y="220" width="46" height="62" rx="2" />
          <rect x="202" y="203" width="18" height="79" rx="2" />
          <rect x="298" y="222" width="50" height="60" rx="2" />
          <rect x="358" y="212" width="36" height="70" rx="2" />
          <rect x="374" y="196" width="16" height="86" rx="2" />
          <rect x="410" y="224" width="54" height="58" rx="2" />
          <rect x="426" y="207" width="20" height="75" rx="2" />
          <rect x="468" y="218" width="58" height="64" rx="2" />
        </g>
        {/* Trees */}
        <g fill="#226060" opacity="0.42">
          <ellipse cx="97"  cy="254" rx="16" ry="20" />
          <rect    x="94"   y="262" width="6"  height="14" />
          <ellipse cx="272" cy="252" rx="14" ry="18" />
          <rect    x="269"  y="260" width="6"  height="12" />
          <ellipse cx="455" cy="254" rx="15" ry="19" />
          <rect    x="452"  y="262" width="6"  height="12" />
        </g>

        {/* Road */}
        <rect x="0" y="286" width="520" height="86" fill="url(#haRoad)" />
        <rect x="0" y="286" width="520" height="2.5" fill="#6B7280" opacity="0.7" />

        {/* Scrolling center dashes */}
        <clipPath id="haRoadClip">
          <rect x="0" y="286" width="520" height="86" />
        </clipPath>
        <g clipPath="url(#haRoadClip)">
          <motion.g
            animate={reduced ? {} : { x: [0, -80] }}
            transition={{ duration: 0.65, repeat: Infinity, ease: 'linear' }}
          >
            {Array.from({ length: 11 }).map((_, i) => (
              <rect key={i} x={i * 80 + 4} y="326" width="54" height="5" rx="2.5" fill="#9CA3AF" opacity="0.28" />
            ))}
          </motion.g>
        </g>

        {/* Ground shadow */}
        <motion.ellipse
          cx="270" cy="290" rx="116" ry="5" fill="#000"
          animate={reduced ? {} : { opacity: [0.20, 0.07, 0.20], ry: [5, 2.5, 5] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* ── Floating car ─────────────────────────── */}
        <motion.g
          animate={reduced ? {} : { y: [0, -12, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* ══ BODY SILHOUETTE — smooth hatchback profile ══
              Rear wheel cx=192 cy=272 → arch spans x[157,227]
              Front wheel cx=346 cy=272 → arch spans x[311,381]   */}
          <path
            d="M 124,266
               C 120,254 120,240 128,226
               C 132,216 140,206 150,200
               L 162,184
               C 168,174 178,168 192,166
               L 220,166 L 328,166
               C 348,166 364,176 376,196
               L 383,211
               C 389,218 394,228 396,241
               C 397,254 392,265 384,272
               L 381,272
               A 35,35 0 0 0 311,272
               L 227,272
               A 35,35 0 0 0 157,272
               L 124,272 Z"
            fill="url(#haCarBody)"
          />

          {/* Lower body panel — darker tint */}
          <path
            d="M 128,248 C 132,236 140,226 152,222 L 382,222
               C 391,226 396,236 397,248 L 397,254
               C 396,242 391,232 382,228 L 153,228
               C 142,232 135,242 130,254 Z"
            fill="#031C1C" opacity="0.38"
          />

          {/* ══ GLASS / GREENHOUSE ══ */}
          {/* Rear quarter glass */}
          <path
            d="M 165,185 L 192,167 L 190,210 C 180,210 168,204 162,196 Z"
            fill="rgba(175,228,228,0.42)" stroke="rgba(255,255,255,0.14)" strokeWidth="0.8"
          />
          {/* Rear door glass */}
          <path
            d="M 194,167 L 254,167 L 252,210 L 192,210 Z"
            fill="rgba(175,228,228,0.46)" stroke="rgba(255,255,255,0.14)" strokeWidth="0.8"
          />
          {/* Front door glass */}
          <path
            d="M 257,167 L 327,167 L 329,210 L 255,210 Z"
            fill="rgba(175,228,228,0.50)" stroke="rgba(255,255,255,0.16)" strokeWidth="0.8"
          />
          {/* Windshield */}
          <path
            d="M 329,167 C 348,167 364,177 375,195 L 380,210 L 360,210
               C 352,194 340,178 330,171 Z"
            fill="rgba(178,234,234,0.56)" stroke="rgba(255,255,255,0.2)" strokeWidth="1"
          />

          {/* ══ PILLARS ══ */}
          {/* C-pillar */}
          <path d="M 192,167 L 165,185 L 167,210 L 194,210 Z"
            fill="#031C1C" opacity="0.72" />
          {/* B-pillar */}
          <path d="M 254,167 L 252,210 L 259,210 L 261,167 Z"
            fill="#031C1C" opacity="0.66" />
          {/* A-pillar */}
          <path d="M 327,167 C 346,167 362,177 373,195 L 378,210 L 372,210
                   C 363,194 349,177 327,172 Z"
            fill="#031C1C" opacity="0.66" />

          {/* Roof edge highlight */}
          <path d="M 192,164 L 328,164 C 347,164 362,172 372,188"
            stroke="rgba(255,255,255,0.30)" strokeWidth="2" fill="none" strokeLinecap="round" />

          {/* ══ BODY DETAILS ══ */}
          {/* Character / crease line */}
          <path d="M 128,242 C 200,237 312,235 388,242"
            stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" fill="none" />

          {/* ══ SIDE MIRROR ══ */}
          <path d="M 330,200 L 317,200 C 314,200 312,202 312,205 L 312,212 L 330,212 Z"
            fill="#031C1C" />
          <path d="M 328,201 L 318,201 C 316,201 314,203 314,205 L 314,211 L 328,211 Z"
            fill="rgba(175,228,228,0.55)" />

          {/* ══ DOOR SEAM ══ */}
          <line x1="253" y1="210" x2="251" y2="272"
            stroke="rgba(0,0,0,0.22)" strokeWidth="2.5" />

          {/* ══ DOOR HANDLES ══ */}
          <rect x="208" y="238" width="26" height="7" rx="3.5" fill="rgba(255,255,255,0.36)" />
          <rect x="209" y="239.5" width="24" height="4" rx="2" fill="rgba(255,255,255,0.52)" />
          <rect x="296" y="238" width="26" height="7" rx="3.5" fill="rgba(255,255,255,0.36)" />
          <rect x="297" y="239.5" width="24" height="4" rx="2" fill="rgba(255,255,255,0.52)" />

          {/* ══ FRONT HEADLIGHT (LED) ══ */}
          {/* Housing */}
          <path d="M 383,219 C 391,219 398,227 398,239 L 398,259
                   C 398,263 395,266 391,266 L 382,266 Z"
            fill="#080E0E" />
          {/* DRL strip (upper) */}
          <path d="M 386,223 C 392,225 397,229 397,235"
            stroke="#FDE68A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M 386,230 C 393,231 397,234 397,237"
            stroke="#FDE68A" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
          {/* Projector lens */}
          <circle cx="391" cy="253" r="8.5" fill="#0C1212" />
          <circle cx="391" cy="253" r="7" fill="#181818" stroke="#252525" strokeWidth="1" />
          <circle cx="391" cy="253" r="5" fill="#FDE68A" opacity="0.88" />
          <circle cx="390" cy="252" r="2.5" fill="white" opacity="0.65" />
          {/* DRL glow */}
          <motion.ellipse cx="404" cy="231" rx="14" ry="7" fill="#FDE68A"
            animate={reduced ? {} : { opacity: [0.18, 0.58, 0.18] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Grille */}
          <path d="M 382,266 C 380,270 380,275 384,278 L 398,278 L 398,266 Z"
            fill="#060C0C" />
          {[268, 271, 274, 277].map(y => (
            <line key={y} x1="384" y1={y} x2="396" y2={y} stroke="#0A3A3A" strokeWidth="1.2" />
          ))}
          {/* Fog light */}
          <circle cx="373" cy="274" r="5"   fill="#FDE68A" opacity="0.50" />
          <circle cx="373" cy="274" r="3"   fill="#FEFCE8" opacity="0.85" />
          {/* Front bumper */}
          <path d="M 381,278 C 376,280 370,282 362,281 L 382,281
                   C 392,281 398,277 398,271 L 398,278 Z"
            fill="#031A1A" />

          {/* ══ REAR TAILLIGHTS (LED) ══ */}
          {/* Housing */}
          <path d="M 122,217 C 115,217 115,229 115,239 L 115,257
                   C 115,264 119,268 124,268 L 133,268 Z"
            fill="#080808" />
          {/* LED strips */}
          <path d="M 121,221 L 115,227" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 121,230 L 115,234" stroke="#EF4444" strokeWidth="3"   strokeLinecap="round" />
          <path d="M 121,238 L 115,242" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" />
          {/* Stop/brake area */}
          <rect x="117" y="246" width="12" height="15" rx="2.5" fill="#EF4444" opacity="0.9" />
          <rect x="119" y="248" width="8"  height="11" rx="1.5" fill="#FCA5A5" opacity="0.7" />
          {/* Reverse light */}
          <rect x="117" y="263" width="12" height="4"  rx="1.5" fill="rgba(255,255,255,0.48)" />
          {/* Rear bumper */}
          <path d="M 118,268 C 114,271 113,276 118,279 L 158,279
                   C 146,276 133,273 124,270 Z"
            fill="#031A1A" />
          {/* Rear emblem */}
          <circle cx="130" cy="207" r="7"   fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
          <circle cx="130" cy="207" r="3.5" fill="rgba(255,255,255,0.14)" />

          {/* ══ WHEEL WELLS ══ */}
          <circle cx="192" cy="272" r="38" fill="#08100C" />
          <circle cx="346" cy="272" r="38" fill="#08100C" />

          {/* ══ ALLOY WHEELS ══ */}
          <RealisticWheel cx={192} cy={272} r={31} reduced={reduced} />
          <RealisticWheel cx={346} cy={272} r={31} reduced={reduced} />
        </motion.g>
      </svg>

      {/* ── Floating badges ────────────────────────────── */}

      {/* Women Instructor */}
      <motion.div
        className="absolute top-[9%] right-[2%] bg-white/96 backdrop-blur-sm rounded-2xl shadow-xl shadow-primary/10 px-3.5 py-2.5 flex items-center gap-2.5 border border-primary/10"
        initial={reduced ? { opacity: 1 } : { opacity: 0, x: 28, scale: 0.82 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ delay: 0.6, duration: 0.5, ease: 'easeOut' }}
      >
        <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
          <ShieldCheck className="w-4 h-4 text-primary" />
        </div>
        <div>
          <p className="text-[11px] font-bold text-ink leading-none mb-[3px]">Women Instructor</p>
          <p className="text-[10px] text-green-600 font-semibold leading-none">● Available nearby</p>
        </div>
      </motion.div>

      {/* Rating */}
      <motion.div
        className="absolute bottom-[24%] left-[2%] bg-white/96 backdrop-blur-sm rounded-2xl shadow-xl shadow-accent/10 px-3.5 py-2.5 flex items-center gap-2 border border-accent/10"
        initial={reduced ? { opacity: 1 } : { opacity: 0, x: -28, scale: 0.82 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ delay: 1.1, duration: 0.5, ease: 'easeOut' }}
      >
        <div className="flex gap-0.5">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star key={i} className="w-3 h-3 fill-accent text-accent" />
          ))}
        </div>
        <span className="text-xs font-bold text-ink">4.9</span>
        <span className="text-[10px] text-ink-soft">· Verified</span>
      </motion.div>

      {/* Progress */}
      <motion.div
        className="absolute top-[42%] right-[1%] bg-white/96 backdrop-blur-sm rounded-2xl shadow-lg px-3.5 py-2.5 border border-border"
        initial={reduced ? { opacity: 1 } : { opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.6, duration: 0.5, ease: 'easeOut' }}
      >
        <div className="flex items-center gap-1.5 mb-1.5">
          <BookOpen className="w-3 h-3 text-primary" />
          <p className="text-[10px] font-bold text-ink">Module 3 of 7</p>
        </div>
        <div className="w-24 h-1.5 bg-border rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-primary rounded-full"
            initial={{ width: 0 }}
            animate={{ width: '43%' }}
            transition={{ delay: 2.4, duration: 1.2, ease: 'easeOut' }}
          />
        </div>
        <p className="text-[9px] text-ink-soft mt-1">RTO Prep · 43% done</p>
      </motion.div>
    </div>
  )
}
