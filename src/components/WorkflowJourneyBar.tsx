/**
 * Workflow Journey Stepper Bar
 * Visualizes the complete 11-step journey:
 * "CAREER RECOMMENDATION IS NOT THE END."
 * From Career Discovery to Measurable Job Readiness
 * Styled in a clean modern professional light aesthetic
 */

import React from 'react';
import {
  User,
  Brain,
  Sparkles,
  Compass,
  Target,
  Layers,
  MapPin,
  FolderGit2,
  RotateCcw,
  Gauge,
  Briefcase,
  CheckCircle2,
} from 'lucide-react';

export interface JourneyStep {
  id: string;
  stepNumber: number;
  label: string;
  shortDesc: string;
  icon: React.ElementType;
}

export const JOURNEY_STEPS: JourneyStep[] = [
  { id: 'step-profile', stepNumber: 1, label: 'Student Profile', shortDesc: 'Academics & skills', icon: User },
  { id: 'step-assessment', stepNumber: 2, label: 'Aptitude & RIASEC', shortDesc: '6-factor testing', icon: Brain },
  { id: 'step-aiprofile', stepNumber: 3, label: 'AI Student Profile', shortDesc: 'Synthesis & traits', icon: Sparkles },
  { id: 'step-careers', stepNumber: 4, label: 'Sector & Careers', shortDesc: 'Multi-sector match', icon: Compass },
  { id: 'step-target', stepNumber: 5, label: 'Target Career', shortDesc: 'Selected vocation', icon: Target },
  { id: 'step-gaps', stepNumber: 6, label: 'Skill Gap Matrix', shortDesc: 'MET/WEAK/MISSING', icon: Layers },
  { id: 'step-roadmap', stepNumber: 7, label: '12-Week Roadmap', shortDesc: 'Learn & practice', icon: MapPin },
  { id: 'step-projects', stepNumber: 8, label: 'Evidence Projects', shortDesc: 'Capstone artifacts', icon: FolderGit2 },
  { id: 'step-reassess', stepNumber: 9, label: 'Re-Assessment', shortDesc: 'Before vs after', icon: RotateCcw },
  { id: 'step-readiness', stepNumber: 10, label: 'Readiness Score', shortDesc: 'Measurable meter', icon: Gauge },
  { id: 'step-jobs', stepNumber: 11, label: 'Job-Role Match', shortDesc: 'Real hiring roles', icon: Briefcase },
];

interface WorkflowJourneyBarProps {
  currentStepId: string;
  onSelectStep: (stepId: string) => void;
  readinessScore: number;
}

export const WorkflowJourneyBar: React.FC<WorkflowJourneyBarProps> = ({
  currentStepId,
  onSelectStep,
  readinessScore,
}) => {
  const currentIndex = JOURNEY_STEPS.findIndex((s) => s.id === currentStepId);

  return (
    <div className="w-full bg-white border-b border-slate-200/90 py-3 px-4 sm:px-6 shadow-2xs">
      <div className="max-w-7xl mx-auto">
        {/* Banner Tagline */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-blue-700 uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
              Continuous Employability Journey
            </span>
            <span className="text-slate-300 hidden sm:inline">•</span>
            <span className="text-xs text-slate-500 hidden sm:inline font-medium">
              Career Discovery → Skill Gap Analysis → 12-Week Roadmap → Re-Assessment → Job Readiness
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400 font-medium">Step {currentIndex + 1} of {JOURNEY_STEPS.length}:</span>
            <span className="font-bold text-slate-800">
              {JOURNEY_STEPS[currentIndex]?.label || 'Overview'}
            </span>
          </div>
        </div>

        {/* Horizontal Scrolling Stepper Track */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-0.5 no-scrollbar">
          {JOURNEY_STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isCurrent = step.id === currentStepId;
            const isCompleted = idx < currentIndex || (idx === JOURNEY_STEPS.length - 1 && readinessScore >= 75);

            return (
              <React.Fragment key={step.id}>
                <button
                  onClick={() => onSelectStep(step.id)}
                  className={`group flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-left transition-all shrink-0 border ${
                    isCurrent
                      ? 'bg-blue-50/90 border-blue-500 text-blue-950 shadow-xs'
                      : isCompleted
                      ? 'bg-slate-50/80 border-slate-200 text-slate-700 hover:bg-slate-100'
                      : 'bg-white border-slate-200/80 text-slate-400 hover:text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-mono font-bold shrink-0 transition-colors ${
                      isCurrent
                        ? 'bg-blue-600 text-white shadow-2xs'
                        : isCompleted
                        ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200'
                    }`}
                  >
                    {isCompleted && !isCurrent ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <span>{step.stepNumber}</span>
                    )}
                  </div>

                  <div className="text-left whitespace-nowrap">
                    <p className={`text-xs font-bold leading-tight ${isCurrent ? 'text-blue-900' : isCompleted ? 'text-slate-800' : 'text-slate-500'}`}>
                      {step.label}
                    </p>
                    <p className="text-[10px] text-slate-400 leading-tight">
                      {step.shortDesc}
                    </p>
                  </div>
                </button>

                {idx < JOURNEY_STEPS.length - 1 && (
                  <div className={`h-0.5 w-2 sm:w-2.5 shrink-0 ${idx < currentIndex ? 'bg-emerald-300' : 'bg-slate-200'}`} aria-hidden="true" />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};
