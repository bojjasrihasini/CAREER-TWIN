/**
 * Modern Clean Professional Dashboard View
 * Completely upgraded with:
 * 1. Landing Hero section ("Discover Your Career. Build Your Skills. Become Job Ready.")
 * 2. Trust feature row (19+ Career Sectors, AI Career Analysis, Personalized Roadmaps, Job Readiness Score)
 * 3. Greeting: "Good Morning, [Student Name] 👋 - Let's continue building your career."
 * 4. 4 Major Cards: Career Twin Score (82%), Top Career Match (87%), Skill Gap (6 Skills), Job Readiness (76%)
 * 5. Visual Circular Progress Ring for Career Twin Score with 6-factor indicators
 * 6. Career Recommendation Cards with "Why this matches you" checklist and action buttons
 * 7. Modern white card design, subtle shadows, deep navy text, electric blue accents
 */

import React, { useState } from 'react';
import {
  StudentProfile,
  Career,
  CareerMatchResult,
  SkillGapItem,
  RoadmapWeek,
  CareerReadinessResult,
  JobMatch,
  SectorId,
} from '../types';
import {
  Sparkles,
  Gauge,
  Target,
  Compass,
  Layers,
  MapPin,
  FolderGit2,
  Briefcase,
  ArrowRight,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  Mic,
  Brain,
  Award,
  ChevronRight,
  Check,
  Star,
  ExternalLink,
  ShieldCheck,
  Zap,
} from 'lucide-react';

