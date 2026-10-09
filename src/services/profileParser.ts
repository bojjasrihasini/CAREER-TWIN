/**
 * Profile Parser Service
 * Intelligent extraction of resume documents and LinkedIn profile exports
 * to pre-fill the Student Profile across multi-sector domains:
 * EV/Automotive, Banking/Finance, Healthcare, Aerospace, Agri-Tech, Design, Supply Chain, and Software.
 */

import { StudentProfile, StudentSkill, StudentProject, StudentCertification } from '../types';
import { CAREERS, SECTORS } from '../data/sectorsAndCareers';

export interface ParsedProfileResult {
  sourceType: 'resume_upload' | 'resume_text' | 'linkedin_url' | 'linkedin_text' | 'sample_preset';
  sourceName?: string;
  extractedProfile: StudentProfile;
  stats: {
    personalInfoFound: boolean;
    educationFound: boolean;
    skillsCount: number;
    projectsCount: number;
    certificationsCount: number;
    achievementsCount: number;
  };
  detectedTargetCareerId: string;
  detectedSectorName: string;
}

// Multi-sector skill dictionary with default category and baseline proficiency
const SKILL_TAXONOMY: { name: string; category: 'Technical' | 'Domain' | 'Analytical' | 'Soft'; defaultLevel: number; careerId: string }[] = [
  // Automotive & EV
  { name: 'Battery Chemistry & Cell Testing', category: 'Domain', defaultLevel: 75, careerId: 'ev-battery-engineer' },
  { name: 'BMS Algorithms & SOC/SOH', category: 'Technical', defaultLevel: 72, careerId: 'ev-battery-engineer' },
  { name: 'Power Electronics & Inverters', category: 'Technical', defaultLevel: 70, careerId: 'ev-battery-engineer' },
  { name: 'MATLAB / Simulink', category: 'Analytical', defaultLevel: 78, careerId: 'ev-battery-engineer' },
  { name: 'CAN Bus & Automotive Protocols', category: 'Technical', defaultLevel: 68, careerId: 'ev-battery-engineer' },
  { name: 'Thermal Management & Cooling', category: 'Domain', defaultLevel: 72, careerId: 'ev-battery-engineer' },
  { name: 'Automotive Embedded Systems', category: 'Technical', defaultLevel: 65, careerId: 'ev-battery-engineer' },

  // Banking & Finance
  { name: 'Financial Statement Analysis', category: 'Domain', defaultLevel: 80, careerId: 'credit-risk-analyst' },
  { name: 'Credit Risk Modeling & Basel Frameworks', category: 'Domain', defaultLevel: 74, careerId: 'credit-risk-analyst' },
  { name: 'Advanced Excel & Financial Modeling', category: 'Analytical', defaultLevel: 82, careerId: 'credit-risk-analyst' },
  { name: 'Statistical Analysis & Python/R', category: 'Technical', defaultLevel: 68, careerId: 'credit-risk-analyst' },
  { name: 'Commercial Banking Regulations', category: 'Domain', defaultLevel: 70, careerId: 'credit-risk-analyst' },
  { name: 'Corporate Valuation & DCF', category: 'Analytical', defaultLevel: 75, careerId: 'credit-risk-analyst' },

  // Aerospace & Defence
  { name: 'Flight Dynamics & Control Theory', category: 'Analytical', defaultLevel: 76, careerId: 'avionics-systems-specialist' },
  { name: 'Embedded C / C++ for RTOS', category: 'Technical', defaultLevel: 78, careerId: 'avionics-systems-specialist' },
  { name: 'Avionics Protocols (MIL-STD-1553 / ARINC 429)', category: 'Domain', defaultLevel: 70, careerId: 'avionics-systems-specialist' },
  { name: 'Inertial Navigation & Sensor Fusion (Kalman Filter)', category: 'Analytical', defaultLevel: 72, careerId: 'avionics-systems-specialist' },
  { name: 'Hardware-in-the-Loop (HIL) Testing', category: 'Technical', defaultLevel: 65, careerId: 'avionics-systems-specialist' },
  { name: 'UAV Autopilot & ArduPilot', category: 'Technical', defaultLevel: 74, careerId: 'avionics-systems-specialist' },

  // Healthcare
  { name: 'Healthcare Operations & Patient Flow', category: 'Domain', defaultLevel: 78, careerId: 'healthcare-operations-analyst' },
  { name: 'Health Informatics & EHR Systems', category: 'Domain', defaultLevel: 72, careerId: 'healthcare-operations-analyst' },
  { name: 'Clinical Data Analytics & BI (SQL/Tableau)', category: 'Analytical', defaultLevel: 70, careerId: 'healthcare-operations-analyst' },
  { name: 'Healthcare Quality Standards (NABH/JCI)', category: 'Domain', defaultLevel: 75, careerId: 'healthcare-operations-analyst' },
  { name: 'Biostatistics & Epidemiological Methods', category: 'Analytical', defaultLevel: 68, careerId: 'healthcare-operations-analyst' },

  // Agriculture & Environment
  { name: 'Agronomy Fundamentals & Crop Physiology', category: 'Domain', defaultLevel: 80, careerId: 'precision-agritech-specialist' },
  { name: 'Remote Sensing & GIS (QGIS / ArcGIS)', category: 'Technical', defaultLevel: 75, careerId: 'precision-agritech-specialist' },
  { name: 'IoT Soil & Climate Telemetry', category: 'Technical', defaultLevel: 68, careerId: 'precision-agritech-specialist' },
  { name: 'Soil Chemistry & Nutrient Management', category: 'Domain', defaultLevel: 76, careerId: 'precision-agritech-specialist' },

  // Energy & Renewable
  { name: 'PVsyst & Solar Array Modeling', category: 'Technical', defaultLevel: 78, careerId: 'solar-grid-systems-engineer' },
  { name: 'High Voltage Power Systems & Substation Design', category: 'Domain', defaultLevel: 75, careerId: 'solar-grid-systems-engineer' },
  { name: 'Electrical CAD & Single Line Diagrams (SLD)', category: 'Technical', defaultLevel: 72, careerId: 'solar-grid-systems-engineer' },
  { name: 'Grid Interconnection Regulations (CEA/IEEE 1547)', category: 'Domain', defaultLevel: 68, careerId: 'solar-grid-systems-engineer' },

  // Design & Creative
  { name: 'User Research & Journey Mapping', category: 'Analytical', defaultLevel: 78, careerId: 'uiux-product-designer' },
  { name: 'Figma & Design Systems Architecture', category: 'Technical', defaultLevel: 82, careerId: 'uiux-product-designer' },
  { name: 'Information Architecture & Wireframing', category: 'Domain', defaultLevel: 75, careerId: 'uiux-product-designer' },
  { name: 'Visual Design, Typography & Spacing', category: 'Technical', defaultLevel: 80, careerId: 'uiux-product-designer' },
  { name: 'Prototyping & Micro-Interactions', category: 'Technical', defaultLevel: 74, careerId: 'uiux-product-designer' },

  // Logistics & Supply Chain
  { name: 'Inventory Planning & Forecasting (EOQ/Safety Stock)', category: 'Analytical', defaultLevel: 80, careerId: 'supply-chain-operations-lead' },
  { name: 'ERP & Warehouse Systems (SAP / Oracle WMS)', category: 'Technical', defaultLevel: 74, careerId: 'supply-chain-operations-lead' },
  { name: 'Logistics Network & Freight Optimization', category: 'Domain', defaultLevel: 72, careerId: 'supply-chain-operations-lead' },
  { name: 'Supply Chain Analytics (SQL / Power BI)', category: 'Analytical', defaultLevel: 75, careerId: 'supply-chain-operations-lead' },

  // IT & Software
  { name: 'Advanced SQL & Data Modeling', category: 'Technical', defaultLevel: 82, careerId: 'applied-data-analyst' },
  { name: 'Business Intelligence (Power BI / Tableau)', category: 'Technical', defaultLevel: 78, careerId: 'applied-data-analyst' },
  { name: 'Python for Data Analysis (Pandas / Seaborn)', category: 'Technical', defaultLevel: 80, careerId: 'applied-data-analyst' },
  { name: 'Applied Statistics & Hypothesis Testing', category: 'Analytical', defaultLevel: 72, careerId: 'applied-data-analyst' },

  // Common Soft & Professional Skills
  { name: 'Technical Documentation & Safety Standards', category: 'Soft', defaultLevel: 70, careerId: 'ev-battery-engineer' },
  { name: 'Executive Business Communication', category: 'Soft', defaultLevel: 75, careerId: 'credit-risk-analyst' },
  { name: 'Clinical Empathy & Physician Collaboration', category: 'Soft', defaultLevel: 80, careerId: 'healthcare-operations-analyst' },
  { name: 'Vendor Negotiation & Contract Management', category: 'Soft', defaultLevel: 74, careerId: 'supply-chain-operations-lead' },
  { name: 'Cross-Functional Team Collaboration', category: 'Soft', defaultLevel: 78, careerId: 'applied-data-analyst' },
];

