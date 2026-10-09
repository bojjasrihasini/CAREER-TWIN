/**
 * Multi-Sector Job-Role Matching Engine
 * Connects evaluated student readiness with real-world job roles across multiple sectors:
 * Automotive & EV, Banking & Finance, Aerospace & Defence, Healthcare, Agriculture,
 * Public Sector/Govt, Clean Energy, Design, Logistics, Applied Data, etc.
 */

import { JobMatch, StudentProfile, CareerReadinessResult, Career } from '../types';

export const JOB_DATABASE: Omit<JobMatch, 'matchScore' | 'status'>[] = [
  // Automotive & EV
  {
    id: 'job-ev-1',
    title: 'EV Battery Systems Trainee / Engineer',
    organization: 'Tata Motors Electric Mobility / Ather Energy',
    sectorId: 'automotive-ev',
    sectorName: 'Automotive & EV',
    location: 'Bangalore / Pune, India',
    type: 'Full-Time',
    salaryRange: '₹9,50,000 - ₹14,00,000 / yr',
    requiredSkills: ['BMS Algorithms & SOC/SOH', 'Battery Chemistry & Cell Testing', 'MATLAB / Simulink', 'CAN Bus & Automotive Protocols'],
    keyHighlights: 'Hands-on hardware testing of 400V battery packs, thermal simulation, and ISO 26262 compliance.',
  },
  {
    id: 'job-ev-2',
    title: 'Powertrain & Inverter Systems Associate',
    organization: 'Ola Electric / Mahindra EV Division',
    sectorId: 'automotive-ev',
    sectorName: 'Automotive & EV',
    location: 'Chennai, India',
    type: 'Full-Time',
    salaryRange: '₹8,50,000 - ₹12,50,000 / yr',
    requiredSkills: ['Power Electronics & Inverters', 'MATLAB / Simulink', 'Thermal Management & Cooling'],
    keyHighlights: 'Design motor controller circuitry and test regenerative braking dynamometers.',
  },

  // Banking & Finance
  {
    id: 'job-fin-1',
    title: 'Credit Risk & Portfolio Analyst',
    organization: 'HDFC Bank / ICICI Risk Group',
    sectorId: 'banking-finance',
    sectorName: 'Banking & Finance',
    location: 'Mumbai, India',
    type: 'Full-Time',
    salaryRange: '₹10,00,000 - ₹16,00,000 / yr',
    requiredSkills: ['Financial Statement Analysis', 'Credit Risk Modeling & Basel Frameworks', 'Advanced Excel & Financial Modeling'],
    keyHighlights: 'Underwrite corporate loan applications and model default probability matrices under Basel III.',
  },
  {
    id: 'job-fin-2',
    title: 'Probationary Officer (Scale-I Management Trainee)',
    organization: 'State Bank of India (SBI)',
    sectorId: 'banking-finance',
    sectorName: 'Banking & Finance',
    location: 'Pan-India',
    type: 'Govt Service',
    salaryRange: '₹8,80,000 - ₹13,00,000 / yr + Allowances',
    requiredSkills: ['Financial Statement Analysis', 'Commercial Banking Regulations', 'Quantitative & Logical Problem Solving'],
    keyHighlights: 'Branch operations, commercial loan sanctioning, and priority sector credit disbursement.',
  },

  // Aerospace & Defence
  {
    id: 'job-aero-1',
    title: 'Scientist / Engineer ‘SC’ (Avionics & GNC)',
    organization: 'DRDO / ISRO Satellite Centre (URSC)',
    sectorId: 'aerospace-defence',
    sectorName: 'Aerospace & Defence',
    location: 'Bangalore / Hyderabad, India',
    type: 'Govt Service',
    salaryRange: 'Pay Level 10 (₹11,00,000 - ₹15,50,000 CTC)',
    requiredSkills: ['Flight Dynamics & Control Theory', 'Embedded C / C++ for RTOS', 'Inertial Navigation & Sensor Fusion (Kalman Filter)'],
    keyHighlights: 'Develop flight control computers and real-time guidance software for autonomous flight vehicles.',
  },
  {
    id: 'job-aero-2',
    title: 'UAV Autopilot & Flight Systems Engineer',
    organization: 'ideaForge / Newspace Research & Technologies',
    sectorId: 'aerospace-defence',
    sectorName: 'Aerospace & Defence',
    location: 'Bangalore, India',
    type: 'Full-Time',
    salaryRange: '₹9,00,000 - ₹15,00,000 / yr',
    requiredSkills: ['Avionics Protocols (MIL-STD-1553 / ARINC 429)', 'Embedded C / C++ for RTOS', 'Hardware-in-the-Loop (HIL) Testing'],
    keyHighlights: 'Integration of tactical surveillance drones, gimbal payloads, and encrypted telemetry radios.',
  },

  // Healthcare & Clinical Management
  {
    id: 'job-health-1',
    title: 'Hospital Operations & Patient Flow Analyst',
    organization: 'Apollo Hospitals Group / Fortis Healthcare',
    sectorId: 'healthcare',
    sectorName: 'Healthcare & Clinical Management',
    location: 'Delhi / Ahmedabad, India',
    type: 'Full-Time',
    salaryRange: '₹7,50,000 - ₹12,00,000 / yr',
    requiredSkills: ['Healthcare Operations & Patient Flow', 'Health Informatics & EHR Systems', 'Healthcare Quality Standards (NABH/JCI)'],
    keyHighlights: 'Optimize OT utilization, emergency admission triage, and patient bed turnaround times.',
  },
  {
    id: 'job-health-2',
    title: 'Public Health Epidemiological Associate',
    organization: 'Public Health Foundation of India (PHFI) / WHO Collaborating Centre',
    sectorId: 'healthcare',
    sectorName: 'Healthcare & Clinical Management',
    location: 'New Delhi, India',
    type: 'Research Fellowship',
    salaryRange: '₹8,00,000 - ₹11,50,000 / yr',
    requiredSkills: ['Biostatistics & Epidemiological Methods', 'Clinical Data Analytics & BI (SQL/Tableau)', 'Clinical Empathy & Physician Collaboration'],
    keyHighlights: 'Evaluate maternal and child health immunization coverage and district clinical indicators.',
  },

  // Agriculture & Environment
  {
    id: 'job-agri-1',
    title: 'Precision Agri-Tech & Remote Sensing Specialist',
    organization: 'DeHaat / Cropin Technologies',
    sectorId: 'agri-environment',
    sectorName: 'Agriculture & Environmental Science',
    location: 'Hyderabad / Gurgaon, India',
    type: 'Full-Time',
    salaryRange: '₹7,50,000 - ₹13,00,000 / yr',
    requiredSkills: ['Agronomy Fundamentals & Crop Physiology', 'Remote Sensing & GIS (QGIS / ArcGIS)', 'Soil Chemistry & Nutrient Management'],
    keyHighlights: 'Process Sentinel satellite NDVI layers to deliver AI-driven variable fertilization advisories.',
  },

  // Government & Public Sector
  {
    id: 'job-gov-1',
    title: 'Assistant Section Officer / Administrative Officer',
    organization: 'Staff Selection Commission (SSC CGL) / Central Secretariat Service',
    sectorId: 'govt-public',
    sectorName: 'Government & Public Sector',
    location: 'New Delhi, India',
    type: 'Govt Service',
    salaryRange: 'Pay Level 7 (₹8,50,000 - ₹11,00,000 CTC)',
    requiredSkills: ['Public Administration & Governance Principles', 'Constitutional Law & Regulatory Frameworks', 'Public Communication & Report Drafting'],
    keyHighlights: 'Policy implementation, inter-ministerial file coordination, and public scheme administration.',
  },

  // Energy & Renewable Systems
  {
    id: 'job-solar-1',
    title: 'Solar PV Plant & Substation Design Engineer',
    organization: 'Adani Green Energy / ReNew Power',
    sectorId: 'energy-renewable',
    sectorName: 'Energy & Renewable Systems',
    location: 'Ahmedabad / Kochi / Bangalore',
    type: 'Full-Time',
    salaryRange: '₹8,50,000 - ₹14,00,000 / yr',
    requiredSkills: ['PVsyst & Solar Array Modeling', 'High Voltage Power Systems & Substation Design', 'Electrical CAD & Single Line Diagrams (SLD)'],
    keyHighlights: 'Perform 100MW+ solar farm design, string layout, and 220kV grid substation synchronization.',
  },

  // Design & Creative
  {
    id: 'job-des-1',
    title: 'Product UI/UX Designer (Design Systems)',
    organization: 'CRED / Swiggy Design Studio',
    sectorId: 'design-creative',
    sectorName: 'Design & Creative',
    location: 'Bangalore, India (Hybrid)',
    type: 'Full-Time',
    salaryRange: '₹12,00,000 - ₹20,00,000 / yr',
    requiredSkills: ['Figma & Design Systems Architecture', 'Visual Design, Typography & Spacing', 'Prototyping & Micro-Interactions'],
    keyHighlights: 'Scale design tokens, build accessible cross-platform component libraries, and craft delight micro-interactions.',
  },

  // Logistics & Supply Chain
  {
    id: 'job-scm-1',
    title: 'Supply Chain Operations & Inventory Analyst',
    organization: 'Amazon Operations / Delhivery Express',
    sectorId: 'logistics-supply',
    sectorName: 'Logistics & Supply Chain',
    location: 'Nagpur / Gurgaon, India',
    type: 'Full-Time',
    salaryRange: '₹9,00,000 - ₹15,00,000 / yr',
    requiredSkills: ['Inventory Planning & Forecasting (EOQ/Safety Stock)', 'ERP & Warehouse Systems (SAP / Oracle WMS)', 'Supply Chain Analytics (SQL / Power BI)'],
    keyHighlights: 'Model regional safety stocks, optimize fulfillment center picking routes, and track supplier OTIF SLAs.',
  },

  // IT & Software
  {
    id: 'job-data-1',
    title: 'Applied Data Analyst & BI Specialist',
    organization: 'Flipkart / Zepto Analytics',
    sectorId: 'it-software',
    sectorName: 'IT & Software',
    location: 'Bangalore, India',
    type: 'Full-Time',
    salaryRange: '₹9,00,000 - ₹15,00,000 / yr',
    requiredSkills: ['Advanced SQL & Data Modeling', 'Business Intelligence (Power BI / Tableau)', 'Python for Data Analysis (Pandas / Seaborn)'],
    keyHighlights: 'Extract insights from clickstream warehouses and build executive revenue and cohort retention dashboards.',
  },
];

