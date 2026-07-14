'use client'
import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { CarTop, TruckTop, RoadH, RoadV, Highway3Lane, BayGround } from './illustrations'
import { useLanguage } from '@/context/LanguageContext'

/* ════════════════════════════════════════════════════════════════════
   SECTION ILLUSTRATIONS  (shown at top when guide opens)
════════════════════════════════════════════════════════════════════ */

function ParkingIllustration() {
  return (
    <svg viewBox="0 0 500 200" fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-label="Parallel parking overview — top-down" role="img" className="w-full h-auto">
      <rect width="500" height="200" fill="#2D3748" rx="10"/>
      {/* Pavement */}
      <rect width="500" height="200" fill="#D1D5DB" rx="10"/>
      {/* Road */}
      <RoadH x={0} y={50} w={500} h={130} lanes={1} showCentre={false}/>
      {/* Parking lane on the near side */}
      <line x1={0} y1={120} x2={500} y2={120} stroke="white" strokeWidth="1.5" strokeDasharray="20 12" opacity="0.5"/>
      {/* Parked car A */}
      <CarTop cx={65} cy={88} w={96} h={44} color="#64748B" id="pkA"/>
      {/* Parked car B */}
      <CarTop cx={240} cy={88} w={96} h={44} color="#64748B" id="pkB"/>
      {/* Space highlight */}
      <rect x={113} y={55} width={80} height={70} rx={4} fill="#0E7C7B" opacity={0.15} stroke="#0E7C7B" strokeWidth={1.5} strokeDasharray="8 4"/>
      <text x="153" y="94" textAnchor="middle" fill="#0E7C7B" fontSize="11" fontWeight="700" opacity="0.9">SPACE</text>
      {/* Your car — alongside */}
      <CarTop cx={390} cy={145} w={96} h={44} color="#0E7C7B" id="pkYou" showReverse/>
      {/* Reverse arc */}
      <path d="M342,125 C300,100 250,72 193,72" stroke="#F4A259" strokeWidth="2.5" strokeDasharray="9 6" fill="none" markerEnd="url(#pkArr)"/>
      <path d="M342,165 C280,176 220,178 153,178" stroke="#F4A259" strokeWidth="2.5" strokeDasharray="9 6" fill="none" markerEnd="url(#pkArr)"/>
      {/* Step badges */}
      <circle cx={388} cy={115} r={14} fill="#F4A259"/>
      <text x="388" y="120" textAnchor="middle" fill="white" fontSize="12" fontWeight="800">1</text>
      <circle cx={270} cy={84} r={14} fill="#F4A259"/>
      <text x="270" y="89" textAnchor="middle" fill="white" fontSize="12" fontWeight="800">2</text>
      <circle cx={153} cy={184} r={14} fill="#0E7C7B"/>
      <text x="153" y="189" textAnchor="middle" fill="white" fontSize="12" fontWeight="800">3</text>
      <defs>
        <marker id="pkArr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#F4A259"/>
        </marker>
      </defs>
    </svg>
  )
}

function ReversingIllustration() {
  return (
    <svg viewBox="0 0 500 200" fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-label="Reversing around a corner — top-down" role="img" className="w-full h-auto">
      <rect width="500" height="200" fill="#D1D5DB" rx="10"/>
      {/* Main road horizontal */}
      <RoadH x={0} y={70} w={360} h={120} lanes={2}/>
      {/* Side road vertical */}
      <RoadV x={220} y={0} w={110} h={90} lanes={2}/>
      {/* Corner fill */}
      <rect x={220} y={70} width={20} height={20} fill="#D1D5DB"/>
      <path d="M220,70 Q240,70 240,90" fill="#1C1F26"/>
      {/* Car reversing */}
      <CarTop cx={110} cy={115} w={80} h={38} color="#0E7C7B" id="revCar" showReverse/>
      {/* Reverse arc path */}
      <path d="M110,96 C110,60 170,48 240,50" stroke="#F4A259" strokeWidth="2.5" strokeDasharray="9 6" fill="none" markerEnd="url(#revArr)"/>
      {/* Mirror check cones */}
      <path d="M70,115 L20,90 L20,140 Z" fill="#0E7C7B" opacity="0.14" stroke="#0E7C7B" strokeWidth="1" strokeDasharray="5 3"/>
      <path d="M110,96 L70,30 L150,30 Z" fill="#0E7C7B" opacity="0.14" stroke="#0E7C7B" strokeWidth="1" strokeDasharray="5 3"/>
      <text x="22" y="86" fill="#0E7C7B" fontSize="8" fontWeight="700">L.Mirror</text>
      <text x="100" y="26" textAnchor="middle" fill="#0E7C7B" fontSize="8" fontWeight="700">Rear window</text>
      {/* Kerb-close indicator */}
      <line x1={150} y1={190} x2={220} y2={190} stroke="#E7E3DC" strokeWidth="1.5"/>
      <text x="185" y="186" textAnchor="middle" fill="#FBBF24" fontSize="8.5" fontWeight="700">Stay close to kerb →</text>
      {/* Info box */}
      <rect x={370} y={80} width={124} height={50} rx={8} fill="white" stroke="#E7E3DC"/>
      <text x="432" y="101" textAnchor="middle" fill="#0E7C7B" fontSize="11" fontWeight="700">🚶 Walking pace</text>
      <text x="432" y="117" textAnchor="middle" fill="#4A5563" fontSize="9">Small turns = big moves</text>
      <defs>
        <marker id="revArr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#F4A259"/>
        </marker>
      </defs>
    </svg>
  )
}

function NightDrivingIllustration() {
  return (
    <svg viewBox="0 0 500 200" fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-label="Night driving — headlight beam vs stopping distance" role="img" className="w-full h-auto">
      {/* Night sky */}
      <rect width="500" height="200" fill="#0F172A" rx="10"/>
      {/* Road */}
      <rect x={0} y={68} width={500} height={120} fill="#1C1F26"/>
      <rect x={0} y={68} width={500} height={4} fill="#374151"/>
      <rect x={0} y={184} width={500} height={4} fill="#374151"/>
      <line x1={0} y1={128} x2={500} y2={128} stroke="white" strokeWidth="2" strokeDasharray="28 18" opacity="0.5"/>
      {/* Stars */}
      {[[40,18],[120,12],[200,22],[290,10],[360,26],[80,40],[440,16],[160,38]].map(([sx,sy],i)=>
        <circle key={i} cx={sx} cy={sy} r={1.5} fill="white" opacity={0.6+i*0.04}/>
      )}
      {/* Moon */}
      <circle cx={450} cy={32} r={24} fill="#FEF9C3" opacity={0.88}/>
      <circle cx={462} cy={26} r={17} fill="#0F172A"/>
      {/* Your car */}
      <CarTop cx={80} cy={100} w={88} h={40} color="#0E7C7B" id="nightCar"/>
      {/* Dipped beam cone */}
      <defs>
        <radialGradient id="beamGrad" cx="0%" cy="50%" r="100%">
          <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.35"/>
          <stop offset="100%" stopColor="#FEF9C3" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <path d="M124,80 L290,60 L290,120 Z" fill="url(#beamGrad)"/>
      {/* Beam distance */}
      <line x1={124} y1={56} x2={290} y2={56} stroke="#F4A259" strokeWidth="1.5" markerEnd="url(#nArr1)" markerStart="url(#nArrL1)"/>
      <text x="207" y="52" textAnchor="middle" fill="#F4A259" fontSize="9.5" fontWeight="700">~40m dipped beam</text>
      {/* Stopping distance */}
      <line x1={124} y1={182} x2={380} y2={182} stroke="#EF4444" strokeWidth="1.5" markerEnd="url(#nArr2)" markerStart="url(#nArrL2)"/>
      <text x="252" y="178" textAnchor="middle" fill="#EF4444" fontSize="9" fontWeight="700">~60m stopping @80 km/h — Slow down!</text>
      {/* Oncoming car */}
      <CarTop cx={420} cy={156} w={80} h={38} color="#475569" id="oncoming"/>
      {/* Dip badge */}
      <rect x={330} y={52} width={162} height={20} rx={6} fill="#0E7C7B" opacity={0.9}/>
      <text x="411" y="66" textAnchor="middle" fill="white" fontSize="9.5" fontWeight="700">Dip beam 150m before oncoming</text>
      <defs>
        <marker id="nArr1" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#F4A259"/></marker>
        <marker id="nArrL1" markerWidth="7" markerHeight="7" refX="2" refY="3" orient="auto-start-reverse"><path d="M0,0 L0,6 L7,3 z" fill="#F4A259"/></marker>
        <marker id="nArr2" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#EF4444"/></marker>
        <marker id="nArrL2" markerWidth="7" markerHeight="7" refX="2" refY="3" orient="auto-start-reverse"><path d="M0,0 L0,6 L7,3 z" fill="#EF4444"/></marker>
      </defs>
    </svg>
  )
}

function RainIllustration() {
  return (
    <svg viewBox="0 0 500 200" fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-label="Rain driving — aquaplaning and braking" role="img" className="w-full h-auto">
      <rect width="500" height="200" fill="#CBD5E8" rx="10"/>
      {/* Dark rain clouds */}
      <ellipse cx={140} cy={28} rx={95} ry={28} fill="#64748B"/>
      <ellipse cx={190} cy={20} rx={75} ry={24} fill="#475569"/>
      <ellipse cx={90} cy={22} rx={65} ry={22} fill="#6B7280"/>
      <ellipse cx={350} cy={26} rx={85} ry={26} fill="#64748B"/>
      <ellipse cx={400} cy={18} rx={65} ry={22} fill="#475569"/>
      {/* Rain drops */}
      {Array.from({length:36},(_,i)=>{const rx=14+i*13+(i%3)*3,ry=46+(i%5)*18;return<line key={i} x1={rx} y1={ry} x2={rx-4} y2={ry+14} stroke="#93C5FD" strokeWidth={1.5} opacity={0.65}/>})}
      {/* Road */}
      <RoadH x={0} y={120} w={500} h={80} lanes={2}/>
      {/* Wet sheen on road */}
      <rect x={0} y={120} width={500} height={80} fill="#60A5FA" opacity={0.06}/>
      <ellipse cx={250} cy={140} rx={200} ry={12} fill="#93C5FD" opacity={0.18}/>
      {/* Standing water puddle */}
      <ellipse cx={250} cy={155} rx={80} ry={14} fill="#60A5FA" opacity={0.35}/>
      {/* Car */}
      <CarTop cx={340} cy={150} w={96} h={44} color="#0E7C7B" id="rainCar"/>
      {/* Water spray from wheels */}
      {[-14,-6,6,14,20].map((dx,i)=><ellipse key={i} cx={292+dx*2} cy={134+Math.abs(dx)*0.5} rx={4} ry={7} fill="#BFDBFE" opacity={0.55} transform={`rotate(${-25+i*10} ${292+dx*2} ${134+Math.abs(dx)*0.5})`}/>)}
      {/* Tyre cross-section inset */}
      <rect x={22} y={108} width={130} height={86} rx={8} fill="white" opacity={0.92} stroke="#E7E3DC"/>
      <ellipse cx={87} cy={140} rx={42} ry={16} fill="#1F2937"/>
      <ellipse cx={87} cy={140} rx={32} ry={11} fill="#374151"/>
      {[0,1,2,3,4].map(i=><rect key={i} x={51+i*13} y={131} width={9} height={17} rx={1.5} fill="#111827"/>)}
      <path d="M45,152 Q87,162 129,152" fill="#93C5FD" opacity={0.7} stroke="#60A5FA" strokeWidth={1.5}/>
      <text x="87" y="175" textAnchor="middle" fill="#1E3A5F" fontSize="9" fontWeight="700">Water wedge = no grip</text>
      {/* Right callout */}
      <rect x={380} y={108} width={114} height={86} rx={8} fill="white" opacity={0.92} stroke="#E7E3DC"/>
      <text x="437" y="126" textAnchor="middle" fill="#EF4444" fontSize="10" fontWeight="800">⚠ Aquaplaning</text>
      <text x="437" y="141" textAnchor="middle" fill="#4A5563" fontSize="8.5">Ease off accelerator</text>
      <text x="437" y="154" textAnchor="middle" fill="#4A5563" fontSize="8.5">Hold steering straight</text>
      <text x="437" y="167" textAnchor="middle" fill="#EF4444" fontSize="8.5" fontWeight="700">Do NOT brake hard</text>
      <text x="437" y="184" textAnchor="middle" fill="#4A5563" fontSize="8">Braking 2–3× longer</text>
    </svg>
  )
}

