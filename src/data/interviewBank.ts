/**
 * AI Interview Simulator Question Bank & Evaluation Rubrics
 * Provides authentic, multi-sector interview questions, expected keywords,
 * scoring criteria, and exemplar answers for all target careers across 19 sectors.
 */

export interface InterviewQuestion {
  id: string;
  careerId: string;
  round: 'Technical Fundamentals' | 'Practical Scenario' | 'System Architecture' | 'Safety & Leadership';
  question: string;
  contextOrScenario: string;
  expectedKeywords: string[];
  rubricCriteria: {
    technicalAccuracy: string;
    problemSolving: string;
    communication: string;
  };
  exemplarAnswer: string;
  difficulty: 'Intermediate' | 'Advanced';
}

export interface AnswerFeedback {
  score: number; // 0 - 100
  technicalAccuracy: number; // 0 - 100
  clarityAndStructure: number; // 0 - 100
  domainRelevance: number; // 0 - 100
  strengths: string[];
  areasToImprove: string[];
  missingKeywords: string[];
  exemplarInsight: string;
}

export const INTERVIEW_QUESTIONS_BY_CAREER: Record<string, InterviewQuestion[]> = {
  // 1. Automotive & EV
  'ev-battery-engineer': [
    {
      id: 'int-ev-1',
      careerId: 'ev-battery-engineer',
      round: 'Technical Fundamentals',
      question: 'How do you formulate and implement an Extended Kalman Filter (EKF) for State-of-Charge (SOC) estimation in Li-ion cells, and how do you handle hysteresis at mid-range voltages?',
      contextOrScenario: 'A 400V battery pack suffers from SOC drift during city stop-and-go driving with regenerative braking pulses.',
      expectedKeywords: ['Kalman Filter', 'Coulomb Counting', 'Open Circuit Voltage', 'Hysteresis', 'State of Charge', 'Covariance Matrix', 'LFP Curve'],
      rubricCriteria: {
        technicalAccuracy: 'Explains combination of Coulomb counting and OCV observation matrix with noise covariance tuning.',
        problemSolving: 'Addresses flat voltage plateau (especially in LFP) and hysteresis loop correction.',
        communication: 'Clear, structured explanation of mathematical model vs physical behavior.',
      },
      exemplarAnswer: 'I model the cell with an equivalent circuit model (Thevenin RC network). The state vector includes SOC and polarization voltages. We use Coulomb counting for the time-update prediction step and correct it during measurement update using the Open Circuit Voltage (OCV) curve. For flat OCV regions like in LFP chemistry, we integrate an open-circuit hysteresis state variable to track whether the cell recently experienced charge or discharge pulses, dynamically adjusting measurement covariance R to prevent noisy corrections.',
      difficulty: 'Advanced',
    },
    {
      id: 'int-ev-2',
      careerId: 'ev-battery-engineer',
      round: 'Practical Scenario',
      question: 'During 150kW DC fast charging, thermistors in cell block #3 indicate a rapid 4.5°C/min temperature rise while cell voltages begin diverging by 45mV. What is your diagnostic sequence and emergency response?',
      contextOrScenario: 'Thermal runaway prevention under peak charging current in ambient 38°C climate.',
      expectedKeywords: ['Thermal Runaway', 'Contact Resistance', 'Derating', 'Cell Balancing', 'Internal Short', 'Contactor Open', 'ISO 26262'],
      rubricCriteria: {
        technicalAccuracy: 'Identifies potential internal micro-short or coolant channel blockage and commands gradual derating followed by contactor isolation if thresholds breached.',
        problemSolving: 'Sequences diagnostics from CAN telemetry verification to physical inspection.',
        communication: 'Decisive emergency safety protocol.',
      },
      exemplarAnswer: 'My immediate action is to command an aggressive charge-current derate to 0.2C via the CAN communication link with the EVSE. If dT/dt exceeds 2°C/min after 30 seconds or cell delta-V exceeds 50mV, the BMS must trigger an immediate emergency shutdown by opening the main DC contactors. Next, I inspect CAN logs for busbar contact resistance spikes versus internal dendritic shorting, isolating block #3 before any thermal propagation event can begin.',
      difficulty: 'Advanced',
    },
    {
      id: 'int-ev-3',
      careerId: 'ev-battery-engineer',
      round: 'System Architecture',
      question: 'Compare active inductive cell balancing versus passive resistor shunt balancing for a commercial passenger EV. How do you defend the bill-of-materials trade-off?',
      contextOrScenario: 'Packaging and cost constraints for a 60 kWh battery pack targeting a 10-year warranty.',
      expectedKeywords: ['Active Balancing', 'Passive Shunt', 'Thermal Dissipation', 'DC-DC Flyback', 'BOM Cost', 'Efficiency', 'Packaging'],
      rubricCriteria: {
        technicalAccuracy: 'Weighs cost and component count of DC-DC flyback/switched capacitor vs heat dissipation and energy loss of passive bleed resistors.',
        problemSolving: 'Proposes hybrid or passive approach during top-charging with adequate thermal design.',
        communication: 'Clear engineering-economic trade-off justification.',
      },
      exemplarAnswer: 'Passive balancing uses bleed resistors to dissipate excess energy as heat during top-of-charge. While active balancing shuttles charge between cells via bidirectional flyback converters with >85% efficiency, it adds 3x component count, board real-estate, and BOM cost. For passenger EVs with high-quality automated cell binning (capacity delta < 1%), passive balancing at 50-100mA top-end bleed combined with robust thermal cold-plates provides the most reliable, cost-effective architecture.',
      difficulty: 'Intermediate',
    },
  ],

  // 2. Banking & Finance
  'credit-risk-analyst': [
    {
      id: 'int-fin-1',
      careerId: 'credit-risk-analyst',
      round: 'Technical Fundamentals',
      question: 'Explain how you calculate Probability of Default (PD) and Loss Given Default (LGD) under the Basel III Advanced Internal Ratings-Based (A-IRB) framework.',
      contextOrScenario: 'Evaluating an institutional loan portfolio of $250M across mid-market manufacturing enterprises.',
      expectedKeywords: ['Probability of Default', 'Loss Given Default', 'Exposure at Default', 'Basel III', 'Expected Loss', 'Logistic Regression', 'Collateral Haircut'],
      rubricCriteria: {
        technicalAccuracy: 'Defines Expected Loss = PD × LGD × EAD, explaining logistic scorecard calibration and downturn LGD haircuts.',
        problemSolving: 'Addresses economic cycle adjustment (Through-The-Cycle vs Point-In-Time).',
        communication: 'Precise financial vocabulary and regulatory rigor.',
      },
      exemplarAnswer: 'Expected Loss is calculated as PD × LGD × EAD. PD is estimated using logistic regression calibrated on historical default cycles, mapped to internal rating grades with a central tendency adjustment. LGD measures economic loss net of recoveries and discounting. Under Basel III A-IRB, we must use Downturn LGD, which applies stressed haircuts to collateral valuations and factors in liquidation delays under adverse economic conditions.',
      difficulty: 'Advanced',
    },
    {
      id: 'int-fin-2',
      careerId: 'credit-risk-analyst',
      round: 'Practical Scenario',
      question: 'A mid-corporate borrower with a BBB rating requests a $15M credit facility extension. Their Debt Service Coverage Ratio (DSCR) has slipped from 1.6x to 1.15x due to supply chain inflation. How do you structure your risk underwriting recommendation?',
      contextOrScenario: 'Balancing client relationship preservation with prudential credit policy adherence.',
      expectedKeywords: ['DSCR', 'Working Capital', 'Covenants', 'Collateral Margin', 'Cash Flow Sensitivity', 'Personal Guarantee', 'Debt Restructuring'],
      rubricCriteria: {
        technicalAccuracy: 'Identifies DSCR 1.15x as bordering on covenant breach (typically minimum 1.25x required).',
        problemSolving: 'Structures protective mitigants like enhanced security, personal guarantees, and cash sweep covenants.',
        communication: 'Balanced underwriting memorandum prose.',
      },
      exemplarAnswer: 'A DSCR of 1.15x provides minimal safety margin for interest rate hikes. Rather than outright rejection, I would structure conditional sanction terms: require a debt-service reserve account (DSRA) holding 3 months of principal and interest, increase collateral asset coverage from 1.25x to 1.5x, insert financial covenants mandating DSCR restoration to 1.3x within 12 months, and implement a quarterly cash-flow sweep to accelerate amortization.',
      difficulty: 'Intermediate',
    },
  ],

  // 3. Aerospace & Defence
  'avionics-systems-specialist': [
    {
      id: 'int-aero-1',
      careerId: 'avionics-systems-specialist',
      round: 'Technical Fundamentals',
      question: 'How do you guarantee deterministic execution for hard real-time tasks in a flight control computer running FreeRTOS, and how do you protect against priority inversion?',
      contextOrScenario: 'Fly-by-wire inner loop attitude stabilization running at 200 Hz on dual ARM Cortex-R5 cores.',
      expectedKeywords: ['FreeRTOS', 'Priority Inversion', 'Priority Inheritance', 'Rate Monotonic Scheduling', 'Deterministic', 'Jitter', 'Deadlock'],
      rubricCriteria: {
        technicalAccuracy: 'Explains Rate Monotonic Scheduling (RMS), fixed-priority preemptive scheduling, and priority inheritance mutexes.',
        problemSolving: 'Demonstrates worst-case execution time (WCET) bounding to prevent missed deadlines.',
        communication: 'Clear safety-critical software engineering explanation.',
      },
      exemplarAnswer: 'To guarantee deterministic flight control execution at 200 Hz (5ms period), the attitude control task is assigned the highest static priority under Rate Monotonic Scheduling. All interrupts execute with bounded ISR duration. To prevent priority inversion when a low-priority telemetry logging task shares a bus resource with the attitude controller, we enforce Priority Inheritance Mutexes, temporarily boosting the low-priority task so it releases the lock before flight deadlines expire.',
      difficulty: 'Advanced',
    },
  ],

  // 4. Healthcare
  'healthcare-operations-analyst': [
    {
      id: 'int-health-1',
      careerId: 'healthcare-operations-analyst',
      round: 'Technical Fundamentals',
      question: 'Using queueing theory and hospital throughput metrics, how do you mitigate Emergency Department boarding caused by in-patient bed allocation bottlenecks?',
      contextOrScenario: 'A 500-bed tertiary hospital experiencing 4-hour ER boarding times due to afternoon discharge delays.',
      expectedKeywords: ['Queueing Theory', 'Average Length of Stay', 'Bed Turnover', 'Discharge Lounge', 'Triage', 'NABH Standards', 'M/M/c Model'],
      rubricCriteria: {
        technicalAccuracy: 'Applies Little’s Law and multi-server queueing principles to stagger patient discharge and admission workflows.',
        problemSolving: 'Implements morning discharge incentives and discharge lounges to decouple bed freeing from transport.',
        communication: 'Data-driven, compassionate operational rationale.',
      },
      exemplarAnswer: 'By Little’s Law (Work-in-Progress = Arrival Rate × Wait Time), ER boarding is driven by delays in bed turnaround rather than ER triage speed. We implement an early morning discharge protocol with pharmacy pre-medication clearance by 10 AM, shifting discharged patients to a comfortable transition lounge. This creates an immediate bed supply buffer for incoming acute patients, dropping peak 2 PM ER boarding by over 35%.',
      difficulty: 'Intermediate',
    },
  ],

  // 5. Precision Agri-Tech
  'precision-agritech-specialist': [
    {
      id: 'int-agri-1',
      careerId: 'precision-agritech-specialist',
      round: 'Technical Fundamentals',
      question: 'How do you process multispectral Sentinel-2 satellite imagery to distinguish between nitrogen nutrient deficiency and moisture deficit stress across field crop plots?',
      contextOrScenario: 'Analyzing 500 hectares of cotton and maize in semi-arid black soil tracts.',
      expectedKeywords: ['NDVI', 'NDRE', 'Sentinel-2', 'Red Edge', 'Moisture Stress', 'Chlorophyll', 'QGIS', 'Reflectance'],
      rubricCriteria: {
        technicalAccuracy: 'Explains Normalized Difference Red Edge (NDRE) for canopy chlorophyll vs NDWI (Normalized Difference Water Index) for leaf water content.',
        problemSolving: 'Cross-references ground capacitive moisture sensors with remote spectral indices.',
        communication: 'Precise agronomic remote sensing terminology.',
      },
      exemplarAnswer: 'While broad NDVI saturates at dense canopies, we use the Red Edge band (B8A and B5) to calculate NDRE, which specifically correlates with canopy chlorophyll and nitrogen content. To isolate water deficit, we simultaneously calculate the Normalized Difference Water Index (NDWI) using SWIR bands. If NDWI drops while NDRE remains stable, the primary limiting factor is irrigation rather than nitrogen leaching, verified against our LoRa capacitive soil moisture telemetry.',
      difficulty: 'Intermediate',
    },
  ],

  // 6. UI/UX Product Designer
  'uiux-product-designer': [
    {
      id: 'int-des-1',
      careerId: 'uiux-product-designer',
      round: 'Technical Fundamentals',
      question: 'How do you structure an enterprise atomic design system token architecture in Figma to support multi-brand theming and strict WCAG 2.1 AA accessibility standards?',
      contextOrScenario: 'Refactoring a complex financial dashboard interface used in both light and dark operational settings.',
      expectedKeywords: ['Design Tokens', 'Figma Variables', 'WCAG AA', 'Contrast Ratio', 'Semantic Tokens', 'Component Variants', 'Information Architecture'],
      rubricCriteria: {
        technicalAccuracy: 'Separates global primitive tokens (e.g. blue-500) from semantic tokens (e.g. surface-interactive-primary) and dark/light mode modes.',
        problemSolving: 'Ensures minimum 4.5:1 text contrast and 3:1 graphical element contrast across all themes.',
        communication: 'High-craft design language with spatial math rationale.',
      },
      exemplarAnswer: 'I organize tokens into a three-tier hierarchy: Primitive Tokens (raw values like neutral-900), Semantic Tokens (purpose-driven like surface-card, text-subdued), and Component Tokens. Using Figma Variables with Mode collections, swapping between light and dark themes recalculates colors automatically. For WCAG 2.1 AA compliance, all semantic text tokens enforce a minimum 4.5:1 contrast against their assigned surface backgrounds, audited using automated color contrast plugins.',
      difficulty: 'Intermediate',
    },
  ],
};

