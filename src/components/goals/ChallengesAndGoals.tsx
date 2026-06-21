'use client';

import React, { useMemo } from 'react';
import { 
  Award, 
  Flame, 
  Users, 
  CheckCircle, 
  TreePine, 
  Car, 
  Zap, 
  Compass, 
  Droplet, 
  Trash2,
  Lock,
  Share2
} from 'lucide-react';
import { EcoChallenge, Badge, CalculatorInputs, EcoSuggestion } from '@/types';

interface ChallengesAndGoalsProps {
  challenges: EcoChallenge[];
  onJoinChallenge: (id: string) => void;
  highContrast: boolean;
  inputs: CalculatorInputs;
  suggestions: EcoSuggestion[];
}

export default function ChallengesAndGoals({
  challenges,
  onJoinChallenge,
  highContrast,
  inputs,
  suggestions
}: ChallengesAndGoalsProps) {

  // Dynamic badges list based on user calculator inputs and committed suggestions
  const badges: Badge[] = useMemo(() => {
    const transportCommit = suggestions.find(s => s.category === 'transport' && s.committed);
    const electricCommit = suggestions.find(s => s.category === 'electricity' && s.committed);
    const wasteCommit = suggestions.find(s => s.category === 'waste' && s.committed);

    return [
      {
        id: '1',
        title: 'Carbon Conscious',
        description: 'Completed your first carbon footprint audit.',
        icon: 'Compass',
        unlocked: inputs.commuteDistance > 0 // always unlocked if they entered calculator
      },
      {
        id: '2',
        title: 'Green Gourmet',
        description: 'Adopted a low-emission Vegan or Vegetarian diet.',
        icon: 'Flame',
        unlocked: inputs.dietType === 'vegan' || inputs.dietType === 'vegetarian'
      },
      {
        id: '3',
        title: 'Transit Pioneer',
        description: 'Committed to reducing transportation emissions.',
        icon: 'Car',
        unlocked: !!transportCommit || inputs.transportType === 'walk-bike' || inputs.transportType === 'public'
      },
      {
        id: '4',
        title: 'Watt Saver',
        description: 'Activated smart energy conservation tips.',
        icon: 'Zap',
        unlocked: !!electricCommit || inputs.cleanEnergyRatio >= 50
      },
      {
        id: '5',
        title: 'H₂O Sentinel',
        description: 'Shower time optimized to 5 minutes or less.',
        icon: 'Droplet',
        unlocked: inputs.waterShowerTime <= 5
      },
      {
        id: '6',
        title: 'Zero Waste Champion',
        description: 'Maximized recycling and organic composting.',
        icon: 'Trash2',
        unlocked: inputs.recycleHabits === 'full' || !!wasteCommit
      }
    ];
  }, [inputs, suggestions]);

  const getBadgeIcon = (iconName: string, unlocked: boolean) => {
    const sizeClass = "h-7 w-7";
    const colorClass = unlocked 
      ? highContrast ? 'text-white' : 'text-emerald-500' 
      : 'text-slate-300';

    switch (iconName) {
      case 'Compass':
        return <Compass className={`${sizeClass} ${colorClass}`} />;
      case 'Flame':
        return <Flame className={`${sizeClass} ${colorClass}`} />;
      case 'Car':
        return <Car className={`${sizeClass} ${colorClass}`} />;
      case 'Zap':
        return <Zap className={`${sizeClass} ${colorClass}`} />;
      case 'Droplet':
        return <Droplet className={`${sizeClass} ${colorClass}`} />;
      case 'Trash2':
        return <Trash2 className={`${sizeClass} ${colorClass}`} />;
      default:
        return <Award className={`${sizeClass} ${colorClass}`} />;
    }
  };

  const unlockedCount = badges.filter(b => b.unlocked).length;

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 space-y-8">
      {/* Title */}
      <div>
        <h2 className={`text-3xl font-extrabold font-display ${highContrast ? 'text-white' : 'text-slate-800'}`}>
          Eco Goals & Challenges
        </h2>
        <p className={`text-sm mt-0.5 ${highContrast ? 'text-zinc-300' : 'text-slate-500'}`}>
          Engage in weekly sustainability sprints and earn achievement badges for your daily habits.
        </p>
      </div>

      {/* Grid: Challenges (Left) & Achievements (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Weekly Challenges */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className={`text-xl font-bold font-display ${highContrast ? 'text-white' : 'text-slate-800'} flex items-center gap-2`}>
            <Flame className="text-amber-500 h-5 w-5" /> Active Weekly Challenges
          </h3>

          <div className="space-y-4">
            {challenges.map((challenge) => (
              <div
                key={challenge.id}
                className={`p-5 rounded-2xl border transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${
                  challenge.joined
                    ? highContrast
                      ? 'border-2 border-white bg-zinc-950 text-white'
                      : 'border-emerald-100 bg-emerald-50/10'
                    : highContrast
                      ? 'border-zinc-800 bg-black text-white'
                      : 'border-slate-100 bg-white shadow-sm hover:shadow-md'
                }`}
              >
                <div className="space-y-1.5 max-w-xl">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      challenge.joined
                        ? highContrast ? 'border border-white text-white' : 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-100 text-slate-500'
                    }`}>
                      {challenge.joined ? 'Active Sprint' : 'Open Registration'}
                    </span>
                    <span className="text-[10px] text-slate-400 font-semibold flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {challenge.participants.toLocaleString()} active participants
                    </span>
                  </div>
                  <h4 className={`text-base font-bold ${highContrast ? 'text-white' : 'text-slate-800'}`}>
                    {challenge.title}
                  </h4>
                  <p className={`text-xs ${highContrast ? 'text-zinc-300' : 'text-slate-500'} leading-relaxed`}>
                    {challenge.description}
                  </p>
                  <div className="flex gap-4 text-[11px] text-slate-400 font-semibold pt-1">
                    <span>Duration: {challenge.duration}</span>
                    <span className="text-emerald-500">Impact: -{challenge.co2Saved}kg CO₂</span>
                  </div>
                </div>

                <button
                  onClick={() => onJoinChallenge(challenge.id)}
                  disabled={challenge.joined}
                  className={`w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    challenge.joined
                      ? highContrast
                        ? 'border border-white text-white opacity-60'
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-100 font-bold'
                      : highContrast
                        ? 'border border-white text-white hover:bg-white hover:text-black'
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                  }`}
                >
                  {challenge.joined ? (
                    <span className="flex items-center gap-1 justify-center">
                      <CheckCircle className="h-3.5 w-3.5" />
                      Enrolled
                    </span>
                  ) : (
                    'Accept Challenge'
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Badges */}
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className={`text-xl font-bold font-display ${highContrast ? 'text-white' : 'text-slate-800'} flex items-center gap-2`}>
              <Award className="text-emerald-500 h-5 w-5" /> Achievements
            </h3>
            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
              highContrast ? 'border border-white text-white' : 'bg-slate-100 text-slate-600'
            }`}>
              {unlockedCount}/6 Unlocked
            </span>
          </div>

          {/* Badges Grid */}
          <div className="grid grid-cols-1 gap-4">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className={`p-4 rounded-2xl border flex items-center gap-4 transition-all ${
                  badge.unlocked
                    ? highContrast
                      ? 'border-2 border-white bg-zinc-950 text-white'
                      : 'border-slate-100 bg-white shadow-sm'
                    : highContrast
                      ? 'border-zinc-800 bg-black text-white opacity-40'
                      : 'border-slate-100 bg-slate-50/50 opacity-60'
                }`}
              >
                {/* Badge Image Circle */}
                <div className={`p-3 rounded-2xl shrink-0 flex items-center justify-center ${
                  badge.unlocked
                    ? highContrast ? 'border border-white' : 'bg-emerald-50'
                    : highContrast ? 'border border-zinc-700' : 'bg-slate-100'
                }`}>
                  {badge.unlocked ? (
                    getBadgeIcon(badge.icon, true)
                  ) : (
                    <Lock className="h-6 w-6 text-slate-300" />
                  )}
                </div>

                {/* Badge text info */}
                <div className="space-y-0.5">
                  <h4 className={`text-sm font-bold ${highContrast ? 'text-white' : 'text-slate-800'}`}>
                    {badge.title}
                  </h4>
                  <p className={`text-xs ${highContrast ? 'text-zinc-300' : 'text-slate-500'} leading-relaxed`}>
                    {badge.description}
                  </p>
                  {!badge.unlocked && (
                    <span className="text-[10px] text-amber-500 font-bold block pt-0.5">
                      Locked • Complete audits or commits to unlock
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