function HighwayIllustration() {
  return (
    <svg viewBox="0 0 500 200" fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-label="3-lane highway lane discipline" role="img" className="w-full h-auto">
      <rect width="500" height="200" fill="#15803D" rx="10"/>
      <Highway3Lane x={30} y={0} w={440} h={200}/>
      {/* Lane labels */}
      <text x="140" y="12" textAnchor="middle" fill="#9CA3AF" fontSize="8" fontWeight="700">LANE 1 — SLOW</text>
      <text x="250" y="12" textAnchor="middle" fill="#9CA3AF" fontSize="8" fontWeight="700">LANE 2 — MIDDLE</text>
      <text x="360" y="12" textAnchor="middle" fill="#9CA3AF" fontSize="8" fontWeight="700">LANE 3 — OVERTAKE</text>
      {/* Truck in lane 1 */}
      <TruckTop cx={110} cy={58} w={110} h={52} color="#92400E" id="hwTruck"/>
      <text x="110" y="96" textAnchor="middle" fill="#D97706" fontSize="9" fontWeight="700">TRUCKS / SLOW</text>
      {/* Car in lane 2 */}
      <CarTop cx={240} cy={128} w={88} h={42} color="#0E7C7B" id="hwCar"/>
      <text x="240" y="160" textAnchor="middle" fill="#0E7C7B" fontSize="9" fontWeight="700">NORMAL PACE</text>
      {/* Overtaking car lane 3 */}
      <CarTop cx={370} cy={68} w={88} h={42} color="#6C5CE7" id="hwOvt" showIndicatorLeft/>
      <text x="370" y="100" textAnchor="middle" fill="#A78BFA" fontSize="9" fontWeight="700">OVERTAKING</text>
      {/* Return-left arrow */}
      <path d="M370,120 C356,148 308,158 254,156" stroke="#F4A259" strokeWidth="2" strokeDasharray="7 5" fill="none" markerEnd="url(#hwArr)"/>
      <text x="322" y="160" textAnchor="middle" fill="#F4A259" fontSize="8.5" fontWeight="700">Return left after</text>
      {/* Speed sign */}
      <circle cx={474} cy={44} r={18} fill="white" stroke="#EF4444" strokeWidth={3}/>
      <text x="474" y="49" textAnchor="middle" fill="#EF4444" fontSize="13" fontWeight="800">80</text>
      <defs>
        <marker id="hwArr" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto">
          <path d="M0,0 L0,6 L7,3 z" fill="#F4A259"/>
        </marker>
      </defs>
    </svg>
  )
}

/* ════════════════════════════════════════════════════════════════════
   STEP ILLUSTRATIONS  (inside each accordion step)
════════════════════════════════════════════════════════════════════ */

/* ── PARKING ── */

function VisReferencePoints() {
  return (
    <svg viewBox="0 0 420 130" fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-label="Reference points on a car: door-handle line to kerb and bonnet edge to centre line" role="img" className="w-full h-auto rounded-lg">
      <rect width="420" height="130" fill="#1a1a1a" rx="8"/>
      <RoadH x={0} y={30} w={420} h={100} lanes={1} showCentre={false}/>
      {/* Centre line at top */}
      <line x1={0} y1={30} x2={420} y2={30} stroke="white" strokeWidth="2.5" strokeDasharray="26 16" opacity={0.7}/>
      {/* Kerb at bottom */}
      <rect x={0} y={126} width={420} height={4} fill="#9CA3AF"/>
      <rect x={0} y={122} width={420} height={4} fill="#D1D5DB"/>
      {/* Your car */}
      <CarTop cx={200} cy={80} w={110} h={52} color="#0E7C7B" id="refCar"/>
      {/* Ref A: rear door handle → kerb */}
      <line x1={200} y1={106} x2={200} y2={122} stroke="#F4A259" strokeWidth={2} strokeDasharray="5 3"/>
      <circle cx={200} cy={106} r={5} fill="#F4A259"/>
      <rect x={210} y={110} width={140} height={18} rx={5} fill="#F4A259" opacity={0.9}/>
      <text x="280" y="123" textAnchor="middle" fill="#1C1F26" fontSize="9" fontWeight="700">Ref A: door handle → kerb</text>
      {/* Ref B: bonnet edge → centre line */}
      <line x1={256} y1={54} x2={256} y2={30} stroke="#6C5CE7" strokeWidth={2} strokeDasharray="5 3"/>
      <circle cx={256} cy={54} r={5} fill="#6C5CE7"/>
      <rect x={266} y={18} width={148} height={18} rx={5} fill="#6C5CE7" opacity={0.9}/>
      <text x="340" y="31" textAnchor="middle" fill="white" fontSize="9" fontWeight="700">Ref B: bonnet edge → centre line</text>
      <text x="8" y="26" fill="#9CA3AF" fontSize="8">← centre line</text>
      <text x="8" y="126" fill="#9CA3AF" fontSize="8">kerb →</text>
    </svg>
  )
}

function VisParallelSteps() {
  const steps = [
    { n: '1', label: 'Pull alongside', sub: '~1 m out, parallel' },
    { n: '2', label: 'Align rears', sub: 'Reverse to match' },
    { n: '3', label: 'Full lock in', sub: 'Turn wheel to kerb' },
    { n: '4', label: 'Straighten', sub: 'At 45° angle' },
    { n: '5', label: 'Settle in', sub: 'Reverse to kerb' },
  ]
  return (
    <svg viewBox="0 0 420 110" fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-label="5-step parallel parking sequence" role="img" className="w-full h-auto rounded-lg">
      <rect width="420" height="110" fill="#F8F6F3" rx="8"/>
      {steps.map((s, i) => {
        const x = 8 + i * 82
        return (
          <g key={i}>
            <rect x={x} y={8} width={74} height={94} rx={8} fill={i === 4 ? '#E8F4F4' : 'white'} stroke="#E7E3DC"/>
            {/* Mini road */}
            <rect x={x + 4} y={38} width={66} height={34} rx={3} fill="#1C1F26"/>
            <line x1={x+4} y1={50} x2={x+70} y2={50} stroke="white" strokeWidth="1" strokeDasharray="8 6" opacity="0.5"/>
            {/* Mini car */}
            <rect x={x + 18} y={42} width={38} height={17} rx={3} fill="#0E7C7B"/>
            <rect x={x + 22} y={44} width={30} height={11} rx={2} fill="#0A5C5B"/>
            <rect x={x + 24} y={45} width={10} height={8} rx={1} fill="#93C5FD" opacity={0.7}/>
            <rect x={x + 38} y={45} width={10} height={8} rx={1} fill="#93C5FD" opacity={0.7}/>
            <circle cx={x + 22} cy={59} r={4} fill="#111827"/>
            <circle cx={x + 52} cy={59} r={4} fill="#111827"/>
            {/* Step badge */}
            <circle cx={x + 37} cy={24} r={12} fill="#0E7C7B"/>
            <text x={x + 37} y={28} textAnchor="middle" fill="white" fontSize="11" fontWeight="800">{s.n}</text>
            <text x={x + 37} y={85} textAnchor="middle" fill="#14181F" fontSize="7.5" fontWeight="700">{s.label}</text>
            <text x={x + 37} y={97} textAnchor="middle" fill="#6B7280" fontSize="7">{s.sub}</text>
            {i < 4 && <path d={`M${x+77},55 L${x+84},51 L${x+84},59 Z`} fill="#CBD5E1"/>}
          </g>
        )
      })}
    </svg>
  )
}

function VisBayParking() {
  return (
    <svg viewBox="0 0 420 130" fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-label="Reverse bay parking: drive past, stop at alignment, reverse in" role="img" className="w-full h-auto rounded-lg">
      <rect width="420" height="130" fill="#1C1F26" rx="8"/>
      {/* Driving lane */}
      <RoadH x={0} y={0} w={420} h={50} lanes={1} showCentre={false}/>
      {/* Bay area */}
      <BayGround x={0} y={50} w={420} h={80} bayW={70} bayH={80} nBays={6}/>
      {/* Target bay */}
      <rect x={140} y={50} width={70} height={80} fill="#0E7C7B" opacity={0.15} stroke="#0E7C7B" strokeWidth={2} strokeDasharray="6 4"/>
      <text x="175" y="98" textAnchor="middle" fill="#0E7C7B" fontSize="10" fontWeight="700">TARGET BAY</text>
      {/* Car driven forward */}
      <CarTop cx={300} cy={25} w={88} h={38} color="#94A3B8" id="bayFwd"/>
      <text x="300" y="10" textAnchor="middle" fill="#9CA3AF" fontSize="8">→ Drive past bay</text>
      {/* Stop marker */}
      <circle cx={208} cy={46} r={9} fill="#F4A259"/>
      <text x="208" y="50" textAnchor="middle" fill="white" fontSize="9" fontWeight="800">S</text>
      <rect x={220} y={38} width={140} height={16} rx={5} fill="#F4A259" opacity={0.9}/>
      <text x="290" y="50" textAnchor="middle" fill="#1C1F26" fontSize="8.5" fontWeight="700">Stop: door aligns with bay line</text>
      {/* Your car reversing in */}
      <CarTop cx={175} cy={95} w={52} h={64} color="#0E7C7B" id="bayRev" showReverse/>
      {/* Reverse arc */}
      <path d="M208,46 C205,60 192,68 175,62" stroke="#F4A259" strokeWidth="2" strokeDasharray="6 4" fill="none" markerEnd="url(#bayA)"/>
      <defs>
        <marker id="bayA" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto">
          <path d="M0,0 L0,6 L7,3 z" fill="#F4A259"/>
        </marker>
      </defs>
    </svg>
  )
}

