/**
 * AI Personalized Roadmap Generator
 * Builds a structured, progressive 12-week development roadmap:
 * - Phase 1: Weeks 1–3: Core Foundations & Critical Gaps
 * - Phase 2: Weeks 4–6: Advanced Domain Theory & Practical Drills
 * - Phase 3: Weeks 7–9: Systems Integration & Capstone Project Execution
 * - Phase 4: Weeks 10–12: Industry Benchmarking, Re-Assessment & Interview/Job Readiness
 *
 * Each week features:
 * - LEARN (Concepts, industry standards, theory)
 * - PRACTICE (Coding drills, quantitative sets, simulation models, labs)
 * - ASSESS (Checkpoints, quiz modules, review rubrics)
 * - BUILD (Tangible portfolio deliverables and verifiable artifacts)
 */

import { Career, RoadmapWeek, SkillGapItem, StudentProfile } from '../types';

export function generatePersonalizedRoadmap(
  student: StudentProfile,
  targetCareer: Career,
  gaps: SkillGapItem[]
): RoadmapWeek[] {
  // Sort gaps by priority so high priority/critical skills are scheduled earlier
  const priorityGaps = [...gaps].sort((a, b) => {
    const priorityWeight = { HIGH: 3, MEDIUM: 2, LOW: 1 };
    return priorityWeight[b.priority] - priorityWeight[a.priority] || b.gap - a.gap;
  });

  const skill1 = priorityGaps[0]?.skillName || targetCareer.requiredSkills[0]?.skillName || 'Domain Core';
  const skill2 = priorityGaps[1]?.skillName || targetCareer.requiredSkills[1]?.skillName || 'Advanced Analysis';
  const skill3 = priorityGaps[2]?.skillName || targetCareer.requiredSkills[2]?.skillName || 'Systems Architecture';
  const skill4 = priorityGaps[3]?.skillName || targetCareer.requiredSkills[3]?.skillName || 'Professional Standards';

  const project1 = targetCareer.recommendedProjects[0] || {
    title: `${targetCareer.name} Prototype`,
    evidenceDeliverable: 'Working model and documentation',
  };
  const project2 = targetCareer.recommendedProjects[1] || {
    title: 'Industry Case Simulation',
    evidenceDeliverable: 'Comprehensive analytical report',
  };

  const weeks: RoadmapWeek[] = [
    // PHASE 1: FOUNDATIONS & CRITICAL GAPS (Weeks 1-3)
    {
      weekNumber: 1,
      theme: `Foundations of ${skill1}`,
      phase: 'FOUNDATION',
      activities: [
        {
          id: 'w1-act-1',
          title: `Core Fundamentals & Theory: ${skill1}`,
          description: `Study underlying principles, mathematical formulations, and industry terminology for ${skill1}.`,
          type: 'LEARN',
          estimatedHours: 6,
          completed: false,
          resourceSuggestion: `Review foundational textbooks & ISO/industry standard documentation for ${targetCareer.sectorName}.`,
        },
        {
          id: 'w1-act-2',
          title: `Targeted Problem Sets & Drills`,
          description: `Complete 25 guided exercises focusing on standard scenarios and edge-case calculations.`,
          type: 'PRACTICE',
          estimatedHours: 5,
          completed: false,
          resourceSuggestion: 'Domain drill repository & textbook review problems.',
        },
        {
          id: 'w1-act-3',
          title: `Diagnostic Checkpoint 1`,
          description: `Self-assessment quiz covering key formulas, conceptual traps, and baseline workflows.`,
          type: 'ASSESS',
          estimatedHours: 2,
          completed: false,
        },
        {
          id: 'w1-act-4',
          title: `Mini-Artifact: Setup & Verification`,
          description: `Configure necessary software tooling/workbenches and construct initial baseline environment.`,
          type: 'BUILD',
          estimatedHours: 4,
          completed: false,
        },
      ],
    },
    {
      weekNumber: 2,
      theme: `Deepening ${skill1} & Introducing ${skill2}`,
      phase: 'FOUNDATION',
      activities: [
        {
          id: 'w2-act-1',
          title: `Systematic Analysis in ${skill1}`,
          description: `Explore non-linear behavior, standard configurations, and failure modes.`,
          type: 'LEARN',
          estimatedHours: 6,
          completed: false,
        },
        {
          id: 'w2-act-2',
          title: `Hands-on Modeling / Scenario Execution`,
          description: `Build sample test pipelines or analytical spreadsheets with sample parameter inputs.`,
          type: 'PRACTICE',
          estimatedHours: 6,
          completed: false,
        },
        {
          id: 'w2-act-3',
          title: `Peer / Mentor Rubric Review`,
          description: `Review results against published industry benchmarks and calculate error margin.`,
          type: 'ASSESS',
          estimatedHours: 2,
          completed: false,
        },
        {
          id: 'w2-act-4',
          title: `Module 1 Benchmark Deliverable`,
          description: `Document a verified calculation notebook or simulation trace demonstrating error < 3%.`,
          type: 'BUILD',
          estimatedHours: 4,
          completed: false,
        },
      ],
    },
    {
      weekNumber: 3,
      theme: `Core Competencies in ${skill2}`,
      phase: 'FOUNDATION',
      activities: [
        {
          id: 'w3-act-1',
          title: `Theory & Industry Standards for ${skill2}`,
          description: `Master regulatory compliance, best practices, and protocol standards.`,
          type: 'LEARN',
          estimatedHours: 5,
          completed: false,
        },
        {
          id: 'w3-act-2',
          title: `Comprehensive Case-Study Dissection`,
          description: `Reverse-engineer a landmark published case or real-world industrial incident.`,
          type: 'PRACTICE',
          estimatedHours: 6,
          completed: false,
        },
        {
          id: 'w3-act-3',
          title: `Mid-Foundation Knowledge Exam`,
          description: `Timed multiple-choice and short-answer assessment covering Weeks 1–3 skills.`,
          type: 'ASSESS',
          estimatedHours: 2,
          completed: false,
        },
        {
          id: 'w3-act-4',
          title: `Phase 1 Milestone Presentation`,
          description: `Synthesize foundational discoveries in a 5-slide technical executive summary.`,
          type: 'BUILD',
          estimatedHours: 3,
          completed: false,
        },
      ],
    },

    // PHASE 2: CORE DEEP-DIVE & PRACTICE (Weeks 4-6)
    {
      weekNumber: 4,
      theme: `Advanced Applications of ${skill2} & ${skill3}`,
      phase: 'DEEP_DIVE',
      activities: [
        {
          id: 'w4-act-1',
          title: `Advanced Architectural Patterns in ${skill3}`,
          description: `Study scalable system integration, modularity, and high-reliability paradigms.`,
          type: 'LEARN',
          estimatedHours: 6,
          completed: false,
        },
        {
          id: 'w4-act-2',
          title: `Complex Stress-Testing Drills`,
          description: `Simulate extreme operational constraints (thermal, financial, traffic, or load spikes).`,
          type: 'PRACTICE',
          estimatedHours: 7,
          completed: false,
        },
        {
          id: 'w4-act-3',
          title: `Code / Calculation Audit Checkpoint`,
          description: `Inspect edge cases and verify adherence to safety standards.`,
          type: 'ASSESS',
          estimatedHours: 2,
          completed: false,
        },
        {
          id: 'w4-act-4',
          title: `Mini-Project Component Prototype`,
          description: `Create initial functional module for ${project1.title}.`,
          type: 'BUILD',
          estimatedHours: 5,
          completed: false,
        },
      ],
    },
    {
      weekNumber: 5,
      theme: `Mastering ${skill3} & Toolchains`,
      phase: 'DEEP_DIVE',
      activities: [
        {
          id: 'w5-act-1',
          title: `Professional Software / Tooling Workflows`,
          description: `In-depth mastery of primary industry tools (${targetCareer.requiredSkills.map((s) => s.skillName).slice(0, 3).join(', ')}).`,
          type: 'LEARN',
          estimatedHours: 6,
          completed: false,
        },
        {
          id: 'w5-act-2',
          title: `Speed & Precision Drills`,
          description: `Execute timed workflow challenges to achieve industry-standard productivity.`,
          type: 'PRACTICE',
          estimatedHours: 6,
          completed: false,
        },
        {
          id: 'w5-act-3',
          title: `Tooling Proficiency Test`,
          description: `Validate software/analytical fluency via practical timed challenge.`,
          type: 'ASSESS',
          estimatedHours: 2,
          completed: false,
        },
        {
          id: 'w5-act-4',
          title: `Automated Pipeline / Template Scaffold`,
          description: `Build reusable templates or automation scripts to accelerate project workflows.`,
          type: 'BUILD',
          estimatedHours: 4,
          completed: false,
        },
      ],
    },
    {
      weekNumber: 6,
      theme: `Cross-Functional Integration & ${skill4}`,
      phase: 'DEEP_DIVE',
      activities: [
        {
          id: 'w6-act-1',
          title: `Inter-Disciplinary Dependencies`,
          description: `Study how ${targetCareer.name} interfaces with finance, compliance, and executive stakeholders.`,
          type: 'LEARN',
          estimatedHours: 5,
          completed: false,
        },
        {
          id: 'w6-act-2',
          title: `Regulatory & Safety Compliance Audit Drills`,
          description: `Review industry case files for regulatory deviations and identify compliance mitigations.`,
          type: 'PRACTICE',
          estimatedHours: 5,
          completed: false,
        },
        {
          id: 'w6-act-3',
          title: `Mid-Program Re-Assessment 1`,
          description: `Take a simulated mid-course skill gap re-assessment to measure score improvements.`,
          type: 'ASSESS',
          estimatedHours: 3,
          completed: false,
        },
        {
          id: 'w6-act-4',
          title: `Core Capstone Architecture Plan`,
          description: `Complete the complete engineering specification for ${project1.title}.`,
          type: 'BUILD',
          estimatedHours: 5,
          completed: false,
        },
      ],
    },

    // PHASE 3: APPLICATION & INDUSTRY PROJECTS (Weeks 7-9)
    {
      weekNumber: 7,
      theme: `Project 1 Execution: ${project1.title}`,
      phase: 'APPLICATION',
      activities: [
        {
          id: 'w7-act-1',
          title: `Implementation Sprint: Core Logic & Subsystems`,
          description: `Build the core operating modules for ${project1.title}.`,
          type: 'BUILD',
          estimatedHours: 8,
          completed: false,
        },
        {
          id: 'w7-act-2',
          title: `Experimental Validation & Data Verification`,
          description: `Run physical tests, software unit tests, or empirical statistical checks.`,
          type: 'PRACTICE',
          estimatedHours: 5,
          completed: false,
        },
        {
          id: 'w7-act-3',
          title: `Intermediate Project Milestone Review`,
          description: `Verify system output against expected industry acceptance criteria.`,
          type: 'ASSESS',
          estimatedHours: 2,
          completed: false,
        },
        {
          id: 'w7-act-4',
          title: `Documentation & Git/Portfolio Artifact`,
          description: `Publish schematics, source scripts, and methodology notes.`,
          type: 'BUILD',
          estimatedHours: 4,
          completed: false,
        },
      ],
    },
    {
      weekNumber: 8,
      theme: `Finalizing Project 1 & Evidence Deliverable`,
      phase: 'APPLICATION',
      activities: [
        {
          id: 'w8-act-1',
          title: `Optimization & Edge-Case Hardening`,
          description: `Fine-tune performance parameters and resolve performance bottlenecks.`,
          type: 'PRACTICE',
          estimatedHours: 6,
          completed: false,
        },
        {
          id: 'w8-act-2',
          title: `Project 1 Final Deliverable: ${project1.evidenceDeliverable}`,
          description: `Complete final deliverable: ${project1.evidenceDeliverable}.`,
          type: 'BUILD',
          estimatedHours: 7,
          completed: false,
        },
        {
          id: 'w8-act-3',
          title: `Deliverable Evaluation against Industry Rubric`,
          description: `Score the project deliverable across accuracy, robustness, documentation, and business utility.`,
          type: 'ASSESS',
          estimatedHours: 2,
          completed: false,
        },
        {
          id: 'w8-act-4',
          title: `Executive Video / Presentation Walkthrough`,
          description: `Record a 3-minute executive presentation demonstrating working results.`,
          type: 'BUILD',
          estimatedHours: 3,
          completed: false,
        },
      ],
    },
    {
      weekNumber: 9,
      theme: `Project 2 Execution: ${project2.title}`,
      phase: 'APPLICATION',
      activities: [
        {
          id: 'w9-act-1',
          title: `Secondary Capstone Sprint: ${project2.title}`,
          description: `Develop second portfolio piece to demonstrate versatility across adjacent sectors.`,
          type: 'BUILD',
          estimatedHours: 8,
          completed: false,
        },
        {
          id: 'w9-act-2',
          title: `Comparative Benchmarking Analysis`,
          description: `Compare project outcomes against standard commercial alternatives.`,
          type: 'PRACTICE',
          estimatedHours: 5,
          completed: false,
        },
        {
          id: 'w9-act-3',
          title: `Quality & Safety Assurance Sign-off`,
          description: `Verify that both portfolio projects meet professional publication standards.`,
          type: 'ASSESS',
          estimatedHours: 2,
          completed: false,
        },
        {
          id: 'w9-act-4',
          title: `Portfolio Proof of Work Assembly`,
          description: `Package code repositories, data notebooks, CAD renders, or reports into verifiable proof.`,
          type: 'BUILD',
          estimatedHours: 4,
          completed: false,
        },
      ],
    },

    // PHASE 4: MASTERY, RE-ASSESSMENT & JOB READINESS (Weeks 10-12)
    {
      weekNumber: 10,
      theme: 'Comprehensive Re-Assessment & Skill Calibration',
      phase: 'MASTERY',
      activities: [
        {
          id: 'w10-act-1',
          title: 'Full-Spectrum Domain Re-Assessment',
          description: 'Retake comprehensive cognitive, technical, and domain assessment to measure before vs after delta.',
          type: 'ASSESS',
          estimatedHours: 4,
          completed: false,
        },
        {
          id: 'w10-act-2',
          title: 'Gap Reconciliation & Targeted Patching',
          description: 'Identify any lingering weak scores and review concentrated drill sets.',
          type: 'PRACTICE',
          estimatedHours: 5,
          completed: false,
        },
        {
          id: 'w10-act-3',
          title: 'Career Readiness Score Calibration',
          description: 'Update the official Career Readiness score across all 6 weighted components.',
          type: 'ASSESS',
          estimatedHours: 2,
          completed: false,
        },
        {
          id: 'w10-act-4',
          title: 'Updated Competency Transcript',
          description: 'Generate verified CareerTwin skill transcript highlighting before vs after improvements.',
          type: 'BUILD',
          estimatedHours: 3,
          completed: false,
        },
      ],
    },
    {
      weekNumber: 11,
      theme: 'Industry Technical Interview & Scenario Prep',
      phase: 'MASTERY',
      activities: [
        {
          id: 'w11-act-1',
          title: `Technical Question Bank for ${targetCareer.name}`,
          description: 'Review 50 common technical, regulatory, and situational interview questions.',
          type: 'LEARN',
          estimatedHours: 5,
          completed: false,
        },
        {
          id: 'w11-act-2',
          title: 'Mock Technical Interview Simulation',
          description: 'Practice explaining portfolio project architectures and trade-offs under timed conditions.',
          type: 'PRACTICE',
          estimatedHours: 5,
          completed: false,
        },
        {
          id: 'w11-act-3',
          title: 'Interview Readiness Evaluation',
          description: 'Assess response clarity, technical precision, and domain vocabulary.',
          type: 'ASSESS',
          estimatedHours: 2,
          completed: false,
        },
        {
          id: 'w11-act-4',
          title: 'Tailored Resume & Portfolio Dossier',
          description: 'Format verifiable project links, certifications, and updated readiness metric.',
          type: 'BUILD',
          estimatedHours: 4,
          completed: false,
        },
      ],
    },
    {
      weekNumber: 12,
      theme: 'Job Role Matching & Career Placement Launch',
      phase: 'MASTERY',
      activities: [
        {
          id: 'w12-act-1',
          title: 'Direct Job Role Matching Evaluation',
          description: 'Review matched positions across public, private, and trainee roles based on readiness score.',
          type: 'ASSESS',
          estimatedHours: 3,
          completed: false,
        },
        {
          id: 'w12-act-2',
          title: 'Targeted Application Submission Strategy',
          description: 'Align job application statements with proven deliverables from Weeks 7–9.',
          type: 'PRACTICE',
          estimatedHours: 4,
          completed: false,
        },
        {
          id: 'w12-act-3',
          title: 'Final Career Readiness Verification',
          description: 'Verify status: CAREER READY (75–100) or NEARLY READY (55–74).',
          type: 'ASSESS',
          estimatedHours: 2,
          completed: false,
        },
        {
          id: 'w12-act-4',
          title: 'CareerTwin Readiness Certificate Generation',
          description: 'Finalize official Career Readiness dossier for recruitment and placement drives.',
          type: 'BUILD',
          estimatedHours: 3,
          completed: false,
        },
      ],
    },
  ];

  return weeks;
}
