/**
 * Floating AI Career Mentor Component
 * Provides clean, interactive AI guidance with domain-specific contextual answers
 * grounded in the active student's actual profile, skill gaps, roadmap, and readiness.
 */

import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, MessageSquare, X, Send, Bot, User, ArrowRight, Lightbulb, ChevronRight } from 'lucide-react';
import { StudentProfile, Career, SkillGapItem, CareerReadinessResult } from '../types';

interface FloatingAIMentorProps {
  student: StudentProfile;
  career: Career;
  gaps: SkillGapItem[];
  readiness: CareerReadinessResult;
  onNavigate?: (tabOrStep: string) => void;
}

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
  quickAction?: { label: string; action: string };
}

export const FloatingAIMentor: React.FC<FloatingAIMentorProps> = ({
  student,
  career,
  gaps,
  readiness,
  onNavigate,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const missingSkills = gaps.filter((g) => g.status === 'MISSING').map((g) => g.skillName);
  const weakSkills = gaps.filter((g) => g.status === 'WEAK').map((g) => g.skillName);
  const prioritySkills = gaps.filter((g) => g.status === 'PRIORITY').map((g) => g.skillName);

  const initialWelcomeMessage: ChatMessage = {
    id: 'welcome-1',
    sender: 'ai',
    text: `Hello ${student.name}! I'm your CareerTwin AI Mentor. I've analyzed your academic strengths in ${student.branch} and your target career "${career.name}". How can I guide your preparation today?`,
    timestamp: 'Just now',
    quickAction: { label: 'View Skill Gaps', action: 'gaps' },
  };

  const [messages, setMessages] = useState<ChatMessage[]>([initialWelcomeMessage]);

  const quickPrompts = [
    'What career is best for me?',
    'What should I learn this week?',
    'Why was this career recommended?',
    'What skills am I missing?',
    'Am I ready for this job?',
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const generateAIResponse = (userPrompt: string): { text: string; action?: { label: string; action: string } } => {
    const p = userPrompt.toLowerCase();

    if (p.includes('what career is best') || p.includes('best for me') || p.includes('suitable career')) {
      return {
        text: `Based on your ${student.degree} in ${student.branch} with a CGPA of ${student.cgpa}/10 and your aptitude scores, your strongest match is ${career.name} in ${career.sectorName} (${readiness.totalScore}% overall alignment). We also evaluated multiple sectors across engineering, science, finance, and industry.`,
        action: { label: 'Explore Career Match', action: 'careers' },
      };
    }

    if (p.includes('what should i learn this week') || p.includes('learn this week') || p.includes('first')) {
      const topPriority = prioritySkills[0] || missingSkills[0] || 'Core Domain Fundamentals';
      return {
        text: `For this week, focus immediately on **${topPriority}**! Your skill gap analysis flags this as a critical prerequisite for entry-level ${career.name} roles. Check your Phase 1 Sprint in the 12-Week Roadmap to complete targeted drills.`,
        action: { label: 'Go to Roadmap', action: 'roadmap' },
      };
    }

    if (p.includes('why was this career recommended') || p.includes('why recommended') || p.includes('why this career')) {
      return {
        text: `**${career.name}** was recommended because:\n• Your academic foundation in ${student.branch} directly satisfies industry prerequisites.\n• Your cognitive aptitude matches the analytical demands of ${career.sectorName}.\n• Your project portfolio demonstrates hands-on problem solving.\n• High employment growth outlook (${career.growthOutlook}) and competitive compensation (${career.salaryRange}).`,
        action: { label: 'Inspect Target Career Specs', action: 'target' },
      };
    }

    if (p.includes('skills am i missing') || p.includes('missing') || p.includes('gap')) {
      const missingList = missingSkills.length > 0 ? missingSkills.slice(0, 3).join(', ') : 'None missing completely';
      const weakList = weakSkills.length > 0 ? weakSkills.slice(0, 3).join(', ') : 'None';
      return {
        text: `Here is your current skill gap summary for ${career.name}:\n• **Missing Skills**: ${missingList}\n• **Weak Skills**: ${weakList}\n• **Immediate Priority**: ${prioritySkills.slice(0, 2).join(', ') || 'Phase 1 core skills'}.\nReaching 75+ proficiency in these will unlock "Career Ready" status.`,
        action: { label: 'View Skill Gap Matrix', action: 'gaps' },
      };
    }

    if (p.includes('am i ready') || p.includes('ready for this job') || p.includes('readiness')) {
      return {
        text: `Your current Career Readiness Score is **${readiness.totalScore}/100 (${readiness.tier})**.\n\n• Skill Proficiency: ${readiness.breakdown.skillProficiency}%\n• Assessments: ${readiness.breakdown.assessments}%\n• Projects: ${readiness.breakdown.projects}%\n• Roadmap: ${readiness.breakdown.roadmapProgress}%\n\n${
          readiness.totalScore >= 75
            ? '🎉 You meet verified industry standards! You can start applying to matched job vacancies right away.'
            : 'You are on track! Completing 2 more capstone project milestones and your Phase 2 roadmap will elevate you to 80%+ readiness.'
        }`,
        action: { label: 'Check Job Matches', action: 'jobs' },
      };
    }

    // Default contextual advice
    return {
      text: `Great question regarding your journey toward ${career.name}. CareerTwin AI combines your academic profile, skill gap matrix, and verified project deliverables to make sure you're truly job-ready, not just certified on paper. Would you like to practice your technical interview or review your roadmap?`,
      action: { label: 'Launch AI Interview', action: 'interview' },
    };
  };

  const handleSendMessage = (textToSend?: string) => {
    const query = textToSend || inputValue;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: query.trim(),
      timestamp: 'Just now',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const reply = generateAIResponse(query);
      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: reply.text,
        timestamp: 'Just now',
        quickAction: reply.action,
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 450);
  };

  return (
    <>
      {/* Floating Trigger Button at Bottom Right */}
      <div className="fixed bottom-6 right-6 z-40">
        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-slate-900 text-white hover:bg-blue-600 transition-all shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 border border-slate-750 font-medium text-sm group"
            title="Chat with AI Career Mentor"
          >
            <div className="w-6 h-6 rounded-full bg-cyan-400/20 text-cyan-300 flex items-center justify-center group-hover:bg-white/20 group-hover:text-white transition-colors">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <span className="font-semibold tracking-tight text-white">AI Career Mentor</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </button>
        )}
      </div>

      {/* Floating Modern Chat Drawer / Panel */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[92vw] sm:w-[400px] h-[550px] max-h-[85vh] bg-white rounded-2xl shadow-2xl border border-slate-200/90 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-blue-950 px-4 py-3.5 flex items-center justify-between text-white border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm shadow-blue-500/30">
                <Sparkles className="w-4 h-4 text-cyan-200" />
              </div>
              <div>
                <h3 className="text-sm font-bold tracking-tight text-white flex items-center gap-1.5">
                  <span>CareerTwin AI Mentor</span>
                  <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-1.5 py-0.2 rounded font-mono">LIVE</span>
                </h3>
                <p className="text-[11px] text-slate-300">
                  Target: {career.name}
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title="Close Mentor"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50/70 text-xs">
            {messages.map((msg) => {
              const isAi = msg.sender === 'ai';
              return (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 ${isAi ? 'justify-start' : 'justify-end'}`}
                >
                  {isAi && (
                    <div className="w-6 h-6 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed text-xs shadow-xs ${
                      isAi
                        ? 'bg-white border border-slate-200/90 text-slate-800'
                        : 'bg-blue-600 text-white rounded-br-xs'
                    }`}
                  >
                    <div className="whitespace-pre-line">{msg.text}</div>

                    {msg.quickAction && onNavigate && (
                      <button
                        onClick={() => {
                          onNavigate(msg.quickAction!.action);
                          setIsOpen(false);
                        }}
                        className="mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-[11px] border border-blue-200 transition-colors"
                      >
                        <span>{msg.quickAction.label}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>

                  {!isAi && (
                    <div className="w-6 h-6 rounded-lg bg-slate-800 text-white flex items-center justify-center shrink-0 mt-0.5">
                      <User className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-center gap-2 text-slate-400 text-xs pl-8">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce [animation-delay:0.15s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce [animation-delay:0.3s]" />
                <span className="text-[11px] text-slate-500 font-medium">AI Mentor analyzing...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Chips */}
          <div className="px-3 py-2 bg-white border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0 flex items-center gap-1">
              <Lightbulb className="w-3 h-3 text-amber-500" />
              <span>Ask:</span>
            </span>
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => handleSendMessage(prompt)}
                className="whitespace-nowrap px-2.5 py-1 rounded-full bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-600 text-[11px] font-medium border border-slate-200/70 transition-colors shrink-0"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
            <input
              type="text"
              placeholder="Ask anything about skills, roadmap or readiness..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSendMessage();
              }}
              className="flex-1 bg-slate-100 text-slate-800 placeholder-slate-400 text-xs rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 border border-slate-200"
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={!inputValue.trim()}
              className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white transition-colors shrink-0 shadow-sm shadow-blue-500/20"
              title="Send question"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
