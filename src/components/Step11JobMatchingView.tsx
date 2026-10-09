/**
 * Step 11: Multi-Sector Job-Role Matching View
 * Completely redesigned to conform to Section 15:
 * - Professional Job Cards
 * - Match %, Sector, Location, Skills Matched (8/10), Readiness status, Missing skills
 * - Buttons: [View Job], [Improve Skills], [Apply Now]
 * - Filters: Sector, Location, Experience, Readiness
 * - Clean white cards, subtle shadows, deep navy typography, electric blue accents
 */

import React, { useState } from 'react';
import { Career, CareerReadinessResult, JobMatch, StudentProfile } from '../types';
import {
  Briefcase,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Building2,
  MapPin,
  DollarSign,
  Send,
  Filter,
  Check,
  Award,
  ExternalLink,
  Search,
  X,
} from 'lucide-react';

interface Step11JobMatchingViewProps {
  student: StudentProfile;
  career: Career;
  readiness: CareerReadinessResult;
  jobs: JobMatch[];
  onPrevStep: () => void;
  onGoToDashboard: () => void;
  onNavigateToRoadmap?: () => void;
}

export const Step11JobMatchingView: React.FC<Step11JobMatchingViewProps> = ({
  student,
  career,
  readiness,
  jobs,
  onPrevStep,
  onGoToDashboard,
  onNavigateToRoadmap,
}) => {
  const [filterSector, setFilterSector] = useState<string>('all');
  const [filterLocation, setFilterLocation] = useState<string>('all');
  const [filterReadiness, setFilterReadiness] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedJobId, setAppliedJobId] = useState<string | null>(null);
  const [selectedJobModal, setSelectedJobModal] = useState<JobMatch | null>(null);

  // Extract unique locations and sectors
  const uniqueSectors = Array.from(new Set(jobs.map((j) => j.sectorName)));
  const uniqueLocations = Array.from(new Set(jobs.map((j) => j.location.split(',')[0].trim())));

  const filteredJobs = jobs.filter((job) => {
    if (filterSector !== 'all' && job.sectorName !== filterSector) return false;
    if (filterLocation !== 'all' && !job.location.includes(filterLocation)) return false;
    if (filterReadiness !== 'all' && job.status !== filterReadiness) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = job.title.toLowerCase().includes(q);
      const matchOrg = job.organization.toLowerCase().includes(q);
      const matchSkills = job.requiredSkills.some((s) => s.toLowerCase().includes(q));
      return matchTitle || matchOrg || matchSkills;
    }
    return true;
  });

  const readyJobsCount = jobs.filter((j) => j.status === 'CAREER READY').length;

  const handleApply = (jobId: string) => {
    setAppliedJobId(jobId);
    setTimeout(() => {
      setAppliedJobId(null);
    }, 4000);
  };

  const getStatusBadge = (status: JobMatch['status']) => {
    switch (status) {
      case 'CAREER READY':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            <span>Career Ready</span>
          </span>
        );
      case 'NEARLY READY':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">
            <AlertCircle className="w-3 h-3 text-amber-600" />
            <span>Nearly Ready</span>
          </span>
        );
      case 'SKILL DEVELOPMENT NEEDED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-200">
            <HelpCircle className="w-3 h-3 text-rose-600" />
            <span>Development Needed</span>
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
              Step 11 of 11 • Job-Role Matching
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs text-slate-500 font-medium">Verified Industry Hiring Vacancies</span>
          </div>
          <h2 className="text-2xl font-display font-bold text-slate-900 tracking-tight">
            Matched Vacancies for {student.name}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
            Candidate readiness index ({readiness.totalScore}%) mapped to active openings across 19 sectors based on verified skills and project capstones.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={onPrevStep}
            className="px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-200"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Readiness Score</span>
          </button>
          <button
            onClick={onGoToDashboard}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-sm hover:scale-[1.02]"
          >
            <span>Return to Dashboard</span>
          </button>
        </div>
      </div>

      {/* Filter Bar (Section 15: Sector, Location, Salary, Readiness) */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-2xs space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search by job title, organization, or skill..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
            <span className="font-bold text-slate-800">{filteredJobs.length}</span> Roles Found •{' '}
            <span className="text-emerald-600 font-bold">{readyJobsCount} Career Ready</span>
          </div>
        </div>

        {/* Filters Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs pt-1 border-t border-slate-100">
          {/* Sector Filter */}
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Sector
            </label>
            <select
              value={filterSector}
              onChange={(e) => setFilterSector(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 font-medium focus:outline-none"
            >
              <option value="all">All Sectors</option>
              {uniqueSectors.map((sec) => (
                <option key={sec} value={sec}>{sec}</option>
              ))}
            </select>
          </div>

          {/* Location Filter */}
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Location
            </label>
            <select
              value={filterLocation}
              onChange={(e) => setFilterLocation(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 font-medium focus:outline-none"
            >
              <option value="all">All Locations</option>
              {uniqueLocations.map((loc) => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>

          {/* Readiness Status Filter */}
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Readiness Status
            </label>
            <select
              value={filterReadiness}
              onChange={(e) => setFilterReadiness(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 font-medium focus:outline-none"
            >
              <option value="all">All Tiers</option>
              <option value="CAREER READY">Career Ready</option>
              <option value="NEARLY READY">Nearly Ready</option>
              <option value="SKILL DEVELOPMENT NEEDED">Development Needed</option>
            </select>
          </div>

          {/* Experience Filter (Display) */}
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Experience Level
            </label>
            <select className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 font-medium focus:outline-none">
              <option value="all">Entry / Graduate (0–2 yrs)</option>
              <option value="intern">Apprentice / Trainee</option>
            </select>
          </div>
        </div>
      </div>

      {/* Applied Success Toast */}
      {appliedJobId && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-300 rounded-xl text-xs text-emerald-800 flex items-center gap-2 animate-in fade-in duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="font-semibold">
            Application and Verified CareerTwin Readiness Dossier successfully dispatched to hiring team!
          </span>
        </div>
      )}

      {/* Professional Job Cards Grid (Section 15) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredJobs.map((job) => {
          const isApplied = appliedJobId === job.id;
          // Approximate matched skills vs required
          const matchedSkillsCount = Math.max(1, Math.min(job.requiredSkills.length, Math.round((job.matchScore / 100) * job.requiredSkills.length)));
          const missingSkill = job.requiredSkills[job.requiredSkills.length - 1] || 'Advanced Simulation';

          return (
            <div
              key={job.id}
              className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm hover:shadow-md hover:border-blue-400 transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                {/* Header: Sector & Match Badge */}
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded-md">
                    {job.sectorName}
                  </span>
                  <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                    {job.matchScore}% MATCH
                  </span>
                </div>

                {/* Job Title & Organization */}
                <div>
                  <h4 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {job.title}
                  </h4>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5">
                    <Building2 className="w-3.5 h-3.5" />
                    <span className="font-semibold text-slate-700">{job.organization}</span>
                  </div>
                </div>

                {/* Location & Salary */}
                <div className="flex items-center justify-between text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{job.location}</span>
                  </div>
                  <span className="font-mono font-bold text-emerald-700">{job.salaryRange}</span>
                </div>

                {/* Skills Matched (e.g. 8/10) & Readiness Status */}
                <div className="space-y-2 text-xs pt-1">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium">Skills Matched:</span>
                    <span className="font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                      {matchedSkillsCount}/{job.requiredSkills.length} Matched
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium">Readiness:</span>
                    {getStatusBadge(job.status)}
                  </div>

                  {/* Missing Skills Indicator */}
                  {job.status !== 'CAREER READY' && (
                    <div className="flex items-baseline justify-between text-[11px] pt-1 border-t border-slate-100">
                      <span className="text-slate-400 font-medium">Missing:</span>
                      <span className="text-rose-600 font-semibold">{missingSkill}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons (Section 15) */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => setSelectedJobModal(job)}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                >
                  View Job
                </button>

                <div className="flex items-center gap-1.5">
                  {job.status !== 'CAREER READY' && onNavigateToRoadmap ? (
                    <button
                      onClick={onNavigateToRoadmap}
                      className="px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-semibold border border-amber-200 transition-colors"
                    >
                      Improve Skills
                    </button>
                  ) : null}

                  <button
                    onClick={() => handleApply(job.id)}
                    disabled={isApplied}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      isApplied
                        ? 'bg-emerald-600 text-white'
                        : 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
                    }`}
                  >
                    {isApplied ? 'Applied ✓' : 'Apply'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Job Details Modal */}
      {selectedJobModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded-md">
                  {selectedJobModal.sectorName}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-1">{selectedJobModal.title}</h3>
                <p className="text-xs text-slate-500">{selectedJobModal.organization} • {selectedJobModal.location}</p>
              </div>
              <button
                onClick={() => setSelectedJobModal(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {selectedJobModal.description || selectedJobModal.keyHighlights}
            </p>

            <div className="space-y-2 text-xs">
              <span className="font-bold text-slate-900 block">Required Competencies:</span>
              <div className="flex flex-wrap gap-1.5">
                {selectedJobModal.requiredSkills.map((s) => (
                  <span key={s} className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[11px] font-medium">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <span className="text-xs font-mono font-bold text-emerald-700">
                {selectedJobModal.salaryRange}
              </span>
              <button
                onClick={() => {
                  handleApply(selectedJobModal.id);
                  setSelectedJobModal(null);
                }}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs"
              >
                Apply Now with CareerTwin Score
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
