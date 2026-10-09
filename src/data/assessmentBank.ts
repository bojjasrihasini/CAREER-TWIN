/**
 * Aptitude Question Bank & RIASEC Personality Assessment Items
 */

export interface AptitudeQuestion {
  id: string;
  category: 'quantitative' | 'logical' | 'verbal' | 'dataInterpretation' | 'problemSolving' | 'spatial';
  categoryLabel: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const APTITUDE_QUESTIONS: AptitudeQuestion[] = [
  // Quantitative Aptitude
  {
    id: 'apt-quant-1',
    category: 'quantitative',
    categoryLabel: 'Quantitative Aptitude',
    prompt: 'A solar inverter operates with 96% efficiency. If the solar PV array generates 15 kW of DC power, how much AC power does the inverter deliver to the grid?',
    options: ['14.4 kW', '14.0 kW', '14.8 kW', '13.9 kW'],
    correctIndex: 0,
    explanation: 'AC Power = DC Power × Efficiency = 15 kW × 0.96 = 14.4 kW.',
  },
  {
    id: 'apt-quant-2',
    category: 'quantitative',
    categoryLabel: 'Quantitative Aptitude',
    prompt: 'A commercial bank issues an institutional loan of $500,000 at 8% annual compound interest for 2 years. What is the total interest accrued at maturity?',
    options: ['$80,000', '$83,200', '$85,000', '$92,400'],
    correctIndex: 1,
    explanation: 'Amount = $500,000 × (1 + 0.08)^2 = $500,000 × 1.1664 = $583,200. Total interest = $583,200 - $500,000 = $83,200.',
  },

  // Logical Reasoning
  {
    id: 'apt-logic-1',
    category: 'logical',
    categoryLabel: 'Logical Reasoning',
    prompt: 'In a manufacturing facility: All automated robotic cells are power-monitored. Some power-monitored units are connected to backup generators. Which conclusion logically follows?',
    options: [
      'All automated robotic cells are connected to backup generators.',
      'Some power-monitored units may be automated robotic cells.',
      'No automated robotic cells are connected to backup generators.',
      'All backup generators power automated robotic cells.',
    ],
    correctIndex: 1,
    explanation: 'Because all robotic cells are power-monitored, robotic cells are a subset of power-monitored units. Therefore, some power-monitored units are automated robotic cells.',
  },
  {
    id: 'apt-logic-2',
    category: 'logical',
    categoryLabel: 'Logical Reasoning',
    prompt: 'A flight computer logs an anomaly if Temperature > 75°C OR (Voltage < 11.2V AND Altitude > 15,000m). Under which condition is NO anomaly logged?',
    options: [
      'Temp = 78°C, Voltage = 12.0V, Alt = 10,000m',
      'Temp = 72°C, Voltage = 11.0V, Alt = 18,000m',
      'Temp = 70°C, Voltage = 11.0V, Alt = 12,000m',
      'Temp = 80°C, Voltage = 11.5V, Alt = 16,000m',
    ],
    correctIndex: 2,
    explanation: 'At Temp 70°C (<75°C) and Voltage 11.0V with Altitude 12,000m (<15,000m), neither condition triggers.',
  },

  // Verbal Reasoning
  {
    id: 'apt-verbal-1',
    category: 'verbal',
    categoryLabel: 'Verbal Reasoning',
    prompt: 'Choose the most precise term to complete the sentence: "To prevent thermal runaway in high-density EV battery packs, engineers must design ________ cooling architectures that dissipate heat uniformly."',
    options: ['nominal', 'redundant and robust', 'intermittent', 'superficial'],
    correctIndex: 1,
    explanation: '"Redundant and robust" denotes engineered fail-safe systems capable of ensuring functional safety.',
  },
  {
    id: 'apt-verbal-2',
    category: 'verbal',
    categoryLabel: 'Verbal Reasoning',
    prompt: 'Identify the assumption underlying the statement: "The district municipal corporation decided to automate citizen grievance tracking to increase public trust in local governance."',
    options: [
      'Citizen grievances were previously fabricated.',
      'Transparency and timely grievance resolution correlate positively with citizen trust.',
      'Manual municipal workers will all be dismissed immediately.',
      'Software automation eliminates all civic problems in cities.',
    ],
    correctIndex: 1,
    explanation: 'The policy decision assumes that visible tracking and timely resolution build institutional trust.',
  },

  // Data Interpretation
  {
    id: 'apt-di-1',
    category: 'dataInterpretation',
    categoryLabel: 'Data Interpretation',
    prompt: 'A hospital ward recorded the following monthly ER wait times: Jan: 48 min, Feb: 42 min, Mar: 36 min, Apr: 30 min. If the linear reduction trend continues, what is the expected wait time in June?',
    options: ['24 min', '18 min', '15 min', '21 min'],
    correctIndex: 1,
    explanation: 'The wait time drops by 6 minutes each month. May: 30 - 6 = 24 min; June: 24 - 6 = 18 min.',
  },
  {
    id: 'apt-di-2',
    category: 'dataInterpretation',
    categoryLabel: 'Data Interpretation',
    prompt: 'A supply chain network ships 4,000 units with an On-Time In-Full (OTIF) rate of 92.5%. How many shipments suffered delays or inventory shortfalls?',
    options: ['300 units', '320 units', '280 units', '340 units'],
    correctIndex: 0,
    explanation: 'Defect rate = 100% - 92.5% = 7.5%. 4,000 × 0.075 = 300 units.',
  },

  // Problem Solving
  {
    id: 'apt-ps-1',
    category: 'problemSolving',
    categoryLabel: 'Problem Solving',
    prompt: 'A precision agriculture farm can irrigate a 60-acre crop field using 4 drip pumps in 15 hours. If 2 additional identical pumps are deployed, how many hours will it take to irrigate the same 60-acre field?',
    options: ['12 hours', '10 hours', '8 hours', '11.5 hours'],
    correctIndex: 1,
    explanation: 'Total pump-hours needed = 4 × 15 = 60 pump-hours. With 6 pumps: 60 / 6 = 10 hours.',
  },
  {
    id: 'apt-ps-2',
    category: 'problemSolving',
    categoryLabel: 'Problem Solving',
    prompt: 'A company inventory strategy recommends ordering 240 units when stock hits 60 units. Daily consumption is 12 units and lead time is 4 days. Will the stock stock out before arrival?',
    options: [
      'Yes, stock-out occurs on day 3.',
      'No, minimum buffer stock of 12 units remains when order arrives.',
      'No, exactly zero stock remains on day 4.',
      'Yes, by 8 units.',
    ],
    correctIndex: 1,
    explanation: 'Lead time consumption = 12 units/day × 4 days = 48 units. Since reorder point is 60 units, buffer remaining = 60 - 48 = 12 units.',
  },

  // Spatial Reasoning
  {
    id: 'apt-spatial-1',
    category: 'spatial',
    categoryLabel: 'Spatial Reasoning',
    prompt: 'In mechanical CAD, an asymmetric bracket is rotated 90° clockwise about the X-axis and then 180° about the Z-axis. Which axis will its primary datum face point toward if it initially pointed along +Y?',
    options: ['+Z', '-Z', '+X', '-Y'],
    correctIndex: 0,
    explanation: 'Rotating +Y 90° clockwise around X brings the face to +Z. Rotating 180° around the Z-axis maintains the +Z orientation while inverting X and Y planar axes.',
  },
  {
    id: 'apt-spatial-2',
    category: 'spatial',
    categoryLabel: 'Spatial Reasoning',
    prompt: 'A UI designer wants to optimize eye-scanning on a dense dashboard. Following the natural Western reading pattern, in which quadrant should the primary actionable status indicator sit?',
    options: ['Bottom-Right', 'Top-Left', 'Bottom-Left', 'Center-Right'],
    correctIndex: 1,
    explanation: 'Top-left is the primary anchor of the standard F-pattern and Z-pattern visual scan path in digital dashboards.',
  },
];

export interface PersonalityQuestion {
  id: string;
  dimension: 'realistic' | 'investigative' | 'artistic' | 'social' | 'enterprising' | 'conventional';
  dimensionLabel: string;
  statement: string;
}

export const PERSONALITY_QUESTIONS: PersonalityQuestion[] = [
  // Realistic (Doers / Hands-on / Field / Hardware)
  {
    id: 'pers-r-1',
    dimension: 'realistic',
    dimensionLabel: 'Realistic (Practical / Hands-on / Engineering)',
    statement: 'I enjoy assembling physical mechanisms, working with electrical circuits, or operating field machinery.',
  },
  {
    id: 'pers-r-2',
    dimension: 'realistic',
    dimensionLabel: 'Realistic (Practical / Hands-on / Engineering)',
    statement: 'I prefer concrete, tangible problems with physical outcomes over purely abstract discussions.',
  },

  // Investigative (Thinkers / Analytical / Research)
  {
    id: 'pers-i-1',
    dimension: 'investigative',
    dimensionLabel: 'Investigative (Analytical / Scientific / Research)',
    statement: 'I love analyzing scientific theories, dissecting data anomalies, and understanding how complex systems function.',
  },
  {
    id: 'pers-i-2',
    dimension: 'investigative',
    dimensionLabel: 'Investigative (Analytical / Scientific / Research)',
    statement: 'I naturally ask "why" and enjoy designing structured experiments or evaluating mathematical models.',
  },

  // Artistic (Creators / Design / Expression)
  {
    id: 'pers-a-1',
    dimension: 'artistic',
    dimensionLabel: 'Artistic (Creative / Visual / Human Expression)',
    statement: 'I am drawn to visual aesthetics, intuitive layouts, creative storytelling, and original sensory design.',
  },
  {
    id: 'pers-a-2',
    dimension: 'artistic',
    dimensionLabel: 'Artistic (Creative / Visual / Human Expression)',
    statement: 'I enjoy reimagining interfaces, illustrations, or concepts to make them more engaging and aesthetically cohesive.',
  },

  // Social (Helpers / Healthcare / Education / Public Service)
  {
    id: 'pers-s-1',
    dimension: 'social',
    dimensionLabel: 'Social (Empathetic / Community / Human Service)',
    statement: 'I get deep fulfillment from helping people directly, improving healthcare access, teaching, or solving community problems.',
  },
  {
    id: 'pers-s-2',
    dimension: 'social',
    dimensionLabel: 'Social (Empathetic / Community / Human Service)',
    statement: 'I communicate with empathy and feel motivated when my daily work directly betters other human lives.',
  },

  // Enterprising (Persuaders / Leadership / Venture / Negotiation)
  {
    id: 'pers-e-1',
    dimension: 'enterprising',
    dimensionLabel: 'Enterprising (Leadership / Influence / Ventures)',
    statement: 'I enjoy pitching ideas, leading team initiatives, negotiating deals, and driving ambitious business objectives.',
  },
  {
    id: 'pers-e-2',
    dimension: 'enterprising',
    dimensionLabel: 'Enterprising (Leadership / Influence / Ventures)',
    statement: 'I am energized by calculated risks, competitive environments, and creating high-growth ventures.',
  },

  // Conventional (Organizers / Finance / Administration / Compliance)
  {
    id: 'pers-c-1',
    dimension: 'conventional',
    dimensionLabel: 'Conventional (Systematic / Governance / Precision)',
    statement: 'I value orderly workflows, precision financial books, strict safety compliance, and structured data standards.',
  },
  {
    id: 'pers-c-2',
    dimension: 'conventional',
    dimensionLabel: 'Conventional (Systematic / Governance / Precision)',
    statement: 'I thrive when maintaining accuracy, regulatory procedures, and verifiable audit records.',
  },
];
