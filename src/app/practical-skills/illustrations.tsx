/* ─────────────────────────────────────────────────────────────────────
   illustrations.tsx
   Realistic top-down car SVGs + city-style road environment
   Cars sourced from: car_topview.svg (yellow) & glibersat_Nioubiteul.svg (red)
   Environment style: city top-down map (dark asphalt, sidewalks, grass, trees)
───────────────────────────────────────────────────────────────────── */

/* ── Colour palette (matches city aerial style) ─────────────────────── */
export const C = {
  asphalt:    '#3C3C44',   // road surface
  laneWhite:  '#FFFFFF',   // lane markings
  kerb:       '#5A5A62',   // road edge stripe
  sidewalk:   '#C8BEA8',   // pavement
  grass:      '#6BA03B',   // grass strips
  grassDark:  '#4D7A28',   // tree canopy outer
  grassLight: '#7EC84A',   // tree canopy inner
  building:   '#D8D0BE',   // rooftop fill
  buildingE:  '#B8B0A0',   // rooftop edge
  water:      '#6EC6E0',   // pool/water
  crosswalk:  '#FFFFFF',   // zebra stripes
}

/* ── City environment primitives ────────────────────────────────────── */

/** Single top-down tree */
export function Tree({ cx, cy, r = 14 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={C.grassDark} />
      <circle cx={cx} cy={cy} r={r * 0.65} fill={C.grassLight} />
      <circle cx={cx - r * 0.2} cy={cy - r * 0.2} r={r * 0.28} fill={C.grassLight} opacity={0.6} />
    </g>
  )
}

/** Horizontal road with full city treatment */
export function CityRoadH({
  x, y, w, h,
  lanes = 2,
  sidewalkH = 22,
  grassH = 18,
  showCrosswalkAt,
}: {
  x: number; y: number; w: number; h: number;
  lanes?: number; sidewalkH?: number; grassH?: number;
  showCrosswalkAt?: number;
}) {
  const laneH = h / lanes
  return (
    <g>
      {/* Grass strips */}
      <rect x={x} y={y - grassH - sidewalkH} width={w} height={grassH} fill={C.grass} />
      <rect x={x} y={y + h + sidewalkH} width={w} height={grassH} fill={C.grass} />
      {/* Sidewalks */}
      <rect x={x} y={y - sidewalkH} width={w} height={sidewalkH} fill={C.sidewalk} />
      <rect x={x} y={y + h} width={w} height={sidewalkH} fill={C.sidewalk} />
      {/* Asphalt */}
      <rect x={x} y={y} width={w} height={h} fill={C.asphalt} />
      {/* Kerb lines */}
      <rect x={x} y={y} width={w} height={3} fill={C.kerb} />
      <rect x={x} y={y + h - 3} width={w} height={3} fill={C.kerb} />
      {/* Lane dividers */}
      {Array.from({ length: lanes - 1 }, (_, i) => (
        <line key={i}
          x1={x} y1={y + laneH * (i + 1)}
          x2={x + w} y2={y + laneH * (i + 1)}
          stroke={C.laneWhite} strokeWidth={2} strokeDasharray="24 16" opacity={0.7}
        />
      ))}
      {/* Optional crosswalk */}
      {showCrosswalkAt !== undefined && Array.from({ length: 6 }, (_, i) => (
        <rect key={i}
          x={showCrosswalkAt} y={y + i * (h / 6)}
          width={20} height={h / 6 * 0.55}
          fill={C.crosswalk} opacity={0.8}
        />
      ))}
    </g>
  )
}