function VisHillParking() {
  return (
    <svg viewBox="0 0 420 130" fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-label="Hill parking: uphill wheels away from kerb; downhill wheels into kerb" role="img" className="w-full h-auto rounded-lg">
      <rect width="420" height="130" fill="#F0EDEA" rx="8"/>
      <line x1={210} y1={0} x2={210} y2={130} stroke="#E7E3DC" strokeWidth={1.5}/>
      {/* UPHILL */}
      <text x="105" y="16" textAnchor="middle" fill="#0E7C7B" fontSize="11" fontWeight="800">⬆ Uphill</text>
      <path d="M10,110 L190,72" stroke="#9CA3AF" strokeWidth={3}/>
      <rect x={10} y={110} width={180} height={8} fill="#9CA3AF"/>
      <g transform="rotate(-12, 100, 90)">
        <CarTop cx={100} cy={90} w={88} h={40} color="#0E7C7B" id="hillUp"/>
      </g>
      <text x="105" y="124" textAnchor="middle" fill="#4A5563" fontSize="9" fontWeight="700">Wheels AWAY from kerb</text>
      <path d="M60,108 Q48,108 44,114" stroke="#F4A259" strokeWidth="2.5" fill="none" markerEnd="url(#hillA)"/>
      <path d="M140,108 Q152,108 156,114" stroke="#F4A259" strokeWidth="2.5" fill="none" markerEnd="url(#hillA)"/>
      {/* DOWNHILL */}
      <text x="315" y="16" textAnchor="middle" fill="#EF4444" fontSize="11" fontWeight="800">⬇ Downhill</text>
      <path d="M230,72 L410,110" stroke="#9CA3AF" strokeWidth={3}/>
      <rect x={230} y={110} width={180} height={8} fill="#9CA3AF"/>
      <g transform="rotate(12, 320, 90)">
        <CarTop cx={320} cy={90} w={88} h={40} color="#EF4444" id="hillDn"/>
      </g>
      <text x="315" y="124" textAnchor="middle" fill="#4A5563" fontSize="9" fontWeight="700">Wheels INTO kerb</text>
      <path d="M280,108 Q280,116 286,118" stroke="#F4A259" strokeWidth="2.5" fill="none" markerEnd="url(#hillA)"/>
      <path d="M360,108 Q360,116 354,118" stroke="#F4A259" strokeWidth="2.5" fill="none" markerEnd="url(#hillA)"/>
      <defs>
        <marker id="hillA" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
          <path d="M0,0 L0,6 L6,3 z" fill="#F4A259"/>
        </marker>
      </defs>
    </svg>
  )
}

/* ── REVERSING ── */

function VisPreReverseCheck() {
  return (
    <svg viewBox="0 0 420 130" fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-label="5 zones to check before reversing" role="img" className="w-full h-auto rounded-lg">
      <rect width="420" height="130" fill="#1C1F26" rx="8"/>
      <RoadH x={0} y={20} w={420} h={90} lanes={2}/>
      {/* Car */}
      <CarTop cx={210} cy={65} w={96} h={46} color="#0E7C7B" id="preRevCar" showReverse/>
      {/* 5 check zone dots + labels */}
      {[
        { x: 100, y: 65, label: 'Left Mirror', color: '#0E7C7B' },
        { x: 320, y: 65, label: 'Right Mirror', color: '#0E7C7B' },
        { x: 144, y: 32, label: 'Left Shoulder', color: '#F4A259' },
        { x: 276, y: 32, label: 'Right Shoulder', color: '#F4A259' },
        { x: 210, y: 110, label: 'Rear Window', color: '#6C5CE7' },
      ].map((z, i) => (
        <g key={i}>
          <line x1={z.x} y1={z.y} x2={210} y2={65} stroke={z.color} strokeWidth="1" strokeDasharray="5 3" opacity="0.4"/>
          <circle cx={z.x} cy={z.y} r={14} fill={z.color} opacity={0.2} stroke={z.color} strokeWidth={1.5}/>
          <circle cx={z.x} cy={z.y} r={8} fill={z.color}/>
          <text x={z.x} y={z.y + 4} textAnchor="middle" fill="white" fontSize="9" fontWeight="800">{i + 1}</text>
          <text x={z.x} y={z.y + 22} textAnchor="middle" fill={z.color} fontSize="8" fontWeight="700">{z.label}</text>
        </g>
      ))}
    </svg>
  )
}

function VisCornerReverse() {
  return (
    <svg viewBox="0 0 420 140" fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-label="Reversing around a corner" role="img" className="w-full h-auto rounded-lg">
      <rect width="420" height="140" fill="#D1D5DB" rx="8"/>
      <RoadH x={0} y={60} w={280} h={80} lanes={2}/>
      <RoadV x={180} y={0} w={90} h={80} lanes={2}/>
      <rect x={180} y={60} width={18} height={18} fill="#D1D5DB"/>
      <path d="M180,60 Q198,60 198,78" fill="#1C1F26"/>
      {/* Car */}
      <CarTop cx={100} cy={100} w={80} h={38} color="#0E7C7B" id="cRevCar" showReverse/>
      {/* Path */}
      <path d="M100,81 C100,52 148,42 210,44" stroke="#F4A259" strokeWidth="2.5" strokeDasharray="9 6" fill="none" markerEnd="url(#cRevA)"/>
      {/* Kerb note */}
      <line x1={60} y1={135} x2={140} y2={135} stroke="#E7E3DC" strokeWidth="1.5"/>
      <text x="100" y="131" textAnchor="middle" fill="#FBBF24" fontSize="9" fontWeight="700">Stay close to kerb</text>
      {/* Speed badge */}
      <rect x={305} y={60} width={110} height={50} rx={8} fill="white" stroke="#E7E3DC"/>
      <text x="360" y="82" textAnchor="middle" fill="#0E7C7B" fontSize="11" fontWeight="700">🚶 Walking</text>
      <text x="360" y="97" textAnchor="middle" fill="#0E7C7B" fontSize="11" fontWeight="700">pace</text>
      <text x="360" y="108" textAnchor="middle" fill="#6B7280" fontSize="8">or slower</text>
      <defs>
        <marker id="cRevA" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto">
          <path d="M0,0 L0,6 L7,3 z" fill="#F4A259"/>
        </marker>
      </defs>
    </svg>
  )
}

function VisSensorsCameras() {
  return (
    <svg viewBox="0 0 420 130" fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-label="Camera and sensor blind spots" role="img" className="w-full h-auto rounded-lg">
      <rect width="420" height="130" fill="#1C1F26" rx="8"/>
      <RoadH x={0} y={20} w={420} h={90} lanes={2}/>
      {/* Car */}
      <CarTop cx={210} cy={65} w={96} h={46} color="#64748B" id="sensCar"/>
      {/* Camera dot */}
      <circle cx={210} cy={88} r={5} fill="#FCD34D" stroke="#D97706" strokeWidth={1.5}/>
      {/* Camera coverage — green */}
      <path d="M210,88 L148,130 L272,130 Z" fill="#22C55E" opacity={0.18} stroke="#22C55E" strokeWidth={1.5} strokeDasharray="5 3"/>
      <text x="210" y="120" textAnchor="middle" fill="#22C55E" fontSize="9" fontWeight="700">Camera sees ✓</text>
      {/* Blind left */}
      <path d="M162,88 L60,130 L148,130 Z" fill="#EF4444" opacity={0.18} stroke="#EF4444" strokeWidth={1.5} strokeDasharray="5 3"/>
      <text x="104" y="124" textAnchor="middle" fill="#EF4444" fontSize="9" fontWeight="700">Blind ✗</text>
      {/* Blind right */}
      <path d="M258,88 L272,130 L360,130 Z" fill="#EF4444" opacity={0.18} stroke="#EF4444" strokeWidth={1.5} strokeDasharray="5 3"/>
      <text x="316" y="124" textAnchor="middle" fill="#EF4444" fontSize="9" fontWeight="700">Blind ✗</text>
      {/* Legend */}
      <rect x={6} y={6} width={180} height={38} rx={6} fill="white" opacity={0.9}/>
      <circle cx={18} cy={18} r={5} fill="#22C55E" opacity={0.6}/><text x={28} y={22} fill="#4A5563" fontSize={8}>Camera / sensor view</text>
      <circle cx={18} cy={34} r={5} fill="#EF4444" opacity={0.6}/><text x={28} y={38} fill="#4A5563" fontSize={8}>Blind spot — physically look!</text>
    </svg>
  )
}

function VisThreePointTurn() {
  const moves = [
    { n: '1', label: 'Forward', sub: '→ opposite kerb', color: '#0E7C7B' },
    { n: '2', label: 'Reverse', sub: '← sharp turn', color: '#F4A259' },
    { n: '3', label: 'Forward', sub: '→ straighten', color: '#22C55E' },
  ]
  return (
    <svg viewBox="0 0 420 110" fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-label="Three-point turn sequence" role="img" className="w-full h-auto rounded-lg">
      <rect width="420" height="110" fill="#1C1F26" rx="8"/>
      {/* Road */}
      <RoadH x={0} y={15} w={420} h={80} lanes={2}/>
      {moves.map((m, i) => {
        const cx = 70 + i * 140
        return (
          <g key={i}>
            {/* Mini car */}
            <CarTop cx={cx} cy={i % 2 === 0 ? 44 : 76} w={70} h={32} color={m.color} id={`tp${i}`} showReverse={i === 1}/>
            {/* Badge */}
            <circle cx={cx} cy={i % 2 === 0 ? 20 : 100} r={11} fill={m.color}/>
            <text x={cx} y={i % 2 === 0 ? 24 : 104} textAnchor="middle" fill="white" fontSize="10" fontWeight="800">{m.n}</text>
            <text x={cx} y={i % 2 === 0 ? 7 : 112} textAnchor="middle" fill={m.color} fontSize="8" fontWeight="700">{m.label} — {m.sub}</text>
            {i < 2 && <path d={`M${cx + 44},${i % 2 === 0 ? 44 : 76} Q${cx + 90},${i % 2 === 0 ? 76 : 44} ${cx + 96},${i % 2 === 0 ? 76 : 44}`} stroke="#D1D5DB" strokeWidth="1.5" strokeDasharray="5 4" fill="none" markerEnd="url(#tpA)"/>}
          </g>
        )
      })}
      <defs>
        <marker id="tpA" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
          <path d="M0,0 L0,6 L6,3 z" fill="#D1D5DB"/>
        </marker>
      </defs>
    </svg>
  )
}