export function matchJobsForStudent(
  student: StudentProfile,
  readiness: CareerReadinessResult,
  targetCareer: Career
): JobMatch[] {
  return JOB_DATABASE.map((job) => {
    // Calculate skill overlap percentage
    let skillOverlapCount = 0;
    job.requiredSkills.forEach((reqSkill) => {
      const found = student.skills.find(
        (s) =>
          s.name.toLowerCase().includes(reqSkill.toLowerCase()) ||
          reqSkill.toLowerCase().includes(s.name.toLowerCase())
      );
      if (found && found.level >= 50) {
        skillOverlapCount += 1;
      }
    });

    const skillFitRatio = job.requiredSkills.length > 0 ? skillOverlapCount / job.requiredSkills.length : 0.5;

    // Check sector relevance
    const isTargetSector = job.sectorId === targetCareer.sectorId;
    const sectorBonus = isTargetSector ? 15 : 0;

    // Match Score
    const matchScore = Math.min(
      98,
      Math.max(
        35,
        Math.round(readiness.totalScore * 0.55 + skillFitRatio * 35 + sectorBonus)
      )
    );

    // Job Status
    let status: 'CAREER READY' | 'NEARLY READY' | 'SKILL DEVELOPMENT NEEDED' = 'SKILL DEVELOPMENT NEEDED';
    if (readiness.totalScore >= 75 && matchScore >= 72) {
      status = 'CAREER READY';
    } else if (readiness.totalScore >= 55 && matchScore >= 55) {
      status = 'NEARLY READY';
    } else {
      status = 'SKILL DEVELOPMENT NEEDED';
    }

    return {
      ...job,
      matchScore,
      status,
    };
  }).sort((a, b) => b.matchScore - a.matchScore);
}
