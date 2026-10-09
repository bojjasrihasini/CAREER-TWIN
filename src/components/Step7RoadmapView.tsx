/**
 * Step 7: AI Personalized 12-Week Roadmap View
 * Beautiful timeline conforming to Section 10:
 * - Top: ROADMAP PROGRESS (68%) with clean progress bar
 * - Timeline: WEEK 1 -> WEEK 2 -> WEEK 3 ...
 * - Each card has: Learning, Practice, Assessment, Project with checkboxes
 * - Status: "✓ Completed" vs "○ Start"
 * - Clean white cards, dark navy typography, electric blue accents
 */

import React, { useState } from 'react';
import { Career, RoadmapWeek, StudentProfile } from '../types';
import {
  MapPin,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Circle,
  BookOpen,
  Wrench,
  CheckSquare,
  FolderGit2,
  Sparkles,
  Zap,
  ArrowDown,
  Clock,
} from 'lucide-react';

interface Step7RoadmapViewProps {
  student: StudentProfile;
  career: Career;
  roadmap: RoadmapWeek[];
  onToggleActivity: (weekNumber: number, activityId: string) => void;
  onCompleteBulkActivities: (count: number) => void;
  onNextStep: () => void;
  onPrevStep: () => void;
}

export const Step7RoadmapView: React.FC<Step7RoadmapViewProps> = ({
  student,
  career,
  roadmap,
  onToggleActivity,
  onCompleteBulkActivities,
  onNextStep,
  onPrevStep,
}) => {
  const [selectedPhase, setSelectedPhase] = useState<'ALL' | 'FOUNDATION' | 'DEEP_DIVE' | 'APPLICATION' | 'MASTERY'>('ALL');

  // Compute total completed tasks
  let totalTasks = 0;
  let completedTasks = 0;
  roadmap.forEach((w) => {
    w.activities.forEach((a) => {
      totalTasks++;
      if (a.completed) completedTasks++;
    });
  });

  const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const filteredWeeks = roadmap.filter((w) => {
    if (selectedPhase === 'ALL') return true;
    return w.phase === selectedPhase;
  });

  const getActivityTypeBadge = (type: 'LEARN' | 'PRACTICE' | 'ASSESS' | 'BUILD') => {
    switch (type) {
      case 'LEARN':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-sky-700 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded-md">
            <BookOpen className="w-3 h-3 text-sky-600" />
            <span>LEARNING</span>
          </span>
        );
      case 'PRACTICE':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md">
            <Wrench className="w-3 h-3 text-amber-600" />
            <span>PRACTICE</span>
          </span>
        );
      case 'ASSESS':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-purple-700 bg-purple-50 border border-purple-200 px-2 py-0.5 rounded-md">
            <CheckSquare className="w-3 h-3 text-purple-600" />
            <span>ASSESSMENT</span>
          </span>
        );
      case 'BUILD':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
            <FolderGit2 className="w-3 h-3 text-emerald-600" />
            <span>PROJECT</span>
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header Context Banner */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
              Step 7 of 11 • Personalized 12-Week Roadmap
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs text-slate-500 font-medium">Curriculum for {career.name}</span>
          </div>
          <h2 className="text-2xl font-display font-bold text-slate-900 tracking-tight">
            Target Preparation Timeline: {career.name}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
            Progressive 12-week development plan bridging each identified skill gap with structured Learning, Practice drills, Assessment checkpoints, and Capstone Projects.
          </p>
        </div>

        {/* Roadmap Progress Gauge (Section 10) */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-3.5 text-center min-w-[150px]">
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
              ROADMAP PROGRESS
            </span>
            <div className="flex items-baseline justify-center gap-1 my-0.5">
              <span className="text-3xl font-mono font-black text-blue-600">{completionPercentage}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden mt-1">
              <div
                className="h-full bg-blue-600 rounded-full transition-all duration-300"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
            <span className="text-[10px] text-slate-500 font-medium mt-1 block">
              {completedTasks} of {totalTasks} activities done
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            <button
              onClick={onNextStep}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-sm hover:scale-[1.02]"
            >
              <span>Evidence Projects Lab</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onPrevStep}
              className="px-3.5 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-600 text-xs font-semibold flex items-center justify-center gap-1 transition-colors border border-slate-200"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Skill Gaps</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Phase Filter & Bulk Complete Action */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-200/90 shadow-2xs">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {[
            { id: 'ALL', label: 'All 12 Weeks' },
            { id: 'FOUNDATION', label: 'Phase 1: Foundations (W1–3)' },
            { id: 'DEEP_DIVE', label: 'Phase 2: Deep Dive (W4–6)' },
            { id: 'APPLICATION', label: 'Phase 3: Systems & Build (W7–9)' },
            { id: 'MASTERY', label: 'Phase 4: Placement & Review (W10–12)' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedPhase(tab.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedPhase === tab.id
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200/80'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => onCompleteBulkActivities(6)}
          className="px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-xs border border-emerald-200 flex items-center gap-1.5 transition-colors"
          title="Simulate completing sprint activities (+6 items)"
        >
          <Zap className="w-3.5 h-3.5 text-emerald-600" />
          <span>Simulate +6 Tasks</span>
        </button>
      </div>

      {/* Beautiful Vertical Timeline (Section 10) */}
      <div className="space-y-6 relative before:absolute before:inset-0 before:left-7 sm:before:left-9 before:w-0.5 before:bg-slate-200 before:pointer-events-none">
        {filteredWeeks.map((week, idx) => {
          const weekDone = week.activities.every((a) => a.completed);

          return (
            <div key={week.weekNumber} className="relative flex items-start gap-4 sm:gap-6 group">
              {/* Timeline Indicator Marker */}
              <div
                className={`w-14 sm:w-18 h-10 rounded-2xl flex flex-col items-center justify-center shrink-0 border shadow-xs z-10 transition-colors ${
                  weekDone
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                    : 'bg-white border-blue-500 text-blue-700'
                }`}
              >
                <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">WEEK</span>
                <span className="text-base font-mono font-black leading-none">{week.weekNumber}</span>
              </div>

              {/* Main Week Card */}
              <div className="flex-1 bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm space-y-4 hover:shadow-md hover:border-slate-300 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded-md">
                      {week.phase.replace('_', ' ')}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 mt-1">
                      {week.focusTheme || week.theme}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{week.hoursEstimate || week.activities.reduce((acc, a) => acc + (a.estimatedHours || 0), 0)}h planned</span>
                    </span>
                    <span
                      className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                        weekDone
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {weekDone ? '✓ Completed' : 'In Progress'}
                    </span>
                  </div>
                </div>

                {/* 4 Pillars: Learning, Practice, Assessment, Project Checkboxes */}
                <div className="space-y-2.5">
                  {week.activities.map((act) => {
                    return (
                      <div
                        key={act.id}
                        onClick={() => onToggleActivity(week.weekNumber, act.id)}
                        className={`p-3 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition-all ${
                          act.completed
                            ? 'bg-emerald-50/50 border-emerald-200 text-slate-800'
                            : 'bg-slate-50/70 border-slate-200/80 hover:bg-slate-100 text-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {/* Checkbox */}
                          <div className="shrink-0">
                            {act.completed ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                            ) : (
                              <Circle className="w-5 h-5 text-slate-300 hover:text-blue-500 transition-colors" />
                            )}
                          </div>

                          <div className="space-y-0.5">
                            <div className="flex items-center gap-2">
                              {getActivityTypeBadge(act.type)}
                              <span
                                className={`text-xs font-semibold ${
                                  act.completed ? 'line-through text-slate-400' : 'text-slate-800'
                                }`}
                              >
                                {act.title}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500 leading-snug">
                              {act.description}
                            </p>
                          </div>
                        </div>

                        {/* Status Label (Section 10) */}
                        <div className="shrink-0">
                          {act.completed ? (
                            <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                              ✓ Completed
                            </span>
                          ) : (
                            <span className="text-[11px] font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 px-2 py-0.5 rounded-md border border-blue-200">
                              ○ Start
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
