/**
 * Modern Clean Professional Multi-Sector Explorer
 * Covers all 19 Sectors specified by brief:
 * Clean white cards, subtle shadows, deep navy typography, electric blue hover states
 */

import React, { useState } from 'react';
import { Sector, SectorId } from '../types';
import { SECTORS } from '../data/sectorsAndCareers';
import {
  Layers,
  Search,
  ArrowRight,
  TrendingUp,
  Compass,
  CheckCircle2,
  Cpu,
  Landmark,
  PiggyBank,
  HeartPulse,
  Wrench,
  Rocket,
  Microscope,
  Briefcase,
  Palette,
  GraduationCap,
  Scale,
  Sprout,
  Truck,
  Hotel,
  ShoppingBag,
  Zap,
  Sun,
  Newspaper,
  Flame,
} from 'lucide-react';

interface SectorExplorerViewProps {
  onSelectSectorCareers: (sectorId: SectorId) => void;
}

export const SectorExplorerView: React.FC<SectorExplorerViewProps> = ({
  onSelectSectorCareers,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    'all',
    'STEM',
    'Governance & Public',
    'Business & Commerce',
    'Creative & Human',
    'Applied Sciences',
  ];

  const getSectorIcon = (id: string) => {
    switch (id) {
      case 'it-software':
        return Cpu;
      case 'govt-public':
        return Landmark;
      case 'banking-finance':
        return PiggyBank;
      case 'healthcare':
        return HeartPulse;
      case 'eng-manufacturing':
        return Wrench;
      case 'aerospace-defence':
        return Rocket;
      case 'science-research':
        return Microscope;
      case 'business-mgmt':
        return Briefcase;
      case 'design-creative':
        return Palette;
      case 'education':
        return GraduationCap;
      case 'law-legal':
        return Scale;
      case 'agri-environment':
        return Sprout;
      case 'logistics-supply':
        return Truck;
      case 'hospitality-tourism':
        return Hotel;
      case 'retail-ecommerce':
        return ShoppingBag;
      case 'automotive-ev':
        return Zap;
      case 'energy-renewable':
        return Sun;
      case 'media-comm':
        return Newspaper;
      case 'entrepreneurship':
        return Flame;
      default:
        return Layers;
    }
  };

  const filteredSectors = SECTORS.filter((sector) => {
    if (selectedCategory !== 'all' && sector.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = sector.name.toLowerCase().includes(q);
      const matchDesc = sector.description.toLowerCase().includes(q);
      const matchCareers = sector.exampleCareers.some((c) => c.toLowerCase().includes(q));
      const matchSkills = sector.keyCompetencies.some((s) => s.toLowerCase().includes(q));
      return matchName || matchDesc || matchCareers || matchSkills;
    }
    return true;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header Context Banner */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
              Multi-Sector Industry Directory
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs text-slate-500 font-medium">19 Core Economic Sectors</span>
          </div>
          <h2 className="text-2xl font-display font-bold text-slate-900 tracking-tight">
            Explore 19 Industry Domains Beyond IT
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
            CareerTwin AI maps verified industry skills, progression paths, and employment outlooks across 19 sectors to ensure every student finds their optimal career fit.
          </p>
        </div>

        <div className="text-right shrink-0 bg-slate-50 border border-slate-200/80 px-4 py-2.5 rounded-xl">
          <span className="text-2xl font-mono font-black text-blue-600">19</span>
          <span className="text-xs text-slate-500 font-medium block">Sectors Profiled</span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-2xs">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search sectors, skills, careers (e.g. EV, Banking, Defence, Agro)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200/80'
              }`}
            >
              {cat === 'all' ? 'All Sectors' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* 19 Sector Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredSectors.map((sector) => {
          const IconComponent = getSectorIcon(sector.id);

          return (
            <div
              key={sector.id}
              onClick={() => onSelectSectorCareers(sector.id)}
              className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm hover:shadow-md hover:border-blue-500 transition-all duration-200 hover:-translate-y-1 cursor-pointer flex flex-col justify-between group space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-200 group-hover:scale-105 shadow-2xs">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider bg-slate-100 px-2 py-0.5 rounded-md">
                    {sector.category}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {sector.name}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                    {sector.description}
                  </p>
                </div>

                {/* Example Careers Count & Tags */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] font-semibold text-slate-400">
                    {sector.exampleCareers.length}+ Core Careers:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {sector.exampleCareers.slice(0, 3).map((careerTitle) => (
                      <span
                        key={careerTitle}
                        className="text-[10px] bg-slate-50 border border-slate-200/80 text-slate-700 px-2 py-0.5 rounded-md font-medium"
                      >
                        {careerTitle}
                      </span>
                    ))}
                    {sector.exampleCareers.length > 3 && (
                      <span className="text-[10px] text-slate-400 px-1 py-0.5">
                        +{sector.exampleCareers.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Footer: Explore Arrow */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600 group-hover:text-blue-700">
                <span>Explore Careers</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
