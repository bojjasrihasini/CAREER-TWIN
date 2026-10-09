/**
 * 10 Differentiated Multi-Sector Sample Student Profiles
 * Explicitly proving that CareerTwin AI covers diverse non-IT domains.
 */

import { StudentProfile } from '../types';

export const SAMPLE_STUDENTS: StudentProfile[] = [
  {
    id: 'student-ananya-ev',
    name: 'Ananya Sharma',
    age: 21,
    location: 'Delhi NCR, India',
    educationLevel: 'Undergraduate',
    degree: 'B.Tech',
    branch: 'Mechanical & Mechatronics Engineering',
    college: 'Delhi Technological University',
    cgpa: 8.6,
    subjects: ['Thermodynamics', 'Control Systems', 'Automotive Engineering', 'Power Electronics', 'Mechatronics'],
    academicStrengths: ['Hardware design', 'Thermodynamic modeling', 'Differential equations', 'Control theory'],
    academicInterests: ['Electric vehicle powertrains', 'Battery pack safety', 'Kinematics', 'Embedded microcontrollers'],
    skills: [
      { name: 'MATLAB / Simulink', level: 75, category: 'Technical' },
      { name: 'Thermal Management & Cooling', level: 68, category: 'Domain' },
      { name: 'Power Electronics & Inverters', level: 60, category: 'Technical' },
      { name: 'Battery Chemistry & Cell Testing', level: 45, category: 'Domain' },
      { name: 'BMS Algorithms & SOC/SOH', level: 40, category: 'Technical' },
      { name: 'CAN Bus & Automotive Protocols', level: 35, category: 'Technical' },
      { name: 'Technical Documentation & Safety Standards', level: 55, category: 'Soft' },
    ],
    interests: {
      careerInterests: ['EV Powertrain Engineer', 'Battery Systems Specialist', 'Automotive R&D'],
      subjectsLiked: ['Electric Machines', 'Heat Transfer', 'Microcontroller Interfacing'],
      activitiesEnjoyed: ['Formula Student racing team', 'Soldering battery balance leads', 'Vehicle telemetry dyno runs'],
    },
    projects: [
      {
        id: 'proj-formula-ev-1',
        name: 'Electric Go-Kart Chassis & Motor Drive',
        description: 'Fabricated tubular space-frame chassis and mounted a 5kW BLDC motor with regenerative braking.',
        technologies: ['SolidWorks', 'BLDC Motor', 'Lead-Acid Pack', 'Regenerative Braking Controller'],
        role: 'Powertrain Lead',
        level: 'Industry/Capstone',
        completed: true,
      },
      {
        id: 'proj-formula-ev-2',
        name: 'Battery Cell Temperature Logger',
        description: 'Arduino-based 8-thermistor sensor network logging thermal rise in high-draw pouch cells.',
        technologies: ['Arduino C', 'NTC Thermistors', 'SD Card Logger'],
        role: 'Hardware Developer',
        level: 'Personal',
        completed: false,
      },
    ],
    certifications: [
      {
        name: 'Electric Vehicle Powertrain Fundamentals',
        organization: 'NPTEL / IIT Madras',
        skillsGained: ['Motor torque curves', 'Battery sizing', 'Inverter PWM'],
        year: 2025,
      },
    ],
    achievements: [
      'Captained University Formula Student Electric Team to 3rd Place in Endurance',
      'Published student paper on regenerative braking energy recovery',
    ],
    hobbies: ['Go-karting', '3D printing mechanical parts', 'Drone flying'],
    aptitude: {
      quantitative: 84,
      logical: 82,
      verbal: 70,
      dataInterpretation: 78,
      problemSolving: 88,
      spatial: 86,
    },
    personality: {
      realistic: 90, // Strong hands-on/hardware
      investigative: 85, // Analytical/engineering
      artistic: 40,
      social: 45,
      enterprising: 60,
      conventional: 65,
    },
    targetCareerId: 'ev-battery-engineer',
  },

  {
    id: 'student-rohan-finance',
    name: 'Rohan Verma',
    age: 22,
    location: 'Mumbai, India',
    educationLevel: 'Undergraduate',
    degree: 'B.Com (Honours)',
    branch: 'Finance & Banking',
    college: 'Narsee Monjee College of Commerce',
    cgpa: 8.9,
    subjects: ['Corporate Accounting', 'Financial Management', 'Business Statistics', 'Commercial Banking', 'Macroeconomics'],
    academicStrengths: ['Financial statement analysis', 'Ratio calculations', 'Macroeconomic trends', 'Spreadsheet modeling'],
    academicInterests: ['Credit risk analysis', 'Banking regulations', 'Institutional lending', 'Corporate valuation'],
    skills: [
      { name: 'Financial Statement Analysis', level: 82, category: 'Domain' },
      { name: 'Advanced Excel & Financial Modeling', level: 78, category: 'Analytical' },
      { name: 'Commercial Banking Regulations', level: 70, category: 'Domain' },
      { name: 'Executive Business Communication', level: 72, category: 'Soft' },
      { name: 'Credit Risk Modeling & Basel Frameworks', level: 45, category: 'Domain' },
      { name: 'Statistical Analysis & Python/R', level: 38, category: 'Technical' },
    ],
    interests: {
      careerInterests: ['Bank PO / Officer', 'Credit Risk Analyst', 'Corporate Banking Manager'],
      subjectsLiked: ['Credit Appraisal', 'Monetary Economics', 'Risk Management'],
      activitiesEnjoyed: ['Equity research competitions', 'Reading RBI monetary policy circulars', 'Financial modeling marathons'],
    },
    projects: [
      {
        id: 'proj-fin-1',
        name: 'Comparative NPA & Capital Adequacy Study of Top 5 PSBs',
        description: 'Analyzed gross and net Non-Performing Asset (NPA) trends and provision coverage ratios over a 5-year cycle.',
        technologies: ['Excel', 'RBI Database', 'Financial Ratio Analysis'],
        role: 'Solo Analyst',
        level: 'Academic',
        completed: true,
      },
    ],
    certifications: [
      {
        name: 'Financial Modeling & Valuation Analyst (FMVA)',
        organization: 'Corporate Finance Institute (CFI)',
        skillsGained: ['DCF Modeling', '3-Statement Models', 'LBO basics'],
        year: 2025,
      },
    ],
    achievements: [
      'Winner of National Inter-College Financial Valuation Challenge',
      'Head of College Finance and Investment Guild',
    ],
    hobbies: ['Chess', 'Reading market commentary', 'Stock trading simulations'],
    aptitude: {
      quantitative: 88,
      logical: 85,
      verbal: 78,
      dataInterpretation: 90,
      problemSolving: 80,
      spatial: 55,
    },
    personality: {
      realistic: 35,
      investigative: 80,
      artistic: 30,
      social: 60,
      enterprising: 75,
      conventional: 90, // High conventional/analytical precision
    },
    targetCareerId: 'credit-risk-analyst',
  },

  {
    id: 'student-sneha-healthcare',
    name: 'Sneha Patel',
    age: 22,
    location: 'Ahmedabad, India',
    educationLevel: 'Undergraduate',
    degree: 'B.Sc / B.Pharm',
    branch: 'Hospital Administration & Clinical Sciences',
    college: 'Gujarat University Institute of Health',
    cgpa: 8.4,
    subjects: ['Hospital Operations', 'Health Informatics', 'Pharmacology', 'Biostatistics', 'Public Health'],
    academicStrengths: ['Clinical workflows', 'Patient protocol standards', 'Healthcare compliance', 'Epidemiology'],
    academicInterests: ['Emergency room throughput', 'Electronic Health Records (EHR)', 'Hospital quality accreditation'],
    skills: [
      { name: 'Healthcare Operations & Patient Flow', level: 75, category: 'Domain' },
      { name: 'Clinical Empathy & Physician Collaboration', level: 82, category: 'Soft' },
      { name: 'Healthcare Quality Standards (NABH/JCI)', level: 68, category: 'Domain' },
      { name: 'Biostatistics & Epidemiological Methods', level: 60, category: 'Analytical' },
      { name: 'Health Informatics & EHR Systems', level: 46, category: 'Domain' },
      { name: 'Clinical Data Analytics & BI (SQL/Tableau)', level: 35, category: 'Analytical' },
    ],
    interests: {
      careerInterests: ['Hospital Operations Manager', 'Healthcare Quality Auditor', 'Public Health Analyst'],
      subjectsLiked: ['Quality Assurance in Healthcare', 'Hospital Information Systems', 'Epidemiology'],
      activitiesEnjoyed: ['Volunteering in community health clinics', 'Organizing pulse polio drives', 'Hospital observation rounds'],
    },
    projects: [
      {
        id: 'proj-health-1',
        name: 'In-Patient Bed Allocation & Discharge Delay Audit',
        description: 'Observed 200 patient discharges at a 400-bed hospital to quantify pharmacy and billing bottlenecks.',
        technologies: ['Excel', 'Process Flowcharts', 'Time-Motion Study'],
        role: 'Operations Intern',
        level: 'Industry/Capstone',
        completed: true,
      },
    ],
    certifications: [
      {
        name: 'Certified Hospital Quality Standards Implementation',
        organization: 'Consortium of Accredited Healthcare Organizations (CAHO)',
        skillsGained: ['NABH 5th Edition Guidelines', 'Infection Control Audits'],
        year: 2025,
      },
    ],
    achievements: [
      'Best Intern Citation at Apollo Hospitals Operations Division',
      'State-level debate champion on Universal Health Coverage',
    ],
    hobbies: ['Classical dance', 'Public health blogging', 'First aid training'],
    aptitude: {
      quantitative: 72,
      logical: 78,
      verbal: 86,
      dataInterpretation: 74,
      problemSolving: 82,
      spatial: 60,
    },
    personality: {
      realistic: 45,
      investigative: 75,
      artistic: 40,
      social: 92, // Extremely high social empathy
      enterprising: 68,
      conventional: 78,
    },
    targetCareerId: 'healthcare-operations-analyst',
  },

  {
    id: 'student-vikram-defence',
    name: 'Vikramaditya Singh',
    age: 21,
    location: 'Bangalore, India',
    educationLevel: 'Undergraduate',
    degree: 'B.Tech',
    branch: 'Aerospace & Avionics Engineering',
    college: 'BMS College of Engineering',
    cgpa: 8.7,
    subjects: ['Flight Dynamics', 'Avionics Systems', 'Aerodynamics', 'Signals & Systems', 'Embedded Controllers'],
    academicStrengths: ['Linear control systems', 'Aircraft aerodynamics', 'RTOS scheduling', 'Digital signal processing'],
    academicInterests: ['Autonomous UAV guidance', 'MIL-STD bus communication', 'Defence radar integration', 'Kalman filtering'],
    skills: [
      { name: 'Flight Dynamics & Control Theory', level: 78, category: 'Analytical' },
      { name: 'Embedded C / C++ for RTOS', level: 72, category: 'Technical' },
      { name: 'Systems Engineering & DO-178C Standards', level: 50, category: 'Soft' },
      { name: 'Inertial Navigation & Sensor Fusion (Kalman Filter)', level: 48, category: 'Analytical' },
      { name: 'Avionics Protocols (MIL-STD-1553 / ARINC 429)', level: 38, category: 'Domain' },
      { name: 'Hardware-in-the-Loop (HIL) Testing', level: 32, category: 'Technical' },
    ],
    interests: {
      careerInterests: ['Avionics Engineer', 'Defence Research Scientist (DRDO/ISRO)', 'UAV Flight Systems Specialist'],
      subjectsLiked: ['Guidance & Navigation', 'Aerospace Propulsion', 'Real-Time Embedded Systems'],
      activitiesEnjoyed: ['Building RC autonomous fixed-wing drones', 'Aero-modelling competitions', 'Ham radio tracking'],
    },
    projects: [
      {
        id: 'proj-aero-1',
        name: 'Autonomous VTOL Drone with ArduPilot Integration',
        description: 'Constructed quadplane drone with autonomous transition from vertical hover to horizontal winged flight.',
        technologies: ['Pixhawk', 'ArduPilot', 'Mission Planner', 'Carbon Fiber Airframe'],
        role: 'Avionics & Systems Lead',
        level: 'Industry/Capstone',
        completed: true,
      },
    ],
    certifications: [
      {
        name: 'Certified Remote Pilot (UAV)',
        organization: 'Directorate General of Civil Aviation (DGCA)',
        skillsGained: ['Airspace Regulations', 'Flight Telemetry Checks'],
        year: 2024,
      },
    ],
    achievements: [
      'Top 5 Finalist in DRDO National UAV Design Challenge',
      'Gold Medalist in SAE Aero Design West India',
    ],
    hobbies: ['Aeromodelling', 'Amateur rocketry', 'Stargazing'],
    aptitude: {
      quantitative: 89,
      logical: 86,
      verbal: 72,
      dataInterpretation: 80,
      problemSolving: 90,
      spatial: 94, // Outstanding spatial reasoning
    },
    personality: {
      realistic: 92, // Strong mechanical/practical
      investigative: 88, // Deep engineering analysis
      artistic: 35,
      social: 40,
      enterprising: 60,
      conventional: 70,
    },
    targetCareerId: 'avionics-systems-specialist',
  },

  {
    id: 'student-tanvi-design',
    name: 'Tanvi Roy',
    age: 21,
    location: 'Pune, India',
    educationLevel: 'Undergraduate',
    degree: 'B.Des',
    branch: 'Interaction & Visual Communication Design',
    college: 'MIT Institute of Design',
    cgpa: 8.8,
    subjects: ['Human-Computer Interaction', 'Design Systems', 'Typography & Layout', 'User Research', 'Information Architecture'],
    academicStrengths: ['Qualitative interviews', 'Figma prototyping', 'Visual hierarchy', 'Micro-interactions'],
    academicInterests: ['Accessibility (WCAG AA)', 'Atomic design systems', 'Complex SaaS workflows', 'Spatial interaction'],
    skills: [
      { name: 'Visual Design, Typography & Spacing', level: 85, category: 'Technical' },
      { name: 'Figma & Design Systems Architecture', level: 82, category: 'Technical' },
      { name: 'Design Critique & Cross-Functional Storytelling', level: 78, category: 'Soft' },
      { name: 'Prototyping & Micro-Interactions', level: 75, category: 'Technical' },
      { name: 'User Research & Journey Mapping', level: 55, category: 'Analytical' },
      { name: 'Information Architecture & Wireframing', level: 52, category: 'Domain' },
    ],
    interests: {
      careerInterests: ['UI/UX Product Designer', 'Design Systems Specialist', 'Interaction Architect'],
      subjectsLiked: ['Cognitive Ergonomics', 'Visual Storytelling', 'Behavioral Psychology'],
      activitiesEnjoyed: ['Redesigning clunky government apps', 'Lettering workshops', 'Hosting Figma community design jams'],
    },
    projects: [
      {
        id: 'proj-des-1',
        name: 'Public Bus Transit App for Non-Literate Commuters',
        description: 'Icon-first and voice-guided interface helping rural migrant workers navigate city bus systems.',
        technologies: ['Figma', 'Paper Prototyping', 'Usability Audits'],
        role: 'Solo Product Designer',
        level: 'Academic',
        completed: true,
      },
    ],
    certifications: [
      {
        name: 'Google UX Design Specialization',
        organization: 'Coursera / Google',
        skillsGained: ['Persona Synthesis', 'Figma Wireframing', 'Accessibility'],
        year: 2024,
      },
    ],
    achievements: [
      'Featured in Behance Interaction Design Curated Gallery',
      'Winner of Adobe Creative Jam UI Sprint',
    ],
    hobbies: ['Illustration', 'Typography photography', 'Ceramics'],
    aptitude: {
      quantitative: 65,
      logical: 76,
      verbal: 85,
      dataInterpretation: 70,
      problemSolving: 84,
      spatial: 92, // Superb visual/spatial sensibility
    },
    personality: {
      realistic: 40,
      investigative: 68,
      artistic: 96, // Exceptional artistic orientation
      social: 72,
      enterprising: 60,
      conventional: 42,
    },
    targetCareerId: 'uiux-product-designer',
  },

  {
    id: 'student-devendra-agri',
    name: 'Devendra Rao',
    age: 22,
    location: 'Hyderabad, India',
    educationLevel: 'Undergraduate',
    degree: 'B.Sc (Hons)',
    branch: 'Agriculture & Biosystems Engineering',
    college: 'Professor Jayashankar Telangana State Agricultural University',
    cgpa: 8.3,
    subjects: ['Agronomy', 'Soil Science & Nutrient Management', 'Remote Sensing & GIS', 'Plant Pathology', 'Agricultural Economics'],
    academicStrengths: ['Crop pathology identification', 'Soil sampling and NPK chemistry', 'GIS mapping', 'Farmer community training'],
    academicInterests: ['Multispectral drone imagery', 'Precision irrigation systems', 'Climate-smart seed varieties'],
    skills: [
      { name: 'Agronomy Fundamentals & Crop Physiology', level: 82, category: 'Domain' },
      { name: 'Soil Chemistry & Nutrient Management', level: 78, category: 'Domain' },
      { name: 'Farmer Advisory Communication', level: 75, category: 'Soft' },
      { name: 'Remote Sensing & GIS (QGIS / ArcGIS)', level: 50, category: 'Technical' },
      { name: 'Statistical Data Analysis (Python/R)', level: 42, category: 'Analytical' },
      { name: 'IoT Soil & Climate Telemetry', level: 35, category: 'Technical' },
    ],
    interests: {
      careerInterests: ['Precision Agri-Tech Specialist', 'Crop Health Consultant', 'Agri-Business Manager'],
      subjectsLiked: ['Satellite Remote Sensing in Agriculture', 'Soil Fertility', 'Farm Machinery Automation'],
      activitiesEnjoyed: ['Field visits to cotton and paddy farms', 'Operating agricultural spray drones', 'Soil pH testing camps'],
    },
    projects: [
      {
        id: 'proj-agri-1',
        name: 'Soil Salinity Mapping Using Sentinel-2 Satellite Bands',
        description: 'Mapped soil salinity index variations across 200 acres in semi-arid black cotton soil tracts.',
        technologies: ['QGIS', 'Sentinel-2 Data', 'Soil Conductivity Sensors'],
        role: 'Field Researcher',
        level: 'Academic',
        completed: true,
      },
    ],
    certifications: [
      {
        name: 'Remote Sensing Applications in Agriculture',
        organization: 'ISRO - Indian Institute of Remote Sensing (IIRS)',
        skillsGained: ['Crop acreage estimation', 'NDVI vegetation indices'],
        year: 2025,
      },
    ],
    achievements: [
      'Published regional research note on micro-irrigation water conservation',
      'Recognized by State Agriculture Department for farmer literacy workshops',
    ],
    hobbies: ['Organic terrace gardening', 'Rural photography', 'Cycling through farmlands'],
    aptitude: {
      quantitative: 74,
      logical: 76,
      verbal: 75,
      dataInterpretation: 78,
      problemSolving: 82,
      spatial: 84,
    },
    personality: {
      realistic: 88, // Hands-on field focus
      investigative: 82, // Scientific inquiry
      artistic: 40,
      social: 75, // Farmer interaction
      enterprising: 60,
      conventional: 65,
    },
    targetCareerId: 'precision-agritech-specialist',
  },

  {
    id: 'student-pooja-gov',
    name: 'Pooja Iyer',
    age: 23,
    location: 'Chennai, India',
    educationLevel: 'Postgraduate Aspirant',
    degree: 'B.A.',
    branch: 'Political Science & Public Administration',
    college: 'Loyola College',
    cgpa: 8.7,
    subjects: ['Indian Constitution', 'Public Policy Analysis', 'Administrative Theory', 'International Relations', 'Social Governance'],
    academicStrengths: ['Constitutional provisions', 'Essay writing & analytical prose', 'Public ethics', 'Current affairs synthesis'],
    academicInterests: ['Social security execution', 'Panchayati Raj empowerment', 'Disaster management SOPs', 'Urban local governance'],
    skills: [
      { name: 'Public Administration & Governance Principles', level: 82, category: 'Domain' },
      { name: 'Constitutional Law & Regulatory Frameworks', level: 80, category: 'Domain' },
      { name: 'Public Communication & Report Drafting', level: 82, category: 'Soft' },
      { name: 'General Awareness, Economy & Social Policy', level: 75, category: 'Analytical' },
      { name: 'Crisis Management & Public Leadership', level: 58, category: 'Soft' },
      { name: 'Quantitative & Logical Problem Solving', level: 52, category: 'Analytical' },
    ],
    interests: {
      careerInterests: ['UPSC Civil Servant (IAS/IPS/IRS)', 'Public Policy Analyst', 'State Administrative Officer'],
      subjectsLiked: ['Comparative Politics', 'Public Administration in India', 'Rural Development Models'],
      activitiesEnjoyed: ['Model United Nations', 'Debating society', 'Writing policy critiques in national journals'],
    },
    projects: [
      {
        id: 'proj-gov-1',
        name: 'Evaluation of Direct Benefit Transfer (DBT) in PDS Subsidies',
        description: 'Surveyed 150 ration card holders across urban slums to determine biometric authentication friction points.',
        technologies: ['Field Interviews', 'Qualitative Analysis', 'Policy Auditing'],
        role: 'Lead Author',
        level: 'Industry/Capstone',
        completed: true,
      },
    ],
    certifications: [
      {
        name: 'Certificate in Indian Public Governance & Policy',
        organization: 'Indian Institute of Public Administration (IIPA)',
        skillsGained: ['Administrative Discretion', 'Judicial Review', 'Right to Information'],
        year: 2025,
      },
    ],
    achievements: [
      'President of College Model UN and Parliamentary Debating Society',
      '1st Prize in National Inter-University Public Policy White Paper Challenge',
    ],
    hobbies: ['Reading non-fiction history', 'Creative writing', 'Volunteering with civic NGOs'],
    aptitude: {
      quantitative: 68,
      logical: 80,
      verbal: 92, // Extraordinary verbal and comprehension
      dataInterpretation: 74,
      problemSolving: 85,
      spatial: 50,
    },
    personality: {
      realistic: 35,
      investigative: 84,
      artistic: 55,
      social: 88, // Deep public empathy and social orientation
      enterprising: 80, // Strong leadership and drive
      conventional: 75, // High respect for procedural integrity
    },
    targetCareerId: 'public-policy-civil-officer',
  },

  {
    id: 'student-arjun-solar',
    name: 'Arjun Nambiar',
    age: 22,
    location: 'Kochi, Kerala, India',
    educationLevel: 'Undergraduate',
    degree: 'B.Tech',
    branch: 'Electrical & Clean Energy Engineering',
    college: 'Cochin University of Science and Technology (CUSAT)',
    cgpa: 8.5,
    subjects: ['Power System Analysis', 'Renewable Energy Technologies', 'High Voltage Engineering', 'Switchgear & Protection', 'Power Electronics'],
    academicStrengths: ['Substation single line diagrams', 'Power flow equations', 'Photovoltaic array sizing', 'Grid synchronization'],
    academicInterests: ['Utility-scale solar farms', 'Battery Energy Storage Systems (BESS)', 'Floating solar photovoltaics'],
    skills: [
      { name: 'Electrical CAD & Single Line Diagrams (SLD)', level: 76, category: 'Technical' },
      { name: 'High Voltage Power Systems & Substation Design', level: 72, category: 'Domain' },
      { name: 'Project Techno-Commercial Estimation', level: 60, category: 'Analytical' },
      { name: 'PVsyst & Solar Array Modeling', level: 50, category: 'Technical' },
      { name: 'Grid Interconnection Regulations (CEA/IEEE 1547)', level: 45, category: 'Domain' },
      { name: 'Energy Storage Systems (BESS Integration)', level: 38, category: 'Domain' },
    ],
    interests: {
      careerInterests: ['Solar Power Plant Engineer', 'Smart Grid Integration Specialist', 'Renewable Energy EPC Consultant'],
      subjectsLiked: ['Power Systems Protection', 'Grid-tied Inverters', 'Energy Economics'],
      activitiesEnjoyed: ['Installing solar home inverters', 'Visiting 50MW ground-mount solar sites', 'Simulating microgrids'],
    },
    projects: [
      {
        id: 'proj-solar-1',
        name: 'Design of 100 kW Rooftop Solar PV System with Net Metering',
        description: 'Modeled shading losses and designed string combiner box schematics for an academic engineering block.',
        technologies: ['AutoCAD', 'HelioScope', 'Excel String Calculations'],
        role: 'Design Engineer',
        level: 'Academic',
        completed: true,
      },
    ],
    certifications: [
      {
        name: 'Grid-Connected Solar PV Systems Design',
        organization: 'National Institute of Solar Energy (NISE) / Suryamitra',
        skillsGained: ['Module I-V curves', 'Grid synchronizing inverters', 'Lightning protection'],
        year: 2025,
      },
    ],
    achievements: [
      'Represented college in National CleanTech Renewable Energy Hackathon',
      'Secretary of IEEE Power & Energy Society Student Chapter',
    ],
    hobbies: ['Trekking in the Western Ghats', 'Amateur electronics repair', 'Badminton'],
    aptitude: {
      quantitative: 85,
      logical: 81,
      verbal: 72,
      dataInterpretation: 79,
      problemSolving: 86,
      spatial: 82,
    },
    personality: {
      realistic: 86, // Strong field engineering orientation
      investigative: 84,
      artistic: 35,
      social: 55,
      enterprising: 65,
      conventional: 70,
    },
    targetCareerId: 'solar-grid-systems-engineer',
  },

  {
    id: 'student-meera-supply',
    name: 'Meera Kulkarni',
    age: 22,
    location: 'Nagpur, India',
    educationLevel: 'Undergraduate',
    degree: 'B.B.A.',
    branch: 'Operations & Supply Chain Management',
    college: 'Symbiosis Centre for Management Studies',
    cgpa: 8.7,
    subjects: ['Operations Research', 'Supply Chain Analytics', 'Total Quality Management', 'Procurement & Logistics', 'Enterprise Systems (SAP)'],
    academicStrengths: ['Inventory safety stock modeling', 'Linear programming & optimization', 'Vendor SLA metrics', 'Process flow reengineering'],
    academicInterests: ['Cold-chain pharmaceutical delivery', 'Automated sorting hubs', 'Multi-modal freight corridors'],
    skills: [
      { name: 'Inventory Planning & Forecasting (EOQ/Safety Stock)', level: 78, category: 'Analytical' },
      { name: 'Supply Chain Analytics (SQL / Power BI)', level: 70, category: 'Analytical' },
      { name: 'Vendor Negotiation & Contract Management', level: 75, category: 'Soft' },
      { name: 'ERP & Warehouse Systems (SAP / Oracle WMS)', level: 48, category: 'Technical' },
      { name: 'Logistics Network & Freight Optimization', level: 45, category: 'Domain' },
      { name: 'Lean Logistics & Six Sigma in Warehousing', level: 52, category: 'Domain' },
    ],
    interests: {
      careerInterests: ['Supply Chain Operations Analyst', 'Logistics Operations Lead', 'Strategic Procurement Specialist'],
      subjectsLiked: ['Quantitative Logistics', 'Warehouse Ergonomics', 'Supplier Relationship Management'],
      activitiesEnjoyed: ['Tours of automated Amazon and DHL fulfillment centers', 'Lean 5S manufacturing audits'],
    },
    projects: [
      {
        id: 'proj-scm-1',
        name: 'Warehouse Travel Distance Reduction via ABC Slotting',
        description: 'Reorganized pallet slotting based on sales velocity for 800 FMCG SKUs, cutting forklift travel by 22%.',
        technologies: ['Excel Solver', 'ABC Analysis', 'Warehouse Layout CAD'],
        role: 'Operations Intern',
        level: 'Industry/Capstone',
        completed: true,
      },
    ],
    certifications: [
      {
        name: 'Certified in Production and Inventory Management (CPIM) - Part 1',
        organization: 'ASCM / APICS',
        skillsGained: ['Master Production Scheduling', 'MRP', 'Safety Stock Algorithms'],
        year: 2025,
      },
    ],
    achievements: [
      'First Place in National Inter-B-School Supply Chain Strategy Simulation',
      'Published article on Multimodal Logistics Parks in industry student journal',
    ],
    hobbies: ['Table tennis', 'Strategy board games (Catan)', 'Urban infrastructure photography'],
    aptitude: {
      quantitative: 84,
      logical: 88, // Strong logical reasoning
      verbal: 78,
      dataInterpretation: 88,
      problemSolving: 84,
      spatial: 76,
    },
    personality: {
      realistic: 55,
      investigative: 78,
      artistic: 30,
      social: 65,
      enterprising: 82, // High enterprising negotiation
      conventional: 85, // Methodical and organized
    },
    targetCareerId: 'supply-chain-operations-lead',
  },

  {
    id: 'student-kunal-data',
    name: 'Kunal Sen',
    age: 21,
    location: 'Kolkata, India',
    educationLevel: 'Undergraduate',
    degree: 'B.Tech',
    branch: 'Computer Science & Data Analytics',
    college: 'Jadavpur University',
    cgpa: 8.5,
    subjects: ['Database Management Systems', 'Probability & Statistics', 'Machine Learning', 'Data Warehousing', 'Cloud Computing'],
    academicStrengths: ['Complex SQL queries', 'Python data transformation', 'Statistical hypothesis tests', 'Interactive dashboards'],
    academicInterests: ['Customer retention modeling', 'Dimensional star schemas', 'Real-time ETL data pipelines'],
    skills: [
      { name: 'Advanced SQL & Data Modeling', level: 82, category: 'Technical' },
      { name: 'Python for Data Analysis (Pandas / Seaborn)', level: 80, category: 'Technical' },
      { name: 'Applied Statistics & Hypothesis Testing', level: 68, category: 'Analytical' },
      { name: 'Executive Presentation Skills', level: 65, category: 'Soft' },
      { name: 'Business Intelligence (Power BI / Tableau)', level: 48, category: 'Technical' },
      { name: 'Business Acumen & Metric Formulation', level: 44, category: 'Domain' },
    ],
    interests: {
      careerInterests: ['Applied Data Analyst', 'BI Solutions Specialist', 'Product Analytics Associate'],
      subjectsLiked: ['Applied Probability', 'Data Visualization', 'Distributed Systems'],
      activitiesEnjoyed: ['Kaggle EDA competitions', 'Scraping public datasets', 'Building data dashboards for student clubs'],
    },
    projects: [
      {
        id: 'proj-data-1',
        name: 'E-Commerce Cart Abandonment & Funnel Dissection',
        description: 'Analyzed 1.2M clickstream events using DuckDB and Python to find user drop-off points in mobile checkout.',
        technologies: ['DuckDB', 'Python Pandas', 'Seaborn', 'Streamlit'],
        role: 'Solo Developer',
        level: 'Industry/Capstone',
        completed: true,
      },
    ],
    certifications: [
      {
        name: 'Google Data Analytics Professional Certificate',
        organization: 'Coursera / Google',
        skillsGained: ['SQL', 'R programming', 'Tableau Dashboards'],
        year: 2024,
      },
    ],
    achievements: [
      'Top 2% in Global Kaggle Exploratory Data Analysis Hackathon',
      'College Data Science Club Technical Lead',
    ],
    hobbies: ['Competitive puzzle solving', 'Gaming', 'Writing tech tutorials'],
    aptitude: {
      quantitative: 88,
      logical: 89,
      verbal: 74,
      dataInterpretation: 92, // Outstanding data interpretation
      problemSolving: 88,
      spatial: 70,
    },
    personality: {
      realistic: 45,
      investigative: 92, // Highly investigative/analytical
      artistic: 50,
      social: 45,
      enterprising: 60,
      conventional: 78,
    },
    targetCareerId: 'applied-data-analyst',
  },
];