/* ── NIGHT DRIVING ── */

function VisHeadlightDiscipline() {
  return (
    <svg viewBox="0 0 420 130" fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-label="Dipped vs main beam comparison" role="img" className="w-full h-auto rounded-lg">
      <rect width="420" height="130" fill="#0F172A" rx="8"/>
      <RoadH x={0} y={30} w={420} h={100} lanes={2}/>
      <line x1={210} y1={0} x2={210} y2={130} stroke="#374151" strokeWidth={1} strokeDasharray="4 4"/>
      <text x="105" y="16" textAnchor="middle" fill="#9CA3AF" fontSize="9" fontWeight="700">URBAN / ONCOMING → DIPPED</text>
      <text x="315" y="16" textAnchor="middle" fill="#9CA3AF" fontSize="9" fontWeight="700">UNLIT ROAD → MAIN BEAM</text>
      {/* LEFT — dipped */}
      <CarTop cx={56} cy={80} w={80} h={38} color="#0E7C7B" id="nlDip"/>
      <defs>
        <radialGradient id="dip" cx="0%" cy="50%" r="100%">
          <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.4"/>
          <stop offset="100%" stopColor="#FEF9C3" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="main" cx="0%" cy="50%" r="100%">
          <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.4"/>
          <stop offset="100%" stopColor="#FEF9C3" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <path d="M96,62 L180,48 L180,94 Z" fill="url(#dip)"/>
      <line x1={96} y1={44} x2={180} y2={44} stroke="#F4A259" strokeWidth={1.5} markerEnd="url(#nlA1)" markerStart="url(#nlA1L)"/>
      <text x="138" y="40" textAnchor="middle" fill="#F4A259" fontSize="8.5" fontWeight="700">~40m</text>
      {/* RIGHT — main beam */}
      <CarTop cx={230} cy={80} w={80} h={38} color="#6C5CE7" id="nlMain"/>
      <path d="M270,62 L400,42 L400,100 Z" fill="url(#main)"/>
      <line x1={270} y1={44} x2={400} y2={44} stroke="#22C55E" strokeWidth={1.5} markerEnd="url(#nlA2)" markerStart="url(#nlA2L)"/>
      <text x="335" y="40" textAnchor="middle" fill="#22C55E" fontSize="8.5" fontWeight="700">~100m main beam</text>
      <rect x={226} y={115} width={192} height={14} rx={5} fill="#0E7C7B" opacity={0.85}/>
      <text x="322" y="126" textAnchor="middle" fill="white" fontSize="8.5" fontWeight="700">Dip 150m before oncoming traffic</text>
      <defs>
        <marker id="nlA1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="#F4A259"/></marker>
        <marker id="nlA1L" markerWidth="6" markerHeight="6" refX="1" refY="3" orient="auto-start-reverse"><path d="M0,0 L0,6 L6,3 z" fill="#F4A259"/></marker>
        <marker id="nlA2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="#22C55E"/></marker>
        <marker id="nlA2L" markerWidth="6" markerHeight="6" refX="1" refY="3" orient="auto-start-reverse"><path d="M0,0 L0,6 L6,3 z" fill="#22C55E"/></marker>
      </defs>
    </svg>
  )
}

function VisSpeedStopping() {
  return (
    <svg viewBox="0 0 420 110" fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-label="Stopping distance increases with speed" role="img" className="w-full h-auto rounded-lg">
      <rect width="420" height="110" fill="#F8F6F3" rx="8"/>
      <text x="12" y="18" fill="#14181F" fontSize="10" fontWeight="700">Stopping distance (dry road)</text>
      {[
        { speed: '60 km/h', dist: 40, max: 95, color: '#22C55E', y: 28 },
        { speed: '80 km/h', dist: 60, max: 95, color: '#F4A259', y: 54 },
        { speed: '100 km/h', dist: 95, max: 95, color: '#EF4444', y: 80 },
      ].map(r => {
        const bw = (r.dist / r.max) * 300
        return (
          <g key={r.y}>
            <text x={76} y={r.y + 14} textAnchor="end" fill="#4A5563" fontSize="9" fontWeight="700">{r.speed}</text>
            <rect x={82} y={r.y} width={bw} height={22} rx={4} fill={r.color} opacity={0.8}/>
            {/* Car icon at end */}
            <rect x={82 + bw + 4} y={r.y + 2} width={32} height={18} rx={3} fill={r.color} opacity={0.3}/>
            <text x={82 + bw + 20} y={r.y + 15} textAnchor="middle" fill={r.color} fontSize="9" fontWeight="700">~{r.dist}m</text>
          </g>
        )
      })}
      <text x="210" y="106" textAnchor="middle" fill="#EF4444" fontSize="8.5" fontWeight="700">
        At night (dipped beam ~40m) — you cannot stop in time at 80+ km/h
      </text>
    </svg>
  )
}

function VisManagingDazzle() {
  return (
    <svg viewBox="0 0 420 130" fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-label="Managing dazzle: look at left road edge not oncoming lights" role="img" className="w-full h-auto rounded-lg">
      <rect width="420" height="130" fill="#0F172A" rx="8"/>
      <RoadH x={0} y={30} w={420} h={100} lanes={2}/>
      {/* Your car */}
      <CarTop cx={60} cy={100} w={80} h={38} color="#0E7C7B" id="dzCar"/>
      {/* Oncoming car with bright lights */}
      <CarTop cx={360} cy={60} w={80} h={38} color="#475569" id="dzOnc"/>
      {/* Glare */}
      <defs>
        <radialGradient id="glare" cx="100%" cy="50%" r="100%">
          <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.5"/>
          <stop offset="100%" stopColor="#FEF9C3" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <path d="M320,42 L80,36 L80,84 L320,78 Z" fill="url(#glare)"/>
      {/* ✗ don't look at lights */}
      <circle cx={280} cy={60} r={16} fill="#EF4444" opacity={0.25} stroke="#EF4444" strokeWidth={1.5}/>
      <line x1={270} y1={50} x2={290} y2={70} stroke="#EF4444" strokeWidth={2.5}/>
      <line x1={290} y1={50} x2={270} y2={70} stroke="#EF4444" strokeWidth={2.5}/>
      <text x="280" y="88" textAnchor="middle" fill="#EF4444" fontSize="8.5" fontWeight="700">Don't look!</text>
      {/* ✓ look at left edge */}
      <line x1={4} y1={128} x2={200} y2={128} stroke="#9CA3AF" strokeWidth={2}/>
      <circle cx={80} cy={128} r={10} fill="#22C55E"/>
      <text x="80" y="132" textAnchor="middle" fill="white" fontSize="10" fontWeight="800">✓</text>
      <text x="140" y="124" textAnchor="middle" fill="#22C55E" fontSize="9" fontWeight="700">Focus: left road edge</text>
      {/* Tip */}
      <rect x={220} y={112} width={196} height={14} rx={5} fill="#F4A259" opacity={0.9}/>
      <text x="318" y="123" textAnchor="middle" fill="#1C1F26" fontSize="8.5" fontWeight="700">Slow down · stop if very dazzled</text>
    </svg>
  )
}

function VisFatigue() {
  return (
    <svg viewBox="0 0 420 120" fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-label="Fatigue danger zones: 2am–6am; stop every 2 hours" role="img" className="w-full h-auto rounded-lg">
      <rect width="420" height="120" fill="#F8F6F3" rx="8"/>
      {/* Clock */}
      <circle cx={70} cy={60} r={52} fill="white" stroke="#E7E3DC" strokeWidth={2}/>
      <circle cx={70} cy={60} r={50} fill="white"/>
      {/* Danger arc 2am–6am (about 60° to 180° if 12 is top) */}
      <path d="M70,60 L95,14 A50,50 0 0,1 120,95 Z" fill="#EF4444" opacity={0.18}/>
      <path d="M95,14 A50,50 0 0,1 120,95" stroke="#EF4444" strokeWidth={3} fill="none"/>
      {/* Hour ticks */}
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * 30 - 90) * Math.PI / 180
        const r1 = 42, r2 = 48
        return <line key={i} x1={70 + r1 * Math.cos(a)} y1={60 + r1 * Math.sin(a)} x2={70 + r2 * Math.cos(a)} y2={60 + r2 * Math.sin(a)} stroke="#D1D5DB" strokeWidth={1.5}/>
      })}
      {[['12', 70, 18], ['3', 114, 64], ['6', 70, 110], ['9', 26, 64]].map(([l, x, y]) =>
        <text key={l} x={x} y={y} textAnchor="middle" fill="#4A5563" fontSize="10" fontWeight="600">{l}</text>
      )}
      <text x="97" y="20" fill="#EF4444" fontSize="9" fontWeight="700">2am</text>
      <text x="114" y="100" fill="#EF4444" fontSize="9" fontWeight="700">6am</text>
      <text x="70" y="66" textAnchor="middle" fill="#EF4444" fontSize="8.5" fontWeight="700">⚠ DANGER</text>
      {/* Hands */}
      <line x1={70} y1={60} x2={96} y2={38} stroke="#14181F" strokeWidth={2.5} strokeLinecap="round"/>
      <line x1={70} y1={60} x2={70} y2={24} stroke="#14181F" strokeWidth={2} strokeLinecap="round"/>
      <circle cx={70} cy={60} r={4} fill="#14181F"/>
      {/* Stop every 2h timeline */}
      <rect x={134} y={10} width={278} height={100} rx={8} fill="white" stroke="#E7E3DC"/>
      <text x="273" y="26" textAnchor="middle" fill="#14181F" fontSize="9" fontWeight="800">Stop every 2 hours — no exceptions</text>
      <line x1={148} y1={52} x2={398} y2={52} stroke="#E7E3DC" strokeWidth={2}/>
      {[0, 1, 2, 3].map(i => {
        const x = 148 + i * 84
        return (
          <g key={i}>
            <circle cx={x} cy={52} r={9} fill="#0E7C7B"/>
            <text x={x} y={56} textAnchor="middle" fill="white" fontSize="8" fontWeight="800">+{i * 2}h</text>
            {i > 0 && <>
              <rect x={x - 34} y={38} width={68} height={12} rx={4} fill="#E8F4F4" stroke="#0E7C7B" strokeWidth={1}/>
              <text x={x} y={48} textAnchor="middle" fill="#0E7C7B" fontSize="7" fontWeight="700">15 min break</text>
            </>}
          </g>
        )
      })}
      <rect x={148} y={68} width={250} height={12} rx={4} fill="#FEE2E2"/>
      <text x="273" y="78" textAnchor="middle" fill="#EF4444" fontSize="7.5" fontWeight="700">⚠ After lunch + midnight–6am = highest risk periods</text>
      <text x="273" y="98" textAnchor="middle" fill="#4A5563" fontSize="8.5">20-min nap more effective than caffeine</text>
    </svg>
  )
}

/* ── RAIN ── */