/** Vertical road with city treatment */
export function CityRoadV({
  x, y, w, h,
  lanes = 2,
  sidewalkW = 22,
  grassW = 18,
}: {
  x: number; y: number; w: number; h: number;
  lanes?: number; sidewalkW?: number; grassW?: number;
}) {
  const laneW = w / lanes
  return (
    <g>
      <rect x={x - grassW - sidewalkW} y={y} width={grassW} height={h} fill={C.grass} />
      <rect x={x + w + sidewalkW} y={y} width={grassW} height={h} fill={C.grass} />
      <rect x={x - sidewalkW} y={y} width={sidewalkW} height={h} fill={C.sidewalk} />
      <rect x={x + w} y={y} width={sidewalkW} height={h} fill={C.sidewalk} />
      <rect x={x} y={y} width={w} height={h} fill={C.asphalt} />
      <rect x={x} y={y} width={3} height={h} fill={C.kerb} />
      <rect x={x + w - 3} y={y} width={3} height={h} fill={C.kerb} />
      {Array.from({ length: lanes - 1 }, (_, i) => (
        <line key={i}
          x1={x + laneW * (i + 1)} y1={y}
          x2={x + laneW * (i + 1)} y2={y + h}
          stroke={C.laneWhite} strokeWidth={2} strokeDasharray="24 16" opacity={0.7}
        />
      ))}
    </g>
  )
}

/** 3-lane highway */
export function CityHighway({
  x, y, w, h,
}: { x: number; y: number; w: number; h: number }) {
  const laneH = h / 3
  const swH = 18
  return (
    <g>
      {/* Grass verges */}
      <rect x={x - 36} y={y - swH} width={w + 72} height={swH} fill={C.grass} />
      <rect x={x - 36} y={y + h} width={w + 72} height={swH} fill={C.grass} />
      {/* Hard shoulders */}
      <rect x={x} y={y} width={w} height={h} fill={C.asphalt} />
      <rect x={x} y={y} width={5} height={h} fill="#5A5000" />
      <rect x={x + w - 5} y={y} width={5} height={h} fill="#5A5000" />
      {/* Edge lines yellow */}
      <line x1={x + 5} y1={y} x2={x + 5} y2={y + h} stroke="#FBBF24" strokeWidth={2} />
      <line x1={x + w - 5} y1={y} x2={x + w - 5} y2={y + h} stroke="#FBBF24" strokeWidth={2} />
      {/* Lane dividers */}
      <line x1={x + 5} y1={y + laneH} x2={x + w - 5} y2={y + laneH} stroke={C.laneWhite} strokeWidth={1.5} strokeDasharray="28 18" opacity={0.75} />
      <line x1={x + 5} y1={y + laneH * 2} x2={x + w - 5} y2={y + laneH * 2} stroke={C.laneWhite} strokeWidth={1.5} strokeDasharray="28 18" opacity={0.75} />
    </g>
  )
}

/** Bay parking ground */
export function CityBayParking({ x, y, w, h, bayW = 60 }: {
  x: number; y: number; w: number; h: number; bayW?: number;
}) {
  const nLines = Math.floor(w / bayW) + 1
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={C.asphalt} />
      {Array.from({ length: nLines }, (_, i) => (
        <line key={i} x1={x + i * bayW} y1={y} x2={x + i * bayW} y2={y + h}
          stroke={C.laneWhite} strokeWidth={1.5} opacity={0.7} />
      ))}
      <line x1={x} y1={y + h} x2={x + w} y2={y + h}
        stroke={C.laneWhite} strokeWidth={2} opacity={0.6} />
    </g>
  )
}

/** Building rooftop */
export function Building({ x, y, w, h, color = C.building }: {
  x: number; y: number; w: number; h: number; color?: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={color} stroke={C.buildingE} strokeWidth={1.5} />
      {/* Roof detail lines */}
      <line x1={x + 4} y1={y + 4} x2={x + w - 4} y2={y + 4} stroke={C.buildingE} strokeWidth={0.8} opacity={0.5} />
      <line x1={x + 4} y1={y + h - 4} x2={x + w - 4} y2={y + h - 4} stroke={C.buildingE} strokeWidth={0.8} opacity={0.5} />
    </g>
  )
}

/* ── Car components (real SVG paths from provided files) ─────────────── */

/**
 * Yellow car from car_topview.svg
 * Original viewBox: 0 0 358.85 789.36, front at top (north)
 * Heading: 0=east(right), 90=south(down), 180=west(left), 270=north(up)
 */
