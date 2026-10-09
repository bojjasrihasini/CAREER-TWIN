/**
 * Career Matching Algorithm
 * Computes multi-sector fit using weighted multi-dimensional profile analysis:
 * - Academic Fit: 15%
 * - Skill Fit: 25%
 * - Interest Fit: 15%
 * - Aptitude Fit: 15%
 * - Personality Fit: 10%
 * - Project Experience: 10%
 * - Certification / Achievement Fit: 10%
 */

import { Career, CareerMatchResult, StudentProfile, SectorId } from '../types';
import { CAREERS, SECTORS } from '../data/sectorsAndCareers';

export function calculateCareerMatches(student: StudentProfile): CareerMatchResult[] {
  const results: CareerMatchResult[] = CAREERS.map((career) => {
    // 1. Academic Fit (15%)
    let academicScore = 50;
    const branchLower = student.branch.toLowerCase();
    const degreeLower = student.degree.toLowerCase();
    const careerNameLower = career.name.toLowerCase();
    const sectorNameLower = career.sectorName.toLowerCase();

    // Check branch keywords
    const branchKeywords = branchLower.split(/\s+/);
    const academicSubjectMatches = student.subjects.filter((s) => {
      const sLower = s.toLowerCase();
      return (
        career.requiredSkills.some((rs) => rs.skillName.toLowerCase().includes(sLower) || sLower.includes(rs.skillName.toLowerCase())) ||
        career.description.toLowerCase().includes(sLower)
      );
    });

    if (academicSubjectMatches.length >= 2) academicScore += 35;
    else if (academicSubjectMatches.length === 1) academicScore += 20;

    // Sector-specific branch resonance
    if (career.sectorId === 'automotive-ev' && (branchLower.includes('mech') || branchLower.includes('auto') || branchLower.includes('elec'))) academicScore += 20;
    if (career.sectorId === 'banking-finance' && (branchLower.includes('fin') || branchLower.includes('com') || branchLower.includes('econ'))) academicScore += 20;
    if (career.sectorId === 'healthcare' && (branchLower.includes('health') || branchLower.includes('bio') || branchLower.includes('pharm'))) academicScore += 20;
    if (career.sectorId === 'aerospace-defence' && (branchLower.includes('aero') || branchLower.includes('avio') || branchLower.includes('elec'))) academicScore += 20;
    if (career.sectorId === 'design-creative' && (branchLower.includes('des') || branchLower.includes('art') || branchLower.includes('comm'))) academicScore += 20;
    if (career.sectorId === 'agri-environment' && (branchLower.includes('agri') || branchLower.includes('bio') || branchLower.includes('env'))) academicScore += 20;
    if (career.sectorId === 'govt-public' && (branchLower.includes('pol') || branchLower.includes('pub') || branchLower.includes('admin') || student.cgpa >= 7.5)) academicScore += 15;
    if (career.sectorId === 'energy-renewable' && (branchLower.includes('elec') || branchLower.includes('ener') || branchLower.includes('power'))) academicScore += 20;
    if (career.sectorId === 'logistics-supply' && (branchLower.includes('oper') || branchLower.includes('supply') || branchLower.includes('mgmt'))) academicScore += 20;
    if (career.sectorId === 'it-software' && (branchLower.includes('comp') || branchLower.includes('data') || branchLower.includes('info'))) academicScore += 20;

    academicScore = Math.min(100, Math.max(30, academicScore));

    // 2. Skill Fit (25%)
    let totalRequiredWeight = 0;
    let earnedSkillWeight = 0;

    career.requiredSkills.forEach((req) => {
      const weight = req.importance === 'CRITICAL' ? 1.5 : req.importance === 'IMPORTANT' ? 1.0 : 0.7;
      totalRequiredWeight += weight * req.requiredLevel;

      const studentSkill = student.skills.find(
        (s) => s.name.toLowerCase().includes(req.skillName.toLowerCase()) || req.skillName.toLowerCase().includes(s.name.toLowerCase())
      );

      if (studentSkill) {
        earnedSkillWeight += weight * Math.min(req.requiredLevel, studentSkill.level);
      }
    });

    const skillScore = totalRequiredWeight > 0 ? Math.min(100, Math.round((earnedSkillWeight / totalRequiredWeight) * 100)) : 50;

    // 3. Interest Fit (15%)
    let interestScore = 40;
    const studentInterests = [
      ...student.interests.careerInterests,
      ...student.interests.subjectsLiked,
      ...student.interests.activitiesEnjoyed,
    ].map((i) => i.toLowerCase());

    let interestMatches = 0;
    studentInterests.forEach((interest) => {
      if (
        careerNameLower.includes(interest) ||
        sectorNameLower.includes(interest) ||
        career.description.toLowerCase().includes(interest) ||
        career.requiredSkills.some((rs) => rs.skillName.toLowerCase().includes(interest))
      ) {
        interestMatches++;
      }
    });

    interestScore += Math.min(60, interestMatches * 15);
    interestScore = Math.min(100, interestScore);

    // 4. Aptitude Fit (15%)
    let aptitudeScore = 50;
    const apt = student.aptitude;
    switch (career.sectorId) {
      case 'automotive-ev':
      case 'eng-manufacturing':
      case 'energy-renewable':
        aptitudeScore = (apt.problemSolving * 0.35 + apt.spatial * 0.35 + apt.quantitative * 0.3);
        break;
      case 'banking-finance':
        aptitudeScore = (apt.dataInterpretation * 0.4 + apt.quantitative * 0.35 + apt.logical * 0.25);
        break;
      case 'aerospace-defence':
        aptitudeScore = (apt.spatial * 0.4 + apt.problemSolving * 0.35 + apt.quantitative * 0.25);
        break;
      case 'healthcare':
        aptitudeScore = (apt.problemSolving * 0.35 + apt.verbal * 0.35 + apt.dataInterpretation * 0.3);
        break;
      case 'design-creative':
        aptitudeScore = (apt.spatial * 0.5 + apt.problemSolving * 0.3 + apt.verbal * 0.2);
        break;
      case 'agri-environment':
        aptitudeScore = (apt.problemSolving * 0.35 + apt.dataInterpretation * 0.35 + apt.spatial * 0.3);
        break;
      case 'govt-public':
        aptitudeScore = (apt.verbal * 0.4 + apt.logical * 0.3 + apt.problemSolving * 0.3);
        break;
      case 'logistics-supply':
        aptitudeScore = (apt.dataInterpretation * 0.4 + apt.logical * 0.35 + apt.problemSolving * 0.25);
        break;
      case 'it-software':
        aptitudeScore = (apt.logical * 0.4 + apt.dataInterpretation * 0.35 + apt.problemSolving * 0.25);
        break;
      default:
        aptitudeScore = (apt.problemSolving * 0.3 + apt.logical * 0.3 + apt.verbal * 0.4);
        break;
    }
    aptitudeScore = Math.round(aptitudeScore);

    // 5. Personality Fit (10%)
    let personalityScore = 50;
    const pers = student.personality;
    switch (career.sectorId) {
      case 'automotive-ev':
      case 'eng-manufacturing':
      case 'aerospace-defence':
      case 'energy-renewable':
        personalityScore = pers.realistic * 0.55 + pers.investigative * 0.45;
        break;
      case 'banking-finance':
        personalityScore = pers.conventional * 0.6 + pers.investigative * 0.4;
        break;
      case 'healthcare':
        personalityScore = pers.social * 0.6 + pers.investigative * 0.4;
        break;
      case 'design-creative':
      case 'media-comm':
        personalityScore = pers.artistic * 0.7 + pers.investigative * 0.3;
        break;
      case 'agri-environment':
        personalityScore = pers.realistic * 0.45 + pers.investigative * 0.4 + pers.social * 0.15;
        break;
      case 'govt-public':
        personalityScore = pers.social * 0.4 + pers.conventional * 0.35 + pers.enterprising * 0.25;
        break;
      case 'logistics-supply':
        personalityScore = pers.conventional * 0.45 + pers.enterprising * 0.35 + pers.realistic * 0.2;
        break;
      case 'it-software':
      case 'science-research':
        personalityScore = pers.investigative * 0.6 + pers.conventional * 0.4;
        break;
      default:
        personalityScore = pers.enterprising * 0.5 + pers.investigative * 0.5;
        break;
    }
    personalityScore = Math.round(personalityScore);

    // 6. Project Experience Fit (10%)
    let projectExpScore = 30;
    const relevantProjects = student.projects.filter((p) => {
      const text = (p.name + ' ' + p.description + ' ' + p.technologies.join(' ')).toLowerCase();
      return (
        text.includes(career.name.toLowerCase().split(' ')[0]) ||
        text.includes(career.sectorName.toLowerCase().split(' ')[0]) ||
        career.requiredSkills.some((rs) => text.includes(rs.skillName.toLowerCase()))
      );
    });

    if (relevantProjects.length >= 2) projectExpScore = 95;
    else if (relevantProjects.length === 1) projectExpScore = relevantProjects[0].level === 'Industry/Capstone' ? 85 : 70;
    else if (student.projects.length > 0) projectExpScore = 50;

    // 7. Certification & Achievements Fit (10%)
    let certScore = 35;
    const relevantCerts = student.certifications.filter((c) => {
      const text = (c.name + ' ' + c.skillsGained.join(' ')).toLowerCase();
      return (
        career.importantCertifications.some((ic) => text.includes(ic.toLowerCase().split(' ')[0])) ||
        text.includes(career.sectorName.toLowerCase().split(' ')[0]) ||
        career.requiredSkills.some((rs) => text.includes(rs.skillName.toLowerCase()))
      );
    });

    if (relevantCerts.length >= 1) certScore += 45;
    if (student.achievements.length >= 1) certScore += 20;
    certScore = Math.min(100, certScore);

    // Weighted Overall Career Match Score
    const matchScore = Math.round(
      academicScore * 0.15 +
      skillScore * 0.25 +
      interestScore * 0.15 +
      aptitudeScore * 0.15 +
      personalityScore * 0.10 +
      projectExpScore * 0.10 +
      certScore * 0.10
    );

    // Generate clear, explainable reasons
    const reasons: string[] = [];
    if (academicScore >= 75) {
      reasons.push(`Strong academic alignment with ${student.degree} in ${student.branch}`);
    }
    if (aptitudeScore >= 80) {
      reasons.push(`Superior cognitive aptitude profile (${aptitudeScore}/100) tuned for this domain`);
    }
    if (skillScore >= 60) {
      reasons.push(`Established core competencies matching ${Math.round(skillScore)}% of industry benchmarks`);
    } else {
      reasons.push(`High transferable foundations; key technical gaps to address via guided roadmap`);
    }
    if (personalityScore >= 75) {
      reasons.push(`High personality dimension congruence (RIASEC alignment: ${personalityScore}%)`);
    }
    if (relevantProjects.length > 0) {
      reasons.push(`Direct project portfolio evidence in "${relevantProjects[0].name}"`);
    }
    if (student.interests.careerInterests.some((ci) => ci.toLowerCase().includes(career.name.toLowerCase().split(' ')[0]))) {
      reasons.push(`Explicit student passion and self-identified career aspiration`);
    }

    return {
      careerId: career.id,
      careerName: career.name,
      sectorId: career.sectorId,
      sectorName: career.sectorName,
      matchScore,
      breakdown: {
        academicFit: academicScore,
        skillFit: skillScore,
        interestFit: interestScore,
        aptitudeFit: aptitudeScore,
        personalityFit: personalityScore,
        projectExp: projectExpScore,
        certAchievement: certScore,
      },
      reasons,
      tier: 'RECOMMENDED', // will partition below
    };
  });

  // Sort descending by match score
  results.sort((a, b) => b.matchScore - a.matchScore);

  // Top 3 are RECOMMENDED, others are ALTERNATIVE
  return results.map((r, idx) => ({
    ...r,
    tier: idx < 3 ? 'RECOMMENDED' : 'ALTERNATIVE',
  }));
}

export function identifyTopSectors(matches: CareerMatchResult[]): { sectorId: SectorId; sectorName: string; averageScore: number; topCareer: string }[] {
  const sectorMap = new Map<SectorId, { total: number; count: number; name: string; topCareer: string; topScore: number }>();

  matches.forEach((m) => {
    const existing = sectorMap.get(m.sectorId);
    if (!existing) {
      sectorMap.set(m.sectorId, {
        total: m.matchScore,
        count: 1,
        name: m.sectorName,
        topCareer: m.careerName,
        topScore: m.matchScore,
      });
    } else {
      existing.total += m.matchScore;
      existing.count += 1;
      if (m.matchScore > existing.topScore) {
        existing.topCareer = m.careerName;
        existing.topScore = m.matchScore;
      }
    }
  });

  const list: { sectorId: SectorId; sectorName: string; averageScore: number; topCareer: string }[] = [];
  sectorMap.forEach((v, k) => {
    list.push({
      sectorId: k,
      sectorName: v.name,
      averageScore: Math.round(v.total / v.count),
      topCareer: v.topCareer,
    });
  });

  return list.sort((a, b) => b.averageScore - a.averageScore);
}
