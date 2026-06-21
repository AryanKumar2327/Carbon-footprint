'use client';

import React from 'react';
import { 
  TreePine, 
  TrendingDown, 
  Users, 
  ChevronRight, 
  ShieldCheck, 
  Zap, 
  Sparkles,
  ArrowRight,
  Quote
} from 'lucide-react';

interface LandingPageProps {
  onCalculateClick: () => void;
  onTrackClick: () => void;
  highContrast: boolean;
}

export default function LandingPage({
  onCalculateClick,
  onTrackClick,
  highContrast
}: LandingPageProps) {
  return (
    <div className="space-y-16 py-8">
      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 opacity-10 bg-radial from-emerald-500 to-transparent blur-3xl pointer-events-none" />

        <div className="space-y-4">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
            highContrast ? 'border border-white text-white' : 'bg-emerald-50 text-emerald-800'
          }`}>
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
            Build a Sustainable Tomorrow, Today
          </span>
          <h1 className={`text-4xl sm:text-6xl font-black font-display tracking-tight leading-none ${
            highContrast ? 'text-white' : 'text-slate-800'
          }`}>
            Track Your Impact.<br />
            <span className={highContrast ? 'text-white underline' : 'text-emerald-600 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent'}>
              Build a Greener Future.
            </span>
          </h1>
          <p className={`text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed ${
            highContrast ? 'text-zinc-300' : 'text-slate-600'
          }`}>
            Analyze your daily travel, food, and energy habits. Commit to actionable micro-changes, monitor reduction analytics, and participate in challenges to lower carbon emissions.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onCalculateClick}
            className={`flex items-center gap-1.5 px-6 py-3.5 rounded-2xl text-sm font-extrabold transition-all cursor-pointer ${
              highContrast
                ? 'border-2 border-white bg-white text-black hover:bg-zinc-200'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-100 hover:-translate-y-0.5'
            }`}
          >
            Calculate My Carbon Footprint
            <ChevronRight className="h-4 w-4" />
          </button>
          
          <button
            onClick={onTrackClick}
            className={`px-6 py-3.5 rounded-2xl text-sm font-semibold transition-all cursor-pointer ${
              highContrast
                ? 'border border-white text-white hover:bg-zinc-900'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:-translate-y-0.5'
            }`}
          >
            Start Tracking
          </button>
        </div>
      </section>

      {/* Statistics Section */}
      <section className={`py-12 border-y ${
        highContrast ? 'border-white bg-zinc-950 text-white' : 'bg-slate-50 border-slate-100'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            
            {/* Stat 1 */}
            <div className="space-y-2">
              <div className="flex justify-center text-emerald-500">
                <TrendingDown className="h-8 w-8" />
              </div>
              <p className={`text-3xl font-black font-display tracking-tight ${highContrast ? 'text-white' : 'text-slate-800'}`}>
                1,284,912 kg
              </p>
              <p className={`text-xs font-bold uppercase tracking-wider ${highContrast ? 'text-zinc-300' : 'text-slate-400'}`}>
                CO₂ Saved by Users
              </p>
            </div>

            {/* Stat 2 */}
            <div className="space-y-2">
              <div className="flex justify-center text-emerald-500">
                <TreePine className="h-8 w-8 animate-float" />
              </div>
              <p className={`text-3xl font-black font-display tracking-tight ${highContrast ? 'text-white' : 'text-slate-800'}`}>
                57,821
              </p>
              <p className={`text-xs font-bold uppercase tracking-wider ${highContrast ? 'text-zinc-300' : 'text-slate-400'}`}>
                Trees Equivalent Offset
              </p>
            </div>

            {/* Stat 3 */}
            <div className="space-y-2">
              <div className="flex justify-center text-emerald-500">
                <Users className="h-8 w-8" />
              </div>
              <p className={`text-3xl font-black font-display tracking-tight ${highContrast ? 'text-white' : 'text-slate-800'}`}>
                48,391
              </p>
              <p className={`text-xs font-bold uppercase tracking-wider ${highContrast ? 'text-zinc-300' : 'text-slate-400'}`}>
                Active Eco Users
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Features Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center">
          <h2 className={`text-2xl font-extrabold font-display ${highContrast ? 'text-white' : 'text-slate-800'}`}>
            Comprehensive Carbon Auditing Tools
          </h2>
          <p className={`text-sm mt-1 max-w-xl mx-auto ${highContrast ? 'text-zinc-300' : 'text-slate-500'}`}>
            Explore our platform tools tailored to simplify sustainability and track micro-habits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Tailored Suggestions Engine',
              desc: 'Recovers data from your calculated logs to offer specific energy, water, and trash-saving advice with exact CO₂ savings.',
              icon: <Zap className="h-5 w-5 text-amber-500" />
            },
            {
              title: 'Gamified Challenges',
              desc: 'Participate in weekly sustainability challenges alongside a global network and unlock badges for your achievement profile.',
              icon: <Sparkles className="h-5 w-5 text-emerald-500" />
            },
            {
              title: 'Clean Auditing Transparency',
              desc: 'Review actual system performance, checking security protections, loading ratios, and WCAG accessibility standards.',
              icon: <ShieldCheck className="h-5 w-5 text-cyan-500" />
            }
          ].map((feat, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl border ${
                highContrast ? 'border-2 border-white bg-black' : 'border-slate-100 bg-white shadow-sm'
              }`}
            >
              <div className={`p-2 w-fit rounded-xl mb-4 ${highContrast ? 'border border-white' : 'bg-slate-50'}`}>
                {feat.icon}
              </div>
              <h3 className={`text-base font-bold mb-2 ${highContrast ? 'text-white' : 'text-slate-800'}`}>
                {feat.title}
              </h3>
              <p className={`text-xs leading-relaxed ${highContrast ? 'text-zinc-300' : 'text-slate-500'}`}>
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className={`py-12 border-t ${
        highContrast ? 'border-white bg-zinc-950 text-white' : 'bg-slate-50/50 border-slate-100'
      }`}>
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <Quote className={`h-8 w-8 mx-auto text-emerald-500 opacity-50`} />
          
          <p className={`text-base sm:text-lg italic font-medium leading-relaxed ${
            highContrast ? 'text-zinc-200' : 'text-slate-700'
          }`}>
            "EcoSphere completely transformed my outlook on food waste. I joined the Plastic Purge Week challenge and trimmed my garbage bags from 4 to 1 per week, saving over 150kg of carbon annually. It is rewarding to watch my Eco Score increase!"
          </p>
          
          <div className="space-y-0.5">
            <span className={`text-sm font-bold block ${highContrast ? 'text-white' : 'text-slate-800'}`}>
              Sarah Jenkins
            </span>
            <span className="text-xs text-slate-400 font-semibold">
              Seattle, WA • Eco User since 2025
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