/**
 * Fallback questions if a career doesn't have custom ones
 */
export const DEFAULT_CAREER_QUESTIONS: InterviewQuestion[] = [
  {
    id: 'int-def-1',
    careerId: 'default',
    round: 'Technical Fundamentals',
    question: 'What are the foundational technical principles, industry standards, and analytical tools you rely on to solve complex challenges in your domain?',
    contextOrScenario: 'Assessing core domain depth, methodology, and precision.',
    expectedKeywords: ['Standards', 'Methodology', 'Analytical Modeling', 'Best Practices', 'Quality Assurance', 'Benchmarking'],
    rubricCriteria: {
      technicalAccuracy: 'Demonstrates deep familiarity with underlying physics, math, or industry regulatory frameworks.',
      problemSolving: 'Presents structured first-principles thinking.',
      communication: 'Professional, articulate technical prose.',
    },
    exemplarAnswer: 'In my field, I ground technical execution in verified industry standards and first-principles modeling. I start by decomposing constraints, selecting appropriate software modeling tools, validating empirical boundary conditions against published benchmarks, and maintaining rigorous documentation to ensure end-to-end reliability and compliance.',
    difficulty: 'Intermediate',
  },
  {
    id: 'int-def-2',
    careerId: 'default',
    round: 'Practical Scenario',
    question: 'Describe an instance where a technical project suffered unexpected data anomalies, system bottlenecks, or constraint breaches. How did you diagnose the root cause and execute corrective action?',
    contextOrScenario: 'Evaluating diagnostic resilience, root cause analysis, and crisis management.',
    expectedKeywords: ['Root Cause Analysis', 'Troubleshooting', 'Hypothesis Testing', 'Corrective Action', 'Verification', 'Optimization'],
    rubricCriteria: {
      technicalAccuracy: 'Systematic troubleshooting methodology.',
      problemSolving: 'Data-driven decision making under pressure.',
      communication: 'Structured STAR format (Situation, Task, Action, Result).',
    },
    exemplarAnswer: 'During a recent capstone evaluation, observed telemetry deviated by 20% from modeled expectations. Rather than adjusting parameters arbitrarily, I isolated individual subsystems, formulated testable hypotheses, collected clean sensor traces, and identified an uncalibrated reference baseline. Correcting the sensor offset brought error margins back below 2%, delivering a verified deliverable on schedule.',
    difficulty: 'Intermediate',
  },
];

