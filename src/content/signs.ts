export type SignCategory = 'Mandatory' | 'Cautionary' | 'Informatory'

export interface TrafficSign {
  id: string
  name: string
  category: SignCategory
  meaning: string
  whatToDo: string
  shape: 'circle' | 'triangle' | 'rectangle' | 'octagon'
  color: string
  symbol: string
}

export const signs: TrafficSign[] = [
  // Mandatory (red circle)
  {
    id: 'M01', name: 'Stop', category: 'Mandatory',
    meaning: 'You must come to a complete stop before proceeding.',
    whatToDo: 'Stop completely. Check for traffic. Proceed only when safe.',
    shape: 'octagon', color: '#D7484B', symbol: 'STOP',
  },
  {
    id: 'M02', name: 'Give Way', category: 'Mandatory',
    meaning: 'You must give priority to traffic on the major road.',
    whatToDo: 'Slow down. Yield to all traffic on the crossing road.',
    shape: 'triangle', color: '#D7484B', symbol: '▽',
  },
  {
    id: 'M03', name: 'No Entry', category: 'Mandatory',
    meaning: 'Vehicles are not permitted to enter this road.',
    whatToDo: 'Do not enter. Turn around and find an alternative route.',
    shape: 'circle', color: '#D7484B', symbol: '—',
  },
  {
    id: 'M04', name: 'Speed Limit 40', category: 'Mandatory',
    meaning: 'Maximum speed is 40 km/h on this stretch.',
    whatToDo: 'Reduce speed to 40 km/h or below. Maintain until the limit changes.',
    shape: 'circle', color: '#D7484B', symbol: '40',
  },
  {
    id: 'M05', name: 'Speed Limit 60', category: 'Mandatory',
    meaning: 'Maximum speed is 60 km/h on this stretch.',
    whatToDo: 'Do not exceed 60 km/h.',
    shape: 'circle', color: '#D7484B', symbol: '60',
  },
  {
    id: 'M06', name: 'No Overtaking', category: 'Mandatory',
    meaning: 'Overtaking other vehicles is not permitted here.',
    whatToDo: 'Stay in your lane. Do not attempt to pass until the restriction ends.',
    shape: 'circle', color: '#D7484B', symbol: 'NO OVT',
  },
  {
    id: 'M07', name: 'No Parking', category: 'Mandatory',
    meaning: 'Parking is not permitted at any time.',
    whatToDo: 'Do not stop or park. Move to a designated parking area.',
    shape: 'circle', color: '#D7484B', symbol: 'P̶',
  },
  {
    id: 'M08', name: 'No Horn', category: 'Mandatory',
    meaning: 'Sounding the horn is prohibited — usually near hospitals or schools.',
    whatToDo: 'Switch off horn mode. Drive quietly and attentively.',
    shape: 'circle', color: '#D7484B', symbol: '🔇',
  },
  {
    id: 'M09', name: 'One Way', category: 'Mandatory',
    meaning: 'Traffic must travel only in the direction shown.',
    whatToDo: 'Follow the direction of the arrow. Never drive against traffic.',
    shape: 'rectangle', color: '#D7484B', symbol: '→',
  },
  {
    id: 'M10', name: 'Compulsory Ahead', category: 'Mandatory',
    meaning: 'You must proceed straight ahead — no turning allowed.',
    whatToDo: 'Continue straight. No left or right turns permitted here.',
    shape: 'circle', color: '#0E7C7B', symbol: '↑',
  },

  // Cautionary (yellow triangle)
  {
    id: 'C01', name: 'Sharp Bend Left', category: 'Cautionary',
    meaning: 'A sharp left bend is ahead.',
    whatToDo: 'Reduce speed before the bend. Look ahead and steer smoothly.',
    shape: 'triangle', color: '#F4A259', symbol: '↰',
  },
  {
    id: 'C02', name: 'Sharp Bend Right', category: 'Cautionary',
    meaning: 'A sharp right bend is ahead.',
    whatToDo: 'Slow down. Position on the correct side. Steer smoothly.',
    shape: 'triangle', color: '#F4A259', symbol: '↱',
  },
  {
    id: 'C03', name: 'Narrow Road Ahead', category: 'Cautionary',
    meaning: 'The road narrows significantly ahead.',
    whatToDo: 'Reduce speed. Be prepared to give way to oncoming traffic.',
    shape: 'triangle', color: '#F4A259', symbol: '⟨⟩',
  },
  {
    id: 'C04', name: 'Pedestrian Crossing', category: 'Cautionary',
    meaning: 'A pedestrian crossing is ahead.',
    whatToDo: 'Slow down. Be ready to stop for pedestrians.',
    shape: 'triangle', color: '#F4A259', symbol: '🚶',
  },
  {
    id: 'C05', name: 'School Zone', category: 'Cautionary',
    meaning: 'A school is nearby — children may be crossing.',
    whatToDo: 'Reduce to 25 km/h. Watch for children near the road.',
    shape: 'triangle', color: '#F4A259', symbol: '🏫',
  },
  {
    id: 'C06', name: 'Road Hump', category: 'Cautionary',
    meaning: 'A speed hump or bump is ahead.',
    whatToDo: 'Slow down considerably before the hump. Cross at low speed.',
    shape: 'triangle', color: '#F4A259', symbol: '⌢',
  },
  {
    id: 'C07', name: 'Slippery Road', category: 'Cautionary',
    meaning: 'The road surface may be slippery, especially when wet.',
    whatToDo: 'Reduce speed. Avoid sudden braking or steering. Increase following distance.',
    shape: 'triangle', color: '#F4A259', symbol: '〜',
  },
  {
    id: 'C08', name: 'Falling Rocks', category: 'Cautionary',
    meaning: 'There is a risk of falling rocks or debris on the road.',
    whatToDo: 'Slow down. Stay alert. Move quickly through the zone.',
    shape: 'triangle', color: '#F4A259', symbol: '⬙',
  },
  {
    id: 'C09', name: 'T-Junction', category: 'Cautionary',
    meaning: 'A T-junction is ahead — the road ends and joins another.',
    whatToDo: 'Slow down. Give way to traffic on the through road.',
    shape: 'triangle', color: '#F4A259', symbol: '⊤',
  },
  {
    id: 'C10', name: 'Cross Road', category: 'Cautionary',
    meaning: 'A crossroads is ahead.',
    whatToDo: 'Reduce speed. Observe traffic from all directions before proceeding.',
    shape: 'triangle', color: '#F4A259', symbol: '+',
  },

  // Informatory (blue rectangle)
  {
    id: 'I01', name: 'Hospital', category: 'Informatory',
    meaning: 'A hospital is nearby.',
    whatToDo: 'Reduce speed. Silence your horn. Be aware of ambulances.',
    shape: 'rectangle', color: '#0E7C7B', symbol: 'H',
  },
  {
    id: 'I02', name: 'Petrol Pump', category: 'Informatory',
    meaning: 'A petrol/fuel station is nearby.',
    whatToDo: 'Turn off the engine while refuelling. No smoking near pumps.',
    shape: 'rectangle', color: '#0E7C7B', symbol: '⛽',
  },
  {
    id: 'I03', name: 'Parking', category: 'Informatory',
    meaning: 'Parking is permitted here.',
    whatToDo: 'You may park in the designated area. Observe any time limits.',
    shape: 'rectangle', color: '#0E7C7B', symbol: 'P',
  },
  {
    id: 'I04', name: 'First Aid Post', category: 'Informatory',
    meaning: 'A first-aid post or medical facility is nearby.',
    whatToDo: 'Note its location for emergencies.',
    shape: 'rectangle', color: '#0E7C7B', symbol: '+',
  },
  {
    id: 'I05', name: 'Bus Stop', category: 'Informatory',
    meaning: 'A bus stop is ahead.',
    whatToDo: 'Anticipate stopping buses. Do not overtake a stopped bus without checking for pedestrians.',
    shape: 'rectangle', color: '#0E7C7B', symbol: 'BUS',
  },
  {
    id: 'I06', name: 'Eating Place', category: 'Informatory',
    meaning: 'A restaurant or food stop is nearby.',
    whatToDo: 'Note for journey breaks. Park safely before eating.',
    shape: 'rectangle', color: '#0E7C7B', symbol: '🍴',
  },
  {
    id: 'I07', name: 'Public Telephone', category: 'Informatory',
    meaning: 'A public telephone facility is nearby.',
    whatToDo: 'Available for emergencies.',
    shape: 'rectangle', color: '#0E7C7B', symbol: '📞',
  },
  {
    id: 'I08', name: 'Ahead Only (Info)', category: 'Informatory',
    meaning: 'Directional guide indicating the route ahead.',
    whatToDo: 'Follow the indicated route for your destination.',
    shape: 'rectangle', color: '#0E7C7B', symbol: '↑',
  },
  {
    id: 'I09', name: 'Tourist Place', category: 'Informatory',
    meaning: 'A tourist attraction or point of interest is nearby.',
    whatToDo: 'Note for navigation. Follow parking rules in tourist zones.',
    shape: 'rectangle', color: '#0E7C7B', symbol: '★',
  },
  {
    id: 'I10', name: 'National Highway', category: 'Informatory',
    meaning: 'This is a national highway route marker.',
    whatToDo: 'Observe national highway speed limits (typically 80–100 km/h for cars).',
    shape: 'rectangle', color: '#0E7C7B', symbol: 'NH',
  },
]