export function YellowCar({
  cx, cy, len = 82, heading = 0, uid,
}: { cx: number; cy: number; len?: number; heading?: number; uid: string }) {
  const W = 358.85, H = 789.36
  const scale = len / H
  const rot = ((heading + 90) % 360)
  const t = `translate(${cx},${cy}) scale(${scale}) rotate(${rot}) translate(${-W / 2},${-H / 2})`
  const gid = (s: string) => `${uid}_${s}`
  return (
    <g transform={t}>
      <defs>
        <linearGradient id={gid('lg1')}>
          <stop stopColor="#f8ce00" offset="0" />
          <stop stopColor="#b79700" offset="1" />
        </linearGradient>
        <radialGradient id={gid('rg1')} href={`#${gid('lg1')}`} gradientUnits="userSpaceOnUse"
          cy="819.9" cx="378.79" gradientTransform="matrix(1.1693 0 0 .93776 -273.1 -147.55)" r="115.39" />
        <radialGradient id={gid('rg2')} href={`#${gid('lg1')}`} gradientUnits="userSpaceOnUse"
          cy="598.63" cx="294.43" gradientTransform="matrix(1.5041 0 0 .74199 -264.04 -146.71)" r="91.234" />
        <radialGradient id={gid('rg3')} href={`#${gid('lg1')}`} gradientUnits="userSpaceOnUse"
          cy="153.65" cx="897.24" gradientTransform="matrix(-.39086 0 0 3.6334 703.38 -167.47)" r="15.849" />
        <radialGradient id={gid('rg4')} href={`#${gid('lg1')}`} gradientUnits="userSpaceOnUse"
          cy="153.65" cx="897.24" gradientTransform="matrix(.39086 0 0 3.6334 -343 -162.47)" r="15.849" />
        <radialGradient id={gid('rg5')} href={`#${gid('lg1')}`} gradientUnits="userSpaceOnUse"
          cy="319.37" cx="657.76" gradientTransform="matrix(.65803 0 0 1.5197 -252.14 -111.82)" r="1269.3" />
      </defs>
      {/* Rear wheel mounts */}
      <rect fillRule="evenodd" rx="8.5849" ry="8.5849" height="78.696" width="27.775" y="623.04" x="16.287" strokeWidth="1" fill="#60585a" />
      <rect fillRule="evenodd" rx="8.5849" ry="8.5849" height="78.696" width="27.775" y="613.04" x="311.29" strokeWidth="1" fill="#60585a" />
      {/* Front wheel mounts */}
      <rect fillRule="evenodd" rx="8.5849" ry="8.5849" height="78.696" width="27.775" y="98.038" x="318.79" strokeWidth="1" fill="#60585a" />
      <rect fillRule="evenodd" rx="8.5849" ry="8.5849" height="78.696" width="27.775" y="101.12" x="8.6333" strokeWidth="1" fill="#60585a" />
      {/* Body */}
      <path fillRule="evenodd" strokeWidth="1" stroke="#000" fill={`url(#${gid('rg5')})`}
        d="m178.73 782.98c-113.07 2.362-130.4-17.92-147.11-21.261-16.705-38.776-19.877-365.73-9.855-392.46 7.493-60.54-4.936-70.565-8.687-143.53-7.14-85.213 9.815-37.829-4.439-124.48 21.658-90.216-19.136-92.053 168.52-100.63 172.21 2.401 147.96 10.415 169.61 100.63-14.254 86.652 2.701 39.268-4.439 124.48-3.751 72.961-16.18 82.986-8.687 143.53 10.022 26.727 6.85 353.68-9.855 392.46-26.153 15.153-95.459 21.261-145.07 21.261z" />
      {/* Side reflections */}
      <path fillRule="evenodd" fill={`url(#${gid('rg4')})`}
        d="m41.537 281.88s21.534 82.442 21.534 82.442 0 154.58-3.0758 157.15c-3.0771 2.5759-27.686 46.372-27.686 46.372s6.1517-280.81 9.2288-285.97z" />
      <path fillRule="evenodd" fill={`url(#${gid('rg3')})`}
        d="m318.84 276.88s-21.534 82.442-21.534 82.442 0 154.58 3.0758 157.15c3.0771 2.5759 27.686 46.372 27.686 46.372s-6.1517-280.81-9.2288-285.97z" />
      {/* Front windshield area */}
      <path strokeOpacity=".45912" fillRule="evenodd" stroke="#000" strokeWidth="1" fill="#f7ce00"
        d="m37.198 44.521c-11.667 18.667-10.816 196.22 7.851 210.22 18.03-14.851 122.48-28.646 142.34-27.364 20.288-1.492 99.694 8.055 124.09 22.697 6.577 2.13 19.727-205.55 1.059-219.55-58.34-16.344-252.01-16.344-275.34 13.99z" />
      {/* Front windshield glass */}
      <path fillRule="evenodd" fill={`url(#${gid('rg2')})`}
        d="m41.764 257.39s65.53-26.897 138.64-27.585c65.833-0.64088 95.565 9.623 135.61 25.019-4.8534 48.756-9.7078 94.943-21.843 110.34-111.64-28.23-118.92-28.23-230.56 0-2.43-15.39-24.273-105.21-21.846-107.77z" />
      <path fillOpacity=".70440" fillRule="evenodd" stroke="#000" strokeWidth="1"
        d="m45.51 260.2s63.783-24.762 134.95-25.395c64.078-0.59 93.017 8.859 132 23.033-4.724 44.885-9.449 87.405-21.261 101.58-108.67-25.986-115.75-25.985-224.42 0.001-2.362-14.174-23.623-96.856-21.261-99.218z" />
      {/* Rear window area */}
      <path fillRule="evenodd" fill={`url(#${gid('rg1')})`}
        d="m75.697 531.43c-12.369 59.368-22.263 173.16-22.263 173.16 19.79 17.316 121.21 24.737 123.69 24.737 7.4212 0 108.84-7.4212 126.16-32.158 0-14.842-9.8956-121.21-19.79-168.21-86.579 12.368-202.84 7.4212-207.79 2.4734z" />
      <path fillOpacity=".78616" fillRule="evenodd" stroke="#000" strokeWidth="1"
        d="m80.945 536.59c-11.812 56.695-21.261 165.36-21.261 165.36 18.899 16.536 115.75 23.623 118.12 23.623 7.087 0 103.94-7.087 120.48-30.71 0-14.174-9.45-115.75-18.899-160.64-82.681 11.811-193.71 7.087-198.44 2.362z" />
      {/* Side mirrors */}
      <path strokeOpacity=".55346" fillRule="evenodd" stroke="#000" strokeWidth="1" fill="#f7ce00"
        d="m321.9 279.09l28.348 2.362s14.174 14.174 4.725 21.261c-9.45 7.087-33.073-2.362-33.073-2.362v-21.261z" />
      <path strokeOpacity=".54717" fillRule="evenodd" stroke="#000" strokeWidth="1" fill="#f7ce00"
        d="m36.946 283.82l-28.348 2.362s-14.174 14.174-4.725 21.261c9.45 7.087 33.073-2.362 33.073-2.362v-21.261z" />
      {/* Headlight tints */}
      <path strokeOpacity=".25157" fillRule="evenodd" fillOpacity=".56604" stroke="#000" strokeWidth="1" fill="#2e87cf"
        d="m52.582 17.025c-9.023 1.573-19.32 18.998-14.584 21.902 11.281-5.689 33.327-13.506 54.984-15.684 4.286-2.3 10.138-9.356 10.358-10.929-14.886-0.847-40.915 2.775-50.758 4.711z" />
      <path strokeOpacity=".25157" fillRule="evenodd" fillOpacity=".56604" stroke="#000" strokeWidth="1" fill="#2e87cf"
        d="m298.7 12.115c9.0231 1.5731 19.32 14.633 14.584 17.537-11.28-5.6886-33.327-7.5051-54.984-9.6837-4.2855-2.2999-10.134-10.992-10.36-12.565 14.888-0.84719 40.917 2.7754 50.76 4.7115z" />
      {/* Body side lines */}
      <path fillOpacity=".68554" fillRule="evenodd" stroke="#000" strokeWidth="1"
        d="m43.148 295.63s16.536 75.595 16.536 75.595 0 141.74-2.362 144.1c-2.363 2.362-21.261 42.521-21.261 42.521s4.724-257.49 7.087-262.22z" />
      <path fillOpacity=".74843" fillRule="evenodd" stroke="#000" strokeWidth="1"
        d="m317.18 290.91s-16.536 75.595-16.536 75.595 0 141.74 2.362 144.1c2.363 2.362 21.261 42.521 21.261 42.521s-4.724-257.49-7.087-262.22z" />
      {/* Outline */}
      <path stroke="#000" strokeWidth="1" fill="none"
        d="m36.35 310.53c-2.333 25.667-14.991 443.45 4.666 443.34 69.856 26.467 221.62 23.584 278.52-7.0003 17.53-0.0711 6.999-417.68 4.666-443.34" />
    </g>
  )
}

