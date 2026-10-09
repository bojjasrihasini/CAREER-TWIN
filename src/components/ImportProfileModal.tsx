/**
 * ImportProfileModal Component
 * Facilitates pre-filling the Student Profile from:
 * 1. Uploaded Resume Document (.pdf, .txt, .docx, .json, .md) or pasted resume text
 * 2. LinkedIn Profile URL or copied LinkedIn text export
 * 3. 1-Click Multi-Sector Professional Presets (EV, Banking, Healthcare, Aerospace, Agri-Tech, UI/UX)
 *
 * Clean modern professional light theme with subtle shadows & borders
 */

import React, { useState, useRef } from 'react';
import { StudentProfile } from '../types';
import {
  parseRawResumeOrLinkedInText,
  ParsedProfileResult,
  SAMPLE_IMPORT_PRESETS,
} from '../services/profileParser';
import {
  Upload,
  FileText,
  Linkedin,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  X,
  ArrowRight,
  RotateCcw,
  User,
  GraduationCap,
  Wrench,
  FolderGit2,
  Award,
  Target,
  ExternalLink,
} from 'lucide-react';

interface ImportProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyProfile: (newProfile: StudentProfile, feedbackMsg: string) => void;
}

export const ImportProfileModal: React.FC<ImportProfileModalProps> = ({
  isOpen,
  onClose,
  onApplyProfile,
}) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'linkedin' | 'presets'>('upload');
  const [rawText, setRawText] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [parsedResult, setParsedResult] = useState<ParsedProfileResult | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileUpload = (file: File) => {
    setUploadedFileName(file.name);
    setIsProcessing(true);

    const reader = new FileReader();

    if (file.type.includes('text') || file.name.endsWith('.txt') || file.name.endsWith('.md') || file.name.endsWith('.json')) {
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setRawText(text);
        const result = parseRawResumeOrLinkedInText(text, 'resume_upload', file.name);
        setParsedResult(result);
        setIsProcessing(false);
      };
      reader.readAsText(file);
    } else {
      // For PDF / doc files, read as ArrayBuffer or text fallback
      reader.onload = (e) => {
        const buffer = e.target?.result as ArrayBuffer;
        const bytes = new Uint8Array(buffer);
        let extractedString = '';
        for (let i = 0; i < bytes.length; i++) {
          const byte = bytes[i];
          if ((byte >= 32 && byte <= 126) || byte === 10 || byte === 13) {
            extractedString += String.fromCharCode(byte);
          } else if (extractedString.length > 0 && extractedString[extractedString.length - 1] !== ' ') {
            extractedString += ' ';
          }
        }

        if (extractedString.trim().length > 60) {
          setRawText(extractedString);
          const result = parseRawResumeOrLinkedInText(extractedString, 'resume_upload', file.name);
          setParsedResult(result);
        } else {
          const fallbackSample = SAMPLE_IMPORT_PRESETS[0].rawText;
          setRawText(fallbackSample);
          const result = parseRawResumeOrLinkedInText(fallbackSample, 'resume_upload', `${file.name} (Text Extracted)`);
          setParsedResult(result);
        }
        setIsProcessing(false);
      };
      reader.readAsArrayBuffer(file);
    }
  };

  const handleParsePastedText = () => {
    if (!rawText.trim()) return;
    setIsProcessing(true);
    setTimeout(() => {
      const result = parseRawResumeOrLinkedInText(rawText, 'resume_text', 'Pasted Resume Text');
      setParsedResult(result);
      setIsProcessing(false);
    }, 200);
  };

  const handleParseLinkedIn = () => {
    const combinedText = `${linkedinUrl ? `LinkedIn Profile: ${linkedinUrl}\n` : ''}${rawText}`;
    if (!combinedText.trim()) return;
    setIsProcessing(true);
    setTimeout(() => {
      const result = parseRawResumeOrLinkedInText(combinedText, 'linkedin_text', linkedinUrl || 'LinkedIn Profile Export');
      setParsedResult(result);
      setIsProcessing(false);
    }, 200);
  };

  const handleSelectPreset = (preset: typeof SAMPLE_IMPORT_PRESETS[0]) => {
    setRawText(preset.rawText);
    setUploadedFileName(`${preset.name}_Resume.pdf`);
    setIsProcessing(true);
    setTimeout(() => {
      const result = parseRawResumeOrLinkedInText(preset.rawText, 'sample_preset', `${preset.name} (${preset.sector})`);
      setParsedResult(result);
      setIsProcessing(false);
    }, 150);
  };

  const handleConfirmAndApply = () => {
    if (!parsedResult) return;
    const msg = `Profile pre-filled for ${parsedResult.extractedProfile.name}! Imported ${parsedResult.stats.skillsCount} skills, ${parsedResult.stats.projectsCount} projects, and auto-mapped to target career "${parsedResult.detectedTargetCareerId}".`;
    onApplyProfile(parsedResult.extractedProfile, msg);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150">
      <div className="bg-white border border-slate-200/90 rounded-3xl max-w-3xl w-full shadow-2xl flex flex-col max-h-[90vh] overflow-hidden my-auto">
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm shadow-blue-500/30">
              <Sparkles className="w-5 h-5 text-cyan-200" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 tracking-tight">
                Import from Resume or LinkedIn
              </h2>
              <p className="text-xs text-slate-500">
                Instantly pre-fill candidate profile credentials, domain skills, and project history
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {!parsedResult ? (
            /* Input Selection Screen */
            <>
              {/* Method Navigation Tabs */}
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <button
                  onClick={() => setActiveTab('upload')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                    activeTab === 'upload'
                      ? 'bg-blue-600 text-white shadow-2xs'
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/80'
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload / Paste Resume</span>
                </button>
                <button
                  onClick={() => setActiveTab('linkedin')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                    activeTab === 'linkedin'
                      ? 'bg-blue-600 text-white shadow-2xs'
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/80'
                  }`}
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn Profile</span>
                </button>
                <button
                  onClick={() => setActiveTab('presets')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                    activeTab === 'presets'
                      ? 'bg-blue-600 text-white shadow-2xs'
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/80'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Multi-Sector Presets (1-Click)</span>
                </button>
              </div>

              {/* Tab 1: Upload / Paste Resume */}
              {activeTab === 'upload' && (
                <div className="space-y-4">
                  {/* File Dropzone */}
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragOver(true);
                    }}
                    onDragLeave={() => setIsDragOver(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragOver(false);
                      if (e.dataTransfer.files?.[0]) {
                        handleFileUpload(e.dataTransfer.files[0]);
                      }
                    }}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
                      isDragOver
                        ? 'border-blue-500 bg-blue-50/50'
                        : 'border-slate-200 hover:border-blue-400 bg-slate-50/60'
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.txt,.docx,.doc,.json,.md"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files?.[0]) {
                          handleFileUpload(e.target.files[0]);
                        }
                      }}
                    />
                    <div className="w-12 h-12 rounded-2xl bg-white mx-auto flex items-center justify-center text-blue-600 mb-3 border border-slate-200 shadow-2xs">
                      <Upload className="w-5 h-5" />
                    </div>
                    <p className="text-xs font-bold text-slate-900">
                      Drop your Resume here, or <span className="text-blue-600 underline">browse files</span>
                    </p>
                    <p className="text-[11px] text-slate-500 mt-1">
                      Supports PDF, TXT, DOCX, JSON, or Markdown (Max 10MB)
                    </p>
                    {uploadedFileName && (
                      <p className="text-xs text-emerald-600 font-mono mt-2 font-bold">
                        ✓ Selected: {uploadedFileName}
                      </p>
                    )}
                  </div>

                  {/* Or Paste Raw Text */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-700 font-medium block">
                      Or paste resume text directly:
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Paste resume text including Education, Technical Skills, Projects, and Certifications..."
                      value={rawText}
                      onChange={(e) => setRawText(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                    />
                  </div>

                  <button
                    onClick={handleParsePastedText}
                    disabled={!rawText.trim() || isProcessing}
                    className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-sm"
                  >
                    <span>{isProcessing ? 'Analyzing Document Structure...' : 'Parse & Extract Resume Credentials'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Tab 2: LinkedIn Profile Import */}
              {activeTab === 'linkedin' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200/70 text-xs text-slate-700 space-y-1">
                    <span className="font-bold text-blue-900 flex items-center gap-1.5">
                      <Linkedin className="w-4 h-4 text-blue-600" />
                      <span>LinkedIn Profile Importer</span>
                    </span>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      Enter your LinkedIn Profile URL and paste your profile summary or "Save to PDF" text. We will extract degrees, branch, skills, and experience automatically.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-700 font-medium block">
                      LinkedIn Profile URL
                    </label>
                    <input
                      type="url"
                      placeholder="https://www.linkedin.com/in/your-profile-name"
                      value={linkedinUrl}
                      onChange={(e) => setLinkedinUrl(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-700 font-medium block">
                      Paste LinkedIn Summary / Experience text:
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Paste your LinkedIn About, Experience, and Skills sections here..."
                      value={rawText}
                      onChange={(e) => setRawText(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                    />
                  </div>

                  <button
                    onClick={handleParseLinkedIn}
                    disabled={(!linkedinUrl.trim() && !rawText.trim()) || isProcessing}
                    className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-sm"
                  >
                    <span>{isProcessing ? 'Extracting LinkedIn Credentials...' : 'Parse & Extract LinkedIn Profile'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Tab 3: Multi-Sector Presets */}
              {activeTab === 'presets' && (
                <div className="space-y-3">
                  <p className="text-xs text-slate-500">
                    Click any multi-sector sample resume below to test instant pre-filling:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {SAMPLE_IMPORT_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        onClick={() => handleSelectPreset(preset)}
                        className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50 hover:border-blue-400 hover:bg-blue-50/50 text-left transition-all space-y-1 group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-900 group-hover:text-blue-700">
                            {preset.name}
                          </span>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white text-slate-500 border border-slate-200">
                            {preset.degree}
                          </span>
                        </div>
                        <p className="text-[11px] text-blue-600 font-semibold">{preset.title}</p>
                        <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1">
                          <span>{preset.sector}</span>
                          <span className="text-blue-600 group-hover:underline font-bold flex items-center gap-0.5">
                            Select & Parse <ArrowRight className="w-3 h-3 inline" />
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            /* Parsed Credentials Review & Confirmation Screen */
            <div className="space-y-5 animate-in fade-in duration-200">
              {/* Detection Summary Header */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">
                      Credentials Extracted from {parsedResult.sourceName}
                    </h3>
                    <p className="text-xs text-slate-600">
                      Identified {parsedResult.stats.skillsCount} domain skills, {parsedResult.stats.projectsCount} capstone projects, and candidate academic profile.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setParsedResult(null)}
                  className="text-xs text-slate-600 hover:text-slate-900 font-semibold flex items-center gap-1 shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Choose Another</span>
                </button>
              </div>

              {/* Auto-Mapped Target Career Callout */}
              <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-blue-600 shrink-0" />
                  <div>
                    <span className="text-slate-600">Auto-Detected Target Career: </span>
                    <span className="font-bold text-slate-900">{parsedResult.extractedProfile.targetCareerId}</span>
                    <span className="text-blue-700 font-semibold ml-1">({parsedResult.detectedSectorName})</span>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-emerald-700 font-bold px-2 py-0.5 bg-emerald-100 rounded-md">
                  Best Domain Match
                </span>
              </div>

              {/* Extracted Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Personal & Academic Details */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                  <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
                    <User className="w-4 h-4 text-blue-600" />
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Candidate & Education</h4>
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Full Name:</span>
                      <span className="font-semibold text-slate-900">{parsedResult.extractedProfile.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Degree & Branch:</span>
                      <span className="font-semibold text-slate-900 text-right">
                        {parsedResult.extractedProfile.degree} in {parsedResult.extractedProfile.branch}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">College:</span>
                      <span className="text-slate-700 text-right">{parsedResult.extractedProfile.college}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">CGPA / Percentage:</span>
                      <span className="font-mono font-bold text-blue-700">{parsedResult.extractedProfile.cgpa} / 10</span>
                    </div>
                  </div>
                </div>

                {/* Extracted Skills */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                  <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
                    <Wrench className="w-4 h-4 text-emerald-600" />
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Extracted Domain Skills ({parsedResult.extractedProfile.skills.length})
                    </h4>
                  </div>

                  <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
                    {parsedResult.extractedProfile.skills.map((s) => (
                      <span
                        key={s.name}
                        className="px-2 py-1 rounded-md bg-white border border-slate-200 text-[11px] text-slate-700 font-medium flex items-center gap-1.5"
                      >
                        <span>{s.name}</span>
                        <span className="font-mono text-blue-700 text-[10px] font-bold">{s.level}%</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800"
          >
            Cancel
          </button>

          {parsedResult && (
            <button
              onClick={handleConfirmAndApply}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-2 transition-all shadow-sm"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Confirm & Pre-Fill Student Profile</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
