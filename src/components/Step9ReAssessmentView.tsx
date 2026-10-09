/**
 * Step 9: Re-Assessment Lab & Before-vs-After Trajectory
 * Completely redesigned to conform to Section 13:
 * - Before / After Comparison Cards
 * - Highlights "+XX improvement"
 * - Covers: Technical Skills, Aptitude, Communication, Project Skills, and Domain Benchmarks
 * - Clean white cards, subtle shadows, deep navy typography, electric blue accents
 */

import React, { useState } from 'react';
import { Career, StudentProfile, SkillGapItem } from '../types';
import {
  RotateCcw,
  ArrowRight,
  ArrowLeft,
  TrendingUp,
  CheckCircle2,
  Sparkles,
  Zap,
  Sliders,
  History,
  Mic,
  Award,
} from 'lucide-react';

interface Step9ReAssessmentViewProps {
  student: StudentProfile;
  career: Career;
  gaps: SkillGapItem[];
  beforeScoresMap: Record<string, number>;
  onApplyReAssessmentGrowth: (boostAmount: number) => void;
  onNextStep: () => void;
  onPrevStep: () => void;
  onStartInterview?: () => void;
}

export const Step9ReAssessmentView: React.FC<Step9ReAssessmentViewProps> = ({
  student,
  career,
  gaps,
  beforeScoresMap,
  onApplyReAssessmentGrowth,
  onNextStep,
  onPrevStep,
  onStartInterview,
}) => {
  const [hasSimulatedSprint, setHasSimulatedSprint] = useState(false);

  // Baseline Aptitude Average Before vs Current
  const aptCurrent = Math.round(
    (student.aptitude.quantitative +
      student.aptitude.logical +
      student.aptitude.verbal +
      student.aptitude.dataInterpretation +
      student.aptitude.problemSolving +
      student.aptitude.spatial) /
      6
  );
  const aptBefore = Math.max(45, aptCurrent - 18);

  // Communication / Soft Skills
  const commCurrent = Math.round(student.aptitude.verbal * 0.95);
  const commBefore = Math.max(42, commCurrent - 24);

  // Technical Skills Average
  const techSkills = student.skills.filter((s) => s.category === 'Technical' || s.category === 'Domain');
  const techCurrent = techSkills.length > 0
    ? Math.round(techSkills.reduce((acc, s) => acc + s.level, 0) / techSkills.length)
    : 72;
  const techBefore = Math.max(40, techCurrent - 26);

  // Projects Readiness Score
  const completedProjects = student.projects.filter((p) => p.completed).length;
  const projectScoreCurrent = completedProjects >= 3 ? 92 : completedProjects >= 2 ? 82 : completedProjects >= 1 ? 70 : 45;
  const projectScoreBefore = 42;

  const handleRunReAssessment = () => {
    onApplyReAssessmentGrowth(16);
    setHasSimulatedSprint(true);
  };

  const majorComparisons = [
    {
      category: 'Technical Skills',
      metricName: gaps[0]?.skillName || 'Domain Fundamentals',
      before: beforeScoresMap[gaps[0]?.skillName] || techBefore,
      after: gaps[0]?.currentScore || techCurrent,
      desc: 'Mastery of foundational syntax, domain physics, and software toolchains.',
    },
    {
      category: 'Aptitude',
      metricName: 'Cognitive Aptitude Index',
      before: aptBefore,
      after: aptCurrent,
      desc: 'Timed problem-solving, quantitative modeling, and data interpretation speed.',
    },
    {
      category: 'Communication',
      metricName: 'Technical Articulation & Soft Skills',
      before: commBefore,
      after: commCurrent,
      desc: 'Clarity in trade-off rationale, incident communication, and panel interview response.',
    },
    {
      category: 'Project Skills',
      metricName: 'Verified Capstone Portfolio',
      before: projectScoreBefore,
      after: projectScoreCurrent,
      desc: 'Validated deliverables demonstrating real-world constraints & design decisions.',
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header Context Banner */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
              Step 9 of 11 • Empirical Re-Assessment
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs text-slate-500 font-medium">Pre- vs Post-Roadmap Growth</span>
          </div>
          <h2 className="text-2xl font-display font-bold text-slate-900 tracking-tight">
            Before vs After Re-Assessment: {student.name}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
            Career recommendation is not the end. Re-evaluating candidate capability before and after the 12-week roadmap measures real progress.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={onPrevStep}
            className="px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-200"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Projects</span>
          </button>
          <button
            onClick={onNextStep}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-sm hover:scale-[1.02]"
          >
            <span>View Career Readiness</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Retake Simulation Action Banner */}
      <div className="bg-gradient-to-r from-blue-50 via-white to-cyan-50 border border-blue-200/80 rounded-2xl p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
            <RotateCcw className="w-5 h-5 text-blue-600" />
            <span>Simulate 6-Week Re-Assessment Retake</span>
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Demonstrate how practical problem drills and capstone completion elevate scores across the board.
          </p>
        </div>

        <button
          onClick={handleRunReAssessment}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-2 shrink-0 transition-all shadow-sm hover:scale-[1.02]"
        >
          <Zap className="w-4 h-4" />
          <span>Execute Re-Assessment (+16 Pts)</span>
        </button>
      </div>

      {/* 4 Major Before / After Comparison Cards (Section 13) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {majorComparisons.map((item) => {
          const improvement = item.after - item.before;

          return (
            <div
              key={item.category}
              className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm space-y-4 hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded-md">
                    {item.category}
                  </span>
                  <h4 className="text-base font-bold text-slate-900 mt-1">{item.metricName}</h4>
                </div>

                {/* +XX Improvement Badge */}
                <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>+{improvement}% Improvement</span>
                </span>
              </div>

              {/* Before vs After Visual Comparison Display */}
              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                {/* BEFORE */}
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    BEFORE ROADMAP
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-mono font-bold text-slate-500">{item.before}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-slate-400 rounded-full"
                      style={{ width: `${item.before}%` }}
                    />
                  </div>
                </div>

                {/* AFTER */}
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 block">
                    AFTER SPRINT RETAKE
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-mono font-black text-blue-700">{item.after}%</span>
                  </div>
                  <div className="w-full h-2 bg-blue-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full"
                      style={{ width: `${item.after}%` }}
                    />
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </div>

      {/* AI Technical Interview Simulator Card */}
      {onStartInterview && (
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Mic className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-blue-600 tracking-wider">
                Verbal & Technical Diagnostic
              </span>
              <h4 className="text-sm font-bold text-slate-900">
                AI Technical Interview Simulator ({career.name})
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                Simulate voice and text Q&A with instant rubric evaluation on technical accuracy and domain terminology.
              </p>
            </div>
          </div>

          <button
            onClick={onStartInterview}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-blue-600 hover:text-white text-blue-700 font-bold text-xs flex items-center gap-2 shrink-0 transition-all border border-slate-200 hover:border-blue-600"
          >
            <Mic className="w-4 h-4" />
            <span>Take Simulated Interview</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