/**
 * Red/dark car from glibersat_Nioubiteul.svg
 * Original viewBox: 0 0 464.05 970.73, front at top (north)
 * Heading: 0=east(right), 90=south(down), 180=west(left), 270=north(up)
 */
export function RedCar({
  cx, cy, len = 82, heading = 0, uid,
}: { cx: number; cy: number; len?: number; heading?: number; uid: string }) {
  const W = 464.05, H = 970.73
  const scale = len / H
  const rot = ((heading + 90) % 360)
  const t = `translate(${cx},${cy}) scale(${scale}) rotate(${rot}) translate(${-W / 2},${-H / 2})`
  const gid = (s: string) => `${uid}_${s}`
  return (
    <g transform={t}>
      <defs>
        <linearGradient id={gid('r_lg1')}>
          <stop stopColor="#ff0a31" offset="0" />
          <stop stopColor="#c60200" offset="1" />
        </linearGradient>
        <linearGradient id={gid('r_lg2')}>
          <stop stopColor="#6b5635" offset="0" />
          <stop stopColor="#fff" offset="1" />
        </linearGradient>
        <radialGradient id={gid('r_rg1')} href={`#${gid('r_lg2')}`} gradientUnits="userSpaceOnUse"
          cy="106.33" cx="209.53" gradientTransform="matrix(.98293 0 0 1.0174 -141.49 -36.096)" r="88.778"
          fx="208.68" fy="107.57" />
        <radialGradient id={gid('r_rg2')} href={`#${gid('r_lg2')}`} gradientUnits="userSpaceOnUse"
          cy="113.83" cx="537.79" gradientTransform="matrix(1.0195 0 0 .98091 -141.49 -36.096)" r="110.57"
          fx="538.56" fy="113.43" />
        <linearGradient id={gid('r_lg3')} y2="313.28" href={`#${gid('r_lg1')}`} gradientUnits="userSpaceOnUse"
          x2="193.83" gradientTransform="matrix(.90597 0 0 1.1038 -141.49 -36.096)" y1="313.28" x1="156.18" />
        <linearGradient id={gid('r_lg4')} y2="310.08" href={`#${gid('r_lg1')}`} gradientUnits="userSpaceOnUse"
          x2="681" gradientTransform="matrix(.88920 0 0 1.1246 -141.49 -36.096)" y1="310.08" x1="643.23" />
        <radialGradient id={gid('r_rg3')} href={`#${gid('r_lg1')}`} gradientUnits="userSpaceOnUse"
          cy="346.26" cx="565.16" gradientTransform="matrix(.66292 0 0 1.5085 -141.49 -36.096)" r="420.99" />
      </defs>
      {/* Body */}
      <path fillRule="evenodd" stroke="#000" strokeWidth=".75" fill={`url(#${gid('r_rg3')})`}
        d="m231.35 2.0918c175.61 6.1579 228.86 30.31 209.41 288.39-3.05 7.13-6.11 14.26-9.16 21.38 3.6 119.1 7.2 238.92 0 357.29 11.69 12.77 6.11 29.86 9.16 44.79 5 38.45 7.12 92.73 2.04 145.57-8.5 118.7-132.17 107.84-202.57 109.93-78.45-1.75-184.26 23.84-213.76-108.92-2.884-61.2-3.604-110.16-0.005-177.12 2.714-5.09 5.429-10.17 8.143-15.26-3.277-117.65-7.274-233.14-1.194-357.26-3.599-9.84-7.198-19.68-10.797-29.51-13.196-254.33 36.949-270.4 208.73-279.28z" />
      {/* Front */}
      <path fillRule="evenodd" stroke="#000" strokeWidth=".75" fill="#bf0000"
        d="m431.6 98.096c-37.32-74.309-122.49-83.47-203.59-85.506-86.18 3.733-154.04 5.429-197.47 96.7 11.872-34.606 0.336-104.84 198.49-108.92 179.84 3.3981 190.69 51.58 202.57 97.726z" />
      {/* Windshield */}
      <path fillRule="evenodd" fillOpacity=".83065" stroke="#000" strokeWidth="1"
        d="m62.092 234.5c80.418-91.28 260.59-99.08 338.97 1.02-5.43 47.5-10.86 95-16.28 142.51-73.97-16.63-190.7-34.27-304.36 5.09-6.113-49.54-12.22-99.08-18.328-148.62z" />
      {/* Rear window */}
      <path fillRule="evenodd" fillOpacity=".83065" stroke="#000" strokeWidth="1"
        d="m93.648 706.82c99.082 10.52 191.03 16.96 278.91-5.09v145.56c-87.2 58.02-192.73 54.97-276.88 3.05-0.675-47.84-1.353-95.68-2.032-143.52z" />
      {/* Side mirror R */}
      <path fillRule="evenodd" fillOpacity=".75" stroke="#000" strokeWidth="1" fill={`url(#${gid('r_lg4')})`}
        d="m440.25 292.01c23.24 10.69 27.15 35.63 19.85 41.23-8.14-0.85-20.36-12.39-28.5-14.25-0.17-2.38-0.34-4.75-0.51-7.13 3.39-6.45 5.77-13.4 9.16-19.85z" />
      {/* Side mirror L */}
      <path fillRule="evenodd" fillOpacity=".75" stroke="#000" strokeWidth="1" fill={`url(#${gid('r_lg3')})`}
        d="m25.21 289.54c-23.691 9.66-28.686 34.4-21.645 40.31 8.173-0.49 20.884-11.47 29.102-12.98 0.274-2.37 0.548-4.73 0.822-7.1-3.106-6.59-5.173-13.64-8.279-20.23z" />
      {/* Headlight R */}
      <path fillOpacity=".75" fill={`url(#${gid('r_rg2')})`} fillRule="evenodd"
        d="m381.72 45.164c-24.94 6.107-20.87 19.34 3.06 39.699 19.51 14.081 31.38 16.457 32.57-5.09-1.7-12.554-30.37-33.252-35.63-34.609z" />
      {/* Headlight L */}
      <path fillRule="evenodd" fillOpacity=".75" stroke="#000" strokeWidth="1" fill={`url(#${gid('r_rg1')})`}
        d="m83.154 44.172c25.346 4.076 22.356 17.594 0.157 39.816-18.311 15.608-29.957 18.932-32.878-2.447 0.679-12.65 27.588-35.593 32.721-37.369z" />
      {/* Body lines */}
      <path fillRule="evenodd" fillOpacity=".83065" stroke="#000" strokeWidth="1"
        d="m49.877 270.13c-9.161 147.26-7.125 283.32-2.036 425.49 4.072 25.11 7.126 51.24 11.197 76.34 12.385-61.92 20.189-192.55 14.251-315.55-5.259-66.17-13.572-123.68-23.412-186.28z" />
      <path fillRule="evenodd" fillOpacity=".83065" stroke="#000" strokeWidth="1"
        d="m417.24 258.62c9.16 147.26 7.13 283.32 2.04 425.49-4.08 25.11-7.13 51.24-11.2 76.35-12.39-61.93-20.19-192.56-14.25-315.56 5.26-66.16 13.57-123.68 23.41-186.28z" />
      {/* Rear tail lights */}
      <path fillRule="evenodd" fillOpacity=".71774" stroke="#000" strokeWidth="1" fill="#f00"
        d="m354.44 918.38c5.52-10.08 49.18-28.08 57.58-21.6 6 18-25.43 36.71-38.15 41.03-10.8 0-20.15-8.64-19.43-19.43z" />
      <path fillRule="evenodd" fillOpacity=".71774" stroke="#000" strokeWidth="1" fill="#f00"
        d="m118 920.24c-5.52-10.08-49.183-28.07-57.58-21.59-5.999 17.99 25.432 36.71 38.148 41.02 10.792 0 20.152-8.63 19.432-19.43z" />
      {/* Front grill lines */}
      <path strokeOpacity=".37107" stroke="#000" strokeWidth="1" fill="none"
        d="m61.583 229.32c6.108-136.88 64.127-201.57 169.49-208.52 130.97 3.917 162.19 87.5 169.99 209.06" />
    </g>
  )
}

