'use client';

import React, { useMemo } from 'react';
import { 
  TrendingDown, 
  TreePine, 
  Zap, 
  Award, 
  ArrowRight, 
  Info,
  Calendar,
  Activity,
  Heart
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip, 
  Legend,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';
import { EmissionBreakdown, UserHistoryItem } from '@/types';

interface PersonalizedDashboardProps {
  emissions: EmissionBreakdown;
  history: UserHistoryItem[];
  highContrast: boolean;
  onNavigateToTab: (tab: string) => void;
  committedCo2Saved: number; // kg saved by commits
}

export default function PersonalizedDashboard({
  emissions,
  history,
  highContrast,
  onNavigateToTab,
  committedCo2Saved
}: PersonalizedDashboardProps) {
  // Convert committed kg to metric tons
  const committedTonsSaved = committedCo2Saved / 1000;
  const currentFootprint = Math.max(0, Number((emissions.total - committedTonsSaved).toFixed(2)));
  const treesSaved = Math.ceil(committedCo2Saved * 0.045); // offset factor

  // 1. Sustainability Score calculation
  // Base score is 100. Subtract points based on carbon footprint.
  // 0 tons = 100 points. 10 tons = 20 points.
  const sustainabilityScore = useMemo(() => {
    const scoreVal = Math.round(100 - (currentFootprint * 7.5));
    return Math.max(10, Math.min(100, scoreVal));
  }, [currentFootprint]);

  // 2. Pie Chart Data
  const pieData = useMemo(() => {
    return [
      { name: 'Transport', value: emissions.transport, color: '#10b981' },
      { name: 'Electricity', value: emissions.electricity, color: '#38bdf8' },
      { name: 'Diet', value: emissions.food, color: '#f59e0b' },
      { name: 'Water', value: emissions.water, color: '#6366f1' },
      { name: 'Waste', value: emissions.waste, color: '#ef4444' }
    ].filter(item => item.value > 0);
  }, [emissions]);

  // 3. Line Chart Data
  const lineData = useMemo(() => {
    // If user has history, map it. Otherwise provide a nice default path.
    if (history.length > 0) {
      return history.map(h => ({
        date: h.date,
        Emissions: Math.max(0, Number((h.score - committedTonsSaved).toFixed(2)))
      }));
    }
    return [
      { date: 'Jan', Emissions: 5.6 },
      { date: 'Feb', Emissions: 5.4 },
      { date: 'Mar', Emissions: 5.2 },
      { date: 'Apr', Emissions: 5.0 },
      { date: 'May', Emissions: 4.8 },
      { date: 'Jun', Emissions: currentFootprint }
    ];
  }, [history, currentFootprint, committedTonsSaved]);

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 space-y-8">
      {/* Page Title & Intro */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className={`text-3xl font-extrabold font-display ${highContrast ? 'text-white' : 'text-slate-800'}`}>
            My Sustainability Dashboard
          </h2>
          <p className={`text-sm mt-0.5 ${highContrast ? 'text-zinc-300' : 'text-slate-500'}`}>
            Visualize your carbon reduction path and track your progress.
          </p>
        </div>
        <button
          onClick={() => onNavigateToTab('calculator')}
          className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
            highContrast
              ? 'border border-white text-white hover:bg-white hover:text-black'
              : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm shadow-emerald-100'
          }`}
        >
          Recalculate Carbon Footprint
        </button>
      </div>

      {/* Main Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Metric 1: Footprint */}
        <div className={`glass-panel p-5 rounded-2xl border flex items-start gap-4 ${
          highContrast ? 'border-2 border-white bg-black' : 'border-slate-100'
        }`}>
          <div className="p-3 rounded-xl bg-emerald-500 text-white">
            <TrendingDown className="h-6 w-6" />
          </div>
          <div>
            <span className={`text-[10px] uppercase tracking-wider font-extrabold ${highContrast ? 'text-white' : 'text-slate-400'}`}>
              Current Footprint
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className={`text-2xl font-black font-display ${highContrast ? 'text-white' : 'text-slate-800'}`}>
                {currentFootprint}
              </span>
              <span className={`text-xs ${highContrast ? 'text-zinc-300' : 'text-slate-500'}`}>tons/yr</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Target Net-Zero: 1.5 tons</p>
          </div>
        </div>

        {/* Metric 2: Trees Saved */}
        <div className={`glass-panel p-5 rounded-2xl border flex items-start gap-4 ${
          highContrast ? 'border-2 border-white bg-black' : 'border-slate-100'
        }`}>
          <div className="p-3 rounded-xl bg-emerald-500 text-white">
            <TreePine className="h-6 w-6" />
          </div>
          <div>
            <span className={`text-[10px] uppercase tracking-wider font-extrabold ${highContrast ? 'text-white' : 'text-slate-400'}`}>
              Offset Saved
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className={`text-2xl font-black font-display ${highContrast ? 'text-white' : 'text-slate-800'}`}>
                {treesSaved}
              </span>
              <span className={`text-xs ${highContrast ? 'text-zinc-300' : 'text-slate-500'}`}>trees/yr</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">From committed daily habits</p>
          </div>
        </div>

        {/* Metric 3: Emissions Saved */}
        <div className={`glass-panel p-5 rounded-2xl border flex items-start gap-4 ${
          highContrast ? 'border-2 border-white bg-black' : 'border-slate-100'
        }`}>
          <div className="p-3 rounded-xl bg-sky-500 text-white">
            <Zap className="h-6 w-6" />
          </div>
          <div>
            <span className={`text-[10px] uppercase tracking-wider font-extrabold ${highContrast ? 'text-white' : 'text-slate-400'}`}>
              Committed Saving
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className={`text-2xl font-black font-display ${highContrast ? 'text-white' : 'text-slate-800'}`}>
                {committedCo2Saved}
              </span>
              <span className={`text-xs ${highContrast ? 'text-zinc-300' : 'text-slate-500'}`}>kg CO₂/yr</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Saved from eco suggestions</p>
          </div>
        </div>

        {/* Metric 4: Eco Score */}
        <div className={`glass-panel p-5 rounded-2xl border flex items-start gap-4 ${
          highContrast ? 'border-2 border-white bg-black' : 'border-slate-100'
        }`}>
          <div className="p-3 rounded-xl bg-amber-500 text-white">
            <Award className="h-6 w-6" />
          </div>
          <div>
            <span className={`text-[10px] uppercase tracking-wider font-extrabold ${highContrast ? 'text-white' : 'text-slate-400'}`}>
              Eco Score
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className={`text-2xl font-black font-display ${highContrast ? 'text-white' : 'text-slate-800'}`}>
                {sustainabilityScore}
              </span>
              <span className={`text-xs ${highContrast ? 'text-zinc-300' : 'text-slate-500'}`}>/100</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Rank: Green Guardian</p>
          </div>
        </div>
      </div>

      {/* Analytics Charts (Grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Line Chart: History */}
        <div className={`glass-panel p-6 rounded-3xl border ${
          highContrast ? 'border-2 border-white bg-black' : 'border-slate-100'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className={`text-lg font-bold font-display ${highContrast ? 'text-white' : 'text-slate-800'}`}>
              Carbon Reduction Trend (Tons CO₂/year)
            </h3>
            <span className="p-1 rounded bg-slate-100 text-[10px] font-bold text-slate-500 flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              6-Month Path
            </span>
          </div>

          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={highContrast ? '#444' : '#f1f5f9'} />
                <XAxis dataKey="date" stroke={highContrast ? '#fff' : '#64748b'} />
                <YAxis stroke={highContrast ? '#fff' : '#64748b'} />
                <Tooltip 
                  contentStyle={highContrast ? { background: '#000', border: '1px solid #fff', color: '#fff' } : undefined}
                />
                <Line 
                  type="monotone" 
                  dataKey="Emissions" 
                  stroke={highContrast ? '#ffffff' : '#10b981'} 
                  strokeWidth={3} 
                  activeDot={{ r: 8 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart: Categories */}
        <div className={`glass-panel p-6 rounded-3xl border ${
          highContrast ? 'border-2 border-white bg-black' : 'border-slate-100'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className={`text-lg font-bold font-display ${highContrast ? 'text-white' : 'text-slate-800'}`}>
              Emissions Breakdown by Category
            </h3>
            <span className="p-1 rounded bg-slate-100 text-[10px] font-bold text-slate-500 flex items-center gap-1">
              <Activity className="h-3 w-3" />
              Impact Share
            </span>
          </div>

          <div className="h-64 w-full text-xs flex flex-col sm:flex-row items-center justify-center">
            {pieData.length > 0 ? (
              <>
                <div className="h-full w-full sm:w-1/2">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={highContrast ? '#ffffff' : entry.color} 
                            stroke={highContrast ? '#000000' : '#ffffff'} 
                            strokeWidth={2}
                          />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={highContrast ? { background: '#000', border: '1px solid #fff', color: '#fff' } : undefined}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="w-full sm:w-1/2 space-y-2 mt-4 sm:mt-0 px-4">
                  {pieData.map((entry, index) => (
                    <div key={index} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: highContrast ? '#ffffff' : entry.color }} 
                        />
                        <span className={`font-medium ${highContrast ? 'text-white' : 'text-slate-600'}`}>
                          {entry.name}
                        </span>
                      </div>
                      <span className={`font-mono font-bold ${highContrast ? 'text-white' : 'text-slate-800'}`}>
                        {entry.value} t ({((entry.value / emissions.total) * 100).toFixed(0)}%)
                      </span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-slate-400 flex flex-col items-center gap-2">
                <Info className="h-8 w-8 text-slate-300" />
                <p>No calculator details found. Please complete the calculator first.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Habits & Suggestions Trigger Card */}
      <div className={`p-6 rounded-3xl border flex items-center justify-between flex-wrap gap-6 ${
        highContrast
          ? 'border-2 border-white bg-black text-white'
          : 'bg-gradient-to-r from-emerald-800 to-teal-900 text-white shadow-md'
      }`}>
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-emerald-400" />
            <h3 className="text-xl font-bold font-display">Ready to reduce your carbon footprint?</h3>
          </div>
          <p className="text-sm leading-relaxed text-emerald-100">
            Commit to simple, daily actions matching your highest emissions. Switch to public transport, set appliance timers, reduce organic food waste, and plant virtual or actual trees to earn badges!
          </p>
        </div>
        <button
          onClick={() => onNavigateToTab('suggestions')}
          className={`flex items-center gap-1.5 px-5 py-3 rounded-xl font-extrabold text-sm transition-all cursor-pointer ${
            highContrast
              ? 'border-2 border-white bg-white text-black hover:bg-zinc-200'
              : 'bg-emerald-500 hover:bg-emerald-600 text-white hover:scale-105 active:scale-100'
          }`}
        >
          Open Suggestions Engine
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
