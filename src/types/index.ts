/**
 * CareerTwin AI - Core Domain Types
 * Multi-Sector Career Guidance, Skill Gap, and Job Readiness System
 */

export type SectorId =
  | 'it-software'
  | 'govt-public'
  | 'banking-finance'
  | 'healthcare'
  | 'eng-manufacturing'
  | 'aerospace-defence'
  | 'science-research'
  | 'business-mgmt'
  | 'design-creative'
  | 'education'
  | 'law-legal'
  | 'agri-environment'
  | 'logistics-supply'
  | 'hospitality-tourism'
  | 'retail-ecommerce'
  | 'automotive-ev'
  | 'energy-renewable'
  | 'media-comm'
  | 'entrepreneurship';

export interface Sector {
  id: SectorId;
  name: string;
  category: 'STEM' | 'Governance & Public' | 'Business & Commerce' | 'Creative & Human' | 'Applied Sciences';
  description: string;
  growthOutlook: string;
  typicalPath: string[];
  keyCompetencies: string[];
  exampleCareers: string[];
  iconName: string;
}

export interface CareerSkillRequirement {
  skillName: string;
  category: 'Technical' | 'Domain' | 'Analytical' | 'Soft';
  requiredLevel: number; // 0 - 100
  importance: 'CRITICAL' | 'IMPORTANT' | 'NICE_TO_HAVE';
  description: string;
}

export interface Career {
  id: string;
  name: string;
  sectorId: SectorId;
  sectorName: string;
  description: string;
  salaryRange: string;
  growthOutlook: 'Very High' | 'High' | 'Steady' | 'Explosive';
  keyResponsibilities: string[];
  requiredSkills: CareerSkillRequirement[];
  importantCertifications: string[];
  recommendedProjects: {
    title: string;
    description: string;
    toolsOrSkills: string[];
    complexity: 'Beginner' | 'Intermediate' | 'Advanced';
    evidenceDeliverable: string;
  }[];
}

export interface StudentSkill {
  name: string;
  level: number; // 0 - 100
  category: 'Technical' | 'Domain' | 'Analytical' | 'Soft';
}

export interface StudentProject {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  role: string;
  level: 'Academic' | 'Personal' | 'Industry/Capstone';
  completed: boolean;
}

export interface StudentCertification {
  name: string;
  organization: string;
  skillsGained: string[];
  year: number;
}

export interface StudentAssessment {
  id: string;
  name: string;
  score: number;
  total: number;
  date: string;
}

export interface AptitudeScores {
  quantitative: number; // 0 - 100
  logical: number;
  verbal: number;
  dataInterpretation: number;
  problemSolving: number;
  spatial: number;
}

export interface PersonalityScores {
  realistic: number; // 0 - 100 (Doers / Practical / Hardware / Field)
  investigative: number; // (Thinkers / Analytical / Scientific)
  artistic: number; // (Creators / Design / Media)
  social: number; // (Helpers / Healthcare / Education / HR)
  enterprising: number; // (Persuaders / Business / Leadership)
  conventional: number; // (Organizers / Finance / Administration)
}

export interface StudentProfile {
  id: string;
  name: string;
  age: number;
  location: string;
  educationLevel: string;
  degree: string;
  branch: string;
  college: string;
  cgpa: number; // e.g. 8.4
  subjects: string[];
  academicStrengths: string[];
  academicInterests: string[];
  skills: StudentSkill[];
  interests: {
    careerInterests: string[];
    subjectsLiked: string[];
    activitiesEnjoyed: string[];
  };
  projects: StudentProject[];
  certifications: StudentCertification[];
  achievements: string[];
  hobbies: string[];
  aptitude: AptitudeScores;
  personality: PersonalityScores;
  targetCareerId: string;
  assessments?: StudentAssessment[];
}

export interface CareerMatchBreakdown {
  academicFit: number; // 0 - 100
  skillFit: number;
  interestFit: number;
  aptitudeFit: number;
  personalityFit: number;
  projectExp: number;
  certAchievement: number;
}

export interface CareerMatchResult {
  careerId: string;
  careerName: string;
  sectorId: SectorId;
  sectorName: string;
  matchScore: number; // 0 - 100
  breakdown: CareerMatchBreakdown;
  reasons: string[];
  tier: 'RECOMMENDED' | 'ALTERNATIVE';
}

export type SkillGapStatus = 'MET' | 'WEAK' | 'MISSING' | 'PRIORITY';

export interface SkillGapItem {
  skillName: string;
  category: string;
  currentScore: number;
  requiredScore: number;
  gap: number;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  status: SkillGapStatus;
  recommendation: string;
}

export interface RoadmapActivity {
  id: string;
  title: string;
  description: string;
  type: 'LEARN' | 'PRACTICE' | 'ASSESS' | 'BUILD';
  estimatedHours: number;
  completed: boolean;
  resourceSuggestion?: string;
}

export interface RoadmapWeek {
  weekNumber: number;
  theme: string;
  focusTheme?: string;
  phase: 'FOUNDATION' | 'DEEP_DIVE' | 'APPLICATION' | 'MASTERY';
  activities: RoadmapActivity[];
  hoursEstimate?: number;
}

export interface ReAssessmentRecord {
  skillName: string;
  beforeScore: number;
  currentScore: number;
  targetScore: number;
  dateUpdated: string;
}

export interface CareerReadinessBreakdown {
  skillProficiency: number; // 35%
  assessments: number; // 15%
  projects: number; // 15%
  aptitude: number; // 10%
  personalityAlignment: number; // 10%
  roadmapProgress: number; // 15%
}

export type ReadinessTier = 'NEEDS IMPROVEMENT' | 'NEARLY READY' | 'CAREER READY';

export interface CareerReadinessResult {
  totalScore: number; // 0 - 100
  tier: ReadinessTier;
  breakdown: CareerReadinessBreakdown;
  summary: string;
  actionableNextStep: string;
}

export interface JobMatch {
  id: string;
  title: string;
  organization: string;
  sectorId: SectorId;
  sectorName: string;
  location: string;
  type: 'Full-Time' | 'Trainee' | 'Govt Service' | 'Research Fellowship' | 'Apprenticeship';
  salaryRange: string;
  requiredSkills: string[];
  matchScore: number; // 0 - 100
  status: 'CAREER READY' | 'NEARLY READY' | 'SKILL DEVELOPMENT NEEDED';
  keyHighlights: string;
  description?: string;
}