function VisPreMonsoon() {
  const checks = [
    { icon: '🔵', label: 'Tyre tread', detail: '≥ 1.6mm', test: 'Coin test' },
    { icon: '🟡', label: 'Wiper blades', detail: 'Replace annually', test: 'Streak-free?' },
    { icon: '🔴', label: 'Brake pads', detail: 'Check fluid', test: 'Fluid level?' },
    { icon: '🟢', label: 'Defroster', detail: 'Must clear screen', test: 'Works?' },
  ]
  return (
    <svg viewBox="0 0 420 110" fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-label="Pre-monsoon vehicle checklist" role="img" className="w-full h-auto rounded-lg">
      <rect width="420" height="110" fill="#F8F6F3" rx="8"/>
      <text x="210" y="16" textAnchor="middle" fill="#14181F" fontSize="10" fontWeight="800">Pre-Monsoon Checklist</text>
      {checks.map((c, i) => {
        const x = 8 + i * 102
        return (
          <g key={i}>
            <rect x={x} y={22} width={94} height={82} rx={8} fill="white" stroke="#E7E3DC"/>
            <text x={x + 47} y={44} textAnchor="middle" fontSize="20">{c.icon}</text>
            <text x={x + 47} y={60} textAnchor="middle" fill="#14181F" fontSize="9" fontWeight="700">{c.label}</text>
            <text x={x + 47} y={72} textAnchor="middle" fill="#4A5563" fontSize="8">{c.detail}</text>
            <rect x={x + 16} y={78} width={62} height={16} rx={5} fill="#E8F4F4" stroke="#0E7C7B" strokeWidth={1}/>
            <text x={x + 47} y={90} textAnchor="middle" fill="#0E7C7B" fontSize="8" fontWeight="700">{c.test}</text>
          </g>
        )
      })}
    </svg>
  )
}

function VisAquaplaning() {
  return (
    <svg viewBox="0 0 420 130" fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-label="Aquaplaning: water wedge lifts tyre, 3-step response" role="img" className="w-full h-auto rounded-lg">
      <rect width="420" height="130" fill="#1C1F26" rx="8"/>
      {/* Wet road */}
      <rect x={0} y={70} width={420} height={60} fill="#262626"/>
      <rect x={0} y={70} width={420} height={60} fill="#60A5FA" opacity={0.06}/>
      <ellipse cx={160} cy={85} rx={100} ry={10} fill="#60A5FA" opacity={0.2}/>
      {/* Tyre cutaway */}
      <ellipse cx={160} cy={76} rx={55} ry={21} fill="#1F2937"/>
      <ellipse cx={160} cy={76} rx={43} ry={14} fill="#374151"/>
      {[0, 1, 2, 3, 4, 5].map(i =>
        <rect key={i} x={118 + i * 14} y={65} width={10} height={21} rx={2} fill="#111827"/>
      )}
      {/* Water wedge */}
      <path d="M105,92 Q160,105 215,92" fill="#60A5FA" opacity={0.65} stroke="#93C5FD" strokeWidth={1.5}/>
      <text x="160" y="118" textAnchor="middle" fill="#93C5FD" fontSize="9" fontWeight="700">Water wedge = ZERO grip</text>
      {/* Water spray */}
      {[-16, -7, 5, 14, 22].map((dx, i) =>
        <ellipse key={i} cx={215 + dx * 2} cy={80 + Math.abs(dx) * 0.5} rx={5} ry={8}
          fill="#BFDBFE" opacity={0.5} transform={`rotate(${-25 + i * 10} ${215 + dx * 2} ${80 + Math.abs(dx) * 0.5})`}/>
      )}
      {/* Response steps */}
      {[
        { n: '1', text: 'Ease off accelerator gently', color: '#0E7C7B' },
        { n: '2', text: 'Hold steering straight', color: '#0E7C7B' },
        { n: '3', text: 'Do NOT brake hard', color: '#EF4444' },
      ].map((s, i) => (
        <g key={i}>
          <circle cx={256} cy={22 + i * 32} r={11} fill={s.color}/>
          <text x={256} y={26 + i * 32} textAnchor="middle" fill="white" fontSize="11" fontWeight="800">{s.n}</text>
          <rect x={272} y={12 + i * 32} width={142} height={22} rx={6} fill="white" stroke="#E7E3DC"/>
          <text x={343} y={27 + i * 32} textAnchor="middle" fill={s.color} fontSize="9" fontWeight="700">{s.text}</text>
        </g>
      ))}
      <rect x={246} y={110} width={168} height={14} rx={5} fill="#FEF9C3" opacity={0.9}/>
      <text x="330" y="121" textAnchor="middle" fill="#92400E" fontSize="8.5" fontWeight="700">Let speed reduce naturally</text>
    </svg>
  )
}

function VisVisibilityRain() {
  return (
    <svg viewBox="0 0 420 130" fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-label="Visibility rules in rain" role="img" className="w-full h-auto rounded-lg">
      <rect width="420" height="130" fill="#B0BCCE" rx="8"/>
      {/* Rain clouds */}
      <ellipse cx={130} cy={24} rx={80} ry={22} fill="#64748B"/>
      <ellipse cx={170} cy={17} rx={60} ry={19} fill="#475569"/>
      <ellipse cx={340} cy={22} rx={70} ry={20} fill="#64748B"/>
      {/* Rain drops */}
      {Array.from({ length: 30 }, (_, i) => {
        const rx = 12 + i * 14 + (i % 3) * 2, ry = 42 + (i % 5) * 16
        return <line key={i} x1={rx} y1={ry} x2={rx - 4} y2={ry + 14} stroke="#93C5FD" strokeWidth={1.5} opacity={0.65}/>
      })}
      <RoadH x={0} y={88} w={420} h={42} lanes={2}/>
      <rect x={0} y={88} width={420} height={42} fill="#60A5FA" opacity={0.05}/>
      {/* Car with headlights on */}
      <CarTop cx={80} cy={110} w={80} h={36} color="#0E7C7B" id="rainVisCar"/>
      {/* Headlight beam fading in rain */}
      <defs>
        <radialGradient id="rainBeam" cx="0%" cy="50%" r="100%">
          <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.35"/>
          <stop offset="100%" stopColor="#FEF9C3" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <path d="M120,95 L220,86 L220,120 Z" fill="url(#rainBeam)"/>
      {/* Info boxes */}
      <rect x={220} y={8} width={192} height={24} rx={6} fill="#0E7C7B" opacity={0.92}/>
      <text x="316" y="24" textAnchor="middle" fill="white" fontSize="9.5" fontWeight="700">Use headlights in heavy rain</text>
      <rect x={220} y={38} width={192} height={24} rx={6} fill="#6C5CE7" opacity={0.92}/>
      <text x="316" y="54" textAnchor="middle" fill="white" fontSize="9.5" fontWeight="700">Rear fog light if &lt; 100m visibility</text>
      <rect x={220} y={68} width={192} height={24} rx={6} fill="white" stroke="#E7E3DC"/>
      <text x="316" y="84" textAnchor="middle" fill="#14181F" fontSize="9" fontWeight="700">Wipers + demister always on</text>
      <rect x={8} y={95} width={100} height={28} rx={6} fill="#EF4444" opacity={0.85}/>
      <text x="58" y="108" textAnchor="middle" fill="white" fontSize="8.5" fontWeight="700">Reduce speed</text>
      <text x="58" y="119" textAnchor="middle" fill="white" fontSize="8">in rain always</text>
    </svg>
  )
}

function VisStandingWater() {
  return (
    <svg viewBox="0 0 420 130" fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-label="Standing water: depth rules" role="img" className="w-full h-auto rounded-lg">
      <rect width="420" height="130" fill="#1C1F26" rx="8"/>
      <RoadH x={0} y={40} w={420} h={90} lanes={2}/>
      {/* Water flood zone */}
      <rect x={140} y={40} width={280} height={90} fill="#3B82F6" opacity={0.3}/>
      <ellipse cx={280} cy={40} rx={140} ry={8} fill="#60A5FA" opacity={0.4}/>
      <text x="280" y="72" textAnchor="middle" fill="#93C5FD" fontSize="10" fontWeight="700">Standing water</text>
      {/* Car approaching */}
      <CarTop cx={68} cy={85} w={84} h={40} color="#0E7C7B" id="swCar"/>
      {/* Slow arrow */}
      <path d="M110,85 L138,85" stroke="#F4A259" strokeWidth="2.5" markerEnd="url(#swA)"/>
      <text x="68" y="60" textAnchor="middle" fill="#F4A259" fontSize="9" fontWeight="700">VERY SLOW</text>
      {/* Depth gauge */}
      <rect x={370} y={46} width={24} height={78} rx={4} fill="#1E3A5F" opacity={0.4} stroke="#93C5FD" strokeWidth={1.5}/>
      {/* Safe zone */}
      <rect x={370} y={90} width={24} height={34} rx={3} fill="#22C55E" opacity={0.5}/>
      <line x1={366} y1={90} x2={398} y2={90} stroke="#22C55E" strokeWidth={2}/>
      <text x="340" y="94" textAnchor="end" fill="#22C55E" fontSize="8" fontWeight="700">Safe ✓</text>
      {/* Danger zone */}
      <rect x={370} y={46} width={24} height={44} rx={3} fill="#EF4444" opacity={0.25}/>
      <line x1={366} y1={68} x2={398} y2={68} stroke="#EF4444" strokeWidth={2} strokeDasharray="5 3"/>
      <text x="340" y="72" textAnchor="end" fill="#EF4444" fontSize="8" fontWeight="700">Wheel arch</text>
      <text x="340" y="83" textAnchor="end" fill="#EF4444" fontSize="8" fontWeight="700">= TURN BACK</text>
      {/* Rules */}
      <rect x={4} y={46} width={130} height={76} rx={8} fill="white" opacity={0.92}/>
      <text x="69" y="62" textAnchor="middle" fill="#14181F" fontSize="9" fontWeight="800">Standing Water Rules</text>
      <text x="69" y="76" textAnchor="middle" fill="#4A5563" fontSize="8">1. Approach very slowly</text>
      <text x="69" y="89" textAnchor="middle" fill="#4A5563" fontSize="8">2. Test brakes after exit</text>
      <text x="69" y="102" textAnchor="middle" fill="#EF4444" fontSize="8.5" fontWeight="700">3. Over wheel arch?</text>
      <text x="69" y="114" textAnchor="middle" fill="#EF4444" fontSize="8.5" fontWeight="700">Turn around!</text>
      <defs>
        <marker id="swA" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L0,6 L6,3 z" fill="#F4A259"/>
        </marker>
      </defs>
    </svg>
  )
}

/* ── HIGHWAY ── */

