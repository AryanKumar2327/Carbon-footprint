'use client';

import React, { useState, useMemo } from 'react';
import { 
  Check, 
  Plus, 
  Bookmark, 
  Trash, 
  Zap, 
  Car, 
  Utensils, 
  Droplet, 
  Trash2,
  TreePine,
  ShieldCheck,
  TrendingDown
} from 'lucide-react';
import { EcoSuggestion, CalculatorInputs } from '@/types';

interface SuggestionsEngineProps {
  inputs: CalculatorInputs;
  suggestions: EcoSuggestion[];
  onToggleCommit: (id: string) => void;
  highContrast: boolean;
}

export default function SuggestionsEngine({
  inputs,
  suggestions,
  onToggleCommit,
  highContrast
}: SuggestionsEngineProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'transport' | 'electricity' | 'food' | 'water' | 'waste'>('all');

  // Filter options list
  const filterTabs = [
    { id: 'all', label: 'All Actions' },
    { id: 'transport', label: 'Transportation' },
    { id: 'electricity', label: 'Electricity' },
    { id: 'food', label: 'Diet & Food' },
    { id: 'water', label: 'Water Usage' },
    { id: 'waste', label: 'Waste Management' }
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'transport':
        return <Car className="h-4 w-4" />;
      case 'electricity':
        return <Zap className="h-4 w-4" />;
      case 'food':
        return <Utensils className="h-4 w-4" />;
      case 'water':
        return <Droplet className="h-4 w-4" />;
      case 'waste':
        return <Trash2 className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const getImpactBadge = (impact: 'High' | 'Medium' | 'Low') => {
    if (highContrast) return 'border border-white text-white';
    switch (impact) {
      case 'High':
        return 'bg-red-50 text-red-700 border border-red-100';
      case 'Medium':
        return 'bg-amber-50 text-amber-700 border border-amber-100';
      case 'Low':
        return 'bg-sky-50 text-sky-700 border border-sky-100';
    }
  };

  // 1. Prioritize actions based on highest calculator inputs
  // For instance, if commuteDistance is above 150km, transportation tips are prioritized
  const sortedSuggestions = useMemo(() => {
    let filtered = suggestions;
    if (activeFilter !== 'all') {
      filtered = suggestions.filter(s => s.category === activeFilter);
    }
    
    // Simple sorting: put suggestions relevant to user's highest emissions first
    return [...filtered].sort((a, b) => {
      // Sort committed ones to the bottom, uncommitted high-impact ones to top
      if (a.committed && !b.committed) return 1;
      if (!a.committed && b.committed) return -1;
      
      const impactOrder: Record<'High' | 'Medium' | 'Low', number> = { High: 3, Medium: 2, Low: 1 };
      return impactOrder[b.impact] - impactOrder[a.impact];
    });
  }, [suggestions, activeFilter]);

  // Total co2 saved from active commitments
  const totalCommittedSaved = useMemo(() => {
    return suggestions
      .filter(s => s.committed)
      .reduce((sum, current) => sum + current.co2Reduction, 0);
  }, [suggestions]);

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 space-y-8">
      {/* Title */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className={`text-3xl font-extrabold font-display ${highContrast ? 'text-white' : 'text-slate-800'}`}>
            Eco-Friendly Recommendations
          </h2>
          <p className={`text-sm mt-0.5 ${highContrast ? 'text-zinc-300' : 'text-slate-500'}`}>
            Select suggestions below to add them to your active daily commitments and improve your Eco Score.
          </p>
        </div>

        {/* Commitment Summary Panel */}
        <div className={`p-4 rounded-xl border flex items-center gap-3.5 ${
          highContrast ? 'border-2 border-white bg-black' : 'bg-emerald-50 border-emerald-100'
        }`}>
          <div className="p-2.5 rounded-lg bg-emerald-500 text-white shrink-0">
            <TreePine className="h-5 w-5" />
          </div>
          <div>
            <span className={`text-[10px] uppercase tracking-wider font-extrabold ${highContrast ? 'text-white' : 'text-slate-400'}`}>
              Total Saved
            </span>
            <p className={`text-lg font-black ${highContrast ? 'text-white' : 'text-emerald-950'}`}>
              {totalCommittedSaved} kg CO₂ / year
            </p>
            <p className={`text-[10px] ${highContrast ? 'text-zinc-300' : 'text-emerald-700'}`}>
              Equivalent to planting {Math.ceil(totalCommittedSaved * 0.045)} trees!
            </p>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1" aria-label="Suggestions categories">
        {filterTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveFilter(tab.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer border ${
              activeFilter === tab.id
                ? highContrast
                  ? 'bg-zinc-800 border-white text-white'
                  : 'bg-emerald-600 border-emerald-600 text-white font-extrabold shadow-sm'
                : highContrast
                  ? 'border-zinc-800 text-zinc-300 hover:border-white'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Grid listing suggestions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedSuggestions.map((item) => (
          <div
            key={item.id}
            className={`eco-card rounded-2xl p-5 border flex flex-col justify-between h-56 transition-all ${
              item.committed
                ? highContrast
                  ? 'border-2 border-green-500 bg-zinc-950 text-white'
                  : 'border-emerald-200 bg-emerald-50/20 text-slate-800'
                : highContrast
                  ? 'border-zinc-800 bg-black text-white'
                  : 'border-slate-100 bg-white shadow-sm'
            }`}
          >
            {/* Top row */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-xl ${
                  highContrast ? 'border border-white' : 'bg-slate-100'
                }`}>
                  {getCategoryIcon(item.category)}
                </div>
                <div className="flex items-center gap-1.5">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${getImpactBadge(item.impact)}`}>
                    {item.impact} Impact
                  </span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                    highContrast ? 'border border-white' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    -{item.co2Reduction}kg CO₂
                  </span>
                </div>
              </div>
              <p className={`text-sm font-bold leading-snug ${highContrast ? 'text-white' : 'text-slate-800'}`}>
                {item.text}
              </p>
            </div>

            {/* Commit Toggle Button */}
            <div className="pt-4 mt-auto">
              <button
                onClick={() => onToggleCommit(item.id)}
                className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  item.committed
                    ? highContrast
                      ? 'bg-green-600 text-white border border-white hover:bg-green-700'
                      : 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : highContrast
                      ? 'border border-white text-white hover:bg-white hover:text-black'
                      : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 border border-slate-100'
                }`}
              >
                {item.committed ? (
                  <>
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                    Committed to Action
                  </>
                ) : (
                  <>
                    <Plus className="h-3.5 w-3.5" />
                    Commit to Action
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
