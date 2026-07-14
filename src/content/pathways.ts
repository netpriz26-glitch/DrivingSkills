export interface Pathway {
  slug: string
  title: string
  subtitle: string
  description: string
  duration: string
  icon: string
  womenFirstCallout?: string
  color: string
  modules: { week: string; title: string; topics: string[] }[]
}

export const pathways: Pathway[] = [
  {
    slug: 'first-time-car-driver',
    title: 'First-Time Car Driver',
    subtitle: 'Start from zero, finish road-ready',
    description: 'A complete beginner\'s guide from understanding your car\'s controls to navigating city traffic with confidence. No prior experience needed.',
    duration: '30 days',
    icon: '🚗',
    color: 'primary',
    modules: [
      { week: 'Week 1', title: 'Know Your Car', topics: ['Cockpit drill', 'Controls & instruments', 'Pre-drive safety check', 'Starting & stopping'] },
      { week: 'Week 2', title: 'Moving Off & Basic Manoeuvres', topics: ['Moving off smoothly', 'Gear changes', 'Steering technique', 'Parking basics'] },
      { week: 'Week 3', title: 'Road Rules & Signs', topics: ['Traffic signs (mandatory)', 'Traffic signs (cautionary)', 'Lane discipline', 'Intersections & priority'] },
      { week: 'Week 4', title: 'City Driving & Licence Prep', topics: ['City traffic navigation', 'Night driving basics', 'RTO test preparation', 'Final mock assessment'] },
    ],
  },
  {
    slug: 'confident-woman-driver',
    title: 'Confident Woman Driver Programme',
    subtitle: 'From hesitant to empowered — at your own pace',
    description: 'Designed for women who want to drive but feel nervous. We address anxiety, provide women instructors (where available), and build skills in a judgement-free environment.',
    duration: '30 days',
    icon: '✨',
    color: 'accent',
    womenFirstCallout: 'This programme was designed with input from 500+ Indian women learners. It addresses the specific fears and barriers women face — from traffic anxiety to dealing with honking — in a supportive, non-patronising way.',
    modules: [
      { week: 'Week 1', title: 'Confidence Foundation', topics: ['Understanding your anxiety', 'Breathing & focus techniques', 'Car controls without moving', 'First gentle drives in empty areas'] },
      { week: 'Week 2', title: 'Building Skills Gradually', topics: ['Quiet roads', 'Parking in empty lots', 'Speed control', 'Handling distractions'] },
      { week: 'Week 3', title: 'Real-World Scenarios', topics: ['Light city traffic', 'Dealing with aggressive drivers', 'Night driving safety', 'Fuel & car maintenance basics'] },
      { week: 'Week 4', title: 'Independence & Mastery', topics: ['Peak-hour driving', 'Highway basics', 'Solo drives with instructor monitoring', 'Graduation assessment'] },
    ],
  },
  {
    slug: 'scooter-two-wheeler-safety',
    title: 'Scooter & Two-Wheeler Safety',
    subtitle: 'Master India\'s most popular vehicle',
    description: 'Scooters and motorcycles are involved in over 44% of road fatalities. This pathway gives you the skills and awareness to ride safely on Indian roads.',
    duration: '21 days',
    icon: '🛵',
    color: 'lilac',
    modules: [
      { week: 'Week 1', title: 'Two-Wheeler Fundamentals', topics: ['Vehicle controls', 'Balance & low-speed manoeuvring', 'Helmet & protective gear', 'Pre-ride check'] },
      { week: 'Week 2', title: 'Traffic Skills', topics: ['Lane positioning', 'Filtering safely', 'Blind spots', 'Intersection safety'] },
      { week: 'Week 3', title: 'Hazard Awareness', topics: ['Road surface hazards', 'Rain riding', 'Night visibility', 'Defensive riding'] },
    ],
  },
  {
    slug: 'urban-parking-reversing',
    title: 'Urban Parking & Reversing',
    subtitle: 'Conquer the manoeuvres most drivers dread',
    description: 'Parallel parking, bay parking, reversing in tight spots — the skills most drivers never truly master. Intensive, practical, and confidence-building.',
    duration: '14 days',
    icon: '🅿️',
    color: 'success',
    modules: [
      { week: 'Week 1', title: 'Parking Fundamentals', topics: ['Reference points', 'Parallel parking step-by-step', 'Reverse bay parking', 'Angled parking'] },
      { week: 'Week 2', title: 'Tight Spaces & Urban Skills', topics: ['Multi-storey car parks', 'Reversing around corners', 'Three-point turns', 'Urban hazard awareness'] },
    ],
  },
  {
    slug: 'rto-learners-licence-prep',
    title: 'RTO Learner\'s Licence Prep',
    subtitle: 'Pass your LL test first time',
    description: 'A focused, exam-oriented programme covering everything tested in the RTO Learner\'s Licence exam — signs, rules, and scenarios.',
    duration: '7 days',
    icon: '📋',
    color: 'primary',
    modules: [
      { week: 'Days 1–2', title: 'Traffic Signs Deep Dive', topics: ['All mandatory signs', 'All cautionary signs', 'Informatory signs', 'Sign identification drills'] },
      { week: 'Days 3–4', title: 'Road Rules', topics: ['Right of way rules', 'Speed limits', 'Overtaking rules', 'Pedestrian & school zones'] },
      { week: 'Days 5–7', title: 'Mock Tests & Review', topics: ['3 full mock tests', 'Wrong-answer review', 'Exam tips & technique', 'Final readiness check'] },
    ],
  },
  {
    slug: 'refresher-fearful-drivers',
    title: 'Refresher for Fearful Drivers',
    subtitle: 'Get back behind the wheel with confidence',
    description: 'For drivers who have a licence but haven\'t driven in years — or who drive only reluctantly. Rebuild your skills and confidence systematically.',
    duration: '21 days',
    icon: '🌱',
    color: 'accent',
    womenFirstCallout: 'Many women stop driving after marriage, relocation, or a minor accident. This pathway is designed specifically for the "I used to drive but..." experience.',
    modules: [
      { week: 'Week 1', title: 'Rediscovery', topics: ['Honest self-assessment', 'Controls refresher', 'Quiet-area drives', 'Addressing specific fears'] },
      { week: 'Week 2', title: 'Rebuilding Skills', topics: ['Parking refresher', 'City roads', 'Current traffic laws update', 'Night driving'] },
      { week: 'Week 3', title: 'Independence', topics: ['Solo short trips', 'Highway introduction', 'Car breakdown basics', 'Confidence sign-off'] },
    ],
  },
  {
    slug: 'fleet-safety-basics',
    title: 'Fleet Safety Basics',
    subtitle: 'Professional driving standards for commercial drivers',
    description: 'For drivers operating company vehicles or managing small fleets. Covers professional standards, fatigue management, and legal responsibilities.',
    duration: '14 days',
    icon: '🚐',
    color: 'ink',
    modules: [
      { week: 'Week 1', title: 'Professional Standards', topics: ['Fleet policy & compliance', 'Vehicle checks & documentation', 'Safe following distances', 'Load security'] },
      { week: 'Week 2', title: 'Advanced Awareness', topics: ['Fatigue management', 'Emergency procedures', 'Incident reporting', 'Insurance & liability basics'] },
    ],
  },
]
