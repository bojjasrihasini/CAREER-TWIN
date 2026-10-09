/**
 * CareerTwin AI - Core Application Orchestrator
 * "From Career Discovery to Measurable Job Readiness"
 * Multi-Sector AI Career Guidance, Skill Gap, and Employability Platform
 */

import React, { useState, useMemo, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { WorkflowJourneyBar, JOURNEY_STEPS } from './components/WorkflowJourneyBar';
import { Step1ProfileView } from './components/Step1ProfileView';
import { Step2AptitudePersonalityView } from './components/Step2AptitudePersonalityView';
import { Step3AIStudentProfileView } from './components/Step3AIStudentProfileView';
import { Step4CareerMatchingView } from './components/Step4CareerMatchingView';
import { Step5TargetCareerDetailsView } from './components/Step5TargetCareerDetailsView';
import { Step6SkillGapView } from './components/Step6SkillGapView';
import { Step7RoadmapView } from './components/Step7RoadmapView';
import { Step8ProjectsView } from './components/Step8ProjectsView';
import { Step9ReAssessmentView } from './components/Step9ReAssessmentView';
import { Step10ReadinessScoreView } from './components/Step10ReadinessScoreView';
import { Step11JobMatchingView } from './components/Step11JobMatchingView';
import { DashboardView } from './components/DashboardView';
import { SectorExplorerView } from './components/SectorExplorerView';
import { DataLayerSheetsView } from './components/DataLayerSheetsView';
import { ImportProfileModal } from './components/ImportProfileModal';
import { AIInterviewSimulatorView } from './components/AIInterviewSimulatorView';

import { SAMPLE_STUDENTS } from './data/sampleStudents';
import { CAREERS, SECTORS } from './data/sectorsAndCareers';
import { calculateCareerMatches, identifyTopSectors } from './services/careerMatchingEngine';
import { calculateSkillGaps } from './services/skillGapEngine';
import { generatePersonalizedRoadmap } from './services/roadmapEngine';
import { calculateCareerReadiness } from './services/readinessEngine';
import { matchJobsForStudent } from './services/jobMatchingEngine';
import {
  getInitialStudents,
  saveStudentsToStorage,
  generateAllSheets,
} from './services/dataStore';
import { StudentProfile, RoadmapWeek, StudentProject, SectorId } from './types';

export default function App() {
  // Main State
  const [students, setStudents] = useState<StudentProfile[]>(() => getInitialStudents());
  const [activeStudentId, setActiveStudentId] = useState<string>('student-ananya-ev'); // Default: EV Engineer candidate
  const [activeTab, setActiveTab] = useState<string>('journey');
  const [currentStepId, setCurrentStepId] = useState<string>('step-profile');
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [importFeedbackMessage, setImportFeedbackMessage] = useState<string | null>(null);

  // Baseline Before Scores map for Re-Assessment comparison
  const [beforeScoresMap, setBeforeScoresMap] = useState<Record<string, number>>({});

  // Active student object
  const activeStudent = useMemo(() => {
    return students.find((s) => s.id === activeStudentId) || students[0];
  }, [students, activeStudentId]);

  // Active Target Career
  const activeCareer = useMemo(() => {
    const found = CAREERS.find((c) => c.id === activeStudent.targetCareerId);
    return found || CAREERS[0];
  }, [activeStudent.targetCareerId]);

  // Multi-Sector Career Matches & Top Sectors
  const careerMatches = useMemo(() => {
    return calculateCareerMatches(activeStudent);
  }, [activeStudent]);

  const topSectors = useMemo(() => {
    return identifyTopSectors(careerMatches);
  }, [careerMatches]);

  // Skill Gaps
  const skillGaps = useMemo(() => {
    return calculateSkillGaps(activeStudent, activeCareer);
  }, [activeStudent, activeCareer]);

  // Personalized 12-Week Roadmap State (persisted per student & career)
  const [roadmapByStudent, setRoadmapByStudent] = useState<Record<string, RoadmapWeek[]>>({});

  const activeRoadmap = useMemo(() => {
    const key = `${activeStudent.id}_${activeCareer.id}`;
    if (roadmapByStudent[key]) {
      return roadmapByStudent[key];
    }
    return generatePersonalizedRoadmap(activeStudent, activeCareer, skillGaps);
  }, [activeStudent.id, activeCareer.id, roadmapByStudent, skillGaps]);

  // Career Readiness Score
  const careerReadiness = useMemo(() => {
    return calculateCareerReadiness(activeStudent, activeCareer, activeRoadmap);
  }, [activeStudent, activeCareer, activeRoadmap]);

  // Multi-Sector Job Matches
  const jobMatches = useMemo(() => {
    return matchJobsForStudent(activeStudent, careerReadiness, activeCareer);
  }, [activeStudent, careerReadiness, activeCareer]);

  // 10 Google Sheets Relational Representation
  const sheets = useMemo(() => {
    return generateAllSheets(students, activeStudent, activeCareer, activeRoadmap, beforeScoresMap);
  }, [students, activeStudent, activeCareer, activeRoadmap, beforeScoresMap]);

  // Initialize beforeScoresMap when target career or student changes
  useEffect(() => {
    const newBeforeMap: Record<string, number> = {};
    activeCareer.requiredSkills.forEach((req) => {
      const studentSkill = activeStudent.skills.find((s) => s.name.toLowerCase().includes(req.skillName.toLowerCase()));
      const current = studentSkill ? studentSkill.level : 0;
      newBeforeMap[req.skillName] = Math.max(25, current - 18);
    });
    setBeforeScoresMap(newBeforeMap);
  }, [activeStudent.id, activeCareer.id]);

  // Save to localStorage whenever students change
  useEffect(() => {
    saveStudentsToStorage(students);
  }, [students]);

  // Handlers
  const handleSelectStudent = (studentId: string) => {
    setActiveStudentId(studentId);
  };

  const handleResetData = () => {
    setStudents(SAMPLE_STUDENTS);
    setActiveStudentId('student-ananya-ev');
    setRoadmapByStudent({});
    localStorage.removeItem('careertwin_students_v1');
  };

  const handleUpdateStudent = (updatedStudent: StudentProfile) => {
    setStudents((prev) => prev.map((s) => (s.id === updatedStudent.id ? updatedStudent : s)));
  };

  const handleSelectTargetCareer = (careerId: string) => {
    const updated = { ...activeStudent, targetCareerId: careerId };
    handleUpdateStudent(updated);
  };

  const handleUpdateSkillLevel = (skillName: string, newLevel: number) => {
    const existing = activeStudent.skills.find(
      (s) => s.name.toLowerCase().trim() === skillName.toLowerCase().trim()
    );

    let updatedSkills = [...activeStudent.skills];
    if (existing) {
      updatedSkills = updatedSkills.map((s) =>
        s.name.toLowerCase().trim() === skillName.toLowerCase().trim() ? { ...s, level: newLevel } : s
      );
    } else {
      updatedSkills.push({
        name: skillName,
        level: newLevel,
        category: 'Domain',
      });
    }

    handleUpdateStudent({ ...activeStudent, skills: updatedSkills });
  };

  const handleToggleRoadmapActivity = (weekNumber: number, activityId: string) => {
    const key = `${activeStudent.id}_${activeCareer.id}`;
    const currentRoadmap = [...activeRoadmap];

    const updatedRoadmap = currentRoadmap.map((w) => {
      if (w.weekNumber === weekNumber) {
        return {
          ...w,
          activities: w.activities.map((a) =>
            a.id === activityId ? { ...a, completed: !a.completed } : a
          ),
        };
      }
      return w;
    });

    setRoadmapByStudent((prev) => ({
      ...prev,
      [key]: updatedRoadmap,
    }));
  };

  const handleBulkCompleteActivities = (count: number) => {
    const key = `${activeStudent.id}_${activeCareer.id}`;
    let remaining = count;
    const updatedRoadmap = activeRoadmap.map((w) => ({
      ...w,
      activities: w.activities.map((a) => {
        if (!a.completed && remaining > 0) {
          remaining--;
          return { ...a, completed: true };
        }
        return a;
      }),
    }));

    setRoadmapByStudent((prev) => ({
      ...prev,
      [key]: updatedRoadmap,
    }));
  };

  const handleToggleProjectCompletion = (projectId: string) => {
    const updatedProjects = activeStudent.projects.map((p) =>
      p.id === projectId ? { ...p, completed: !p.completed } : p
    );
    handleUpdateStudent({ ...activeStudent, projects: updatedProjects });
  };

  const handleAddCustomProject = (project: StudentProject) => {
    const updatedProjects = [project, ...activeStudent.projects];
    handleUpdateStudent({ ...activeStudent, projects: updatedProjects });
  };

  const handleApplyImportedProfile = (newProfile: StudentProfile, feedbackMsg: string) => {
    setStudents((prev) => {
      const exists = prev.some((s) => s.id === newProfile.id);
      if (exists) {
        return prev.map((s) => (s.id === newProfile.id ? newProfile : s));
      }
      return [newProfile, ...prev];
    });
    setActiveStudentId(newProfile.id);
    setImportFeedbackMessage(feedbackMsg);
    setActiveTab('journey');
    setCurrentStepId('step-profile');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setImportFeedbackMessage(null);
    }, 8000);
  };

  const handleApplyReAssessmentGrowth = (boostAmount: number) => {
    // Elevate student skills towards requirements
    const updatedSkills = activeStudent.skills.map((s) => ({
      ...s,
      level: Math.min(95, s.level + boostAmount),
    }));

    // Add missing skills from target career
    activeCareer.requiredSkills.forEach((req) => {
      if (!updatedSkills.some((s) => s.name.toLowerCase().includes(req.skillName.toLowerCase()))) {
        updatedSkills.push({
          name: req.skillName,
          level: Math.min(85, req.requiredLevel - 5),
          category: req.category,
        });
      }
    });

    // Elevate aptitude
    const updatedAptitude = {
      quantitative: Math.min(96, activeStudent.aptitude.quantitative + 8),
      logical: Math.min(96, activeStudent.aptitude.logical + 8),
      verbal: Math.min(96, activeStudent.aptitude.verbal + 6),
      dataInterpretation: Math.min(96, activeStudent.aptitude.dataInterpretation + 8),
      problemSolving: Math.min(96, activeStudent.aptitude.problemSolving + 10),
      spatial: Math.min(96, activeStudent.aptitude.spatial + 8),
    };

    // Mark active projects complete
    const updatedProjects = activeStudent.projects.map((p) => ({ ...p, completed: true }));

    // Complete first 6 weeks of roadmap
    handleBulkCompleteActivities(12);

    handleUpdateStudent({
      ...activeStudent,
      skills: updatedSkills,
      aptitude: updatedAptitude,
      projects: updatedProjects,
    });
  };

  const handleApplyInterviewScoreToReadiness = (score: number) => {
    // Elevate domain skill proficiency based on interview score
    const boost = Math.max(5, Math.round((score / 100) * 12));
    const updatedSkills = activeStudent.skills.map((s) => ({
      ...s,
      level: Math.min(98, s.level + boost),
    }));

    // Record assessment
    const interviewAssessment = {
      id: `int-${Date.now()}`,
      name: `AI Technical Interview (${activeCareer.name})`,
      score: score,
      total: 100,
      date: new Date().toISOString().split('T')[0],
    };

    const updatedAssessments = [
      ...(activeStudent.assessments || []).filter((a) => !a.name.toLowerCase().includes('interview')),
      interviewAssessment,
    ];

    handleUpdateStudent({
      ...activeStudent,
      skills: updatedSkills,
      assessments: updatedAssessments,
    });

    setImportFeedbackMessage(
      `AI Interview completed with score ${score}/100! Applied +${boost} proficiency boost across domain skills and logged assessment record.`
    );
    setTimeout(() => {
      setImportFeedbackMessage(null);
    }, 8000);
  };

  // Stepper navigation helpers
  const handleNextStep = () => {
    const currentIndex = JOURNEY_STEPS.findIndex((s) => s.id === currentStepId);
    if (currentIndex < JOURNEY_STEPS.length - 1) {
      setCurrentStepId(JOURNEY_STEPS[currentIndex + 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevStep = () => {
    const currentIndex = JOURNEY_STEPS.findIndex((s) => s.id === currentStepId);
    if (currentIndex > 0) {
      setCurrentStepId(JOURNEY_STEPS[currentIndex - 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateToStep = (stepId: string) => {
    setActiveTab('journey');
    setCurrentStepId(stepId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTab = (tab: string) => {
    const tabToStepMap: Record<string, string> = {
      profile: 'step-profile',
      assessment: 'step-assessment',
      careers: 'step-careers',
      target: 'step-target',
      gaps: 'step-gaps',
      roadmap: 'step-roadmap',
      projects: 'step-projects',
      reassess: 'step-reassess',
      readiness: 'step-readiness',
      jobs: 'step-jobs',
    };

    if (tabToStepMap[tab]) {
      setActiveTab('journey');
      setCurrentStepId(tabToStepMap[tab]);
    } else {
      setActiveTab(tab);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500/20 selection:text-cyan-200">
      {/* 3-Zone Top Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={handleSelectTab}
        currentStepId={currentStepId}
        onNavigateToStep={handleNavigateToStep}
        students={students}
        activeStudent={activeStudent}
        onSelectStudent={handleSelectStudent}
        onResetData={handleResetData}
        careerReadinessScore={careerReadiness.totalScore}
        readinessTier={careerReadiness.tier}
        onOpenImportModal={() => setIsImportModalOpen(true)}
      />

      {/* 11-Step Continuous Journey Bar */}
      {(activeTab === 'journey' ||
        ['profile', 'assessment', 'careers', 'target', 'gaps', 'roadmap', 'projects', 'reassess', 'reassessment', 'readiness', 'jobs'].includes(activeTab)) && (
        <WorkflowJourneyBar
          currentStepId={currentStepId}
          onSelectStep={handleNavigateToStep}
          readinessScore={careerReadiness.totalScore}
        />
      )}

      {/* Main Viewport Content Canvas */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* TAB 1: 16-STEP JOURNEY FLOW */}
        {activeTab === 'journey' && (
          <div>
            {currentStepId === 'step-profile' && (
              <Step1ProfileView
                student={activeStudent}
                onUpdateStudent={handleUpdateStudent}
                onNextStep={handleNextStep}
                onOpenImportModal={() => setIsImportModalOpen(true)}
                importFeedback={importFeedbackMessage}
              />
            )}

            {currentStepId === 'step-assessment' && (
              <Step2AptitudePersonalityView
                student={activeStudent}
                onUpdateStudent={handleUpdateStudent}
                onNextStep={handleNextStep}
                onPrevStep={handlePrevStep}
              />
            )}

            {currentStepId === 'step-aiprofile' && (
              <Step3AIStudentProfileView
                student={activeStudent}
                careerMatches={careerMatches}
                topSectors={topSectors}
                onNextStep={handleNextStep}
                onPrevStep={handlePrevStep}
              />
            )}

            {currentStepId === 'step-careers' && (
              <Step4CareerMatchingView
                student={activeStudent}
                careerMatches={careerMatches}
                topSectors={topSectors}
                targetCareerId={activeStudent.targetCareerId}
                onSelectTargetCareer={handleSelectTargetCareer}
                onNextStep={handleNextStep}
                onPrevStep={handlePrevStep}
              />
            )}

            {currentStepId === 'step-target' && (
              <Step5TargetCareerDetailsView
                career={activeCareer}
                onNextStep={handleNextStep}
                onPrevStep={handlePrevStep}
              />
            )}

            {currentStepId === 'step-gaps' && (
              <Step6SkillGapView
                student={activeStudent}
                career={activeCareer}
                gaps={skillGaps}
                onUpdateSkillLevel={handleUpdateSkillLevel}
                onNextStep={handleNextStep}
                onPrevStep={handlePrevStep}
              />
            )}

            {currentStepId === 'step-roadmap' && (
              <Step7RoadmapView
                student={activeStudent}
                career={activeCareer}
                roadmap={activeRoadmap}
                onToggleActivity={handleToggleRoadmapActivity}
                onCompleteBulkActivities={handleBulkCompleteActivities}
                onNextStep={handleNextStep}
                onPrevStep={handlePrevStep}
              />
            )}

            {currentStepId === 'step-projects' && (
              <Step8ProjectsView
                student={activeStudent}
                career={activeCareer}
                onToggleProjectCompletion={handleToggleProjectCompletion}
                onAddCustomProject={handleAddCustomProject}
                onNextStep={handleNextStep}
                onPrevStep={handlePrevStep}
              />
            )}

            {currentStepId === 'step-reassess' && (
              <Step9ReAssessmentView
                student={activeStudent}
                career={activeCareer}
                gaps={skillGaps}
                beforeScoresMap={beforeScoresMap}
                onApplyReAssessmentGrowth={handleApplyReAssessmentGrowth}
                onNextStep={handleNextStep}
                onPrevStep={handlePrevStep}
                onStartInterview={() => {
                  setActiveTab('interview');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}

            {currentStepId === 'step-readiness' && (
              <Step10ReadinessScoreView
                student={activeStudent}
                career={activeCareer}
                readiness={careerReadiness}
                onNextStep={handleNextStep}
                onPrevStep={handlePrevStep}
                onStartInterview={() => {
                  setActiveTab('interview');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}

            {currentStepId === 'step-jobs' && (
              <Step11JobMatchingView
                student={activeStudent}
                career={activeCareer}
                readiness={careerReadiness}
                jobs={jobMatches}
                onPrevStep={handlePrevStep}
                onGoToDashboard={() => setActiveTab('dashboard')}
              />
            )}
          </div>
        )}

        {/* TAB 2: EXECUTIVE DASHBOARD */}
        {activeTab === 'dashboard' && (
          <DashboardView
            student={activeStudent}
            career={activeCareer}
            matches={careerMatches}
            topSectors={topSectors}
            gaps={skillGaps}
            roadmap={activeRoadmap}
            readiness={careerReadiness}
            jobs={jobMatches}
            onNavigateToStep={(stepId) => {
              setActiveTab('journey');
              setCurrentStepId(stepId);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onStartInterview={() => {
              setActiveTab('interview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* TAB 3: AI TECHNICAL INTERVIEW SIMULATOR */}
        {activeTab === 'interview' && (
          <AIInterviewSimulatorView
            student={activeStudent}
            career={activeCareer}
            onApplyInterviewScoreToReadiness={handleApplyInterviewScoreToReadiness}
            onBackToDashboard={() => {
              setActiveTab('dashboard');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* TAB 4: 19 SECTORS EXPLORER */}
        {activeTab === 'sectors' && (
          <SectorExplorerView
            onSelectSectorCareers={(sectorId) => {
              setActiveTab('journey');
              setCurrentStepId('step-careers');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* TAB 5: SKILL GAPS DIRECT TAB */}
        {activeTab === 'gaps' && (
          <Step6SkillGapView
            student={activeStudent}
            career={activeCareer}
            gaps={skillGaps}
            onUpdateSkillLevel={handleUpdateSkillLevel}
            onNextStep={() => {
              setActiveTab('journey');
              setCurrentStepId('step-roadmap');
            }}
            onPrevStep={() => {
              setActiveTab('journey');
              setCurrentStepId('step-target');
            }}
          />
        )}

        {/* TAB 6: ROADMAP & BUILD DIRECT TAB */}
        {activeTab === 'roadmap' && (
          <Step7RoadmapView
            student={activeStudent}
            career={activeCareer}
            roadmap={activeRoadmap}
            onToggleActivity={handleToggleRoadmapActivity}
            onCompleteBulkActivities={handleBulkCompleteActivities}
            onNextStep={() => {
              setActiveTab('journey');
              setCurrentStepId('step-projects');
            }}
            onPrevStep={() => {
              setActiveTab('journey');
              setCurrentStepId('step-gaps');
            }}
          />
        )}

        {/* TAB 7: RE-ASSESSMENT DIRECT TAB */}
        {activeTab === 'reassessment' && (
          <Step9ReAssessmentView
            student={activeStudent}
            career={activeCareer}
            gaps={skillGaps}
            beforeScoresMap={beforeScoresMap}
            onApplyReAssessmentGrowth={handleApplyReAssessmentGrowth}
            onNextStep={() => {
              setActiveTab('journey');
              setCurrentStepId('step-readiness');
            }}
            onPrevStep={() => {
              setActiveTab('journey');
              setCurrentStepId('step-projects');
            }}
            onStartInterview={() => {
              setActiveTab('interview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* TAB 7: JOB MATCHES DIRECT TAB */}
        {activeTab === 'jobs' && (
          <Step11JobMatchingView
            student={activeStudent}
            career={activeCareer}
            readiness={careerReadiness}
            jobs={jobMatches}
            onPrevStep={() => {
              setActiveTab('journey');
              setCurrentStepId('step-readiness');
            }}
            onGoToDashboard={() => setActiveTab('dashboard')}
          />
        )}

        {/* TAB: PROFILE DIRECT TAB */}
        {activeTab === 'profile' && (
          <Step1ProfileView
            student={activeStudent}
            onUpdateStudent={handleUpdateStudent}
            onNextStep={handleNextStep}
            onOpenImportModal={() => setIsImportModalOpen(true)}
            importFeedback={importFeedbackMessage}
          />
        )}

        {/* TAB: ASSESSMENT DIRECT TAB */}
        {activeTab === 'assessment' && (
          <Step2AptitudePersonalityView
            student={activeStudent}
            onUpdateStudent={handleUpdateStudent}
            onNextStep={handleNextStep}
            onPrevStep={handlePrevStep}
          />
        )}

        {/* TAB: CAREERS DIRECT TAB */}
        {activeTab === 'careers' && (
          <Step4CareerMatchingView
            student={activeStudent}
            careerMatches={careerMatches}
            topSectors={topSectors}
            targetCareerId={activeStudent.targetCareerId}
            onSelectTargetCareer={handleSelectTargetCareer}
            onNextStep={handleNextStep}
            onPrevStep={handlePrevStep}
          />
        )}

        {/* TAB: PROJECTS DIRECT TAB */}
        {activeTab === 'projects' && (
          <Step8ProjectsView
            student={activeStudent}
            career={activeCareer}
            onToggleProjectCompletion={handleToggleProjectCompletion}
            onAddCustomProject={handleAddCustomProject}
            onNextStep={handleNextStep}
            onPrevStep={handlePrevStep}
          />
        )}

        {/* TAB: READINESS DIRECT TAB */}
        {activeTab === 'readiness' && (
          <Step10ReadinessScoreView
            student={activeStudent}
            career={activeCareer}
            readiness={careerReadiness}
            onNextStep={handleNextStep}
            onPrevStep={handlePrevStep}
            onStartInterview={() => {
              setActiveTab('interview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* TAB 8: GOOGLE SHEETS PROTOTYPE DATA LAYER */}
        {activeTab === 'datalayer' && <DataLayerSheetsView sheets={sheets} />}
      </main>

      {/* Quiet Professional Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            CareerTwin AI • Multi-Sector Career Discovery to Measurable Job Readiness
          </span>
          <span className="font-mono text-[11px] text-slate-600">
            Covering 19 Core Economic Sectors Beyond IT
          </span>
        </div>
      </footer>

      {/* Import from Resume / LinkedIn Modal */}
      <ImportProfileModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        onApplyProfile={handleApplyImportedProfile}
      />
    </div>
  );
}