/**
 * Blue tinted version of yellow car (for "user's vehicle")
 * Implemented via feColorMatrix filter
 */
export function TealCar({
  cx, cy, len = 82, heading = 0, uid,
}: { cx: number; cy: number; len?: number; heading?: number; uid: string }) {
  const filterId = `${uid}_tealFilter`
  return (
    <>
      <defs>
        <filter id={filterId} colorInterpolationFilters="sRGB">
          {/* Shift hue toward teal: desaturate then recolor */}
          <feColorMatrix type="matrix" values="
            0.1 0.4 0.3 0 0
            0.4 0.8 0.4 0 0.1
            0.3 0.4 0.6 0 0.3
            0   0   0   1 0
          " />
        </filter>
      </defs>
      <g filter={`url(#${filterId})`}>
        <YellowCar cx={cx} cy={cy} len={len} heading={heading} uid={`${uid}_inner`} />
      </g>
    </>
  )
}

/** Grey/silver car (for parked cars / secondary vehicles) */
export function GreyCar({
  cx, cy, len = 82, heading = 0, uid,
}: { cx: number; cy: number; len?: number; heading?: number; uid: string }) {
  const filterId = `${uid}_greyFilter`
  return (
    <>
      <defs>
        <filter id={filterId} colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0.15" />
          <feColorMatrix type="matrix" values="
            0.8 0 0 0 0.1
            0   0.8 0 0 0.1
            0   0   0.8 0 0.1
            0   0   0   1 0
          " />
        </filter>
      </defs>
      <g filter={`url(#${filterId})`}>
        <YellowCar cx={cx} cy={cy} len={len} heading={heading} uid={`${uid}_inner`} />
      </g>
    </>
  )
}

