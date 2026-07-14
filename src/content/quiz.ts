export type QuizCategory = 'sign-identification' | 'scenario' | 'behaviour' | 'rules'

export interface QuizQuestion {
  id: string
  category: QuizCategory
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'Q01', category: 'sign-identification',
    question: 'A red circle with a horizontal white bar across the middle means:',
    options: ['No entry for all vehicles', 'No parking', 'No overtaking', 'Speed limit 60'],
    correctIndex: 0,
    explanation: 'The "No Entry" sign is a red circle with a white horizontal bar. It means no vehicle may enter the road in that direction.',
  },
  {
    id: 'Q02', category: 'sign-identification',
    question: 'A yellow triangle with an exclamation mark inside indicates:',
    options: ['Stop and wait', 'General hazard ahead — proceed with caution', 'Road closed ahead', 'Emergency vehicle area'],
    correctIndex: 1,
    explanation: 'Yellow triangular signs are cautionary signs. A triangle with an exclamation mark warns of a general hazard. Slow down and be alert.',
  },
  {
    id: 'Q03', category: 'sign-identification',
    question: 'What does a blue rectangle with the letter "P" mean?',
    options: ['No parking', 'Parking permitted here', 'Police post', 'Petrol pump ahead'],
    correctIndex: 1,
    explanation: 'Blue rectangular signs are informatory. A "P" sign indicates a designated parking area where you may park.',
  },
  {
    id: 'Q04', category: 'sign-identification',
    question: 'A red circle with the number "40" inside it means:',
    options: ['This road is 40 metres long', 'Maximum speed is 40 km/h', 'Minimum speed is 40 km/h', 'Fine for speeding is ₹40'],
    correctIndex: 1,
    explanation: 'A red circle with a number is a speed limit sign. You must not exceed 40 km/h on that stretch of road.',
  },
  {
    id: 'Q05', category: 'sign-identification',
    question: 'A triangular yellow sign with two cars side by side (one with diagonal lines) means:',
    options: ['Car park ahead', 'No overtaking ahead', 'Passing place ahead', 'Wide road begins'],
    correctIndex: 1,
    explanation: 'This cautionary sign warns that overtaking is dangerous on the stretch ahead. Wait for a safe opportunity and a "No Overtaking" restriction may follow.',
  },
  {
    id: 'Q06', category: 'scenario',
    question: 'You are approaching an uncontrolled T-junction where your road ends. There are no signs. What should you do?',
    options: [
      'Maintain speed — you are on the main road',
      'Sound the horn and proceed',
      'Slow down and give way to traffic on the through road',
      'Stop completely regardless of traffic',
    ],
    correctIndex: 2,
    explanation: 'At an uncontrolled T-junction, the vehicle on the road that ends must give way to traffic on the continuous road.',
  },
  {
    id: 'Q07', category: 'scenario',
    question: 'An ambulance with flashing lights is approaching from behind. You should:',
    options: [
      'Speed up to get out of its way quickly',
      'Move to the left side of the road and stop if necessary to let it pass',
      'Ignore it — emergency vehicles find their own way',
      'Flash your hazard lights and continue',
    ],
    correctIndex: 1,
    explanation: 'Emergency vehicles have priority. Move to the left and, if needed, stop to allow the ambulance to pass. Never block an emergency vehicle.',
  },
  {
    id: 'Q08', category: 'scenario',
    question: 'Your vehicle\'s engine catches fire while driving. What is the FIRST thing you should do?',
    options: [
      'Open the bonnet immediately to check the fire',
      'Pull over safely, switch off the engine, get everyone out',
      'Drive to the nearest petrol station',
      'Pour water on the bonnet',
    ],
    correctIndex: 1,
    explanation: 'Safety first: stop the car safely away from traffic, switch off the engine to stop fuel flow, get all occupants out, then call for help. Never open the bonnet of a burning car.',
  },
  {
    id: 'Q09', category: 'scenario',
    question: 'You are driving at night and your headlights dazzle an oncoming driver. You should:',
    options: [
      'Flash your headlights to warn them',
      'Switch to high beam so both of you can see',
      'Dip to low beam and keep to the left',
      'Stop until the vehicle passes',
    ],
    correctIndex: 2,
    explanation: 'When you meet oncoming traffic at night, always dip to low (dipped) headlights to avoid blinding the other driver. Keep left and reduce speed if needed.',
  },
  {
    id: 'Q10', category: 'scenario',
    question: 'You are about to overtake a vehicle. Which of the following is NOT a safe condition for overtaking?',
    options: [
      'The road ahead is clear for a sufficient distance',
      'You are approaching a blind bend',
      'There are no "No Overtaking" signs',
      'The vehicle ahead is moving slowly',
    ],
    correctIndex: 1,
    explanation: 'Never overtake on or before a bend where you cannot see oncoming traffic. Even if other conditions seem right, a blind bend removes the safety margin you need.',
  },
  {
    id: 'Q11', category: 'rules',
    question: 'In India, on a road with no divider, which side should you drive on?',
    options: ['Right side', 'Left side', 'Middle', 'Whichever side has less traffic'],
    correctIndex: 1,
    explanation: 'India follows left-hand traffic (drive on the left side of the road). This is a fundamental road rule.',
  },
  {
    id: 'Q12', category: 'rules',
    question: 'What is the general speed limit for cars in a residential area unless otherwise posted?',
    options: ['80 km/h', '60 km/h', '30 km/h', '50 km/h'],
    correctIndex: 2,
    explanation: 'In residential areas and near schools, the default speed limit is typically 30 km/h. Always watch for posted signs.',
  },
  {
    id: 'Q13', category: 'rules',
    question: 'When is it legal to use a mobile phone while driving in India?',
    options: [
      'When using a hands-free device',
      'When stopped at a red light',
      'When driving slowly in traffic',
      'Never — any mobile phone use is illegal',
    ],
    correctIndex: 0,
    explanation: 'Using a handheld mobile phone while driving is illegal in India. Hands-free devices are permitted, but even these are a distraction — it\'s safest to pull over.',
  },
  {
    id: 'Q14', category: 'rules',
    question: 'Which of the following documents must you carry when driving?',
    options: [
      'Driving licence only',
      'Driving licence, registration certificate, insurance, and PUC certificate',
      'Driving licence and insurance only',
      'Aadhaar card and driving licence',
    ],
    correctIndex: 1,
    explanation: 'You must carry: valid driving licence, vehicle registration certificate (RC), valid third-party insurance, and Pollution Under Control (PUC) certificate.',
  },
  {
    id: 'Q15', category: 'behaviour',
    question: 'You are waiting at a red traffic light. The light turns green. What should you do?',
    options: [
      'Immediately accelerate as fast as possible',
      'Sound the horn to alert pedestrians and proceed',
      'Check that the intersection is clear, then move off smoothly',
      'Wait 10 seconds before moving',
    ],
    correctIndex: 2,
    explanation: 'A green light gives you permission to proceed — it doesn\'t guarantee the intersection is clear. Always check before moving off.',
  },
  {
    id: 'Q16', category: 'behaviour',
    question: 'A pedestrian is crossing at a zebra crossing. You should:',
    options: [
      'Sound the horn and continue — pedestrians must wait',
      'Stop and allow the pedestrian to cross completely',
      'Slow down slightly and pass behind them',
      'Flash your lights and proceed slowly',
    ],
    correctIndex: 1,
    explanation: 'Pedestrians have absolute priority at zebra crossings. You must stop and wait until they have completely crossed the road.',
  },
  {
    id: 'Q17', category: 'behaviour',
    question: 'You feel drowsy while driving on a long journey. What should you do?',
    options: [
      'Open the window and turn up the radio',
      'Drive faster to reach the destination sooner',
      'Pull over safely and take a rest or sleep',
      'Drink coffee and continue driving',
    ],
    correctIndex: 2,
    explanation: 'Fatigue impairs driving as much as alcohol. The only safe response to drowsiness is to stop, rest, or sleep. No other remedy is effective.',
  },
  {
    id: 'Q18', category: 'behaviour',
    question: 'What is the correct response when you hear the siren of a fire engine?',
    options: [
      'Pull over to the right',
      'Speed up to clear the road',
      'Pull over to the left and let it pass',
      'Continue driving — fire engines use side roads',
    ],
    correctIndex: 2,
    explanation: 'All emergency vehicles (ambulance, fire, police) have priority. Pull to the left and stop if necessary to allow them to pass.',
  },
  {
    id: 'Q19', category: 'sign-identification',
    question: 'A school zone sign is which colour and shape?',
    options: [
      'Red circle',
      'Yellow triangle with children depicted',
      'Blue rectangle',
      'Green rectangle',
    ],
    correctIndex: 1,
    explanation: 'School zone signs are cautionary — yellow triangles showing a depiction of children. They warn you to expect children near the road.',
  },
  {
    id: 'Q20', category: 'rules',
    question: 'What is the minimum legal age to apply for a driving licence for a car (non-transport vehicle) in India?',
    options: ['16 years', '18 years', '21 years', '17 years'],
    correctIndex: 1,
    explanation: 'You must be at least 18 years old to apply for a permanent driving licence for a car in India. A Learner\'s Licence can be issued from age 16 for gearless vehicles up to 50cc.',
  },
  {
    id: 'Q21', category: 'scenario',
    question: 'Your brakes fail while driving. The FIRST action should be:',
    options: [
      'Jump out of the moving vehicle',
      'Pump the brakes rapidly and downshift gears',
      'Turn off the ignition immediately',
      'Swerve onto the footpath',
    ],
    correctIndex: 1,
    explanation: 'If brakes fail: pump the brake pedal rapidly (may restore pressure in hydraulic systems), downshift to use engine braking, apply the handbrake gently, and look for a safe place to stop.',
  },
  {
    id: 'Q22', category: 'rules',
    question: 'What does a solid white line in the centre of the road mean?',
    options: [
      'You may cross it to overtake if clear',
      'It marks the edge of the road',
      'No overtaking — do not cross this line',
      'The road is about to narrow',
    ],
    correctIndex: 2,
    explanation: 'A solid white centre line means no overtaking and no crossing. A broken white line allows overtaking when safe.',
  },
  {
    id: 'Q23', category: 'behaviour',
    question: 'When should you use your vehicle\'s hazard warning lights?',
    options: [
      'While driving in heavy rain',
      'When your vehicle is stationary and is a hazard to other traffic',
      'When parking on the street',
      'Whenever it is dark',
    ],
    correctIndex: 1,
    explanation: 'Hazard lights are for when your stationary vehicle poses a danger to others — breakdown, emergency stop, or warning other drivers of a hazard ahead. Using them while moving creates confusion.',
  },
  {
    id: 'Q24', category: 'scenario',
    question: 'You are driving behind a school bus that has stopped and is flashing amber lights. You should:',
    options: [
      'Overtake carefully on the right',
      'Sound the horn and wait for it to move',
      'Stop and wait — children may be crossing',
      'Drive past on the left side using the footpath',
    ],
    correctIndex: 2,
    explanation: 'When a school bus stops with warning lights flashing, you must stop and wait. Children may be crossing the road in any direction.',
  },
  {
    id: 'Q25', category: 'rules',
    question: 'A Learner\'s Licence (LL) is valid for how long?',
    options: ['6 months', '1 year', '2 years', '3 years'],
    correctIndex: 0,
    explanation: 'A Learner\'s Licence is valid for 6 months from the date of issue. You must pass the driving test and get a Permanent Licence within this period.',
  },
]
