/**
 * Career Readiness Calculation Engine
 * Computes the unified Career Readiness Score:
 * - Skill Proficiency: 35%
 * - Assessments: 15%
 * - Projects: 15%
 * - Aptitude: 10%
 * - Personality Alignment: 10%
 * - Roadmap Progress: 15%
 *
 * Tiers:
 * 0–54: NEEDS IMPROVEMENT
 * 55–74: NEARLY READY
 * 75–100: CAREER READY
 */

import { Career, CareerReadinessResult, RoadmapWeek, StudentProfile, ReadinessTier } from '../types';

export function calculateCareerReadiness(
  student: StudentProfile,
  targetCareer: Career,
  roadmap: RoadmapWeek[]
): CareerReadinessResult {
  // 1. Skill Proficiency (35%)
  let totalReqWeight = 0;
  let earnedSkillScore = 0;

  targetCareer.requiredSkills.forEach((req) => {
    const weight = req.importance === 'CRITICAL' ? 1.5 : req.importance === 'IMPORTANT' ? 1.0 : 0.8;
    totalReqWeight += weight;

    const studentSkill = student.skills.find(
      (s) =>
        s.name.toLowerCase().trim() === req.skillName.toLowerCase().trim() ||
        s.name.toLowerCase().includes(req.skillName.toLowerCase()) ||
        req.skillName.toLowerCase().includes(s.name.toLowerCase())
    );

    const level = studentSkill ? studentSkill.level : 0;
    const ratio = Math.min(1.0, level / req.requiredLevel);
    earnedSkillScore += weight * ratio * 100;
  });

  const skillProficiencyScore = totalReqWeight > 0 ? Math.round(earnedSkillScore / totalReqWeight) : 50;

  // 2. Assessments (15%)
  // Baseline assessment average based on academic CGPA and aptitude + verified interview simulator tests
  const academicBase = (student.cgpa / 10) * 100;
  const aptAvg = (
    student.aptitude.quantitative +
    student.aptitude.logical +
    student.aptitude.verbal +
    student.aptitude.dataInterpretation +
    student.aptitude.problemSolving +
    student.aptitude.spatial
  ) / 6;
  let assessmentScore = Math.round(academicBase * 0.4 + aptAvg * 0.6);
  if (student.assessments && student.assessments.length > 0) {
    const interviewAvg = Math.round(
      student.assessments.reduce((sum, a) => sum + (a.score / a.total) * 100, 0) / student.assessments.length
    );
    assessmentScore = Math.round(assessmentScore * 0.5 + interviewAvg * 0.5);
  }

  // 3. Projects (15%)
  let projectScore = 30;
  const completedProjects = student.projects.filter((p) => p.completed);
  if (completedProjects.length >= 3) projectScore = 95;
  else if (completedProjects.length === 2) projectScore = 85;
  else if (completedProjects.length === 1) projectScore = 70;
  else if (student.projects.length > 0) projectScore = 55;

  // 4. Aptitude Fit (10%)
  const apt = student.aptitude;
  let aptitudeFitScore = 60;
  switch (targetCareer.sectorId) {
    case 'automotive-ev':
    case 'eng-manufacturing':
    case 'energy-renewable':
      aptitudeFitScore = Math.round(apt.problemSolving * 0.4 + apt.spatial * 0.35 + apt.quantitative * 0.25);
      break;
    case 'banking-finance':
      aptitudeFitScore = Math.round(apt.dataInterpretation * 0.4 + apt.quantitative * 0.35 + apt.logical * 0.25);
      break;
    case 'aerospace-defence':
      aptitudeFitScore = Math.round(apt.spatial * 0.4 + apt.problemSolving * 0.35 + apt.quantitative * 0.25);
      break;
    case 'healthcare':
      aptitudeFitScore = Math.round(apt.problemSolving * 0.35 + apt.verbal * 0.35 + apt.dataInterpretation * 0.3);
      break;
    case 'design-creative':
      aptitudeFitScore = Math.round(apt.spatial * 0.5 + apt.problemSolving * 0.3 + apt.verbal * 0.2);
      break;
    case 'govt-public':
      aptitudeFitScore = Math.round(apt.verbal * 0.45 + apt.logical * 0.3 + apt.problemSolving * 0.25);
      break;
    default:
      aptitudeFitScore = Math.round(apt.problemSolving * 0.4 + apt.logical * 0.3 + apt.quantitative * 0.3);
      break;
  }

  // 5. Personality Alignment (10%)
  const pers = student.personality;
  let personalityFitScore = 60;
  switch (targetCareer.sectorId) {
    case 'automotive-ev':
    case 'eng-manufacturing':
    case 'aerospace-defence':
    case 'energy-renewable':
      personalityFitScore = Math.round(pers.realistic * 0.55 + pers.investigative * 0.45);
      break;
    case 'banking-finance':
      personalityFitScore = Math.round(pers.conventional * 0.6 + pers.investigative * 0.4);
      break;
    case 'healthcare':
      personalityFitScore = Math.round(pers.social * 0.6 + pers.investigative * 0.4);
      break;
    case 'design-creative':
      personalityFitScore = Math.round(pers.artistic * 0.7 + pers.investigative * 0.3);
      break;
    case 'govt-public':
      personalityFitScore = Math.round(pers.social * 0.4 + pers.conventional * 0.35 + pers.enterprising * 0.25);
      break;
    default:
      personalityFitScore = Math.round(pers.investigative * 0.5 + pers.enterprising * 0.5);
      break;
  }

  // 6. Roadmap Progress (15%)
  let totalActivities = 0;
  let completedActivities = 0;
  roadmap.forEach((week) => {
    week.activities.forEach((act) => {
      totalActivities++;
      if (act.completed) completedActivities++;
    });
  });

  const roadmapProgressScore = totalActivities > 0 ? Math.round((completedActivities / totalActivities) * 100) : 0;

  // Weighted Combination
  const totalScore = Math.round(
    skillProficiencyScore * 0.35 +
    assessmentScore * 0.15 +
    projectScore * 0.15 +
    aptitudeFitScore * 0.10 +
    personalityFitScore * 0.10 +
    roadmapProgressScore * 0.15
  );

  let tier: ReadinessTier = 'NEEDS IMPROVEMENT';
  if (totalScore >= 75) {
    tier = 'CAREER READY';
  } else if (totalScore >= 55) {
    tier = 'NEARLY READY';
  } else {
    tier = 'NEEDS IMPROVEMENT';
  }

  let summary = '';
  let actionableNextStep = '';

  if (tier === 'CAREER READY') {
    summary = `Candidate exhibits outstanding multi-factor preparedness (${totalScore}/100) for ${targetCareer.name}. Strong domain skills and verified project evidence align with entry-to-mid career hiring bars.`;
    actionableNextStep = 'Proceed to Job-Role Matching and submit targeted applications to verified industry partner listings.';
  } else if (tier === 'NEARLY READY') {
    summary = `Candidate demonstrates high foundational aptitude (${totalScore}/100), but requires targeted project completion and resolution of remaining priority skill gaps to reach full hiring standards.`;
    actionableNextStep = 'Focus on Weeks 7–9 capstone project execution and complete the Phase 4 Re-Assessment sprint to break 75+ points.';
  } else {
    summary = `Candidate is in the discovery & development phase (${totalScore}/100). Foundational domain theory and core technical toolchains require focused attention.`;
    actionableNextStep = 'Begin Phase 1 of the personalized roadmap, complete foundational problem sets, and log first project milestone.';
  }

  return {
    totalScore,
    tier,
    breakdown: {
      skillProficiency: skillProficiencyScore,
      assessments: assessmentScore,
      projects: projectScore,
      aptitude: aptitudeFitScore,
      personalityAlignment: personalityFitScore,
      roadmapProgress: roadmapProgressScore,
    },
    summary,
    actionableNextStep,
  };
}
