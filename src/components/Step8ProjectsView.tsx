/**
 * Step 8: Evidence-Building Projects Lab
 * Completely redesigned to conform to Section 11:
 * - Project Recommendation Cards with numbering (PROJECT 01, PROJECT 02...)
 * - Difficulty (Intermediate, Advanced, etc.)
 * - Skills tags
 * - Career Value (HIGH, CRITICAL)
 * - Buttons: [Start Project] / [✓ Completed] and [View Details]
 * - Clean white cards, subtle shadows, hover elevation
 */

import React, { useState } from 'react';
import { Career, StudentProfile, StudentProject } from '../types';
import {
  FolderGit2,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Circle,
  Plus,
  ExternalLink,
  Code2,
  FileCheck2,
  Award,
  Sparkles,
  Zap,
  Info,
  X,
} from 'lucide-react';

interface Step8ProjectsViewProps {
  student: StudentProfile;
  career: Career;
  onToggleProjectCompletion: (projectId: string) => void;
  onAddCustomProject: (project: StudentProject) => void;
  onNextStep: () => void;
  onPrevStep: () => void;
}

export const Step8ProjectsView: React.FC<Step8ProjectsViewProps> = ({
  student,
  career,
  onToggleProjectCompletion,
  onAddCustomProject,
  onNextStep,
  onPrevStep,
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedProjectDetail, setSelectedProjectDetail] = useState<any | null>(null);
  const [newProjName, setNewProjName] = useState('');
  const [newProjDesc, setNewProjDesc] = useState('');
  const [newProjTools, setNewProjTools] = useState('');

  const completedProjectsCount = student.projects.filter((p) => p.completed).length;

  const handleAddProject = () => {
    if (!newProjName.trim()) return;
    const project: StudentProject = {
      id: `proj-custom-${Date.now()}`,
      name: newProjName.trim(),
      description: newProjDesc.trim() || 'Custom capstone deliverable.',
      technologies: newProjTools.split(',').map((t) => t.trim()).filter(Boolean),
      role: 'Lead Architect',
      level: 'Industry/Capstone',
      completed: true,
    };
    onAddCustomProject(project);
    setNewProjName('');
    setNewProjDesc('');
    setNewProjTools('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header Context Banner */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
              Step 8 of 11 • Practical Capstone Lab
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs text-slate-500 font-medium">Domain Evidence Portfolio</span>
          </div>
          <h2 className="text-2xl font-display font-bold text-slate-900 tracking-tight">
            Evidence-Building Projects for {career.name}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
            Employers evaluate verified deliverables over certificates. Build portfolio capstones that simulate genuine industry challenges in {career.sectorName}.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onPrevStep}
            className="px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-200"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Roadmap</span>
          </button>
          <button
            onClick={onNextStep}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-sm hover:scale-[1.02]"
          >
            <span>Proceed to Re-Assessment</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Progress & Custom Add Action Bar */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <FolderGit2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-slate-500 font-medium block">
              Verified Capstone Deliverables:
            </span>
            <span className="text-lg font-bold text-slate-900">
              {completedProjectsCount} of {student.projects.length} Completed{' '}
              <span className="text-xs text-emerald-600 font-normal">
                (+{completedProjectsCount * 15}% Readiness impact)
              </span>
            </span>
          </div>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 text-xs font-bold flex items-center gap-1.5 transition-colors"
        >
          <Plus className="w-4 h-4 text-blue-600" />
          <span>Add Custom Project Artifact</span>
        </button>
      </div>

      {/* Recommended Projects Grid (Section 11) */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
          Curated Industry Recommendations ({career.recommendedProjects.length})
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {career.recommendedProjects.map((rec, idx) => {
            const projectNumber = String(idx + 1).padStart(2, '0');
            const studentMatch = student.projects.find(
              (p) => p.name.toLowerCase().includes(rec.title.toLowerCase().split(' ')[0])
            );
            const isCompleted = studentMatch?.completed;

            return (
              <div
                key={rec.title}
                className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm hover:shadow-md hover:border-blue-400 transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
                      PROJECT {projectNumber}
                    </span>

                    <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Career Value: HIGH
                    </span>
                  </div>

                  <div>
                    <h4 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {rec.title}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {rec.description}
                    </p>
                  </div>

                  {/* Difficulty & Deliverable */}
                  <div className="space-y-1.5 pt-1 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400 font-medium text-[11px]">Difficulty:</span>
                      <span className="font-semibold text-slate-800 bg-slate-100 px-2 py-0.5 rounded text-[11px]">
                        {rec.complexity}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-slate-400 font-medium text-[11px]">Artifact:</span>
                      <span className="text-slate-700 font-medium truncate text-[11px]">
                        {rec.evidenceDeliverable}
                      </span>
                    </div>
                  </div>

                  {/* Skills Tags */}
                  <div className="space-y-1">
                    <span className="text-[11px] text-slate-400 font-medium block">Skills:</span>
                    <div className="flex flex-wrap gap-1">
                      {rec.toolsOrSkills.map((tool) => (
                        <span
                          key={tool}
                          className="text-[10px] bg-slate-50 border border-slate-200 text-slate-700 px-2 py-0.5 rounded-md font-mono"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Buttons (Section 11) */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => {
                      if (studentMatch) {
                        onToggleProjectCompletion(studentMatch.id);
                      } else {
                        // Create and complete
                        const newP: StudentProject = {
                          id: `rec-${idx}-${Date.now()}`,
                          name: rec.title,
                          description: rec.description,
                          technologies: rec.toolsOrSkills,
                          role: 'Lead Project Contributor',
                          level: 'Industry/Capstone',
                          completed: true,
                        };
                        onAddCustomProject(newP);
                      }
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                      isCompleted
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
                    }`}
                  >
                    {isCompleted ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                        <span>✓ Completed</span>
                      </>
                    ) : (
                      <span>Start Project</span>
                    )}
                  </button>

                  <button
                    onClick={() => setSelectedProjectDetail(rec)}
                    className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProjectDetail && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded-md">
                  Project Specifications
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-1">{selectedProjectDetail.title}</h3>
              </div>
              <button
                onClick={() => setSelectedProjectDetail(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {selectedProjectDetail.description}
            </p>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
              <span className="font-bold text-slate-800 block">Verified Evidence Deliverable:</span>
              <p className="text-slate-600">{selectedProjectDetail.evidenceDeliverable}</p>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedProjectDetail(null)}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold"
              >
                Close Specifications
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Custom Project Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Add Custom Project Artifact</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="text-slate-700 font-medium">Project Name</label>
                <input
                  type="text"
                  placeholder="e.g. Smart Battery BMS Telemetry Dashboard"
                  value={newProjName}
                  onChange={(e) => setNewProjName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 font-medium">Description</label>
                <textarea
                  rows={3}
                  placeholder="Summary of architecture, metrics, and tools used..."
                  value={newProjDesc}
                  onChange={(e) => setNewProjDesc(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 font-medium">Tools & Technologies (Comma-separated)</label>
                <input
                  type="text"
                  placeholder="Python, Simulink, CAN Bus, FreeRTOS"
                  value={newProjTools}
                  onChange={(e) => setNewProjTools(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={handleAddProject}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
              >
                Save Project
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