/* ── Named aliases used by practical-skills/page.tsx ────────────────── */

/** Horizontal road strip. showCentre draws a centre dashed line on single-lane roads. */
export function RoadH({
  x, y, w, h, lanes = 2, showCentre = true,
}: {
  x: number; y: number; w: number; h: number; lanes?: number; showCentre?: boolean;
}) {
  return (
    <g>
      <CityRoadH x={x} y={y} w={w} h={h} lanes={lanes} />
      {lanes === 1 && showCentre && (
        <line
          x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2}
          stroke={C.laneWhite} strokeWidth={1.5} strokeDasharray="20 14" opacity={0.55}
        />
      )}
    </g>
  )
}

/** Vertical road strip. */
export function RoadV({
  x, y, w, h, lanes = 2,
}: {
  x: number; y: number; w: number; h: number; lanes?: number;
}) {
  return <CityRoadV x={x} y={y} w={w} h={h} lanes={lanes} />
}

/** Three-lane highway stretch. */
export function Highway3Lane({
  x, y, w, h,
}: {
  x: number; y: number; w: number; h: number;
}) {
  return <CityHighway x={x} y={y} w={w} h={h} />
}

/** Bay parking ground with optional nBays count. */
export function BayGround({
  x, y, w, h, bayW = 60, nBays,
}: {
  x: number; y: number; w: number; h: number; bayW?: number; bayH?: number; nBays?: number;
}) {
  const bW = nBays ? w / nBays : bayW
  return <CityBayParking x={x} y={y} w={w} h={h} bayW={bW} />
}

