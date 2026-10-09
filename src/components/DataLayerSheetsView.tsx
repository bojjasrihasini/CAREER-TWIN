/**
 * Google Sheets Prototype Data Layer View
 * Provides visual inspection and export for the 10 relational data sheets:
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
 *
 * Demonstrates modular data abstraction designed for seamless transition to
 * Google Sheets API, PostgreSQL, or Firebase Firestore.
 */

import React, { useState } from 'react';
import { SheetTable } from '../services/dataStore';
import {
  Database,
  Download,
  Table,
  FileSpreadsheet,
  Search,
  CheckCircle2,
  Code,
  Copy,
} from 'lucide-react';

interface DataLayerSheetsViewProps {
  sheets: SheetTable[];
}

export const DataLayerSheetsView: React.FC<DataLayerSheetsViewProps> = ({ sheets }) => {
  const [activeSheetIndex, setActiveSheetIndex] = useState(0);
  const [tableSearch, setTableSearch] = useState('');
  const [copyFeedback, setCopyFeedback] = useState(false);

  const currentSheet = sheets[activeSheetIndex] || sheets[0];

  const filteredRows = currentSheet.rows.filter((row) => {
    if (!tableSearch.trim()) return true;
    const q = tableSearch.toLowerCase();
    return Object.values(row).some((val) => String(val).toLowerCase().includes(q));
  });

  const exportCurrentSheetCSV = () => {
    const headers = currentSheet.columns.join(',');
    const rows = currentSheet.rows
      .map((r) =>
        currentSheet.columns
          .map((col) => {
            const val = String(r[col] ?? '');
            return val.includes(',') ? `"${val}"` : val;
          })
          .join(',')
      )
      .join('\n');
    const csvContent = 'data:text/csv;charset=utf-8,' + encodeURIComponent(`${headers}\n${rows}`);
    const link = document.createElement('a');
    link.setAttribute('href', csvContent);
    link.setAttribute('download', `${currentSheet.sheetName.toLowerCase()}_sheet.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadAllSheetsJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(sheets, null, 2));
    const link = document.createElement('a');
    link.setAttribute('href', dataStr);
    link.setAttribute('download', 'careertwin_relational_sheets.json');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const copyCSVToClipboard = () => {
    const headers = currentSheet.columns.join(',');
    const rows = currentSheet.rows
      .map((r) => currentSheet.columns.map((col) => String(r[col] ?? '')).join(','))
      .join('\n');
    navigator.clipboard.writeText(`${headers}\n${rows}`);
    setCopyFeedback(true);
    setTimeout(() => setCopyFeedback(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Header Context Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
              Prototype Data Architecture
            </span>
            <span className="text-slate-600">•</span>
            <span className="text-xs text-slate-400">10 Relational Data Sheets</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
            Google Sheets Prototype Data Layer
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Normalized data structure powering CareerTwin AI. Decoupled relational schemas ready for instant synchronization with Google Sheets, PostgreSQL, or Firebase.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={copyCSVToClipboard}
            className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center gap-1.5 transition-colors"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>{copyFeedback ? 'Copied CSV!' : 'Copy Sheet CSV'}</span>
          </button>
          <button
            onClick={exportCurrentSheetCSV}
            className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={downloadAllSheetsJSON}
            className="px-3.5 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm shadow-cyan-600/30"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Download All (JSON)</span>
          </button>
        </div>
      </div>

      {/* 10 Sheet Tabs Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto border-b border-slate-800 pb-2 no-scrollbar">
        {sheets.map((sheet, idx) => {
          const isActive = idx === activeSheetIndex;
          return (
            <button
              key={sheet.sheetName}
              onClick={() => {
                setActiveSheetIndex(idx);
                setTableSearch('');
              }}
              className={`px-3 py-2 rounded-lg text-xs font-mono font-bold uppercase transition-all shrink-0 flex items-center gap-2 ${
                isActive
                  ? 'bg-cyan-950/80 text-cyan-300 border border-cyan-700 shadow-sm'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <Table className="w-3.5 h-3.5" />
              <span>{sheet.sheetName}</span>
              <span className="text-[10px] text-slate-500">({sheet.rows.length})</span>
            </button>
          );
        })}
      </div>

      {/* Active Sheet Meta & Search */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-mono font-bold text-sm text-white flex items-center gap-2">
            <span>Tab: {currentSheet.sheetName}</span>
            <span className="text-xs text-slate-400 font-sans font-normal">
              • {currentSheet.description}
            </span>
          </h3>
        </div>

        <div className="relative max-w-xs w-full">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
          <input
            type="text"
            placeholder={`Filter ${currentSheet.sheetName} rows...`}
            value={tableSearch}
            onChange={(e) => setTableSearch(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-md pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>

      {/* Relational Table Viewer */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        <div className="overflow-x-auto max-h-[550px]">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] font-mono border-b border-slate-800 sticky top-0 z-10">
              <tr>
                <th className="px-3.5 py-3 text-slate-600 font-mono">#</th>
                {currentSheet.columns.map((col) => (
                  <th key={col} className="px-3.5 py-3 whitespace-nowrap">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 font-mono text-[11px]">
              {filteredRows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-800/40 transition-colors">
                  <td className="px-3.5 py-2.5 text-slate-600 font-mono text-[10px]">{rIdx + 1}</td>
                  {currentSheet.columns.map((col) => {
                    const val = row[col];
                    const isScore = col.includes('score') || col.includes('level') || col.includes('cgpa');
                    return (
                      <td
                        key={col}
                        className={`px-3.5 py-2.5 whitespace-nowrap ${
                          isScore ? 'text-cyan-400 font-bold' : 'text-slate-200'
                        }`}
                      >
                        {String(val ?? '—')}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredRows.length === 0 && (
          <div className="p-8 text-center text-xs text-slate-500">
            No records matched your search query in sheet "{currentSheet.sheetName}".
          </div>
        )}
      </div>

      {/* Architectural Explanation Card for Judges */}
      <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs space-y-2">
        <div className="flex items-center gap-2 text-cyan-400 font-bold">
          <Code className="w-4 h-4" />
          <span>Judges' Note: Relational Data Architecture & Extensibility</span>
        </div>
        <p className="text-slate-300 leading-relaxed">
          CareerTwin AI implements strict normalization across 10 tables (Students, Careers, Sectors, Skills, Career_Skills, Assessments, Projects, Roadmap, Progress, Jobs). This modular architecture decouples the user experience from the database provider, allowing zero-friction transition to Google Sheets API / PostgreSQL / Firebase Firestore without redesigning backend scoring logic.
        </p>
      </div>
    </div>
  );
};
