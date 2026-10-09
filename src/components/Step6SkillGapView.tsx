/**
 * Step 6: Skill Gap Matrix Page
 * Completely redesigned to conform to Section 9:
 * - Top Banner: TARGET CAREER and CAREER READINESS
 * - Skill Table: Skill | Current | Required | Gap | Priority | Progress Bar
 * - Colors: Green (Met), Yellow (Weak), Red (Missing), Blue (Priority)
 * - Hover tooltips explaining each skill and industry rationale
 */

import React, { useState } from 'react';
import { Career, SkillGapItem, StudentProfile, SkillGapStatus } from '../types';
import {
  Layers,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Flame,
  Info,
  Target,
  Gauge,
  Sliders,
  Filter,
} from 'lucide-react';

interface Step6SkillGapViewProps {
  student: StudentProfile;
  career: Career;
  gaps: SkillGapItem[];
  onUpdateSkillLevel: (skillName: string, newLevel: number) => void;
  onNextStep: () => void;
  onPrevStep: () => void;
}

export const Step6SkillGapView: React.FC<Step6SkillGapViewProps> = ({
  student,
  career,
  gaps,
  onUpdateSkillLevel,
  onNextStep,
  onPrevStep,
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  const metCount = gaps.filter((g) => g.status === 'MET').length;
  const weakCount = gaps.filter((g) => g.status === 'WEAK').length;
  const missingCount = gaps.filter((g) => g.status === 'MISSING').length;
  const priorityCount = gaps.filter((g) => g.status === 'PRIORITY').length;

  // Approximate target career readiness for this view
  const readinessApprox = Math.round(
    (gaps.reduce((acc, g) => acc + Math.min(100, (g.currentScore / g.requiredScore) * 100), 0) /
      (gaps.length || 1))
  );

  const filteredGaps = gaps.filter((g) => {
    if (filterStatus === 'all') return true;
    return g.status === filterStatus;
  });

  const getStatusBadge = (status: SkillGapStatus) => {
    switch (status) {
      case 'MET':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
            ✓ Met
          </span>
        );
      case 'WEAK':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">
            ⚠ Weak
          </span>
        );
      case 'MISSING':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-200">
            ✕ Missing
          </span>
        );
      case 'PRIORITY':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800 border border-blue-300">
            ★ Priority
          </span>
        );
    }
  };

  const getPriorityBadge = (priority: 'HIGH' | 'MEDIUM' | 'LOW') => {
    switch (priority) {
      case 'HIGH':
        return <span className="font-mono font-bold text-xs text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-100">HIGH</span>;
      case 'MEDIUM':
        return <span className="font-mono font-bold text-xs text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-100">MEDIUM</span>;
      case 'LOW':
        return <span className="font-mono font-bold text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">LOW</span>;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top Banner (Section 9 Requirement) */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
            Step 6 of 11 • Empirical Gap Matrix
          </span>
          <div className="flex flex-wrap items-baseline gap-3 pt-1">
            <h2 className="text-2xl font-display font-extrabold text-slate-900 tracking-tight">
              TARGET CAREER: <span className="text-blue-700">{career.name}</span>
            </h2>
            <span className="text-xs text-slate-500 font-medium">({career.sectorName})</span>
          </div>
          <p className="text-xs text-slate-600 max-w-xl">
            Direct benchmark comparison of {student.name}’s proficiencies against verified employer hiring requirements.
          </p>
        </div>

        {/* Career Readiness Badge & Actions */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-3 text-center min-w-[130px]">
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
              CAREER READINESS
            </span>
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-2xl font-mono font-black text-blue-600">{readinessApprox}%</span>
            </div>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full inline-block mt-0.5">
              {readinessApprox >= 75 ? 'Career Ready' : 'Nearly Ready'}
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            <button
              onClick={onNextStep}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-sm hover:scale-[1.02]"
            >
              <span>View 12-Week Roadmap</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onPrevStep}
              className="px-3.5 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-600 text-xs font-semibold flex items-center justify-center gap-1 transition-colors border border-slate-200"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Target Specs</span>
            </button>
          </div>
        </div>
      </div>

      {/* Summary KPI Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button
          onClick={() => setFilterStatus('all')}
          className={`p-3 rounded-xl border text-left transition-all ${
            filterStatus === 'all'
              ? 'bg-blue-50 border-blue-400 text-blue-900 shadow-2xs font-bold'
              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Skills</span>
          <span className="text-xl font-mono font-bold text-slate-900">{gaps.length}</span>
        </button>

        <button
          onClick={() => setFilterStatus('MET')}
          className={`p-3 rounded-xl border text-left transition-all ${
            filterStatus === 'MET'
              ? 'bg-emerald-50 border-emerald-400 text-emerald-900 shadow-2xs font-bold'
              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          <span className="text-[10px] uppercase font-bold text-emerald-600 block">✓ Met Benchmarks</span>
          <span className="text-xl font-mono font-bold text-emerald-700">{metCount}</span>
        </button>

        <button
          onClick={() => setFilterStatus('WEAK')}
          className={`p-3 rounded-xl border text-left transition-all ${
            filterStatus === 'WEAK'
              ? 'bg-amber-50 border-amber-400 text-amber-900 shadow-2xs font-bold'
              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          <span className="text-[10px] uppercase font-bold text-amber-600 block">⚠ Weak Skills</span>
          <span className="text-xl font-mono font-bold text-amber-700">{weakCount}</span>
        </button>

        <button
          onClick={() => setFilterStatus('PRIORITY')}
          className={`p-3 rounded-xl border text-left transition-all ${
            filterStatus === 'PRIORITY'
              ? 'bg-blue-50 border-blue-400 text-blue-900 shadow-2xs font-bold'
              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          <span className="text-[10px] uppercase font-bold text-blue-600 block">★ High Priority</span>
          <span className="text-xl font-mono font-bold text-blue-700">{priorityCount}</span>
        </button>
      </div>

      {/* Main Skill Gap Table (Section 9 Requirement) */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/90 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[11px]">
                <th className="py-3.5 px-4">Skill & Category</th>
                <th className="py-3.5 px-3 font-mono">Current</th>
                <th className="py-3.5 px-3 font-mono">Required</th>
                <th className="py-3.5 px-3 font-mono">Gap</th>
                <th className="py-3.5 px-3">Priority</th>
                <th className="py-3.5 px-3">Proficiency Progress</th>
                <th className="py-3.5 px-3 text-center">Status</th>
                <th className="py-3.5 px-4 text-right">Quick Drill</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredGaps.map((item) => {
                const gapVal = Math.max(0, item.requiredScore - item.currentScore);
                const pct = Math.min(100, Math.round((item.currentScore / item.requiredScore) * 100));
                const isTooltipActive = activeTooltip === item.skillName;

                return (
                  <tr
                    key={item.skillName}
                    className="hover:bg-slate-50/80 transition-colors group"
                  >
                    {/* Skill & Hover Tooltip */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-slate-900 text-sm">{item.skillName}</span>
                            <div className="relative">
                              <button
                                onMouseEnter={() => setActiveTooltip(item.skillName)}
                                onMouseLeave={() => setActiveTooltip(null)}
                                className="text-slate-400 hover:text-blue-600"
                                title="Skill details"
                              >
                                <Info className="w-3.5 h-3.5" />
                              </button>

                              {/* Hover Tooltip */}
                              {isTooltipActive && (
                                <div className="absolute left-0 bottom-full mb-1.5 w-64 bg-slate-900 text-white text-[11px] p-2.5 rounded-xl shadow-xl z-30 pointer-events-none animate-in fade-in duration-150 leading-relaxed">
                                  <span className="font-bold text-cyan-300 block mb-0.5">{item.skillName}</span>
                                  {item.recommendation}
                                </div>
                              )}
                            </div>
                          </div>
                          <span className="text-[11px] text-slate-500 font-medium">{item.category}</span>
                        </div>
                      </div>
                    </td>

                    {/* Current */}
                    <td className="py-3.5 px-3 font-mono font-bold text-slate-800 text-sm">
                      {item.currentScore}
                    </td>

                    {/* Required */}
                    <td className="py-3.5 px-3 font-mono font-semibold text-slate-500 text-sm">
                      {item.requiredScore}
                    </td>

                    {/* Gap */}
                    <td className="py-3.5 px-3 font-mono font-bold text-sm">
                      <span className={gapVal === 0 ? 'text-emerald-600' : 'text-rose-600'}>
                        {gapVal === 0 ? '0' : `-${gapVal}`}
                      </span>
                    </td>

                    {/* Priority */}
                    <td className="py-3.5 px-3">
                      {getPriorityBadge(item.priority)}
                    </td>

                    {/* Progress Bar */}
                    <td className="py-3.5 px-3 min-w-[150px]">
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] font-mono text-slate-500">
                          <span>{pct}% of Benchmark</span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              item.status === 'MET'
                                ? 'bg-emerald-500'
                                : item.status === 'PRIORITY'
                                ? 'bg-blue-600'
                                : item.status === 'WEAK'
                                ? 'bg-amber-500'
                                : 'bg-rose-500'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="py-3.5 px-3 text-center">
                      {getStatusBadge(item.status)}
                    </td>

                    {/* Quick Adjust Button for demonstration */}
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => onUpdateSkillLevel(item.skillName, Math.min(95, item.currentScore + 10))}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 font-semibold text-[11px] border border-slate-200 transition-colors"
                        title="Simulate skill drill practice (+10 pts)"
                      >
                        +10 Practice
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
