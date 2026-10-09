/**
 * Modern Clean Professional Top Navigation Bar
 * Conforms to Theme Guidelines:
 * - Clean white card/header with subtle shadow and border
 * - Deep Navy typography with Electric Blue / Cyan accents
 * - Responsive hamburger drawer for mobile screens
 * - Notifications, Settings, and Profile Avatar Menu
 */

import React, { useState } from 'react';
import { StudentProfile } from '../types';
import {
  Sparkles,
  LayoutDashboard,
  User,
  Brain,
  Compass,
  Layers,
  MapPin,
  FolderGit2,
  Gauge,
  Briefcase,
  Grid,
  Bell,
  Settings,
  LogOut,
  ChevronDown,
  Menu,
  X,
  RotateCcw,
  Upload,
  CheckCircle2,
  Mic,
  Database,
} from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentStepId?: string;
  students: StudentProfile[];
  activeStudent: StudentProfile;
  onSelectStudent: (studentId: string) => void;
  onResetData: () => void;
  careerReadinessScore: number;
  readinessTier: string;
  onOpenImportModal: () => void;
  onNavigateToStep?: (stepId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  currentStepId,
  students,
  activeStudent,
  onSelectStudent,
  onResetData,
  careerReadinessScore,
  readinessTier,
  onOpenImportModal,
  onNavigateToStep,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Exact navigation tabs requested by user
  const primaryNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile', label: 'My Profile', icon: User, stepTarget: 'step-profile' },
    { id: 'assessment', label: 'Assessment', icon: Brain, stepTarget: 'step-assessment' },
    { id: 'careers', label: 'Career Analysis', icon: Compass, stepTarget: 'step-careers' },
    { id: 'gaps', label: 'Skill Gap', icon: Layers, stepTarget: 'step-gaps' },
    { id: 'roadmap', label: 'Roadmap', icon: MapPin, stepTarget: 'step-roadmap' },
    { id: 'projects', label: 'Projects', icon: FolderGit2, stepTarget: 'step-projects' },
    { id: 'readiness', label: 'Readiness', icon: Gauge, stepTarget: 'step-readiness' },
    { id: 'jobs', label: 'Jobs', icon: Briefcase, stepTarget: 'step-jobs' },
    { id: 'sectors', label: 'Sector Explorer', icon: Grid },
  ];

  const handleNavClick = (item: (typeof primaryNavItems)[0]) => {
    if (item.stepTarget && onNavigateToStep) {
      onNavigateToStep(item.stepTarget);
    } else {
      setActiveTab(item.id);
    }
    setMobileMenuOpen(false);
  };

  const notifications = [
    {
      id: 'n1',
      title: 'Skill Gap Calibrated',
      desc: `Target requirements updated for ${activeStudent.branch}.`,
      time: '10m ago',
      unread: true,
    },
    {
      id: 'n2',
      title: 'New Matching Role',
      desc: '12 new vacancies found across Automotive & Clean Tech.',
      time: '1h ago',
      unread: true,
    },
    {
      id: 'n3',
      title: 'Roadmap Milestone',
      desc: 'Phase 1 Core Foundations is 75% complete.',
      time: '1d ago',
      unread: false,
    },
  ];

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((part) => part[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Logo & Subtitle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-display font-bold text-lg text-slate-900 tracking-tight block leading-none">
                CAREERTWIN <span className="text-blue-600">AI</span>
              </span>
              <span className="text-[10px] text-slate-500 font-medium tracking-tight hidden sm:block">
                AI-Powered Multi-Sector Career & Job Readiness Platform
              </span>
            </div>
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-0.5 text-xs font-semibold text-slate-600">
          {primaryNavItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              activeTab === item.id ||
              (item.stepTarget && (currentStepId === item.stepTarget || activeTab === item.stepTarget));

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item)}
                className={`px-2.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 whitespace-nowrap ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 font-bold shadow-2xs border border-blue-200/60'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Action Icons: Interview, Notifications, Settings, Profile Avatar */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Quick AI Interview Simulator Tab Button */}
          <button
            onClick={() => setActiveTab('interview')}
            className={`hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
              activeTab === 'interview'
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-500/20'
                : 'bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border-slate-200'
            }`}
            title="AI Interview Simulator"
          >
            <Mic className="w-3.5 h-3.5 text-blue-600" />
            <span>AI Interview</span>
          </button>

          {/* Quick Resume Import Button */}
          <button
            onClick={onOpenImportModal}
            className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 text-xs font-semibold transition-colors"
            title="Import Resume or LinkedIn to pre-fill profile"
          >
            <Upload className="w-3.5 h-3.5 text-blue-600" />
            <span>Import</span>
          </button>

          {/* Readiness Score Pill */}
          <div
            onClick={() => {
              if (onNavigateToStep) onNavigateToStep('step-readiness');
              else setActiveTab('readiness');
            }}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 cursor-pointer border border-slate-200 text-xs transition-colors"
            title="View Career Readiness Index"
          >
            <span className="text-slate-500 text-[11px] font-medium">Readiness:</span>
            <span
              className={`font-mono font-bold text-xs ${
                careerReadinessScore >= 75
                  ? 'text-emerald-600'
                  : careerReadinessScore >= 55
                  ? 'text-amber-600'
                  : 'text-rose-600'
              }`}
            >
              {careerReadinessScore}%
            </span>
          </div>

          {/* Notifications Bell */}
          <div className="relative">
            <button
              onClick={() => {
                setNotificationsOpen(!notificationsOpen);
                setProfileDropdownOpen(false);
                setSettingsOpen(false);
              }}
              className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors relative"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-600 ring-2 ring-white" />
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-white rounded-2xl shadow-xl border border-slate-200 p-3 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                  <span className="text-xs font-bold text-slate-900">Notifications</span>
                  <span className="text-[10px] font-medium text-blue-600 hover:underline cursor-pointer">
                    Mark all read
                  </span>
                </div>
                <div className="space-y-2">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className="p-2.5 rounded-xl hover:bg-slate-50 transition-colors text-xs space-y-0.5 border border-transparent hover:border-slate-100"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-800">{n.title}</span>
                        <span className="text-[10px] text-slate-400 font-mono">{n.time}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-snug">{n.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Settings Icon */}
          <div className="relative">
            <button
              onClick={() => {
                setSettingsOpen(!settingsOpen);
                setNotificationsOpen(false);
                setProfileDropdownOpen(false);
              }}
              className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              title="Platform Settings"
            >
              <Settings className="w-4 h-4" />
            </button>

            {settingsOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-3.5 z-50 animate-in fade-in zoom-in-95 duration-150 space-y-3">
                <div className="pb-2 border-b border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">Settings</span>
                  <span className="text-[10px] text-slate-400">v2.4.0</span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Theme</span>
                    <span className="text-[11px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
                      Clean Light
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Sectors Analyzed</span>
                    <span className="text-[11px] font-bold text-slate-700">19 Sectors</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Google Sheets Layer</span>
                    <button
                      onClick={() => {
                        setActiveTab('datalayer');
                        setSettingsOpen(false);
                      }}
                      className="text-[11px] font-bold text-blue-600 hover:underline"
                    >
                      View 10 Tabs
                    </button>
                  </div>
                </div>
                <div className="pt-2 border-t border-slate-100">
                  <button
                    onClick={() => {
                      onResetData();
                      setSettingsOpen(false);
                    }}
                    className="w-full py-1.5 px-2.5 rounded-lg text-slate-600 hover:text-red-600 hover:bg-red-50 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Demo Data</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Profile / Avatar Menu */}
          <div className="relative">
            <button
              onClick={() => {
                setProfileDropdownOpen(!profileDropdownOpen);
                setNotificationsOpen(false);
                setSettingsOpen(false);
              }}
              className="flex items-center gap-2 p-1 pl-1.5 pr-2 rounded-full hover:bg-slate-100 border border-slate-200 transition-colors"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-slate-900 to-blue-700 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                {getInitials(activeStudent.name)}
              </div>
              <span className="text-xs font-semibold text-slate-800 hidden md:inline max-w-[110px] truncate">
                {activeStudent.name.split(' ')[0]}
              </span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {profileDropdownOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-3 z-50 animate-in fade-in zoom-in-95 duration-150 space-y-2">
                <div className="p-2 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="text-xs font-bold text-slate-900">{activeStudent.name}</p>
                  <p className="text-[11px] text-slate-500 truncate">{activeStudent.college}</p>
                  <p className="text-[11px] text-blue-600 font-medium truncate mt-0.5">
                    {activeStudent.degree} • {activeStudent.branch}
                  </p>
                </div>

                {/* Switch Student Profile Dropdown */}
                <div className="space-y-1 pt-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block px-1">
                    Switch Demo Candidate ({students.length})
                  </span>
                  <div className="max-h-40 overflow-y-auto space-y-1 pr-1">
                    {students.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => {
                          onSelectStudent(s.id);
                          setProfileDropdownOpen(false);
                        }}
                        className={`w-full text-left p-1.5 rounded-lg text-xs flex items-center justify-between transition-colors ${
                          s.id === activeStudent.id
                            ? 'bg-blue-50 text-blue-700 font-bold'
                            : 'text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <span className="truncate">{s.name}</span>
                        <span className="text-[10px] font-mono text-slate-400 ml-1 shrink-0">
                          {s.branch.split(' ')[0]}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 space-y-1">
                  <button
                    onClick={() => {
                      onOpenImportModal();
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full text-left px-2 py-1.5 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  >
                    <Upload className="w-3.5 h-3.5 text-blue-600" />
                    <span>Import LinkedIn / Resume</span>
                  </button>
                  <button
                    onClick={() => {
                      onResetData();
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full text-left px-2 py-1.5 rounded-lg text-xs font-medium text-red-600 hover:bg-red-50 flex items-center gap-2"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Reset / Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            title="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-2 animate-in slide-in-from-top-2 duration-150">
          <div className="grid grid-cols-2 gap-1.5">
            {primaryNavItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                activeTab === item.id ||
                (item.stepTarget && (currentStepId === item.stepTarget || activeTab === item.stepTarget));

              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item)}
                  className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 font-bold border border-blue-200/60'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <button
              onClick={() => {
                setActiveTab('interview');
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-1.5 text-blue-600 font-bold hover:underline"
            >
              <Mic className="w-3.5 h-3.5" />
              <span>AI Interview Simulator</span>
            </button>
            <button
              onClick={() => {
                setActiveTab('datalayer');
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-1.5 text-slate-600 font-medium hover:underline"
            >
              <Database className="w-3.5 h-3.5" />
              <span>Sheets Layer</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