function VisLaneDiscipline() {
  return (
    <svg viewBox="0 0 420 130" fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-label="3-lane highway lane positions" role="img" className="w-full h-auto rounded-lg">
      <rect width="420" height="130" fill="#15803D" rx="8"/>
      <Highway3Lane x={20} y={0} w={380} h={130}/>
      <text x="105" y="12" textAnchor="middle" fill="#9CA3AF" fontSize="8" fontWeight="700">LANE 1</text>
      <text x="210" y="12" textAnchor="middle" fill="#9CA3AF" fontSize="8" fontWeight="700">LANE 2</text>
      <text x="315" y="12" textAnchor="middle" fill="#9CA3AF" fontSize="8" fontWeight="700">LANE 3</text>
      <TruckTop cx={100} cy={46} w={100} h={48} color="#92400E" id="ldTruck"/>
      <text x="100" y="84" textAnchor="middle" fill="#D97706" fontSize="8.5" fontWeight="700">TRUCKS / SLOW</text>
      <CarTop cx={207} cy={88} w={80} h={38} color="#0E7C7B" id="ldCar"/>
      <text x="207" y="118" textAnchor="middle" fill="#0E7C7B" fontSize="8.5" fontWeight="700">NORMAL PACE</text>
      <CarTop cx={316} cy={50} w={80} h={38} color="#6C5CE7" id="ldOvt" showIndicatorLeft/>
      <text x="316" y="80" textAnchor="middle" fill="#A78BFA" fontSize="8.5" fontWeight="700">OVERTAKING ONLY</text>
      <path d="M316,100 C304,118 264,124 220,122" stroke="#F4A259" strokeWidth="2" strokeDasharray="6 4" fill="none" markerEnd="url(#ldA)"/>
      <text x="270" y="128" textAnchor="middle" fill="#F4A259" fontSize="8" fontWeight="700">Return left after overtaking</text>
      <defs>
        <marker id="ldA" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L0,6 L6,3 z" fill="#F4A259"/>
        </marker>
      </defs>
    </svg>
  )
}

function VisFollowingDistance() {
  return (
    <svg viewBox="0 0 420 130" fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-label="4-second following distance rule" role="img" className="w-full h-auto rounded-lg">
      <rect width="420" height="130" fill="#1C1F26" rx="8"/>
      <RoadH x={0} y={20} w={420} h={110} lanes={2}/>
      {/* Car ahead */}
      <CarTop cx={70} cy={65} w={80} h={38} color="#64748B" id="fdAhead"/>
      {/* Fixed point */}
      <line x1={150} y1={14} x2={150} y2={26} stroke="#6B7280" strokeWidth={2.5}/>
      <rect x={134} y={6} width={32} height={12} rx={3} fill="#374151"/>
      <text x="150" y="16" textAnchor="middle" fill="#9CA3AF" fontSize="8">marker</text>
      <circle cx={150} cy={30} r={3} fill="#F4A259"/>
      {/* Your car */}
      <CarTop cx={310} cy={98} w={80} h={38} color="#0E7C7B" id="fdYours"/>
      {/* Gap bracket */}
      <line x1={110} y1={48} x2={270} y2={48} stroke="#F4A259" strokeWidth="2"/>
      <line x1={110} y1={44} x2={110} y2={52} stroke="#F4A259" strokeWidth="2"/>
      <line x1={270} y1={44} x2={270} y2={52} stroke="#F4A259" strokeWidth="2"/>
      <rect x={158} y={38} width={64} height={20} rx={6} fill="#F4A259"/>
      <text x="190" y="52" textAnchor="middle" fill="#1C1F26" fontSize="11" fontWeight="800">4 sec</text>
      {/* Count instruction */}
      <rect x={4} y={8} width={420} height={22} rx={6} fill="rgba(255,255,255,0.08)"/>
      <text x="210" y="23" textAnchor="middle" fill="#9CA3AF" fontSize="9">When ahead car passes marker → count 4 seconds → you should not pass marker yet</text>
      {/* Scale note */}
      <rect x={4} y={118} width={412} height={10} rx={4} fill="rgba(255,255,255,0.05)"/>
      <text x="210" y="126" textAnchor="middle" fill="#6B7280" fontSize="8">80 km/h = 4 sec gap · 100 km/h = 6 sec · Double in rain / night</text>
    </svg>
  )
}

function VisOvertaking() {
  return (
    <svg viewBox="0 0 420 130" fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-label="Safe overtaking procedure" role="img" className="w-full h-auto rounded-lg">
      <rect width="420" height="130" fill="#15803D" rx="8"/>
      <Highway3Lane x={20} y={0} w={380} h={130}/>
      {/* Slow car being overtaken */}
      <CarTop cx={80} cy={88} w={76} h={36} color="#92400E" id="ovSlow"/>
      {/* Your car overtaking */}
      <CarTop cx={190} cy={50} w={80} h={38} color="#0E7C7B" id="ovYours" showIndicatorLeft/>
      {/* Return path */}
      <path d="M230,70 C244,82 264,96 280,96" stroke="#F4A259" strokeWidth="2" strokeDasharray="6 4" fill="none" markerEnd="url(#ovA)"/>
      {/* Clearance needed */}
      <line x1={230} y1={18} x2={395} y2={18} stroke="#22C55E" strokeWidth="2" markerEnd="url(#ovGA)" markerStart="url(#ovGAL)"/>
      <text x="312" y="14" textAnchor="middle" fill="#22C55E" fontSize="8.5" fontWeight="700">Full clear distance needed</text>
      {/* 4 step badges */}
      {[
        { n: '1', t: 'Signal right', x: 144 },
        { n: '2', t: 'Check mirrors+blind spot', x: 210 },
        { n: '3', t: 'Overtake briskly', x: 280 },
        { n: '4', t: 'Return to left', x: 346 },
      ].map((s) => (
        <g key={s.n}>
          <circle cx={s.x} cy={112} r={9} fill="#0E7C7B"/>
          <text x={s.x} y={116} textAnchor="middle" fill="white" fontSize="8.5" fontWeight="800">{s.n}</text>
          <text x={s.x} y={128} textAnchor="middle" fill="#9CA3AF" fontSize="6.5">{s.t}</text>
        </g>
      ))}
      <defs>
        <marker id="ovA" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="#F4A259"/></marker>
        <marker id="ovGA" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="#22C55E"/></marker>
        <marker id="ovGAL" markerWidth="6" markerHeight="6" refX="1" refY="3" orient="auto-start-reverse"><path d="M0,0 L0,6 L6,3 z" fill="#22C55E"/></marker>
      </defs>
    </svg>
  )
}

function VisLongDistanceFatigue() {
  return (
    <svg viewBox="0 0 420 110" fill="none" xmlns="http://www.w3.org/2000/svg"
      aria-label="Long distance driving: stop every 2 hours" role="img" className="w-full h-auto rounded-lg">
      <rect width="420" height="110" fill="#F8F6F3" rx="8"/>
      {/* Road illustration */}
      <RoadH x={0} y={30} w={420} h={30} lanes={1} showCentre={false}/>
      {/* Car moving right */}
      <CarTop cx={40} cy={45} w={60} h={28} color="#0E7C7B" id="ldFCar"/>
      {/* Stop markers */}
      {[0, 1, 2, 3, 4].map(i => {
        const x = 40 + i * 88
        return (
          <g key={i}>
            <line x1={x} y1={24} x2={x} y2={60} stroke={i === 0 ? '#22C55E' : '#0E7C7B'} strokeWidth={i === 0 ? 2 : 1.5}/>
            <circle cx={x} cy={21} r={10} fill="#0E7C7B"/>
            <text x={x} y={25} textAnchor="middle" fill="white" fontSize="8" fontWeight="800">{i * 2}h</text>
            {i > 0 && i < 5 && <>
              <rect x={x - 38} y={62} width={76} height={16} rx={5} fill="#E8F4F4" stroke="#0E7C7B" strokeWidth={1}/>
              <text x={x} y={74} textAnchor="middle" fill="#0E7C7B" fontSize="8" fontWeight="700">15+ min break</text>
            </>}
          </g>
        )
      })}
      {/* Risk zones */}
      <rect x={4} y={82} width={412} height={24} rx={6} fill="white" stroke="#E7E3DC"/>
      <rect x={112} y={84} width={86} height={18} rx={4} fill="#FEE2E2"/>
      <text x="155" y="96" textAnchor="middle" fill="#EF4444" fontSize="8" fontWeight="700">⚠ After lunch</text>
      <rect x={270} y={84} width={108} height={18} rx={4} fill="#FEE2E2"/>
      <text x="324" y="96" textAnchor="middle" fill="#EF4444" fontSize="8" fontWeight="700">⚠ Midnight–6am</text>
    </svg>
  )
}

/* ════════════════════════════════════════════════════════════════════
   PAGE
════════════════════════════════════════════════════════════════════ */