interface DashboardViewProps {
  student: StudentProfile;
  career: Career;
  matches: CareerMatchResult[];
  topSectors: { sectorId: SectorId; sectorName: string; averageScore: number; topCareer: string }[];
  gaps: SkillGapItem[];
  roadmap: RoadmapWeek[];
  readiness: CareerReadinessResult;
  jobs: JobMatch[];
  onNavigateToStep: (stepId: string) => void;
  onStartInterview?: () => void;
  onSelectTargetCareer?: (careerId: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  student,
  career,
  matches,
  topSectors,
  gaps,
  roadmap,
  readiness,
  jobs,
  onNavigateToStep,
  onStartInterview,
  onSelectTargetCareer,
}) => {
  const [showHero, setShowHero] = useState(true);

  // Roadmap calculations
  let totalTasks = 0;
  let completedTasks = 0;
  roadmap.forEach((w) => {
    w.activities.forEach((a) => {
      totalTasks++;
      if (a.completed) completedTasks++;
    });
  });
  const roadmapPct = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const metCount = gaps.filter((g) => g.status === 'MET').length;
  const priorityCount = gaps.filter((g) => g.status === 'PRIORITY').length;
  const missingCount = gaps.filter((g) => g.status === 'MISSING').length;

  const topMatch = matches[0] || {
    careerName: career.name,
    matchScore: 87,
    sectorName: career.sectorName,
    reasons: ['Strong quantitative aptitude', 'Relevant domain coursework', 'High academic alignment'],
  };

  // Career Twin Score (Holistic alignment score)
  const careerTwinScore = Math.round(
    topMatch.matchScore * 0.45 + readiness.totalScore * 0.55
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* 1. HERO SECTION (Landing / Home introduction) */}
      {showHero && (
        <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-850 to-blue-950 text-white rounded-3xl p-7 sm:p-10 shadow-xl border border-slate-800">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 -mb-12 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-cyan-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>CAREERTWIN AI PLATFORM</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight leading-tight">
              Discover Your Career. <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                Build Your Skills.
              </span>{' '}
              Become Job Ready.
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl font-normal">
              An AI-powered multi-sector career platform that analyzes your profile, identifies suitable careers across 19 industries, finds skill gaps, creates a personalized roadmap, tracks your progress and measures your verified job readiness.
            </p>

            {/* Buttons with hover transitions & subtle scale */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onNavigateToStep('step-assessment')}
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-blue-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.02] active:scale-95"
              >
                <Brain className="w-4 h-4 text-cyan-200" />
                <span>Start Career Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigateToStep('step-careers')}
                className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs sm:text-sm border border-white/20 flex items-center gap-2 transition-all duration-200 hover:-translate-y-0.5"
              >
                <Compass className="w-4 h-4 text-cyan-300" />
                <span>Explore Careers</span>
              </button>
            </div>
          </div>

          {/* Trust / Feature Row */}
          <div className="relative z-10 mt-8 pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div className="flex items-center gap-2 text-slate-300 font-medium">
              <div className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>19+ Career Sectors</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300 font-medium">
              <div className="w-2 h-2 rounded-full bg-blue-400" />
              <span>AI Career Analysis</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300 font-medium">
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Personalized Roadmaps</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300 font-medium">
              <div className="w-2 h-2 rounded-full bg-purple-400" />
              <span>Job Readiness Score</span>
            </div>
          </div>
        </div>
      )}

      {/* 2. GREETING & DASHBOARD HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200/80">
        <div>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 tracking-tight">
            Good Morning, {student.name.split(' ')[0]} 👋
          </h2>
          <p className="text-sm text-slate-600 mt-0.5 font-medium">
            Let's continue building your career toward <span className="text-blue-700 font-bold">{career.name}</span> in {career.sectorName}.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
            {student.degree} in {student.branch} • CGPA: {student.cgpa}/10
          </span>
        </div>
      </div>

      {/* 3. 4 MAJOR CARDS (Clean White Cards with subtle shadows & hover elevation) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {/* Card 1: CAREER TWIN SCORE */}
        <div
          onClick={() => onNavigateToStep('step-readiness')}
          className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1 cursor-pointer group space-y-2.5"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Career Twin Score
            </span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl sm:text-4xl font-mono font-black text-slate-900">
              {careerTwinScore}%
            </span>
            <span className="text-xs font-bold text-emerald-600 ml-1">Strong Match</span>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            Multi-dimensional alignment across skills, academics & traits.
          </p>
        </div>

        {/* Card 2: TOP CAREER MATCH */}
        <div
          onClick={() => onNavigateToStep('step-careers')}
          className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1 cursor-pointer group space-y-2.5"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Top Career Match
            </span>
            <div className="w-9 h-9 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center group-hover:bg-cyan-600 group-hover:text-white transition-colors">
              <Compass className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="text-xl sm:text-2xl font-bold text-slate-900 block truncate">
              {topMatch.careerName}
            </span>
            <span className="text-2xl font-mono font-bold text-blue-600">
              {topMatch.matchScore}%
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium truncate">
            {topMatch.sectorName}
          </p>
        </div>

        {/* Card 3: SKILL GAP */}
        <div
          onClick={() => onNavigateToStep('step-gaps')}
          className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1 cursor-pointer group space-y-2.5"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Skill Gap
            </span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-colors">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl sm:text-4xl font-mono font-black text-slate-900">
              {gaps.length}
            </span>
            <span className="text-sm font-semibold text-slate-600 ml-1">Skills</span>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            <span className="text-emerald-600 font-bold">{metCount} Met</span> •{' '}
            <span className="text-amber-600 font-bold">{priorityCount} Priority</span> •{' '}
            <span className="text-red-500 font-bold">{missingCount} Missing</span>
          </p>
        </div>

        {/* Card 4: JOB READINESS */}
        <div
          onClick={() => onNavigateToStep('step-readiness')}
          className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1 cursor-pointer group space-y-2.5"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Job Readiness
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <Gauge className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl sm:text-4xl font-mono font-black text-slate-900">
              {readiness.totalScore}%
            </span>
            <span
              className={`text-xs font-bold px-2 py-0.5 rounded-md ml-1 ${
                readiness.tier === 'CAREER READY'
                  ? 'bg-emerald-100 text-emerald-700'
                  : readiness.tier === 'NEARLY READY'
                  ? 'bg-amber-100 text-amber-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {readiness.tier}
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            {jobs.filter((j) => j.status === 'CAREER READY').length} verified roles ready for application.
          </p>
        </div>
      </div>

      {/* 4. CAREER TWIN SCORE VISUAL CARD + TARGET CAREER SPOTLIGHT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Large Visual Score Card (Section 5) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                Employability Synthesis
              </span>
              <h3 className="text-base font-bold text-slate-900">CAREER TWIN SCORE</h3>
            </div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
              Strong Alignment
            </span>
          </div>

          {/* Progress Ring Visual */}
          <div className="flex flex-col sm:flex-row items-center gap-6 justify-center py-2">
            <div className="relative w-36 h-36 flex items-center justify-center shrink-0">
              {/* Circular SVG Ring */}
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
                  stroke="#2563EB"
                  strokeWidth="8"
                  strokeDasharray={`${careerTwinScore * 2.51} 251`}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-3xl font-mono font-black text-slate-900 leading-none">
                  {careerTwinScore}
                </span>
                <span className="text-[11px] font-bold text-slate-400 mt-1">/ 100</span>
              </div>
            </div>

            <div className="text-center sm:text-left space-y-1">
              <h4 className="text-sm font-bold text-slate-900">Strong Career Alignment</h4>
              <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
                Candidate profile shows high predictive fit for {career.name} across cognitive aptitude, technical skills, and coursework.
              </p>
              <button
                onClick={() => onNavigateToStep('step-readiness')}
                className="text-xs font-bold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 pt-1"
              >
                <span>Inspect full evaluation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 6 Sub-Factor Indicators */}
          <div className="space-y-2.5 pt-2 border-t border-slate-100 text-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Core Dimension Alignment
            </span>

            {[
              { label: 'Academic Fit', score: Math.round((student.cgpa / 10) * 100), color: 'bg-blue-600' },
              { label: 'Skills Proficiency', score: readiness.breakdown.skillProficiency, color: 'bg-cyan-500' },
              { label: 'Aptitude Alignment', score: readiness.breakdown.aptitude, color: 'bg-indigo-600' },
              { label: 'Projects & Experience', score: readiness.breakdown.projects, color: 'bg-emerald-600' },
              { label: 'Personality Alignment', score: readiness.breakdown.personalityAlignment, color: 'bg-purple-600' },
              { label: 'Roadmap Progress', score: roadmapPct, color: 'bg-amber-500' },
            ].map((factor) => (
              <div key={factor.label} className="space-y-1">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="font-medium text-slate-700">{factor.label}</span>
                  <span className="font-mono font-bold text-slate-900">{factor.score}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${factor.color} rounded-full transition-all duration-500`}
                    style={{ width: `${factor.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Target Career & Benchmarks (7 Cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Target Career Spotlight Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Target className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Selected Target Vocation
                  </span>
                  <h3 className="text-base font-bold text-slate-900">{career.name}</h3>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                  {career.salaryRange}
                </span>
                <button
                  onClick={() => onNavigateToStep('step-target')}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700"
                >
                  View Specs →
                </button>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {career.description}
            </p>

            {/* Quick Gaps Overview */}
            <div className="space-y-2 pt-1">
              <span className="text-xs font-bold text-slate-800 block">
                Top Priority Skills to Master:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {gaps.slice(0, 4).map((g) => (
                  <div
                    key={g.skillName}
                    className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs flex items-center justify-between"
                  >
                    <div>
                      <span className="font-bold text-slate-900 block truncate">{g.skillName}</span>
                      <span className="text-[10px] text-slate-500">{g.category}</span>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-mono text-xs font-bold text-slate-800">
                        {g.currentScore} / {g.requiredScore}
                      </span>
                      <span
                        className={`block text-[10px] font-bold ${
                          g.status === 'MET'
                            ? 'text-emerald-600'
                            : g.status === 'PRIORITY'
                            ? 'text-blue-600'
                            : 'text-amber-600'
                        }`}
                      >
                        {g.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-2.5">
              <button
                onClick={() => onNavigateToStep('step-gaps')}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-xs"
              >
                Complete Skill Gap Matrix
              </button>
              <button
                onClick={() => onNavigateToStep('step-roadmap')}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
              >
                12-Week Roadmap ({roadmapPct}% Done)
              </button>
            </div>
          </div>

          {/* AI Interview Simulator Banner */}
          {onStartInterview && (
            <div className="bg-gradient-to-r from-blue-50 via-white to-cyan-50 p-5 rounded-2xl border border-blue-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm shadow-blue-500/20">
                  <Mic className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-blue-700 tracking-wider">
                    Interactive Evaluation
                  </span>
                  <h4 className="text-sm font-bold text-slate-900">
                    AI Technical Interview Simulator
                  </h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Practice voice & text technical interviews tailored to {career.name}. Get instant feedback on accuracy and domain terms.
                  </p>
                </div>
              </div>

              <button
                onClick={onStartInterview}
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shrink-0 transition-all shadow-sm hover:scale-[1.02]"
              >
                <Mic className="w-3.5 h-3.5" />
                <span>Launch Simulator</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 5. CAREER RECOMMENDATION CARDS (Section 6) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900">AI Career Recommendations</h3>
            <p className="text-xs text-slate-500">
              Personalized career matches calculated across 19 sectors based on your profile
            </p>
          </div>
          <button
            onClick={() => onNavigateToStep('step-careers')}
            className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
          >
            <span>View All Matches</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {matches.slice(0, 3).map((match, idx) => {
            const isTarget = match.careerId === career.id;

            return (
              <div
                key={match.careerId}
                className={`bg-white rounded-2xl border p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between space-y-4 ${
                  isTarget ? 'border-blue-500 ring-2 ring-blue-500/10' : 'border-slate-200/90'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded-md">
                      {match.sectorName}
                    </span>
                    <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                      {match.matchScore}% MATCH
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-slate-900">{match.careerName}</h4>

                  {/* Why this matches you checklist */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      Why this matches you:
                    </span>
                    {match.reasons.slice(0, 3).map((r, rIdx) => (
                      <div key={rIdx} className="flex items-start gap-1.5 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="leading-snug">{r}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Buttons: View Career, See Skill Gap, Select Career */}
                <div className="pt-2 border-t border-slate-100 space-y-2">
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      onClick={() => onNavigateToStep('step-target')}
                      className="py-1.5 px-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-center transition-colors"
                    >
                      View Specs
                    </button>
                    <button
                      onClick={() => onNavigateToStep('step-gaps')}
                      className="py-1.5 px-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-center transition-colors"
                    >
                      See Skill Gap
                    </button>
                  </div>

                  {onSelectTargetCareer && (
                    <button
                      onClick={() => onSelectTargetCareer(match.careerId)}
                      className={`w-full py-2 rounded-xl text-xs font-bold transition-all ${
                        isTarget
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white border border-blue-200'
                      }`}
                    >
                      {isTarget ? '✓ Selected Target Career' : 'Select This Career'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
