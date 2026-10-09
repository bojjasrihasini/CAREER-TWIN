/**
 * Step 3: AI Student Profile Synthesis View
 * Generated multi-sector career persona synthesizing:
 * - Academic strengths
 * - Cognitive & Behavioral Signature (RIASEC)
 * - Established Strengths vs Deficits
 * - Development Priorities
 * Modern Clean Light Theme
 */

import React from 'react';
import { StudentProfile, CareerMatchResult } from '../types';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Layers,
  GraduationCap,
  Brain,
  ShieldCheck,
  Compass,
} from 'lucide-react';

interface Step3AIStudentProfileViewProps {
  student: StudentProfile;
  careerMatches: CareerMatchResult[];
  topSectors: { sectorName: string; averageScore: number; topCareer: string }[];
  onNextStep: () => void;
  onPrevStep: () => void;
}

export const Step3AIStudentProfileView: React.FC<Step3AIStudentProfileViewProps> = ({
  student,
  careerMatches,
  topSectors,
  onNextStep,
  onPrevStep,
}) => {
  // Compute strengths, weaknesses & development priorities
  const sortedSkills = [...student.skills].sort((a, b) => b.level - a.level);
  const skillStrengths = sortedSkills.filter((s) => s.level >= 65);
  const skillWeaknesses = sortedSkills.filter((s) => s.level < 55);

  // Top RIASEC Dimension
  const topRiasec = Object.entries(student.personality).sort((a, b) => b[1] - a[1]);
  const primaryTrait = topRiasec[0] || ['Realistic', 80];
  const secondaryTrait = topRiasec[1] || ['Investigative', 75];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header Context Banner */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
              Step 3 of 11 • Holistic Synthesis Engine
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs text-slate-500 font-medium">Cognitive Persona & Behavioral Signature</span>
          </div>
          <h2 className="text-2xl font-display font-bold text-slate-900 tracking-tight">
            AI Student Career Profile: {student.name}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
            Synthesized multi-dimensional profile integrating academics ({student.degree} in {student.branch}), cognitive aptitude, and vocational behavior.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={onPrevStep}
            className="px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-200"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Assessments</span>
          </button>
          <button
            onClick={onNextStep}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-sm hover:scale-[1.02]"
          >
            <span>Explore Matches</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Top 3 Analytical Summary Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-2">
          <div className="flex items-center gap-2 text-blue-600">
            <GraduationCap className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Academic Foundation</h3>
          </div>
          <p className="text-lg font-bold text-slate-900 tracking-tight">
            {student.degree} in {student.branch}
          </p>
          <p className="text-xs text-slate-500">
            {student.college} • <span className="font-mono text-blue-600 font-bold">{student.cgpa} CGPA</span>
          </p>
          <div className="pt-2 flex flex-wrap gap-1">
            {student.academicStrengths.slice(0, 3).map((st, i) => (
              <span key={i} className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-medium">
                {st}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-2">
          <div className="flex items-center gap-2 text-indigo-600">
            <Brain className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Cognitive & Behavioral Signature</h3>
          </div>
          <p className="text-lg font-bold text-slate-900 tracking-tight capitalize">
            {primaryTrait[0]} & {secondaryTrait[0]} Archetype
          </p>
          <p className="text-xs text-slate-500">
            Top Aptitude: Problem Solving (<span className="font-mono text-indigo-600 font-bold">{student.aptitude.problemSolving}%</span>) & Spatial (<span className="font-mono text-indigo-600 font-bold">{student.aptitude.spatial}%</span>)
          </p>
          <p className="text-[11px] text-slate-600 pt-1 leading-relaxed">
            Excels in structured analytical workflows with verifiable physical or quantitative deliverables.
          </p>
        </div>

        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-2">
          <div className="flex items-center gap-2 text-emerald-600">
            <Compass className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Strongest Industrial Sectors</h3>
          </div>
          <div className="space-y-1.5 pt-1">
            {topSectors.slice(0, 3).map((sec, i) => (
              <div key={i} className="flex items-center justify-between text-xs bg-slate-50 p-2 rounded-lg border border-slate-100">
                <span className="font-semibold text-slate-800">{sec.sectorName}</span>
                <span className="font-mono font-bold text-emerald-600">{sec.averageScore}% Fit</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Deep-Dive Grid: Competencies vs Deficits & Development Priorities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Established Skill Strengths */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <h3 className="font-bold text-slate-900 text-sm">Established Strengths (≥65)</h3>
          </div>
          <div className="space-y-2.5">
            {skillStrengths.length > 0 ? (
              skillStrengths.map((s) => (
                <div key={s.name} className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 text-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">{s.name}</span>
                    <span className="font-mono font-bold text-emerald-700">{s.level}/100</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${s.level}%` }} />
                  </div>
                  <span className="text-[10px] text-slate-500 block">{s.category} Competency</span>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-500">No high-level skills recorded yet.</p>
            )}
          </div>
        </div>

        {/* Identified Skill Deficits */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            <h3 className="font-bold text-slate-900 text-sm">Skill Deficits & Emerging Areas</h3>
          </div>
          <div className="space-y-2.5">
            {skillWeaknesses.length > 0 ? (
              skillWeaknesses.map((s) => (
                <div key={s.name} className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 text-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">{s.name}</span>
                    <span className="font-mono font-bold text-amber-700">{s.level}/100</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: `${s.level}%` }} />
                  </div>
                  <span className="text-[10px] text-amber-700 font-medium block">Requires targeted roadmap sprint</span>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-500">All current skills are above 55 points.</p>
            )}
          </div>
        </div>

        {/* Actionable Development Priorities */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <Flame className="w-4 h-4 text-blue-600" />
            <h3 className="font-bold text-slate-900 text-sm">Actionable Development Priorities</h3>
          </div>
          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200/70 space-y-1">
              <span className="font-bold text-blue-900 block">1. Priority 1: Domain Prerequisite Sprint</span>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Close foundational gaps in high-weight required skills before attempting complex capstone modules.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-cyan-50/70 border border-cyan-200/70 space-y-1">
              <span className="font-bold text-cyan-900 block">2. Priority 2: Verifiable Project Artifacts</span>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Translate theoretical coursework into tangible portfolio evidence (CAD models, schematics, data notebooks).
              </p>
            </div>

            <div className="p-3 rounded-xl bg-purple-50/70 border border-purple-200/70 space-y-1">
              <span className="font-bold text-purple-900 block">3. Priority 3: Technical Interview Preparedness</span>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Practice verbal and scenario trade-off Q&A to prove conceptual mastery to hiring panels.
              </p>
            </div>

            <button
              onClick={onNextStep}
              className="w-full mt-2 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-xs"
            >
              <span>View Career Recommendations Across Sectors</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