/**
 * Intelligent Text Parser that scans raw resume or LinkedIn content
 * and extracts normalized profile attributes.
 */
export function parseRawResumeOrLinkedInText(
  rawText: string,
  sourceType: ParsedProfileResult['sourceType'],
  sourceName = 'Imported Document'
): ParsedProfileResult {
  const text = rawText.trim();
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);

  // 1. Candidate Name Extraction
  let extractedName = 'Imported Candidate';
  // Common LinkedIn or Resume header patterns
  const nameLineRegex = /^(?:Name\s*[:\-|]|\bI am\b|\bProfile of\b)?\s*([A-Z][a-z]+(?:\s+[A-Z][a-z]+)+)/i;
  for (let i = 0; i < Math.min(8, lines.length); i++) {
    const line = lines[i];
    // Ignore common heading titles like "RESUME", "CURRICULUM VITAE", "LINKEDIN PROFILE"
    if (
      !/resume|curriculum vitae|cv|linkedin|profile|summary|experience|education|contact/i.test(line) &&
      /^[A-Za-z\s.'-]{3,40}$/.test(line) &&
      line.split(' ').length >= 2
    ) {
      extractedName = line.replace(/^(?:Name\s*[:\-|])\s*/i, '').trim();
      break;
    }
    const match = line.match(nameLineRegex);
    if (match && match[1]) {
      extractedName = match[1].trim();
      break;
    }
  }

  // 2. Location & Age Extraction
  let location = 'India';
  const locationMatch = text.match(/(?:Location|Address|Based in|City|Resident of)[:\s]+([^\n,]+(?:,\s*[^\n,]+)?)/i) ||
    text.match(/\b(Bangalore|Bengaluru|Delhi|Mumbai|Pune|Hyderabad|Chennai|Kochi|Ahmedabad|Nagpur|Kolkata|Noida|Gurgaon|Chandigarh|Jaipur)\b/i);
  if (locationMatch) {
    location = locationMatch[1].trim();
  }

  let age = 22;
  const ageMatch = text.match(/(?:Age|DOB|Birth)[:\s]+(\d{2})/i) || text.match(/\b(2[0-9]|19)\s*(?:years old|yrs)\b/i);
  if (ageMatch) {
    age = parseInt(ageMatch[1], 10);
  }

  // 3. Education: Degree, Branch, College, CGPA
  let degree = 'B.Tech';
  const degreeMatch = text.match(/\b(B\.?Tech|B\.?E\.?|B\.?Com|B\.?Sc|B\.?Des|B\.?B\.?A\.?|B\.?A\.?|M\.?Tech|M\.?B\.?A\.?|M\.?Sc|Bachelor of Technology|Bachelor of Engineering|Bachelor of Commerce|Bachelor of Science|Bachelor of Design)\b/i);
  if (degreeMatch) {
    degree = degreeMatch[1].replace(/\./g, '').trim();
    if (degree.toLowerCase().includes('bachelor of technology')) degree = 'B.Tech';
    if (degree.toLowerCase().includes('bachelor of engineering')) degree = 'B.E';
    if (degree.toLowerCase().includes('bachelor of commerce')) degree = 'B.Com';
    if (degree.toLowerCase().includes('bachelor of science')) degree = 'B.Sc';
    if (degree.toLowerCase().includes('bachelor of design')) degree = 'B.Des';
  }

  let branch = 'Engineering & Technology';
  const branchMap: [RegExp, string][] = [
    [/mechanical|mechatronics|powertrain|automotive|automobile/i, 'Mechanical & Automotive Engineering'],
    [/finance|banking|commerce|accounting|economics/i, 'Finance & Banking'],
    [/aerospace|aeronautical|avionics/i, 'Aerospace & Avionics Engineering'],
    [/hospital|healthcare|clinical|pharmacy|biotech/i, 'Hospital Administration & Clinical Sciences'],
    [/agriculture|agronomy|soil science|crop/i, 'Agriculture & Biosystems Engineering'],
    [/clean energy|renewable|solar|electrical power/i, 'Electrical & Clean Energy Engineering'],
    [/ui\/?ux|interaction design|visual communication|graphic design/i, 'Interaction & Visual Communication Design'],
    [/supply chain|logistics|operations management/i, 'Operations & Supply Chain Management'],
    [/computer science|data analytics|data science|information technology/i, 'Computer Science & Data Analytics'],
    [/political science|public administration|public policy/i, 'Political Science & Public Administration'],
  ];

  for (const [regex, branchName] of branchMap) {
    if (regex.test(text)) {
      branch = branchName;
      break;
    }
  }

  let college = 'National Institute of Technology';
  const collegeMatch = text.match(/(?:College|University|Institute|School)[:\s]+([^\n,]+(?:,\s*[^\n,]+)?)/i) ||
    text.match(/\b([A-Z][a-zA-Z\s&]+(?:University|Institute of Technology|College of Engineering|College of Commerce|Institute of Health|Institute of Design))\b/);
  if (collegeMatch) {
    college = collegeMatch[1].trim();
  }

  let cgpa = 8.4;
  const cgpaMatch = text.match(/(?:CGPA|GPA|Percentage)[:\s]+([0-9]\.[0-9]{1,2}|[1-9][0-9]\.[0-9]%?|[1-9][0-9]%)/i);
  if (cgpaMatch) {
    const rawVal = cgpaMatch[1].replace('%', '');
    const num = parseFloat(rawVal);
    cgpa = num > 10 ? Math.round((num / 10) * 10) / 10 : num;
  }

  // 4. Skills Extraction
  const detectedSkills: StudentSkill[] = [];
  const textLower = text.toLowerCase();

  SKILL_TAXONOMY.forEach((skill) => {
    const skillKeyword = skill.name.toLowerCase();
    const shortKeyword = skillKeyword.split('/')[0].split('(')[0].trim();
    if (textLower.includes(skillKeyword) || (shortKeyword.length > 3 && textLower.includes(shortKeyword))) {
      detectedSkills.push({
        name: skill.name,
        category: skill.category,
        level: skill.defaultLevel,
      });
    }
  });

  // Ensure at least 5 meaningful skills exist
  if (detectedSkills.length < 5) {
    const defaultForBranch = SKILL_TAXONOMY.filter((s) => s.careerId === 'ev-battery-engineer');
    defaultForBranch.forEach((def) => {
      if (!detectedSkills.some((ds) => ds.name === def.name)) {
        detectedSkills.push({ name: def.name, category: def.category, level: def.defaultLevel - 10 });
      }
    });
  }

  // 5. Projects Extraction
  const extractedProjects: StudentProject[] = [];
  const projectSectionMatch = text.match(/(?:PROJECTS|KEY PROJECTS|ACADEMIC PROJECTS|CAPSTONE)[:\s]+([\s\S]*?)(?:CERTIFICATIONS|ACHIEVEMENTS|EDUCATION|SKILLS|$)/i);
  if (projectSectionMatch && projectSectionMatch[1].length > 40) {
    const projectBlocks = projectSectionMatch[1].split(/\n\s*[-•*]\s*|\n(?=[A-Z0-9\s-]{4,40}:)/).filter((b) => b.trim().length > 20);
    projectBlocks.slice(0, 3).forEach((block, idx) => {
      const parts = block.split(/[:\n]/);
      const title = parts[0]?.trim() || `Industry Project ${idx + 1}`;
      const desc = parts.slice(1).join(' ').trim() || block.trim();
      extractedProjects.push({
        id: `proj-import-${idx + 1}`,
        name: title.slice(0, 45),
        description: desc.slice(0, 180),
        technologies: ['MATLAB', 'CAD', 'Simulation', 'Domain Tools'],
        role: 'Lead Contributor',
        level: 'Industry/Capstone',
        completed: true,
      });
    });
  }

  // If no projects parsed from text, create sensible defaults based on branch
  if (extractedProjects.length === 0) {
    extractedProjects.push({
      id: 'proj-import-1',
      name: `${branch.split(' ')[0]} Capstone Analysis Prototype`,
      description: `Comprehensive project focusing on simulation, empirical data validation, and safety standard adherence in ${branch}.`,
      technologies: ['MATLAB', 'Domain Analytics', 'Technical Documentation'],
      role: 'Project Lead',
      level: 'Industry/Capstone',
      completed: true,
    });
  }

  // 6. Certifications Extraction
  const extractedCerts: StudentCertification[] = [];
  const certSectionMatch = text.match(/(?:CERTIFICATIONS|LICENSES & CERTIFICATIONS|COURSES)[:\s]+([\s\S]*?)(?:ACHIEVEMENTS|PROJECTS|HOBBIES|$)/i);
  if (certSectionMatch) {
    const certLines = certSectionMatch[1].split(/\n/).map((l) => l.trim().replace(/^[-•*]\s*/, '')).filter((l) => l.length > 8);
    certLines.slice(0, 2).forEach((cLine, idx) => {
      extractedCerts.push({
        name: cLine.slice(0, 45),
        organization: 'Recognized Professional Institute / Coursera',
        skillsGained: ['Domain Verification', 'Industry Standards'],
        year: 2025,
      });
    });
  }
  if (extractedCerts.length === 0) {
    extractedCerts.push({
      name: `Professional Certificate in ${branch.split(' ')[0]} Systems`,
      organization: 'NPTEL / Coursera Specialization',
      skillsGained: ['Technical Foundations', 'Benchmark Methods'],
      year: 2025,
    });
  }

  // 7. Determine Target Career Recommendation based on extracted skills
  const careerVoteMap: Record<string, number> = {};
  detectedSkills.forEach((ds) => {
    const foundTax = SKILL_TAXONOMY.find((st) => st.name === ds.name);
    if (foundTax) {
      careerVoteMap[foundTax.careerId] = (careerVoteMap[foundTax.careerId] || 0) + 1;
    }
  });

  let topCareerId = 'ev-battery-engineer';
  let maxVotes = 0;
  Object.entries(careerVoteMap).forEach(([cId, votes]) => {
    if (votes > maxVotes) {
      maxVotes = votes;
      topCareerId = cId;
    }
  });

  const targetCareerObj = CAREERS.find((c) => c.id === topCareerId) || CAREERS[0];

  // Synthesize complete StudentProfile
  const profile: StudentProfile = {
    id: `student-imported-${Date.now()}`,
    name: extractedName,
    age,
    location,
    educationLevel: 'Undergraduate',
    degree,
    branch,
    college,
    cgpa,
    subjects: [branch.split('&')[0].trim(), 'Applied Mathematics', 'Systems Analysis', 'Domain Practicals'],
    academicStrengths: ['Analytical rigor', 'Applied technical modeling', 'Systematic problem solving'],
    academicInterests: [targetCareerObj.name, `${targetCareerObj.sectorName} innovations`],
    skills: detectedSkills,
    interests: {
      careerInterests: [targetCareerObj.name, `${targetCareerObj.sectorName} Specialist`],
      subjectsLiked: [branch.split('&')[0].trim(), 'System Simulation'],
      activitiesEnjoyed: ['Technical club projects', 'Industry case studies', 'Hardware/Model simulations'],
    },
    projects: extractedProjects,
    certifications: extractedCerts,
    achievements: [
      `Finalist in University ${targetCareerObj.sectorName} Innovation Challenge`,
      'Published departmental technical review report',
    ],
    hobbies: ['Technical reading', 'Aviation/Automotive modeling', 'Strategy puzzles'],
    aptitude: {
      quantitative: 82,
      logical: 80,
      verbal: 76,
      dataInterpretation: 84,
      problemSolving: 86,
      spatial: 82,
    },
    personality: {
      realistic: 85,
      investigative: 88,
      artistic: 40,
      social: 55,
      enterprising: 65,
      conventional: 70,
    },
    targetCareerId: targetCareerObj.id,
  };

  return {
    sourceType,
    sourceName,
    extractedProfile: profile,
    stats: {
      personalInfoFound: extractedName !== 'Imported Candidate',
      educationFound: !!degreeMatch,
      skillsCount: detectedSkills.length,
      projectsCount: extractedProjects.length,
      certificationsCount: extractedCerts.length,
      achievementsCount: profile.achievements.length,
    },
    detectedTargetCareerId: targetCareerObj.id,
    detectedSectorName: targetCareerObj.sectorName,
  };
}

