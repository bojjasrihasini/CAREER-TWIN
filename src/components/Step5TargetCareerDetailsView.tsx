/**
 * Step 5: Target Career Deep-Dive View
 * Clean modern professional light theme:
 * - Selected Target Career Name & Sector
 * - Job Description & Salary Range & Growth Outlook
 * - Key Industry Responsibilities
 * - Required Industry Skills & Benchmark Proficiencies
 */

import React from 'react';
import { Career } from '../types';
import {
  Target,
  ArrowRight,
  ArrowLeft,
  DollarSign,
  TrendingUp,
  CheckCircle,
  Award,
  FolderGit2,
  ListChecks,
  Layers,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';

interface Step5TargetCareerDetailsViewProps {
  career: Career;
  onNextStep: () => void;
  onPrevStep: () => void;
}

export const Step5TargetCareerDetailsView: React.FC<Step5TargetCareerDetailsViewProps> = ({
  career,
  onNextStep,
  onPrevStep,
}) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header Context Banner */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
              Step 5 of 11 • Target Career Specification
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs text-slate-500 font-medium">Industry Benchmark Requirements</span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Target className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-display font-bold text-slate-900 tracking-tight">
              {career.name}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
            Sector: <span className="text-blue-700 font-bold">{career.sectorName}</span> • Growth Outlook:{' '}
            <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
              {career.growthOutlook}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={onPrevStep}
            className="px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-200"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Matches</span>
          </button>
          <button
            onClick={onNextStep}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-sm hover:scale-[1.02]"
          >
            <span>Proceed to Skill Gap</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Description & Salary Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="md:col-span-2 bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Job Description</h3>
          <p className="text-sm text-slate-700 leading-relaxed font-normal">
            {career.description}
          </p>
        </div>

        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
              Estimated Industry Compensation
            </span>
            <span className="text-xl font-mono font-bold text-emerald-700">
              {career.salaryRange}
            </span>
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
              Industry Hiring Demand
            </span>
            <span className="text-sm font-bold text-slate-800">
              {career.growthOutlook} Demand in {career.sectorName}
            </span>
          </div>
        </div>
      </div>

      {/* Key Responsibilities & Skill Requirements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Core Industry Responsibilities */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <ListChecks className="w-4 h-4 text-blue-600" />
            <h3 className="font-bold text-slate-900 text-sm">Key Day-to-Day Responsibilities</h3>
          </div>

          <div className="space-y-2.5">
            {career.keyResponsibilities.map((resp, i) => (
              <div key={i} className="flex items-start gap-2.5 text-xs text-slate-700">
                <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-700 font-bold flex items-center justify-center shrink-0 text-[10px]">
                  {i + 1}
                </span>
                <span className="leading-relaxed">{resp}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Required Industry Competencies */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <Layers className="w-4 h-4 text-emerald-600" />
            <h3 className="font-bold text-slate-900 text-sm">Required Competency Benchmarks</h3>
          </div>

          <div className="space-y-2">
            {career.requiredSkills.map((req) => (
              <div
                key={req.skillName}
                className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs flex items-center justify-between"
              >
                <div>
                  <span className="font-bold text-slate-900 block">{req.skillName}</span>
                  <span className="text-[10px] text-slate-500">{req.category}</span>
                </div>
                <div className="text-right">
                  <span className="font-mono font-bold text-blue-700 text-sm">{req.requiredLevel}%</span>
                  <span
                    className={`block text-[10px] font-bold ${
                      req.importance === 'CRITICAL' ? 'text-red-600' : 'text-slate-500'
                    }`}
                  >
                    {req.importance}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
