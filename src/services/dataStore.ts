/**
 * CareerTwin Data Store & Google Sheets Prototype Architecture
 * Manages reactive application state, sample students, customized profiles,
 * and exposes relational tables mirroring the 10 Google Sheets tabs:
 * 1. STUDENTS
 * 2. CAREERS
 * 3. SECTORS
 * 4. SKILLS
 * 5. CAREER_SKILLS
 * 6. ASSESSMENTS
 * 7. PROJECTS
 * 8. ROADMAP
 * 9. PROGRESS (before_score, current_score, target_score)
 * 10. JOBS
 */

import { useState, useEffect } from 'react';
import { SAMPLE_STUDENTS } from '../data/sampleStudents';
import { CAREERS, SECTORS } from '../data/sectorsAndCareers';
import { calculateCareerMatches } from './careerMatchingEngine';
import { calculateSkillGaps } from './skillGapEngine';
import { generatePersonalizedRoadmap } from './roadmapEngine';
import { calculateCareerReadiness } from './readinessEngine';
import { matchJobsForStudent } from './jobMatchingEngine';
import {
  StudentProfile,
  Career,
  RoadmapWeek,
  ReAssessmentRecord,
  CareerReadinessResult,
  CareerMatchResult,
  SkillGapItem,
  JobMatch,
} from '../types';

const STORAGE_KEY = 'careertwin_students_v1';
const ACTIVE_STUDENT_ID_KEY = 'careertwin_active_student_id';

export function getInitialStudents(): StudentProfile[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Failed reading students from localStorage, using seed profiles', e);
  }
  return SAMPLE_STUDENTS;
}

export function saveStudentsToStorage(students: StudentProfile[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  } catch (e) {
    console.warn('Failed writing students to localStorage', e);
  }
}

// Generates the 10 tabular sheets data representation
export interface SheetRow {
  [key: string]: string | number;
}

export interface SheetTable {
  sheetName: string;
  columns: string[];
  rows: SheetRow[];
  description: string;
}