/**
 * Generic top-down car shape. Front faces right when w > h, down when h > w.
 * showReverse: white rear lights. showIndicatorLeft: amber left-turn blinker.
 */
export function CarTop({
  cx, cy, w, h, color, id, showReverse = false, showIndicatorLeft = false,
}: {
  cx: number; cy: number; w: number; h: number; color: string; id: string;
  showReverse?: boolean; showIndicatorLeft?: boolean;
}) {
  const vertical = h > w
  const rx = cx - w / 2
  const ry = cy - h / 2
  const rounding = Math.min(w, h) * 0.28

  // Front and rear light positions depend on orientation
  const frontX = vertical ? rx + w * 0.12 : rx + w - 7
  const rearX  = vertical ? rx + w * 0.12 : rx + 1
  const frontY1 = vertical ? ry + h - 7   : ry + h * 0.1
  const frontY2 = vertical ? ry + h - 7   : ry + h * 0.65
  const rearY1  = vertical ? ry + 1       : ry + h * 0.1
  const rearY2  = vertical ? ry + 1       : ry + h * 0.65
  const lightW  = vertical ? w * 0.76     : 5
  const lightH  = vertical ? 5            : h * 0.25
  const windW   = vertical ? w * 0.6      : w * 0.22
  const windH   = vertical ? h * 0.18     : h * 0.68
  const windX   = vertical ? rx + w * 0.2 : rx + w * 0.58
  const windY   = vertical ? ry + h * 0.72: ry + h * 0.16

  return (
    <g id={id}>
      {/* Body */}
      <rect x={rx} y={ry} width={w} height={h} rx={rounding} ry={rounding} fill={color} />
      {/* Windshield */}
      <rect x={windX} y={windY} width={windW} height={windH} rx={3} ry={3} fill="rgba(255,255,255,0.22)" />
      {/* Front headlights */}
      <rect x={frontX} y={frontY1} width={lightW} height={lightH} rx={1} fill="#FBBF24" opacity={0.9} />
      {!vertical && (
        <rect x={frontX} y={frontY2} width={lightW} height={lightH} rx={1} fill="#FBBF24" opacity={0.9} />
      )}
      {/* Rear lights */}
      <rect x={rearX} y={rearY1} width={lightW} height={lightH} rx={1}
        fill={showReverse ? '#FFFFFF' : '#DC2626'} opacity={0.85} />
      {!vertical && (
        <rect x={rearX} y={rearY2} width={lightW} height={lightH} rx={1}
          fill={showReverse ? '#FFFFFF' : '#DC2626'} opacity={0.85} />
      )}
      {/* Left-turn indicator */}
      {showIndicatorLeft && (
        <rect
          x={vertical ? rx - 4 : rx + w * 0.3}
          y={vertical ? ry + h * 0.3 : ry - 4}
          width={vertical ? 4 : w * 0.22}
          height={vertical ? h * 0.18 : 4}
          rx={1} fill="#F59E0B" opacity={0.95}
        />
      )}
    </g>
  )
}

