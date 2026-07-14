export type Transmission = 'Manual' | 'Automatic' | 'Both'

export interface DrivingSchool {
  id: string
  name: string
  city: string
  area: string
  rating: number
  reviews: number
  womenInstructor: boolean
  dualControl: boolean
  transmission: Transmission
  languages: string[]
  vehicleClasses: string[]
  verificationBadge: boolean
  verified_details: string
  phone: string
  priceRange: string
}

export const schools: DrivingSchool[] = [
  {
    id: 'S01', name: 'SafeDrive Academy', city: 'Mumbai', area: 'Andheri West',
    rating: 4.8, reviews: 342, womenInstructor: true, dualControl: true,
    transmission: 'Both', languages: ['English', 'Hindi', 'Marathi'],
    vehicleClasses: ['LMV', 'Scooter'],
    verificationBadge: true,
    verified_details: 'RTO registered, dual-control vehicles verified, instructor licences checked',
    phone: '+91 98XXX XXXXX', priceRange: '₹5,000–₹8,000',
  },
  {
    id: 'S02', name: 'DriveShe Mumbai', city: 'Mumbai', area: 'Bandra East',
    rating: 4.9, reviews: 218, womenInstructor: true, dualControl: true,
    transmission: 'Both', languages: ['English', 'Hindi'],
    vehicleClasses: ['LMV', 'Scooter', 'MCWG'],
    verificationBadge: true,
    verified_details: 'Women-only instructors, all dual-control, RTO registered',
    phone: '+91 98XXX XXXXX', priceRange: '₹6,000–₹10,000',
  },
  {
    id: 'S03', name: 'Metro Driving Institute', city: 'Delhi', area: 'Dwarka Sector 10',
    rating: 4.5, reviews: 567, womenInstructor: true, dualControl: true,
    transmission: 'Manual', languages: ['Hindi', 'English', 'Punjabi'],
    vehicleClasses: ['LMV', 'HMV'],
    verificationBadge: true,
    verified_details: 'RTO registered, DPIIT listed, insurance verified',
    phone: '+91 98XXX XXXXX', priceRange: '₹4,000–₹7,000',
  },
  {
    id: 'S04', name: 'Capital Auto School', city: 'Delhi', area: 'Rohini Phase 2',
    rating: 4.2, reviews: 189, womenInstructor: false, dualControl: true,
    transmission: 'Manual', languages: ['Hindi'],
    vehicleClasses: ['LMV', 'Scooter'],
    verificationBadge: false,
    verified_details: 'Basic RTO registration verified',
    phone: '+91 98XXX XXXXX', priceRange: '₹3,500–₹6,000',
  },
  {
    id: 'S05', name: 'She Drives Bangalore', city: 'Bengaluru', area: 'Koramangala',
    rating: 4.9, reviews: 412, womenInstructor: true, dualControl: true,
    transmission: 'Both', languages: ['English', 'Kannada', 'Hindi'],
    vehicleClasses: ['LMV', 'Scooter', 'MCWG'],
    verificationBadge: true,
    verified_details: 'Women-first certified, all instructors licenced with 5+ years exp, dual-control verified',
    phone: '+91 98XXX XXXXX', priceRange: '₹7,000–₹12,000',
  },
  {
    id: 'S06', name: 'Namma Drive Academy', city: 'Bengaluru', area: 'Whitefield',
    rating: 4.4, reviews: 234, womenInstructor: true, dualControl: true,
    transmission: 'Automatic', languages: ['Kannada', 'English'],
    vehicleClasses: ['LMV'],
    verificationBadge: true,
    verified_details: 'RTO registered, dual-control vehicles, automatic specialist',
    phone: '+91 98XXX XXXXX', priceRange: '₹6,000–₹9,000',
  },
  {
    id: 'S07', name: 'Urban Roads Institute', city: 'Bengaluru', area: 'Indiranagar',
    rating: 4.6, reviews: 388, womenInstructor: true, dualControl: true,
    transmission: 'Both', languages: ['English', 'Kannada', 'Tamil'],
    vehicleClasses: ['LMV', 'Scooter'],
    verificationBadge: true,
    verified_details: 'ISO certified, RTO registered, all instructors background verified',
    phone: '+91 98XXX XXXXX', priceRange: '₹5,500–₹9,000',
  },
  {
    id: 'S08', name: 'Chennai Drive Pro', city: 'Chennai', area: 'Anna Nagar',
    rating: 4.3, reviews: 156, womenInstructor: true, dualControl: true,
    transmission: 'Manual', languages: ['Tamil', 'English'],
    vehicleClasses: ['LMV', 'Scooter', 'MCWG'],
    verificationBadge: true,
    verified_details: 'RTO registered, women instructors available on request',
    phone: '+91 98XXX XXXXX', priceRange: '₹4,000–₹7,000',
  },
  {
    id: 'S09', name: 'Sakthi Motor Training', city: 'Chennai', area: 'T Nagar',
    rating: 4.1, reviews: 298, womenInstructor: false, dualControl: false,
    transmission: 'Manual', languages: ['Tamil'],
    vehicleClasses: ['LMV', 'HMV'],
    verificationBadge: false,
    verified_details: 'Basic RTO registration verified',
    phone: '+91 98XXX XXXXX', priceRange: '₹3,000–₹5,000',
  },
  {
    id: 'S10', name: 'WheelsUp Academy', city: 'Mumbai', area: 'Thane West',
    rating: 4.6, reviews: 521, womenInstructor: true, dualControl: true,
    transmission: 'Both', languages: ['Hindi', 'Marathi', 'English'],
    vehicleClasses: ['LMV', 'Scooter'],
    verificationBadge: true,
    verified_details: 'RTO registered, dual-control verified, women instructor pool confirmed',
    phone: '+91 98XXX XXXXX', priceRange: '₹4,500–₹8,000',
  },
  {
    id: 'S11', name: 'Mahila Driving School', city: 'Delhi', area: 'Janakpuri',
    rating: 4.7, reviews: 203, womenInstructor: true, dualControl: true,
    transmission: 'Both', languages: ['Hindi', 'English'],
    vehicleClasses: ['LMV', 'Scooter'],
    verificationBadge: true,
    verified_details: 'All-women staff, RTO registered, dual-control fleet',
    phone: '+91 98XXX XXXXX', priceRange: '₹5,000–₹8,500',
  },
  {
    id: 'S12', name: 'Road Ready Institute', city: 'Bengaluru', area: 'JP Nagar',
    rating: 4.5, reviews: 445, womenInstructor: true, dualControl: true,
    transmission: 'Both', languages: ['Kannada', 'English', 'Hindi'],
    vehicleClasses: ['LMV', 'MCWG'],
    verificationBadge: true,
    verified_details: 'RTO registered, all dual-control vehicles, simulator training available',
    phone: '+91 98XXX XXXXX', priceRange: '₹6,000–₹10,000',
  },
]