export function generateAllSheets(
  students: StudentProfile[],
  activeStudent: StudentProfile,
  activeCareer: Career,
  roadmap: RoadmapWeek[],
  beforeScoresMap: Record<string, number>
): SheetTable[] {
  // 1. STUDENTS
  const studentsTable: SheetTable = {
    sheetName: 'STUDENTS',
    description: 'Master record of all registered students with academic and profile credentials.',
    columns: ['student_id', 'name', 'age', 'degree', 'branch', 'college', 'cgpa', 'target_career_id'],
    rows: students.map((s) => ({
      student_id: s.id,
      name: s.name,
      age: s.age,
      degree: s.degree,
      branch: s.branch,
      college: s.college,
      cgpa: s.cgpa,
      target_career_id: s.targetCareerId,
    })),
  };

  // 2. SECTORS
  const sectorsTable: SheetTable = {
    sheetName: 'SECTORS',
    description: 'Catalog of 19 tracked industrial sectors with growth outlooks and key competencies.',
    columns: ['sector_id', 'sector_name', 'category', 'growth_outlook', 'example_careers_count'],
    rows: SECTORS.map((sec) => ({
      sector_id: sec.id,
      sector_name: sec.name,
      category: sec.category,
      growth_outlook: sec.growthOutlook,
      example_careers_count: sec.exampleCareers.length,
    })),
  };

  // 3. CAREERS
  const careersTable: SheetTable = {
    sheetName: 'CAREERS',
    description: 'Curated career profiles across all sectors with salary ranges and descriptions.',
    columns: ['career_id', 'career_name', 'sector_id', 'salary_range', 'growth_outlook'],
    rows: CAREERS.map((c) => ({
      career_id: c.id,
      career_name: c.name,
      sector_id: c.sectorId,
      salary_range: c.salaryRange,
      growth_outlook: c.growthOutlook,
    })),
  };

  // 4. SKILLS
  const uniqueSkillsMap = new Map<string, string>();
  CAREERS.forEach((c) => {
    c.requiredSkills.forEach((rs) => uniqueSkillsMap.set(rs.skillName, rs.category));
  });
  const skillsTable: SheetTable = {
    sheetName: 'SKILLS',
    description: 'Standardized skill ontology categorized by technical, domain, and analytical types.',
    columns: ['skill_name', 'category'],
    rows: Array.from(uniqueSkillsMap.entries()).map(([skillName, category]) => ({
      skill_name: skillName,
      category,
    })),
  };

  // 5. CAREER_SKILLS
  const careerSkillsRows: SheetRow[] = [];
  CAREERS.forEach((c) => {
    c.requiredSkills.forEach((rs) => {
      careerSkillsRows.push({
        career_id: c.id,
        skill_name: rs.skillName,
        required_level: rs.requiredLevel,
        importance: rs.importance,
      });
    });
  });
  const careerSkillsTable: SheetTable = {
    sheetName: 'CAREER_SKILLS',
    description: 'Relational mapping connecting required skills and benchmark proficiencies to careers.',
    columns: ['career_id', 'skill_name', 'required_level', 'importance'],
    rows: careerSkillsRows,
  };

  // 6. ASSESSMENTS
  const assessmentsTable: SheetTable = {
    sheetName: 'ASSESSMENTS',
    description: 'Cognitive aptitude and Holland RIASEC personality assessment scores by student.',
    columns: ['student_id', 'quantitative', 'logical', 'verbal', 'data_interpretation', 'problem_solving', 'spatial', 'riasec_top'],
    rows: students.map((s) => {
      const topRiasec = Object.entries(s.personality).sort((a, b) => b[1] - a[1])[0][0].toUpperCase();
      return {
        student_id: s.id,
        quantitative: s.aptitude.quantitative,
        logical: s.aptitude.logical,
        verbal: s.aptitude.verbal,
        data_interpretation: s.aptitude.dataInterpretation,
        problem_solving: s.aptitude.problemSolving,
        spatial: s.aptitude.spatial,
        riasec_top: topRiasec,
      };
    }),
  };

  // 7. PROJECTS
  const projectsRows: SheetRow[] = [];
  students.forEach((s) => {
    s.projects.forEach((p) => {
      projectsRows.push({
        student_id: s.id,
        project_name: p.name,
        role: p.role,
        level: p.level,
        status: p.completed ? 'COMPLETED' : 'IN_PROGRESS',
      });
    });
  });
  const projectsTable: SheetTable = {
    sheetName: 'PROJECTS',
    description: 'Practical project artifacts and evidence deliverables built by students.',
    columns: ['student_id', 'project_name', 'role', 'level', 'status'],
    rows: projectsRows,
  };

  // 8. ROADMAP
  const roadmapRows: SheetRow[] = [];
  roadmap.forEach((week) => {
    week.activities.forEach((act) => {
      roadmapRows.push({
        student_id: activeStudent.id,
        target_career_id: activeCareer.id,
        week: week.weekNumber,
        activity_title: act.title,
        type: act.type,
        hours: act.estimatedHours,
        completed: act.completed ? 'YES' : 'NO',
      });
    });
  });
  const roadmapTable: SheetTable = {
    sheetName: 'ROADMAP',
    description: 'Personalized 12-week task schedule with Learn, Practice, Assess, and Build actions.',
    columns: ['student_id', 'target_career_id', 'week', 'activity_title', 'type', 'hours', 'completed'],
    rows: roadmapRows,
  };

  // 9. PROGRESS
  const progressRows: SheetRow[] = activeCareer.requiredSkills.map((req) => {
    const studentSkill = activeStudent.skills.find((s) => s.name.toLowerCase().includes(req.skillName.toLowerCase()));
    const current = studentSkill ? studentSkill.level : 0;
    const before = beforeScoresMap[req.skillName] ?? Math.max(20, current - 15);
    return {
      student_id: activeStudent.id,
      skill_name: req.skillName,
      before_score: before,
      current_score: current,
      target_score: req.requiredLevel,
      gap: Math.max(0, req.requiredLevel - current),
    };
  });
  const progressTable: SheetTable = {
    sheetName: 'PROGRESS',
    description: 'Before vs Current vs Target skill trajectory tracking measurable growth.',
    columns: ['student_id', 'skill_name', 'before_score', 'current_score', 'target_score', 'gap'],
    rows: progressRows,
  };

  // 10. JOBS
  const jobsTable: SheetTable = {
    sheetName: 'JOBS',
    description: 'Multi-sector verified job opportunities with eligibility and compensation.',
    columns: ['job_id', 'title', 'organization', 'sector_id', 'salary_range', 'location', 'type'],
    rows: [
      { job_id: 'job-ev-1', title: 'EV Battery Systems Trainee', organization: 'Tata Motors EV', sector_id: 'automotive-ev', salary_range: '₹9.5 - ₹14 LPA', location: 'Bangalore', type: 'Full-Time' },
      { job_id: 'job-fin-1', title: 'Credit Risk & Portfolio Analyst', organization: 'HDFC Bank', sector_id: 'banking-finance', salary_range: '₹10 - ₹16 LPA', location: 'Mumbai', type: 'Full-Time' },
      { job_id: 'job-aero-1', title: 'Avionics Scientist SC', organization: 'DRDO / ISRO', sector_id: 'aerospace-defence', salary_range: '₹11 - ₹15.5 LPA', location: 'Bangalore', type: 'Govt Service' },
      { job_id: 'job-health-1', title: 'Hospital Operations Analyst', organization: 'Apollo Hospitals', sector_id: 'healthcare', salary_range: '₹7.5 - ₹12 LPA', location: 'Delhi', type: 'Full-Time' },
      { job_id: 'job-agri-1', title: 'Precision Agri-Tech Specialist', organization: 'Cropin Technologies', sector_id: 'agri-environment', salary_range: '₹7.5 - ₹13 LPA', location: 'Hyderabad', type: 'Full-Time' },
      { job_id: 'job-gov-1', title: 'Central Secretariat Assistant Officer', organization: 'SSC CGL / Govt', sector_id: 'govt-public', salary_range: '₹8.5 - ₹11 LPA', location: 'New Delhi', type: 'Govt Service' },
      { job_id: 'job-solar-1', title: 'Solar PV Plant Design Engineer', organization: 'ReNew Power', sector_id: 'energy-renewable', salary_range: '₹8.5 - ₹14 LPA', location: 'Kochi', type: 'Full-Time' },
      { job_id: 'job-des-1', title: 'Product UI/UX Designer', organization: 'CRED Design Studio', sector_id: 'design-creative', salary_range: '₹12 - ₹20 LPA', location: 'Bangalore', type: 'Full-Time' },
      { job_id: 'job-scm-1', title: 'Supply Chain Operations Analyst', organization: 'Amazon Operations', sector_id: 'logistics-supply', salary_range: '₹9 - ₹15 LPA', location: 'Nagpur', type: 'Full-Time' },
      { job_id: 'job-data-1', title: 'Applied Data Analyst & BI Specialist', organization: 'Zepto Analytics', sector_id: 'it-software', salary_range: '₹9 - ₹15 LPA', location: 'Bangalore', type: 'Full-Time' },
    ],
  };

  return [
    studentsTable,
    sectorsTable,
    careersTable,
    skillsTable,
    careerSkillsTable,
    assessmentsTable,
    projectsTable,
    roadmapTable,
    progressTable,
    jobsTable,
  ];
}
