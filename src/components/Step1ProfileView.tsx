/**
 * Step 1: Student Profile View
 * Comprehensive multi-sector student profile onboarding & inspection:
 * - Personal Information
 * - Academic Profile & Strengths
 * - Technical & Soft Skills with proficiency
 * - Career Interests & Activities
 * - Projects with tools & roles
 * - Certifications, Achievements & Hobbies
 * Redesigned in modern clean light professional theme
 */

import React, { useState } from 'react';
import { StudentProfile, StudentSkill, StudentProject, StudentCertification } from '../types';
import {
  User,
  GraduationCap,
  Wrench,
  Heart,
  FolderGit2,
  Award,
  Trophy,
  Smile,
  Plus,
  Trash2,
  ArrowRight,
  Sparkles,
  Upload,
  Linkedin,
  CheckCircle2,
  FileText,
} from 'lucide-react';

interface Step1ProfileViewProps {
  student: StudentProfile;
  onUpdateStudent: (updated: StudentProfile) => void;
  onNextStep: () => void;
  onOpenImportModal: () => void;
  importFeedback?: string | null;
}

export const Step1ProfileView: React.FC<Step1ProfileViewProps> = ({
  student,
  onUpdateStudent,
  onNextStep,
  onOpenImportModal,
  importFeedback,
}) => {
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState(65);
  const [newSkillCategory, setNewSkillCategory] = useState<'Technical' | 'Domain' | 'Analytical' | 'Soft'>('Technical');

  const handleAddSkill = () => {
    if (!newSkillName.trim()) return;
    const updatedSkills: StudentSkill[] = [
      ...student.skills,
      { name: newSkillName.trim(), level: Number(newSkillLevel), category: newSkillCategory },
    ];
    onUpdateStudent({ ...student, skills: updatedSkills });
    setNewSkillName('');
  };

  const handleRemoveSkill = (skillName: string) => {
    const updatedSkills = student.skills.filter((s) => s.name !== skillName);
    onUpdateStudent({ ...student, skills: updatedSkills });
  };

  const handleSkillLevelChange = (skillName: string, newLevel: number) => {
    const updatedSkills = student.skills.map((s) =>
      s.name === skillName ? { ...s, level: newLevel } : s
    );
    onUpdateStudent({ ...student, skills: updatedSkills });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header Context Banner */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
              Step 1 of 11 • Student Onboarding & Profile
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs text-slate-500 font-medium">Academic Credentials & Baseline Skills</span>
          </div>
          <h2 className="text-2xl font-display font-bold text-slate-900 tracking-tight">
            {student.name}’s Profile & Baseline Credentials
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
            CareerTwin AI evaluates holistic student capability across academics, domain skills, interests, and past projects to discover opportunities beyond conventional IT paths.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
          <button
            onClick={onOpenImportModal}
            className="px-3.5 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-xs font-bold flex items-center gap-2 transition-all hover:scale-[1.02]"
            title="Import from LinkedIn or Resume to pre-fill profile"
          >
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>Import LinkedIn / Resume</span>
          </button>

          <button
            onClick={onNextStep}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-sm hover:scale-[1.02]"
          >
            <span>Aptitude & RIASEC</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Import Success Banner if triggered */}
      {importFeedback && (
        <div className="bg-emerald-50 border border-emerald-300 rounded-2xl p-4 flex items-center gap-3 text-emerald-800 text-xs animate-in fade-in duration-300">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <div className="flex-1">
            <span className="font-bold block text-emerald-900 text-xs">Profile Pre-Filled Successfully!</span>
            <p className="text-emerald-700 text-[11px] mt-0.5">{importFeedback}</p>
          </div>
        </div>
      )}

      {/* Prominent Quick-Import Feature Callout Box */}
      <div className="bg-gradient-to-r from-blue-50 via-white to-cyan-50 border border-blue-200/80 rounded-2xl p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Instant Pre-Fill Feature</span>
          </span>
          <h3 className="text-sm font-bold text-slate-900">
            Have a Resume or LinkedIn Profile?
          </h3>
          <p className="text-xs text-slate-600 max-w-xl">
            Upload your resume (PDF/Word/Text) or paste your LinkedIn summary to automatically extract your degree, branch, CGPA, domain skills, and project experience in seconds.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onOpenImportModal}
            className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Resume</span>
          </button>
          <button
            onClick={onOpenImportModal}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Linkedin className="w-3.5 h-3.5 text-blue-600" />
            <span>Paste LinkedIn</span>
          </button>
        </div>
      </div>

      {/* Grid: Personal & Academic Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Personal Details Card */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <User className="w-4 h-4 text-blue-600" />
            <h3 className="font-bold text-slate-900 text-sm">Personal Information</h3>
          </div>

          <div className="grid grid-cols-2 gap-3.5 text-xs">
            <div>
              <label className="text-slate-500 font-medium block mb-1">Full Name</label>
              <input
                type="text"
                value={student.name}
                onChange={(e) => onUpdateStudent({ ...student, name: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-slate-500 font-medium block mb-1">Age</label>
              <input
                type="number"
                value={student.age}
                onChange={(e) => onUpdateStudent({ ...student, age: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-slate-500 font-medium block mb-1">Location</label>
              <input
                type="text"
                value={student.location}
                onChange={(e) => onUpdateStudent({ ...student, location: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-slate-500 font-medium block mb-1">Education Level</label>
              <input
                type="text"
                value={student.educationLevel}
                onChange={(e) => onUpdateStudent({ ...student, educationLevel: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-slate-500 font-medium block mb-1">Degree</label>
              <input
                type="text"
                value={student.degree}
                onChange={(e) => onUpdateStudent({ ...student, degree: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-slate-500 font-medium block mb-1">Branch / Field</label>
              <input
                type="text"
                value={student.branch}
                onChange={(e) => onUpdateStudent({ ...student, branch: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Academic Profile Card */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <GraduationCap className="w-4 h-4 text-blue-600" />
            <h3 className="font-bold text-slate-900 text-sm">Academic Profile & College</h3>
          </div>

          <div className="grid grid-cols-3 gap-3 text-xs">
            <div className="col-span-2">
              <label className="text-slate-500 font-medium block mb-1">College / University</label>
              <input
                type="text"
                value={student.college}
                onChange={(e) => onUpdateStudent({ ...student, college: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-slate-500 font-medium block mb-1">CGPA / %</label>
              <input
                type="number"
                step="0.1"
                value={student.cgpa}
                onChange={(e) => onUpdateStudent({ ...student, cgpa: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-blue-700 font-mono font-bold focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div>
              <span className="text-slate-500 font-medium block mb-1">Key Subjects Studied:</span>
              <div className="flex flex-wrap gap-1.5">
                {student.subjects.map((sub, i) => (
                  <span key={i} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-medium border border-slate-200/80">
                    {sub}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <span className="text-slate-500 font-medium block mb-1">Academic Strengths:</span>
              <div className="flex flex-wrap gap-1.5">
                {student.academicStrengths.map((st, i) => (
                  <span key={i} className="px-2 py-0.5 rounded-md bg-blue-50 border border-blue-200 text-blue-700 font-medium">
                    {st}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Matrix with Live Sliders & Add Skill */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Wrench className="w-4 h-4 text-emerald-600" />
            <h3 className="font-bold text-slate-900 text-sm">Skills & Proficiency Levels</h3>
            <span className="text-xs text-slate-400 font-mono">({student.skills.length} skills listed)</span>
          </div>
          <span className="text-xs text-slate-500 font-medium">
            Drag sliders to simulate skill upgrades
          </span>
        </div>

        {/* Existing Skills List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {student.skills.map((skill) => (
            <div
              key={skill.name}
              className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-3.5 space-y-2 hover:border-blue-300 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold text-slate-900">{skill.name}</span>
                  <span className="text-[10px] text-slate-500 block">{skill.category}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-blue-700">{skill.level}%</span>
                  <button
                    onClick={() => handleRemoveSkill(skill.name)}
                    className="text-slate-400 hover:text-red-500 p-1"
                    title="Remove skill"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Range Slider */}
              <input
                type="range"
                min="0"
                max="100"
                value={skill.level}
                onChange={(e) => handleSkillLevelChange(skill.name, Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>
          ))}
        </div>

        {/* Add Skill Row */}
        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
          <input
            type="text"
            placeholder="Skill name (e.g. Battery Modeling, Financial Ratios, Figma)..."
            value={newSkillName}
            onChange={(e) => setNewSkillName(e.target.value)}
            className="flex-1 min-w-[200px] bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={newSkillCategory}
            onChange={(e) => setNewSkillCategory(e.target.value as any)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-slate-800 font-medium focus:outline-none"
          >
            <option value="Technical">Technical</option>
            <option value="Domain">Domain</option>
            <option value="Analytical">Analytical</option>
            <option value="Soft">Soft</option>
          </select>
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400 text-xs">Lvl:</span>
            <input
              type="number"
              min="10"
              max="100"
              value={newSkillLevel}
              onChange={(e) => setNewSkillLevel(Number(e.target.value))}
              className="w-14 bg-slate-50 border border-slate-200 rounded-xl px-2 py-2 text-center text-slate-900 font-mono font-bold"
            />
          </div>
          <button
            onClick={handleAddSkill}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold flex items-center gap-1 shadow-2xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Skill</span>
          </button>
        </div>
      </div>
    </div>
  );
};
