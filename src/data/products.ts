export interface Product {
  id: string;
  name: string;
  category: 'stem' | 'robotics';
  description: string;
  longDescription: string;
  learningOutcome: string;
  objectives: string[];
  ageGroup: string;
  components: string[];
  image: string;
}

export const productsData: Product[] = [
  {
    id: 'stem-ref-1',
    name: 'Multiple Reflection STEM Kit',
    category: 'stem',
    description: 'Explore light bouncing behavior and visual infinity patterns using high-quality front-coated mirrors.',
    longDescription: 'The Multiple Reflection STEM Kit is an immersive optics laboratory. It allows students to explore reflection principles, experiment with angular mirror placements, and understand how kaleidoscope patterns are formed. By adjusting the hinge mechanism, they can calculate the formula linking angle of incidence to the number of images generated.',
    learningOutcome: 'Determine the relation between the angle of mirrors and the number of images formed.',
    objectives: [
      'Understand the laws of reflection of light.',
      'Explore virtual image formation in multiple plane mirrors.',
      'Understand how angles influence image multiplication (360/θ - 1).'
    ],
    ageGroup: 'Grade 3 to 8 (Ages 8-14)',
    components: ['Pro-Grade Hinged Glass Mirrors', 'Angular Protractor Board', 'LED Target Objects', 'Activity Booklet', 'Laser Refractor (Class 1)'],
    image: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'stem-ref-2',
    name: 'Light Reflection & Refraction Kit',
    category: 'stem',
    description: 'Verify Snell’s Law and study convex/concave lens focuses using a multi-beam laser source.',
    longDescription: 'This comprehensive physics kit brings ray optics to life. Students get to shoot multi-beam lasers through acrylic semi-circles, rectangular slabs, and prisms to measure angle values directly on the anti-reflective ray-table sheet. Perfect for science fair demonstrations and curriculum-aligned physics labs.',
    learningOutcome: 'Verify the laws of reflection and calculate refractive indexes of different transparent mediums.',
    objectives: [
      'Observe the difference between reflection and refraction.',
      'Measure critical angle and understand Total Internal Reflection (TIR).',
      'Identify focal points of concave and convex lenses.'
    ],
    ageGroup: 'Grade 5 to 10 (Ages 10-16)',
    components: ['3-Beam Red Laser Source', 'Set of 6 Acrylic Lenses & Prisms', 'Graduated Magnetic Board', 'Laser Target Slits', 'Curriculum Mapping Guide'],
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'stem-peri-3',
    name: 'Classic Periscope STEM Kit',
    category: 'stem',
    description: 'Build a fully operational wooden submarine periscope to discover ray tracing and angles.',
    longDescription: 'Build your own periscope from durable, laser-cut birchwood panels. This kit teaches the mechanical assembly of light channels and uses angle-locked mirror mounting plates to explain how light redirects 90 degrees twice. Perfect for classroom hands-on learning projects and physical science labs.',
    learningOutcome: 'Construct basic optical instruments and master the concepts of parallel reflection paths.',
    objectives: [
      'Analyze the path of light through double 45-degree angle mirrors.',
      'Understand the engineering constraints of submarine vision systems.',
      'Apply wood crafts combined with fundamental optics equations.'
    ],
    ageGroup: 'Grade 2 to 6 (Ages 7-12)',
    components: ['Laser-Cut Eco-Friendly Birchwood Parts', 'Adjustable Plane Mirrors', 'Double-Sided Locking Tape', 'Decorating Stickers', 'Illustrated Step-by-Step Manual'],
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'stem-solar-4',
    name: 'Solar Energy Converter Kit',
    category: 'stem',
    description: 'Harness solar radiation to power motors, lights, and water pumps. Understand clean energy.',
    longDescription: 'A modern green tech kit that showcases renewable energy conversions. Students build solar-powered models, including a desk fan, a mini house with lights, and a small water pump. It contains a mini multimeter to record current variations under sunny and cloudy skies.',
    learningOutcome: 'Trace energy conversion cycles from light particles to electrical potential and kinetic motion.',
    objectives: [
      'Deconstruct how photovoltaic cells absorb light energy.',
      'Understand the effect of cloud cover and shading on solar panels.',
      'Differentiate between series and parallel solar panel wiring.'
    ],
    ageGroup: 'Grade 4 to 9 (Ages 9-15)',
    components: ['High-Efficiency Photovoltaic Panel (5V)', 'Low-Draw Gearbox Motor', 'Digital Micro-Multimeter', 'Eco-House Structural Cards', 'Propeller & Water Pump Tubes'],
    image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'robot-ard-1',
    name: 'Arduino Starter Robotics Kit',
    category: 'robotics',
    description: 'Step into breadboard wiring and C++ programming with the original UNO board and rich sensors.',
    longDescription: 'The gateway to hardware programming and electrical engineering. This kit guides learners from lighting up a single LED to writing conditional feedback loops with photoresistors, temperature monitors, and servo motors. Includes a comprehensive 15-project digital workspace.',
    learningOutcome: 'Wire solderless breadboard circuits and code microcontrollers in Arduino IDE (C++).',
    objectives: [
      'Master digital input/output (GPIO) operations.',
      'Read analog sensor data and write output scripts.',
      'Diagnose wiring errors using serial monitor diagnostics.'
    ],
    ageGroup: 'Grade 7 to 12 (Ages 12-18)',
    components: ['Arduino Uno R3 Compatible Board', 'Solderless Breadboard & Jumper Wires', 'Ultrasonic Ranging Sensor', '1602 LCD Display Node', '9V Battery Connection & USB Lead'],
    image: 'https://images.unsplash.com/photo-1553406830-ef2513450d76?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'robot-line-2',
    name: 'Autonomous Line Follower Robot',
    category: 'robotics',
    description: 'Construct a smart rolling vehicle that detects and navigates along black vector tracks.',
    longDescription: 'An iconic robotics project. Students assemble a dual-motor wheeled chassis, mount infrared reflection arrays to the undercarriage, and write differential drive algorithms. This kit bridges physics (IR light spectrum) and computer science (PID control loops).',
    learningOutcome: 'Configure infrared logic gates to control differential motors for autonomous driving.',
    objectives: [
      'Interpret raw IR emitter/receiver sensor readings.',
      'Program motor driver chips (L298N) for forward, reverse, and turn cycles.',
      'Debug proportional feedback coefficients for smooth tracking.'
    ],
    ageGroup: 'Grade 8 to 12 (Ages 13-18)',
    components: ['2WD Acrylic Smart Car Chassis', 'Dual-Sensor IR Line Tracking Node', 'L298N H-Bridge Motor Driver', '130 Geared Smart Motors', 'Custom Black Felt Course Track'],
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'robot-sensor-3',
    name: 'Smart Sonar Obstacle Avoider',
    category: 'robotics',
    description: 'Build a radar-scanning robot that maps surrounding environments and avoids walls.',
    longDescription: 'Assemble a triple-wheeled robot featuring a scanning ultrasonic module. The robot scans 180 degrees using a mini servo motor, plots obstacles in real time, and makes decisions on the safest path of motion. Features a premium lightweight carbon-fiber plate structure.',
    learningOutcome: 'Incorporate acoustic echo distance calculations into real-time robotics steering decisions.',
    objectives: [
      'Translate sound wave reflection periods into centimeter units.',
      'Code a sweeping servo loop to map spatial gaps.',
      'Incorporate obstacle avoidance override functions.'
    ],
    ageGroup: 'Grade 6 to 12 (Ages 11-18)',
    components: ['Mini Ultrasonic Scanner Module', 'SG90 180-Degree Steering Servo', 'Smart Chassis Expansion Plate', '4x AA Battery Enclosure', 'Microcontroller Code Libraries'],
    image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd05a?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'robot-iot-4',
    name: 'IoT Home Cloud Learning Kit',
    category: 'robotics',
    description: 'Link physical smart-home nodes to live cloud dashboards via Wi-Fi microchips.',
    longDescription: 'Step into the future of connected hardware. This kit includes a NodeMCU ESP8266 controller, a temperature/humidity sensor, a gas alarm, and relay modules. Students learn to push real-time ambient data to dashboards and trigger physical outputs from their smartphones.',
    learningOutcome: 'Establish TCP/IP Wi-Fi handshakes and publish sensor topics to cloud telemetry graphs.',
    objectives: [
      'Understand Wi-Fi protocol handshakes and network security configs.',
      'Learn how API keys are integrated with IoT telemetry servers.',
      'Control physical devices remotely via relays and cloud dashboard buttons.'
    ],
    ageGroup: 'Grade 8 to 12 (Ages 13-18)',
    components: ['ESP8266 NodeMCU Wi-Fi Board', 'DHT11 Temp & Humidity Sensor Module', 'Piezo Gas Sensor Node', '5V Low-Trigger Relay Switch', 'IoT Setup Reference Chart'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80'
  }
];
export default productsData;
