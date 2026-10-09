/**
 * Step 10: Career Readiness Score & Meter View
 * Completely redesigned to conform to Section 14:
 * - Large circular score: 76% NEARLY READY
 * - Key factor progress bars: Skill Proficiency, Assessments, Projects, Roadmap
 * - 3 Clear status tiers with active indicator:
 *   0–54 Needs Improvement | 55–74 Nearly Ready | 75–100 Career Ready
 * - Clean white cards, subtle shadows, deep navy typography, electric blue accents
 */

import React from 'react';
import { Career, CareerReadinessResult, StudentProfile } from '../types';
import {
  Gauge,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ShieldCheck,
  TrendingUp,
  Briefcase,
  Mic,
  Award,
  Check,
} from 'lucide-react';

interface Step10ReadinessScoreViewProps {
  student: StudentProfile;
  career: Career;
  readiness: CareerReadinessResult;
  onNextStep: () => void;
  onPrevStep: () => void;
  onStartInterview?: () => void;
}

export const Step10ReadinessScoreView: React.FC<Step10ReadinessScoreViewProps> = ({
  student,
  career,
  readiness,
  onNextStep,
  onPrevStep,
  onStartInterview,
}) => {
  const score = readiness.totalScore;
  const tier = readiness.tier;

  const getTierColor = () => {
    switch (tier) {
      case 'CAREER READY':
        return 'text-emerald-700 bg-emerald-50 border-emerald-300';
      case 'NEARLY READY':
        return 'text-amber-700 bg-amber-50 border-amber-300';
      case 'NEEDS IMPROVEMENT':
        return 'text-rose-700 bg-rose-50 border-rose-300';
    }
  };

  const factorList = [
    {
      label: 'Skill Proficiency',
      weight: '35%',
      score: readiness.breakdown.skillProficiency,
      desc: 'Coverage across verified critical and domain requirements',
      color: 'bg-blue-600',
    },
    {
      label: 'Assessments',
      weight: '15%',
      score: readiness.breakdown.assessments,
      desc: 'Academic CGPA and verified cognitive / interview checkpoints',
      color: 'bg-indigo-600',
    },
    {
      label: 'Projects',
      weight: '15%',
      score: readiness.breakdown.projects,
      desc: 'Completed capstone evidence deliverables and simulations',
      color: 'bg-emerald-600',
    },
    {
      label: 'Roadmap Progress',
      weight: '15%',
      score: readiness.breakdown.roadmapProgress,
      desc: 'Completion of 12-week structured drills and checkpoints',
      color: 'bg-amber-500',
    },
    {
      label: 'Aptitude Congruence',
      weight: '10%',
      score: readiness.breakdown.aptitude,
      desc: 'Cognitive problem-solving strength aligned to industry tasks',
      color: 'bg-purple-600',
    },
    {
      label: 'Personality & Behavioral Fit',
      weight: '10%',
      score: readiness.breakdown.personalityAlignment,
      desc: 'Vocational alignment to target workplace environment',
      color: 'bg-pink-600',
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header Context Banner */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
              Step 10 of 11 • Measurable Job Readiness
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs text-slate-500 font-medium">Objective Employability Index</span>
          </div>
          <h2 className="text-2xl font-display font-bold text-slate-900 tracking-tight">
            Career Readiness Index: {career.name}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
            CareerTwin AI calculates a verified composite readiness score proving whether {student.name} satisfies entry-level industry hiring standards.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
          <button
            onClick={onPrevStep}
            className="px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-200"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Re-Assessment</span>
          </button>

          {onStartInterview && (
            <button
              onClick={onStartInterview}
              className="px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-xs font-bold flex items-center gap-1.5 transition-colors"
              title="Practice AI Technical Interview Simulator to boost readiness"
            >
              <Mic className="w-3.5 h-3.5 text-blue-600" />
              <span>Simulate Interview</span>
            </button>
          )}

          <button
            onClick={onNextStep}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-sm hover:scale-[1.02]"
          >
            <span>Match Job Roles</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Readiness Gauge Hero Card (Section 14) */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-7 sm:p-9 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-8">
        {/* Large Circular Score Visual */}
        <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 text-center sm:text-left">
          <div className="relative w-44 h-44 flex items-center justify-center shrink-0">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke="#E2E8F0"
                strokeWidth="8"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke={score >= 75 ? '#10B981' : score >= 55 ? '#F59E0B' : '#EF4444'}
                strokeWidth="8"
                strokeDasharray={`${score * 2.51} 251`}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl sm:text-5xl font-mono font-black text-slate-900 leading-none">
                {score}%
              </span>
              <span className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-wider">
                Readiness
              </span>
            </div>
          </div>

          <div className="space-y-2 max-w-sm">
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getTierColor()}`}>
              {tier}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
              {tier === 'CAREER READY'
                ? 'Candidate is Job Ready!'
                : tier === 'NEARLY READY'
                ? 'Nearly Ready for Hiring'
                : 'Needs Targeted Improvement'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              {tier === 'CAREER READY'
                ? `Meets verified industry hiring thresholds for ${career.name}. Proceed to apply to open roles.`
                : `Candidate is close to entry-level benchmark. Complete 2 more roadmap sprints to cross the 75% threshold.`}
            </p>
          </div>
        </div>

        {/* 3 Status Tiers Breakdown (Section 14) */}
        <div className="w-full lg:w-80 space-y-2 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Readiness Tier Thresholds:
          </span>

          {[
            { range: '75–100', label: 'Career Ready', desc: 'Eligible for direct placement', active: score >= 75, color: 'text-emerald-700 bg-emerald-50 border-emerald-300' },
            { range: '55–74', label: 'Nearly Ready', desc: 'Minor gaps to bridge', active: score >= 55 && score < 75, color: 'text-amber-700 bg-amber-50 border-amber-300' },
            { range: '0–54', label: 'Needs Improvement', desc: 'Foundational gaps identified', active: score < 55, color: 'text-rose-700 bg-rose-50 border-rose-300' },
          ].map((t) => (
            <div
              key={t.range}
              className={`p-2.5 rounded-xl border text-xs flex items-center justify-between transition-all ${
                t.active
                  ? `${t.color} font-bold shadow-xs ring-1 ring-slate-300`
                  : 'bg-white border-slate-200 text-slate-500'
              }`}
            >
              <div>
                <span className="font-mono text-xs">{t.range}%</span>
                <span className="font-bold ml-2">{t.label}</span>
              </div>
              {t.active && <Check className="w-4 h-4 text-emerald-600" />}
            </div>
          ))}
        </div>
      </div>

      {/* 4 Primary Factor Progress Bars (Section 14) */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
          Readiness Decomposition by Dimension
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {factorList.map((factor) => (
            <div
              key={factor.label}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2"
            >
              <div className="flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-slate-900">{factor.label}</span>
                  <span className="text-[10px] font-mono text-slate-400 ml-1.5">
                    (Weight: {factor.weight})
                  </span>
                </div>
                <span className="font-mono font-bold text-slate-900 text-sm">{factor.score}%</span>
              </div>

              <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${factor.color} rounded-full transition-all duration-500`}
                  style={{ width: `${factor.score}%` }}
                />
              </div>

              <p className="text-[11px] text-slate-500 leading-snug">{factor.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