export default function PracticalSkillsPage() {
  const [openId, setOpenId] = useState<string | null>(null)
  const [openStep, setOpenStep] = useState<string | null>(null)
  const reduced = useReducedMotion()
  const { language } = useLanguage()
  const isHi = language === 'hi'

  const guides = [
    {
      id: 'parking', icon: '🅿️',
      title: isHi ? 'पार्किंग कौशल' : 'Parking Mastery',
      intro: isHi ? 'समानांतर पार्किंग, बे पार्किंग और हिल पार्किंग — व्यवस्थित तरीके से।' : 'Parallel parking, bay parking, and hill parking — done methodically.',
      illustration: <ParkingIllustration/>,
      illustrationCaption: isHi ? 'ऊपर से नज़ारा: आपकी कार (टील) दो पार्क कारों के बीच जगह में रिवर्स करती है।' : 'Top-down: your car (teal) reverses into the space between two parked cars following the amber arc.',
      steps: [
        {
          title: isHi ? 'संदर्भ बिंदु चुनें' : 'Choose your reference points',
          body: isHi ? 'किसी भी पार्किंग युद्धाभ्यास से पहले, अपने वाहन में निश्चित संदर्भ बिंदु पहचानें — एक दरवाज़े का हैंडल, बोनट का किनारा — जो सड़क की स्थितियों से मेल खाते हों। ये सुसंगत और विश्वसनीय हैं।' : 'Before any parking manoeuvre, identify fixed reference points in your vehicle — a door handle, the edge of the bonnet — that correspond to road positions. These are consistent and reliable.',
          visual: <VisReferencePoints/>,
          visualCaption: isHi ? 'Ref A (एम्बर): पिछला दरवाज़े का हैंडल फर्श से मेल खाता है। Ref B (बैंगनी): बोनट का किनारा केंद्र रेखा से मेल खाता है।' : 'Ref A (amber): rear door handle aligns with the kerb. Ref B (purple): bonnet edge aligns with the centre line.',
        },
        {
          title: isHi ? 'समानांतर पार्किंग चरण-दर-चरण' : 'Parallel parking step-by-step',
          body: isHi ? '1. सामने की कार के साथ समानांतर, ~1m बाहर खींचें। 2. पीछे देखें जब तक पिछले हिस्से मेल न खाएं। 3. फुल लॉक फर्श की तरफ। 4. 45° पर सीधा करें। 5. फर्श के पास तक रिवर्स करें, फिर सीधा करें।' : '1. Pull alongside the car in front, parallel, ~1m out. 2. Reverse until rears align. 3. Full lock towards kerb. 4. Straighten at 45°. 5. Reverse until near kerb, then straighten.',
          visual: <VisParallelSteps/>,
          visualCaption: isHi ? 'पाँच चरण क्रम में। अगला चरण शुरू करने से पहले प्रत्येक चरण पूरा करें।' : 'Five moves in sequence. Complete each move before starting the next.',
        },
        {
          title: isHi ? 'रिवर्स बे पार्किंग' : 'Reverse bay parking',
          body: isHi ? 'बे से आगे जाएं, रुकें जब आपका पिछला दरवाज़ा बे लाइन से मेल खाए। बे में फुल लॉक मोड़ें। जैसे कार प्रवेश करे, सीधा करें। पूरे समय सभी दर्पण जांचें।' : 'Drive past the bay, stop when your rear door is aligned with the bay line. Turn full lock into the bay. Straighten up as the car enters. Check all mirrors throughout.',
          visual: <VisBayParking/>,
          visualCaption: isHi ? 'आगे जाएं (ग्रे कार), संरेखण मार्कर S पर रुकें, फिर लक्ष्य बे में फुल लॉक के साथ रिवर्स (R) करें।' : 'Drive past (grey car), stop at alignment marker S, then reverse (R) with full lock into the target bay.',
        },
        {
          title: isHi ? 'हिल पार्किंग' : 'Hill parking',
          body: isHi ? 'ऊपर की ओर: पहिए फर्श से दूर मोड़ें। नीचे की ओर: पहिए फर्श में मोड़ें। हैंडब्रेक लगाएं। पहले गियर (मैनुअल) या पार्क (ऑटोमैटिक) में छोड़ें।' : 'Facing uphill: turn wheels away from kerb. Facing downhill: turn wheels into kerb. Apply handbrake. Leave in first (manual) or Park (automatic).',
          visual: <VisHillParking/>,
          visualCaption: isHi ? 'ऊपर: पहिए दूर — अगर कार हिले तो फर्श से रुकेगी। नीचे: पहिए अंदर — फर्श रोक लेगी।' : 'Uphill: wheels away — car rolls into kerb if it moves. Downhill: wheels into kerb — car is stopped by it.',
        },
      ],
    },
    {
      id: 'reversing', icon: '↩️',
      title: isHi ? 'सुरक्षित रिवर्सिंग' : 'Reversing Safely',
      intro: isHi ? 'पूरे नियंत्रण के साथ रिवर्स की जाँच करें, योजना बनाएं और निष्पादित करें।' : 'Check, plan, and execute reverses with full control.',
      illustration: <ReversingIllustration/>,
      illustrationCaption: isHi ? 'दर्पण जांच शंकु + जंक्शन के आसपास घुमावदार रिवर्स पथ।' : 'Mirror check cones + the curved reverse path around a junction.',
      steps: [
        {
          title: isHi ? 'रिवर्स से पहले की जांच' : 'The pre-reverse check',
          body: isHi ? 'रिवर्स से पहले: सभी दर्पण जांचें, दोनों कंधों पर देखें, पीछे कोई पैदल यात्री न हो। धीरे रिवर्स करें — चलने की गति या उससे कम।' : 'Before reversing: check all mirrors, look over both shoulders, ensure no pedestrians behind. Reverse slowly — walking pace or less.',
          visual: <VisPreReverseCheck/>,
          visualCaption: isHi ? 'पाँच क्रमांकित जांच क्षेत्र — हर रिवर्स में, हर बार पाँचों करें।' : 'Five numbered check zones — do all five every time, every reverse.',
        },
        {
          title: isHi ? 'कोने पर रिवर्सिंग' : 'Reversing around a corner',
          body: isHi ? 'पिछली खिड़की और दर्पण एक साथ उपयोग करें। फर्श के पास रहें। सुरक्षा के लिए सामने संक्षिप्त रूप से देखें। धीरे-धीरे स्टीयर करें — छोटे इनपुट बड़ी हलचल पैदा करते हैं।' : 'Use the rear window and mirrors together. Keep close to the kerb. Look briefly to the front for safety. Steer slowly — small inputs create large movement.',
          visual: <VisCornerReverse/>,
          visualCaption: isHi ? 'चाप के साथ फर्श के पास रहें। केवल चलने की गति।' : 'Stay close to the kerb along the arc. Walking pace only.',
        },
        {
          title: isHi ? 'सेंसर और कैमरे का उपयोग' : 'Using sensors and cameras',
          body: isHi ? 'सेंसर और कैमरे सहायक हैं, प्रतिस्थापन नहीं। उनमें अंध स्थान होते हैं। रिवर्स से पहले हमेशा शारीरिक रूप से पीछे जांचें।' : 'Sensors and cameras are aids, not replacements. They have blind spots. Always physically check behind before reversing.',
          visual: <VisSensorsCameras/>,
          visualCaption: isHi ? 'कैमरा केवल केंद्र पीछे को कवर करता है। लाल क्षेत्रों (साइड/कोने) के लिए शारीरिक देखना आवश्यक।' : 'Camera covers centre rear only. Red zones (sides/corners) require a physical look.',
        },
        {
          title: isHi ? 'तीन-बिंदु मोड़' : 'Three-point turns',
          body: isHi ? 'विपरीत फर्श के पास आगे बढ़ें। तेजी से मोड़ते हुए रिवर्स करें। सीधा करने के लिए आगे बढ़ें। प्रत्येक चरण से पहले यातायात जांचें। दक्षता से ज़्यादा सुरक्षा।' : 'Move forward to near the opposite kerb. Reverse, turning sharply. Move forward to straighten. Check traffic before each move. Safety over efficiency.',
          visual: <VisThreePointTurn/>,
          visualCaption: isHi ? 'तीन में से प्रत्येक चरण से पहले यातायात जांचें।' : 'Check traffic before each of the three moves.',
        },
      ],
    },
    {
      id: 'night-driving', icon: '🌙',
      title: isHi ? 'रात की ड्राइविंग' : 'Night Driving',
      intro: isHi ? 'अंधेरे के बाद दृश्यता रणनीतियाँ, थकान जागरूकता और खतरे की पहचान।' : 'Visibility strategies, fatigue awareness, and hazard spotting after dark.',
      illustration: <NightDrivingIllustration/>,
      illustrationCaption: isHi ? 'डिप्ड बीम ~40m, 80 km/h पर रुकने की दूरी ~60m — रात को धीमे जाना जरूरी।' : 'Dipped beam ~40m, stopping @80 km/h ~60m — you must slow down at night.',
      steps: [
        {
          title: isHi ? 'हेडलाइट अनुशासन' : 'Headlight discipline',
          body: isHi ? 'शहरी क्षेत्रों में और आने वाले यातायात से मिलते समय डिप्ड बीम। बिना रोशनी वाली सड़कों पर मेन बीम — आने वाले वाहनों से 150m पहले डिप करें।' : 'Dipped beam in urban areas and when meeting oncoming traffic. Main beam on unlit roads — dip 150m before oncoming vehicles.',
          visual: <VisHeadlightDiscipline/>,
          visualCaption: isHi ? 'बाएं: डिप्ड बीम ~40m। दाएं: मेन बीम ~100m। हमेशा आने वाले वाहन से 150m पहले डिप करें।' : 'Left: dipped beam ~40m. Right: main beam ~100m. Always dip 150m before oncoming.',
        },
        {
          title: isHi ? 'गति और रुकने की दूरी' : 'Speed and stopping distance',
          body: isHi ? 'रात में, आपकी दृश्य दूरी गति पर आपकी रुकने की दूरी से कम होती है। गति कम करें ताकि आप जो देख सकते हैं उसके भीतर रुक सकें।' : 'At night, your visible distance is shorter than your stopping distance at speed. Reduce speed so you can stop within what you can see.',
          visual: <VisSpeedStopping/>,
          visualCaption: isHi ? 'रुकने की दूरी तेजी से बढ़ती है। केवल 40m डिप्ड बीम के साथ, 80+ km/h बहुत तेज है।' : 'Stopping distance grows sharply. With only 40m dipped beam, 80+ km/h is too fast.',
        },
        {
          title: isHi ? 'चकाचौंध प्रबंधन' : 'Managing dazzle',
          body: isHi ? 'अगर चकाचौंध हो: धीमा करें, बाईं सड़क किनारे पर ध्यान केंद्रित करें — रोशनी पर नहीं। बहुत अधिक चकाचौंध होने पर रुकें।' : 'If dazzled: slow down, focus on the left road edge — not the lights. Stop if very dazzled.',
          visual: <VisManagingDazzle/>,
          visualCaption: isHi ? 'कभी भी आने वाली रोशनी को न देखें। जब तक वे न गुजरें तब तक बाईं सड़क किनारे पर नज़र रखें।' : 'Never look at the oncoming lights. Fix gaze on the left road edge until they pass.',
        },
        {
          title: isHi ? 'थकान प्रबंधन' : 'Fatigue management',
          body: isHi ? 'चरम थकान: रात 2 बजे–सुबह 6 बजे। संकेत: ध्यान केंद्रित करने में कठिनाई, चौराहे छूटना, माइक्रो-स्लीप। रुकें और आराम करें। 20 मिनट की नींद प्रभावी होती है।' : 'Peak fatigue: 2am–6am. Signs: difficulty focusing, missing junctions, micro-sleeps. Stop and rest. A 20-minute nap is proven effective.',
          visual: <VisFatigue/>,
          visualCaption: isHi ? 'रात 2 बजे–सुबह 6 बजे खतरे का समय है। चाहे कैसा भी महसूस करें, हर 2 घंटे में रुकें।' : '2am–6am is the danger window. Stop every 2 hours regardless of how you feel.',
        },
      ],
    },
    {
      id: 'rain-driving', icon: '🌧️',
      title: isHi ? 'बारिश और मानसून ड्राइविंग' : 'Rain & Monsoon Driving',
      intro: isHi ? 'भारत के मानसून सीज़न में एक्वाप्लानिंग, दृश्यता और ब्रेकिंग।' : "Aquaplaning, visibility, and braking in India's monsoon season.",
      illustration: <RainIllustration/>,
      illustrationCaption: isHi ? 'टायर कटवे में पानी की कील दिखती है; गीली सड़कें ब्रेकिंग दूरी दोगुनी करती हैं।' : "Tyre cutaway shows the water wedge; wet roads double your braking distance.",
      steps: [
        {
          title: isHi ? 'मानसून-पूर्व वाहन जांच' : 'Pre-monsoon vehicle check',
          body: isHi ? 'टायर ट्रेड ≥ 1.6mm (सिक्का परीक्षण)। वाइपर ब्लेड सालाना बदलें। ब्रेक पैड और फ्लूड जांचें। डिफ्रॉस्टर काम करे यह सुनिश्चित करें।' : 'Tyre tread ≥ 1.6mm (coin test). Replace wiper blades annually. Check brake pads and fluid. Ensure defroster works.',
          visual: <VisPreMonsoon/>,
          visualCaption: isHi ? 'चार जरूरी जांच। मानसून से पहले करें, उसके दौरान नहीं।' : 'Four must-check items. Do this before monsoon season, not during.',
        },
        {
          title: isHi ? 'एक्वाप्लानिंग' : 'Aquaplaning',
          body: isHi ? 'लक्षण: अचानक हल्का स्टीयरिंग, कार तैरती है। प्रतिक्रिया: एक्सीलेटर से हटें, सीधे रखें, कठोर ब्रेक न लगाएं। गति स्वाभाविक रूप से कम होने दें।' : 'Symptoms: sudden light steering, car floats. Response: ease off accelerator, hold straight, do NOT brake hard. Allow speed to reduce naturally.',
          visual: <VisAquaplaning/>,
          visualCaption: isHi ? 'टायर के नीचे पानी की कील = शून्य पकड़। सटीक क्रम में तीन चरण।' : 'Water wedge under tyre = zero grip. Three-step response in exact order.',
        },
        {
          title: isHi ? 'बारिश में दृश्यता' : 'Visibility in rain',
          body: isHi ? 'भारी बारिश में हेडलाइट उपयोग करें। 100m से कम दृश्यता में रियर फॉग लाइट। वाइपर और डिमिस्टर से विंडस्क्रीन साफ रखें। गति कम करें।' : 'Use headlights in heavy rain. Rear fog light if visibility below 100m. Keep windscreen clear with wipers and demister. Reduce speed.',
          visual: <VisVisibilityRain/>,
          visualCaption: isHi ? 'बारिश में हेडलाइट। 100m से कम पर रियर फॉग। वाइपर और डिमिस्टर हमेशा चलाएं।' : 'Headlights on in rain. Rear fog below 100m. Wipers and demister always running.',
        },
        {
          title: isHi ? 'खड़ा पानी' : 'Standing water',
          body: isHi ? 'बहुत धीरे पहुंचें। बाद में ब्रेक परीक्षण करें। अगर पानी व्हील आर्च से ऊपर हो, तो प्रवेश न करें।' : 'Approach very slowly. Test brakes after. If water is above wheel arch level, do not enter.',
          visual: <VisStandingWater/>,
          visualCaption: isHi ? 'व्हील आर्च से ऊपर पानी = वापस मुड़ें। पानी से गुजरने के बाद हमेशा ब्रेक परीक्षण करें।' : 'Water above wheel arch = turn back. Always test brakes after passing through water.',
        },
      ],
    },
    {
      id: 'highway', icon: '🛣️',
      title: isHi ? 'हाइवे बेसिक्स' : 'Highway Basics',
      intro: isHi ? 'भारत में सुरक्षित लेन अनुशासन, ओवरटेकिंग और लंबी दूरी की ड्राइविंग।' : 'Safe lane discipline, overtaking, and long-distance driving in India.',
      illustration: <HighwayIllustration/>,
      illustrationCaption: isHi ? '3-लेन हाइवे: ट्रक बाएं, सामान्य गति बीच में, ओवरटेकिंग दाएं। पास करने के बाद बाएं लौटें।' : '3-lane highway: trucks left, normal pace middle, overtaking right. Return left after passing.',
      steps: [
        {
          title: isHi ? 'लेन अनुशासन' : 'Lane discipline',
          body: isHi ? 'ओवरटेक के अलावा बाएं रहें। लेन 1 = धीमा/ट्रक। लेन 2 = स्थिर गति। लेन 3 = केवल ओवरटेकिंग। बाद में बाएं लौटें।' : 'Keep left except to overtake. Lane 1 = slow/trucks. Lane 2 = steady pace. Lane 3 = overtaking only. Return left after.',
          visual: <VisLaneDiscipline/>,
          visualCaption: isHi ? 'प्रत्येक लेन का एक उद्देश्य है। दाईं लेन में धीरे चलाना खतरनाक और अवैध है।' : 'Each lane has a purpose. Slow driving in the right lane is dangerous and illegal.',
        },
        {
          title: isHi ? 'सुरक्षित फॉलोइंग दूरी' : 'Safe following distance',
          body: isHi ? '80 km/h पर: 4 सेकंड। 100 km/h पर: 6 सेकंड। जब आगे की कार निश्चित बिंदु से गुजरे तब गिनें। बारिश या रात में दोगुना करें।' : 'At 80 km/h: 4 seconds. At 100 km/h: 6 seconds. Count from when ahead car passes a fixed point. Double in rain or at night.',
          visual: <VisFollowingDistance/>,
          visualCaption: isHi ? 'जब आगे की कार मार्कर से गुजरे तब 4 सेकंड गिनें। आपको अभी तक नहीं पहुंचना चाहिए।' : 'Count 4 seconds from when the car ahead passes the marker. You must not reach it yet.',
        },
        {
          title: isHi ? 'सुरक्षित ओवरटेकिंग' : 'Overtaking safely',
          body: isHi ? 'केवल तभी ओवरटेक करें जब पूरी दूरी के लिए आगे की सड़क साफ हो। संकेत दें, दर्पण और अंध स्थान जांचें, तेजी से ओवरटेक करें, बाएं लौटें। मोड़ या पहाड़ी के शीर्ष से पहले कभी ओवरटेक न करें।' : 'Only overtake when road ahead is clear for the full distance. Signal, check mirror and blind spot, overtake briskly, return left. Never overtake before bends or hilltops.',
          visual: <VisOvertaking/>,
          visualCaption: isHi ? 'हरा तीर आवश्यक पूरी स्पष्ट दूरी दिखाता है। क्रम में चार चरण।' : 'The green arrow shows the full clear distance required. Four steps in sequence.',
        },
        {
          title: isHi ? 'लंबी दूरी की थकान' : 'Long-distance fatigue',
          body: isHi ? 'हर 2 घंटे में रुकें। उच्च-जोखिम: दोपहर के बाद, आधी रात–सुबह 6 बजे। अगर नींद आए, तुरंत रुकें। 20 मिनट की नींद कैफीन से अधिक प्रभावी है।' : 'Stop every 2 hours. High-risk: after lunch, midnight–6am. If drowsy, pull over immediately. A 20-minute nap is more effective than caffeine.',
          visual: <VisLongDistanceFatigue/>,
          visualCaption: isHi ? 'प्रस्थान से पहले अपने पड़ाव की योजना बनाएं। लाल क्षेत्रों में अतिरिक्त सतर्कता आवश्यक।' : 'Plan your stops before departure. Red zones need extra vigilance.',
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-bg">
      <section className="py-16 bg-gradient-to-b from-surface to-bg border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h1 className="font-heading text-5xl font-bold text-ink mb-4">{isHi ? 'व्यावहारिक ड्राइविंग कौशल' : 'Practical Skills'}</h1>
            <p className="text-ink-soft text-xl max-w-2xl mx-auto">
              {isHi ? 'सबसे महत्वपूर्ण युद्धाभ्यासों और परिस्थितियों के लिए चरण-दर-चरण सचित्र गाइड।' : 'Step-by-step illustrated guides for the manoeuvres and conditions that challenge every driver.'}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Stagger className="space-y-4">
          {guides.map((guide) => (
            <StaggerItem key={guide.id}>
              <div className="bg-surface rounded-2xl border border-border overflow-hidden shadow-sm">
                <button
                  className="w-full flex items-center gap-4 p-6 text-left hover:bg-bg transition-colors"
                  onClick={() => { setOpenId(openId === guide.id ? null : guide.id); setOpenStep(null) }}
                  aria-expanded={openId === guide.id}
                >
                  <span className="text-3xl shrink-0">{guide.icon}</span>
                  <div className="flex-1">
                    <h2 className="font-heading font-bold text-xl text-ink">{guide.title}</h2>
                    <p className="text-ink-soft text-sm mt-1">{guide.intro}</p>
                  </div>
                  <motion.div animate={{ rotate: openId === guide.id ? 180 : 0 }} transition={{ duration: 0.2 }}>
                    <ChevronDown className="w-5 h-5 text-ink-soft shrink-0" aria-hidden="true"/>
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openId === guide.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduced ? 0 : 0.35, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-border">
                        {/* Section overview illustration */}
                        <motion.div
                          initial={{ opacity: 0, y: reduced ? 0 : 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: reduced ? 0 : 0.4, delay: reduced ? 0 : 0.08 }}
                          className="px-6 pt-6 pb-2"
                        >
                          <div className="rounded-xl overflow-hidden border border-border">
                            {guide.illustration}
                          </div>
                          <p className="text-xs text-ink-soft mt-2 text-center italic">{guide.illustrationCaption}</p>
                        </motion.div>

                        {/* Steps */}
                        <div className="px-6 pb-6 pt-4 space-y-3">
                          {guide.steps.map((step, i) => {
                            const key = `${guide.id}-${i}`
                            const isOpen = openStep === key
                            return (
                              <div key={step.title} className="bg-bg rounded-xl border border-border overflow-hidden">
                                <button
                                  className="w-full flex items-center gap-3 p-4 text-left"
                                  onClick={() => setOpenStep(isOpen ? null : key)}
                                  aria-expanded={isOpen}
                                >
                                  <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary text-xs font-bold flex items-center justify-center shrink-0">
                                    {i + 1}
                                  </div>
                                  <span className="font-medium text-ink text-sm flex-1">{step.title}</span>
                                  <ChevronDown className={`w-4 h-4 text-ink-soft transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true"/>
                                </button>

                                <AnimatePresence>
                                  {isOpen && (
                                    <motion.div
                                      initial={{ height: 0, opacity: 0 }}
                                      animate={{ height: 'auto', opacity: 1 }}
                                      exit={{ height: 0, opacity: 0 }}
                                      transition={{ duration: reduced ? 0 : 0.25 }}
                                      className="overflow-hidden"
                                    >
                                      <div className="border-t border-border">
                                        <motion.div
                                          initial={{ opacity: 0, y: reduced ? 0 : 6 }}
                                          animate={{ opacity: 1, y: 0 }}
                                          transition={{ duration: reduced ? 0 : 0.3, delay: reduced ? 0 : 0.04 }}
                                          className="px-4 pt-4 pb-2"
                                        >
                                          <div className="rounded-lg overflow-hidden border border-border bg-surface">
                                            {step.visual}
                                          </div>
                                          <p className="text-xs text-ink-soft mt-1.5 text-center italic">{step.visualCaption}</p>
                                        </motion.div>
                                        <p className="px-4 pb-4 text-sm text-ink-soft leading-relaxed pt-1">{step.body}</p>
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
    </div>
  )
}
