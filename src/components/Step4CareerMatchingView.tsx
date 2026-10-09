/**
 * Step 4: Career Analysis Page
 * Two-Column Layout conforming to Section 8:
 * - LEFT: Student Profile Summary (Academics, Skills, Aptitude, Projects)
 * - RIGHT: AI Career Recommendations (Recommended Careers + Alternative Careers)
 * - Match percentage circles (1. Data Analyst 87%, 2. Business Analyst 82%, etc.)
 * - Expandable "Why AI recommended this" explanation cards
 */

import React, { useState } from 'react';
import { CareerMatchResult, StudentProfile, SectorId } from '../types';
import {
  Compass,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Target,
  ChevronDown,
  ChevronUp,
  User,
  GraduationCap,
  Wrench,
  Brain,
  Check,
  TrendingUp,
} from 'lucide-react';

interface Step4CareerMatchingViewProps {
  student: StudentProfile;
  careerMatches: CareerMatchResult[];
  topSectors: { sectorId: SectorId; sectorName: string; averageScore: number; topCareer: string }[];
  targetCareerId: string;
  onSelectTargetCareer: (careerId: string) => void;
  onNextStep: () => void;
  onPrevStep: () => void;
}

export const Step4CareerMatchingView: React.FC<Step4CareerMatchingViewProps> = ({
  student,
  careerMatches,
  topSectors,
  targetCareerId,
  onSelectTargetCareer,
  onNextStep,
  onPrevStep,
}) => {
  const [activeTier, setActiveTier] = useState<'recommended' | 'alternative'>('recommended');
  const [expandedCareerId, setExpandedCareerId] = useState<string | null>(careerMatches[0]?.careerId || null);

  const recommendedMatches = careerMatches.filter((m) => m.tier === 'RECOMMENDED');
  const alternativeMatches = careerMatches.filter((m) => m.tier === 'ALTERNATIVE');
  const activeList = activeTier === 'recommended' ? recommendedMatches : alternativeMatches;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header Context Banner */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
              Step 4 of 11 • AI Career Analysis
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs text-slate-500 font-medium">Multi-Sector Vocational Matching</span>
          </div>
          <h2 className="text-2xl font-display font-bold text-slate-900 tracking-tight">
            AI Career Recommendations for {student.name}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
            Multi-dimensional matching evaluated across 19 sectors using academics (15%), skills (25%), interests (15%), cognitive aptitude (15%), personality (10%), and project evidence (20%).
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={onPrevStep}
            className="px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-200"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>AI Profile</span>
          </button>
          <button
            onClick={onNextStep}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-sm hover:scale-[1.02]"
          >
            <span>Target Career Details</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Two-Column Layout (Section 8) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: Student Profile Summary (4 Cols) */}
        <div className="lg:col-span-4 space-y-5">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <User className="w-4 h-4 text-blue-600" />
              <h3 className="text-sm font-bold text-slate-900">Student Profile Summary</h3>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Candidate</span>
                <span className="font-bold text-slate-900 text-sm">{student.name}</span>
                <p className="text-slate-500">{student.location} • Age {student.age}</p>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Academics</span>
                <span className="font-semibold text-slate-800">{student.degree} in {student.branch}</span>
                <p className="text-slate-500">{student.college} • CGPA: <span className="font-mono font-bold text-blue-600">{student.cgpa}/10</span></p>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Cognitive Aptitude</span>
                <div className="grid grid-cols-2 gap-1.5 pt-1">
                  <div className="bg-slate-50 p-1.5 rounded-lg border border-slate-100">
                    <span className="text-[10px] text-slate-500 block">Quantitative</span>
                    <span className="font-mono font-bold text-slate-800">{student.aptitude.quantitative}%</span>
                  </div>
                  <div className="bg-slate-50 p-1.5 rounded-lg border border-slate-100">
                    <span className="text-[10px] text-slate-500 block">Logical</span>
                    <span className="font-mono font-bold text-slate-800">{student.aptitude.logical}%</span>
                  </div>
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Current Skills ({student.skills.length})</span>
                <div className="flex flex-wrap gap-1 pt-1 max-h-24 overflow-y-auto pr-1">
                  {student.skills.slice(0, 6).map((s) => (
                    <span
                      key={s.name}
                      className="bg-slate-50 border border-slate-200/80 text-[10px] px-2 py-0.5 rounded-md text-slate-700 font-medium"
                    >
                      {s.name} ({s.level}%)
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Top Suitable Sectors</span>
                <div className="space-y-1 pt-1">
                  {topSectors.slice(0, 3).map((sec) => (
                    <div key={sec.sectorId} className="flex justify-between items-center text-[11px] bg-blue-50/50 p-1.5 rounded-lg border border-blue-100/60">
                      <span className="font-medium text-slate-800">{sec.sectorName}</span>
                      <span className="font-mono font-bold text-blue-700">{sec.averageScore}% Fit</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: AI Career Recommendations (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          {/* Recommended vs Alternative Tier Switcher */}
          <div className="flex items-center justify-between bg-white p-2 rounded-2xl border border-slate-200/90 shadow-2xs">
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setActiveTier('recommended')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTier === 'recommended'
                    ? 'bg-blue-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                Recommended Careers ({recommendedMatches.length})
              </button>
              <button
                onClick={() => setActiveTier('alternative')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTier === 'alternative'
                    ? 'bg-blue-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                Alternative Careers ({alternativeMatches.length})
              </button>
            </div>
            <span className="text-xs text-slate-400 font-medium hidden sm:block pr-2">
              Ranked by AI Compatibility Score
            </span>
          </div>

          {/* List of Careers with Match Percentage Circles */}
          <div className="space-y-3.5">
            {activeList.map((match, index) => {
              const isSelected = match.careerId === targetCareerId;
              const isExpanded = expandedCareerId === match.careerId;

              return (
                <div
                  key={match.careerId}
                  className={`bg-white rounded-2xl border shadow-sm transition-all duration-200 overflow-hidden ${
                    isSelected
                      ? 'border-blue-500 ring-2 ring-blue-500/10'
                      : 'border-slate-200/90 hover:border-slate-300'
                  }`}
                >
                  <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    {/* Rank & Career Info */}
                    <div className="flex items-start sm:items-center gap-4">
                      {/* Rank Number Badge */}
                      <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-xs shrink-0 font-mono">
                        #{index + 1}
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded-md">
                            {match.sectorName}
                          </span>
                          {isSelected && (
                            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 flex items-center gap-1">
                              <Check className="w-3 h-3" /> Target Career
                            </span>
                          )}
                        </div>

                        <h4 className="text-lg font-bold text-slate-900 tracking-tight">
                          {match.careerName}
                        </h4>
                      </div>
                    </div>

                    {/* Right Side: Match Circle & Action Buttons */}
                    <div className="flex items-center gap-3 shrink-0 self-end sm:self-auto">
                      {/* Match Percentage Circle */}
                      <div className="relative w-14 h-14 rounded-full bg-blue-50 border-2 border-blue-500 flex flex-col items-center justify-center text-center shrink-0 shadow-2xs">
                        <span className="text-sm font-mono font-black text-blue-700 leading-none">
                          {match.matchScore}%
                        </span>
                        <span className="text-[9px] uppercase font-bold text-slate-500 mt-0.5">
                          MATCH
                        </span>
                      </div>

                      {/* Select Target Career Button */}
                      <button
                        onClick={() => onSelectTargetCareer(match.careerId)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                          isSelected
                            ? 'bg-emerald-600 text-white shadow-xs'
                            : 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
                        }`}
                      >
                        {isSelected ? '✓ Selected' : 'Select Career'}
                      </button>

                      {/* Expand / Collapse Button */}
                      <button
                        onClick={() => setExpandedCareerId(isExpanded ? null : match.careerId)}
                        className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-500 transition-colors"
                        title="Why AI recommended this"
                      >
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Expandable "Why AI recommended this" Section */}
                  {isExpanded && (
                    <div className="px-5 pb-5 pt-2 border-t border-slate-100 bg-slate-50/60 space-y-3 animate-in fade-in duration-150">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                        <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                        <span>Why AI Recommended This Career:</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        {match.reasons.map((reason, rIdx) => (
                          <div key={rIdx} className="flex items-start gap-1.5 text-slate-700 bg-white p-2.5 rounded-xl border border-slate-200/70">
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="leading-snug">{reason}</span>
                          </div>
                        ))}
                      </div>

                      {/* Weighted Fit Breakdown Bar */}
                      <div className="pt-2 border-t border-slate-200/70">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                          Weighted Fit Decomposition:
                        </span>
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center text-xs">
                          <div className="bg-white p-1.5 rounded-lg border border-slate-200/80">
                            <span className="text-[10px] text-slate-400 block">Academics</span>
                            <span className="font-mono font-bold text-slate-800">{match.breakdown.academicFit}%</span>
                          </div>
                          <div className="bg-white p-1.5 rounded-lg border border-slate-200/80">
                            <span className="text-[10px] text-slate-400 block">Skills</span>
                            <span className="font-mono font-bold text-slate-800">{match.breakdown.skillFit}%</span>
                          </div>
                          <div className="bg-white p-1.5 rounded-lg border border-slate-200/80">
                            <span className="text-[10px] text-slate-400 block">Interests</span>
                            <span className="font-mono font-bold text-slate-800">{match.breakdown.interestFit}%</span>
                          </div>
                          <div className="bg-white p-1.5 rounded-lg border border-slate-200/80">
                            <span className="text-[10px] text-slate-400 block">Aptitude</span>
                            <span className="font-mono font-bold text-slate-800">{match.breakdown.aptitudeFit}%</span>
                          </div>
                          <div className="bg-white p-1.5 rounded-lg border border-slate-200/80">
                            <span className="text-[10px] text-slate-400 block">Personality</span>
                            <span className="font-mono font-bold text-slate-800">{match.breakdown.personalityFit}%</span>
                          </div>
                          <div className="bg-white p-1.5 rounded-lg border border-slate-200/80">
                            <span className="text-[10px] text-slate-400 block">Projects</span>
                            <span className="font-mono font-bold text-slate-800">{match.breakdown.projectExp}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