/**
 * Evaluates candidate text response against expected rubric
 */
export function evaluateInterviewResponse(
  question: InterviewQuestion,
  userAnswer: string
): AnswerFeedback {
  const answer = userAnswer.trim().toLowerCase();
  const wordCount = answer.split(/\s+/).filter(Boolean).length;

  if (wordCount < 10) {
    return {
      score: 35,
      technicalAccuracy: 30,
      clarityAndStructure: 40,
      domainRelevance: 35,
      strengths: ['Candidate provided an initial response.'],
      areasToImprove: ['Response is too brief. Provide a structured explanation detailing methodology, technical equations, or real-world parameters.'],
      missingKeywords: question.expectedKeywords.slice(0, 4),
      exemplarInsight: question.exemplarAnswer,
    };
  }

  // Count matching keywords
  const matchedKeywords: string[] = [];
  const missingKeywords: string[] = [];

  question.expectedKeywords.forEach((kw) => {
    const kwLower = kw.toLowerCase();
    if (answer.includes(kwLower) || kwLower.split(' ').some((part) => part.length > 4 && answer.includes(part))) {
      matchedKeywords.push(kw);
    } else {
      missingKeywords.push(kw);
    }
  });

  const keywordHitRatio = question.expectedKeywords.length > 0
    ? matchedKeywords.length / question.expectedKeywords.length
    : 0.6;

  // Length & structure bonus
  let lengthBonus = 0;
  if (wordCount >= 60 && wordCount <= 220) lengthBonus = 25;
  else if (wordCount > 30) lengthBonus = 15;
  else lengthBonus = 5;

  const technicalAccuracy = Math.min(96, Math.max(40, Math.round(keywordHitRatio * 65 + lengthBonus + 10)));
  const clarityAndStructure = Math.min(95, Math.max(45, Math.round(lengthBonus * 2.2 + 40)));
  const domainRelevance = Math.min(98, Math.max(40, Math.round(keywordHitRatio * 70 + 25)));

  const score = Math.round(technicalAccuracy * 0.45 + clarityAndStructure * 0.25 + domainRelevance * 0.3);

  const strengths: string[] = [];
  const areasToImprove: string[] = [];

  if (matchedKeywords.length >= 3) {
    strengths.push(`Strong domain vocabulary incorporating ${matchedKeywords.slice(0, 3).join(', ')}.`);
  } else if (matchedKeywords.length >= 1) {
    strengths.push(`Referenced core industry concept (${matchedKeywords[0]}).`);
  } else {
    strengths.push('Demonstrated conversational willingness and relevant perspective.');
  }

  if (wordCount >= 50) {
    strengths.push('Good narrative depth with thorough reasoning and procedural progression.');
  }

  if (missingKeywords.length > 0) {
    areasToImprove.push(`Incorporate key industry standards and terms: ${missingKeywords.slice(0, 3).join(', ')}.`);
  }
  if (wordCount < 45) {
    areasToImprove.push('Elaborate with concrete numerical parameters, specific toolchains, or trade-off trade-offs.');
  }

  return {
    score,
    technicalAccuracy,
    clarityAndStructure,
    domainRelevance,
    strengths,
    areasToImprove,
    missingKeywords,
    exemplarInsight: question.exemplarAnswer,
  };
}
