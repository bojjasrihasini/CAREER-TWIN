/**
 * Skill Gap Analysis Engine
 * Compares Current Student Skills vs Industry Benchmarks for the Selected Target Career.
 * Classifies skills into:
 * - MET (✓)
 * - WEAK (⚠)
 * - MISSING (❌)
 * - PRIORITY (🔥)
 */

import { Career, SkillGapItem, StudentProfile, SkillGapStatus } from '../types';

export function calculateSkillGaps(student: StudentProfile, targetCareer: Career): SkillGapItem[] {
  return targetCareer.requiredSkills.map((req) => {
    // Find matching student skill
    const studentSkill = student.skills.find(
      (s) =>
        s.name.toLowerCase().trim() === req.skillName.toLowerCase().trim() ||
        s.name.toLowerCase().includes(req.skillName.toLowerCase()) ||
        req.skillName.toLowerCase().includes(s.name.toLowerCase())
    );

    const currentScore = studentSkill ? studentSkill.level : 0;
    const requiredScore = req.requiredLevel;
    const gap = Math.max(0, requiredScore - currentScore);

    let status: SkillGapStatus = 'MET';
    let priority: 'HIGH' | 'MEDIUM' | 'LOW' = 'LOW';

    if (!studentSkill || currentScore === 0) {
      status = 'MISSING';
      priority = req.importance === 'CRITICAL' ? 'HIGH' : req.importance === 'IMPORTANT' ? 'HIGH' : 'MEDIUM';
    } else if (currentScore >= requiredScore) {
      status = 'MET';
      priority = 'LOW';
    } else if (gap >= 25 && req.importance === 'CRITICAL') {
      status = 'PRIORITY';
      priority = 'HIGH';
    } else {
      status = 'WEAK';
      priority = req.importance === 'CRITICAL' ? 'HIGH' : gap >= 20 ? 'MEDIUM' : 'LOW';
    }

    // Explicit check: If marked PRIORITY or CRITICAL with high gap
    if (req.importance === 'CRITICAL' && gap > 20) {
      status = 'PRIORITY';
      priority = 'HIGH';
    }

    let recommendation = '';
    if (status === 'MET') {
      recommendation = `Competency standard verified (${currentScore}/${requiredScore}). Maintain with advanced project application.`;
    } else if (status === 'PRIORITY') {
      recommendation = `Critical domain prerequisite! High gap of ${gap} pts. Needs immediate intensive sprint in Weeks 1–4.`;
    } else if (status === 'MISSING') {
      recommendation = `Foundational gap: Not present in current profile. Begin core theory and structured hands-on drills.`;
    } else {
      recommendation = `Solid basis (${currentScore}/${requiredScore}), but needs refinement (+${gap} pts) through real-world casework.`;
    }

    return {
      skillName: req.skillName,
      category: req.category,
      currentScore,
      requiredScore,
      gap,
      priority,
      status,
      recommendation,
    };
  });
}