/** Top-down truck shape. Front faces right (cab on right side). */
export function TruckTop({
  cx, cy, w, h, color, id,
}: {
  cx: number; cy: number; w: number; h: number; color: string; id: string;
}) {
  const rx = cx - w / 2
  const ry = cy - h / 2
  return (
    <g id={id}>
      {/* Cargo trailer */}
      <rect x={rx} y={ry} width={w * 0.62} height={h} rx={3} ry={3} fill={color} opacity={0.8} />
      {/* Cab */}
      <rect x={rx + w * 0.62} y={ry + h * 0.07} width={w * 0.36} height={h * 0.86} rx={5} ry={5} fill={color} />
      {/* Cab windshield */}
      <rect x={rx + w * 0.7} y={ry + h * 0.2} width={w * 0.2} height={h * 0.6} rx={3} fill="rgba(255,255,255,0.22)" />
      {/* Divider between cab and trailer */}
      <line x1={rx + w * 0.62} y1={ry} x2={rx + w * 0.62} y2={ry + h} stroke="rgba(0,0,0,0.3)" strokeWidth={1.5} />
      {/* Front headlights */}
      <rect x={rx + w - 5} y={ry + h * 0.12} width={4} height={h * 0.2} rx={1} fill="#FBBF24" opacity={0.9} />
      <rect x={rx + w - 5} y={ry + h * 0.68} width={4} height={h * 0.2} rx={1} fill="#FBBF24" opacity={0.9} />
      {/* Rear lights */}
      <rect x={rx + 1} y={ry + h * 0.1} width={4} height={h * 0.22} rx={1} fill="#DC2626" opacity={0.85} />
      <rect x={rx + 1} y={ry + h * 0.68} width={4} height={h * 0.22} rx={1} fill="#DC2626" opacity={0.85} />
    </g>
  )
}