/**
 * 6 Realistic Sample Profile Presets for 1-Click Verification
 * Covering multiple non-IT & technical sectors.
 */
export const SAMPLE_IMPORT_PRESETS: {
  id: string;
  name: string;
  title: string;
  sector: string;
  degree: string;
  branch: string;
  rawText: string;
}[] = [
  {
    id: 'sample-ev-engineer',
    name: 'Harshvardhan Kapoor',
    title: 'EV Battery & BMS Powertrain Specialist',
    sector: 'Automotive & EV',
    degree: 'B.Tech',
    branch: 'Mechanical & Mechatronics',
    rawText: `HARSHVARDHAN KAPOOR
Location: Pune, Maharashtra | Email: h.kapoor@example.com
LinkedIn: linkedin.com/in/harshvardhan-ev-bms

PROFESSIONAL SUMMARY
Mechanical & Automotive graduate specializing in Electric Vehicle powertrain architecture, Battery Management Systems (BMS), active cell balancing circuits, and thermal runaway mitigation. 

EDUCATION
• Bachelor of Technology (B.Tech) in Mechanical & Automotive Engineering
• College of Engineering Pune (COEP) | CGPA: 8.8 / 10 | Class of 2025
• Core Subjects: Thermodynamics, Power Electronics, Battery Pack Design, Control Systems

TECHNICAL SKILLS
Battery Chemistry & Cell Testing, BMS Algorithms & SOC/SOH, Power Electronics & Inverters, MATLAB / Simulink, CAN Bus & Automotive Protocols, Thermal Management & Cooling, Automotive Embedded Systems, Technical Documentation & Safety Standards.

PROJECTS
• Smart 48V Li-ion Battery Pack with Active Balancing:
Designed 14S4P battery pack integrating thermistor array, cell-voltage telemetry via CAN bus, and Kalman filter State-of-Charge algorithm.
• Liquid Cooling Jacket Simulation for Pouch Cells:
ANSYS Fluent thermal model simulating maximum 2C discharge under 40°C ambient temperatures.

CERTIFICATIONS & LICENSES
• Certified Automotive Functional Safety Engineer (ISO 26262 Fundamentals)
• EV Powertrain Design Specialization - SAE International`,
  },

  {
    id: 'sample-finance-analyst',
    name: 'Kavita Chawla',
    title: 'Credit Risk & Institutional Lending Analyst',
    sector: 'Banking & Finance',
    degree: 'B.Com (Honours) / FMVA',
    branch: 'Finance & Banking',
    rawText: `KAVITA CHAWLA
Location: Mumbai, Maharashtra | Email: kavita.chawla@example.com
LinkedIn: linkedin.com/in/kavita-chawla-risk

PROFESSIONAL SUMMARY
Finance graduate with analytical focus on corporate debt appraisal, credit risk modeling under Basel III frameworks, probability of default (PD) estimation, and 3-statement financial modeling.

EDUCATION
• Bachelor of Commerce (B.Com Honours) in Finance & Banking
• Narsee Monjee Institute of Management Studies (NMIMS), Mumbai | CGPA: 8.9 / 10 | 2025
• Key Subjects: Corporate Finance, Commercial Banking Regulations, Advanced Statistics, Auditing

CORE COMPETENCIES & SKILLS
Financial Statement Analysis, Credit Risk Modeling & Basel Frameworks, Advanced Excel & Financial Modeling, Statistical Analysis & Python/R, Commercial Banking Regulations, Corporate Valuation & DCF, Executive Business Communication.

PROJECTS
• Commercial Debt Default Prediction Model:
Constructed logistic regression scorecard in Python evaluating 4,000 corporate loan records with 84% accuracy.
• Macroeconomic Sensitivity & DSCR Stress Testing:
Created dynamic financial model stress-testing interest rate spikes on mid-market debt servicing.

CERTIFICATIONS
• Financial Modeling and Valuation Analyst (FMVA) - CFI
• Basel III Capital Adequacy Implementation Certificate`,
  },

  {
    id: 'sample-healthcare-admin',
    name: 'Priyanka Sengupta',
    title: 'Hospital Operations & Clinical Quality Analyst',
    sector: 'Healthcare & Clinical Management',
    degree: 'B.Sc / MHA',
    branch: 'Hospital Administration & Clinical Sciences',
    rawText: `PRIYANKA SENGUPTA
Location: Ahmedabad, Gujarat | Email: p.sengupta@example.com
LinkedIn: linkedin.com/in/priyanka-healthcare-ops

SUMMARY
Hospital administration specialist passionate about emergency department patient flow optimization, NABH clinical accreditation compliance, and Electronic Health Record (EHR) data analytics.

EDUCATION
• Bachelor of Science in Hospital Administration & Clinical Management
• Gujarat University Institute of Medical Sciences | CGPA: 8.6 / 10 | 2025
• Subjects: Hospital Information Systems, Biostatistics, Healthcare Quality, Triage Management

CORE SKILLS
Healthcare Operations & Patient Flow, Health Informatics & EHR Systems, Clinical Data Analytics & BI (SQL/Tableau), Healthcare Quality Standards (NABH/JCI), Biostatistics & Epidemiological Methods, Clinical Empathy & Physician Collaboration.

PROJECTS
• Emergency Room Wait-Time Reduction Framework:
Conducted discrete-event workflow study reducing average non-urgent triage wait time by 28%.
• Hospital Readmission Risk Dashboard in Tableau:
Cleaned and aggregated 30-day post-discharge patient records to identify outlier infection rates.

CERTIFICATIONS
• Certified Professional in Healthcare Quality (CPHQ Foundation)
• NABH 5th Edition Internal Auditor Training`,
  },

  {
    id: 'sample-aerospace-avionics',
    name: 'Aditya Vikramaditya',
    title: 'Avionics & Autonomous UAV Systems Specialist',
    sector: 'Aerospace & Defence',
    degree: 'B.Tech',
    branch: 'Aerospace & Avionics Engineering',
    rawText: `ADITYA VIKRAMADITYA
Location: Bangalore, Karnataka | Email: aditya.aero@example.com
LinkedIn: linkedin.com/in/aditya-avionics-gnc

SUMMARY
Aerospace systems engineer specializing in UAV flight control computers, real-time embedded RTOS programming, Kalman filter inertial sensor fusion, and MIL-STD avionics data busses.

EDUCATION
• B.Tech in Aerospace & Avionics Engineering
• BMS College of Engineering, Bangalore | CGPA: 8.9 / 10 | 2025
• Subjects: Flight Dynamics, Guidance & Navigation, Signals & Systems, Real-Time Operating Systems

CORE SKILLS
Flight Dynamics & Control Theory, Embedded C / C++ for RTOS, Avionics Protocols (MIL-STD-1553 / ARINC 429), Inertial Navigation & Sensor Fusion (Kalman Filter), Hardware-in-the-Loop (HIL) Testing, UAV Autopilot & ArduPilot.

PROJECTS
• Autonomous Fixed-Wing UAV Flight Computer:
Configured STM32 flight controller implementing attitude stabilization and GPS waypoint tracking.
• ARINC 429 & MIL-STD-1553 Telemetry Bus Emulator:
Built hardware serial receiver parsing flight commands and error verification bits.

CERTIFICATIONS
• DGCA Certified Remote Pilot (Small UAV)
• Real-Time Embedded Systems with FreeRTOS Certificate`,
  },

  {
    id: 'sample-agritech-specialist',
    name: 'Rajeshwari Naidu',
    title: 'Precision Agri-Tech & Remote Sensing Specialist',
    sector: 'Agriculture & Environmental Science',
    degree: 'B.Sc (Hons)',
    branch: 'Agriculture & Biosystems Engineering',
    rawText: `RAJESHWARI NAIDU
Location: Hyderabad, Telangana | Email: r.naidu@example.com
LinkedIn: linkedin.com/in/rajeshwari-agritech

SUMMARY
Agricultural technologist leveraging satellite NDVI remote sensing, IoT soil moisture telemetry, and soil chemistry data to formulate precision fertilization and irrigation advisories.

EDUCATION
• B.Sc (Honours) in Agriculture & Biosystems
• Professor Jayashankar Telangana State Agricultural University | CGPA: 8.5 / 10 | 2025
• Key Subjects: Remote Sensing in Agriculture, Soil Fertility, Crop Physiology, Agronomic Economics

CORE SKILLS
Agronomy Fundamentals & Crop Physiology, Remote Sensing & GIS (QGIS / ArcGIS), IoT Soil & Climate Telemetry, Soil Chemistry & Nutrient Management, Statistical Data Analysis (Python/R), Farmer Advisory Communication.

PROJECTS
• Sentinel-2 NDVI Crop Health Anomaly Detector:
Automated QGIS workflow detecting vegetation moisture stress across 250 farm plots.
• Solar-Powered Soil NPK & Moisture Node:
Constructed wireless LoRa sensor transmitting capacitive soil readings to cloud server.

CERTIFICATIONS
• ISRO - IIRS Certificate in Remote Sensing & GIS Applications
• Certified Precision Agriculture Scout`,
  },

  {
    id: 'sample-design-uiux',
    name: 'Siddharth Menon',
    title: 'UI/UX & Product Design Specialist',
    sector: 'Design & Creative',
    degree: 'B.Des',
    branch: 'Interaction & Visual Communication Design',
    rawText: `SIDDHARTH MENON
Location: Bangalore, Karnataka | Email: sid.menon@example.com
LinkedIn: linkedin.com/in/sid-menon-ux

SUMMARY
Product designer focused on atomic design systems, WCAG 2.1 accessible interfaces, user research synthesis, and high-fidelity micro-interactions for complex data-dense products.

EDUCATION
• Bachelor of Design (B.Des) in Interaction Design
• National Institute of Design (NID) / MIT Institute of Design | CGPA: 8.7 / 10 | 2025
• Subjects: Cognitive Ergonomics, Design Systems, Information Architecture, Typography

CORE SKILLS
User Research & Journey Mapping, Figma & Design Systems Architecture, Information Architecture & Wireframing, Visual Design, Typography & Spacing, Prototyping & Micro-Interactions, Cross-Functional Storytelling.

PROJECTS
• High-Density Clinical Monitor Interface Redesign:
Restructured ICU telemetry monitor layout, improving nurse reading response time by 34%.
• Accessible Design Tokens Library in Figma:
Published design system token library featuring 50+ auto-layout components passing WCAG AAA contrast.

CERTIFICATIONS
• Google UX Design Professional Certificate
• Nielsen Norman Group UX Specialization Coursework`,
  },
];
