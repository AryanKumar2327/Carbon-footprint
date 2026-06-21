'use client';

import React, { useState } from 'react';
import { 
  Car, 
  Lightbulb, 
  Utensils, 
  Droplet, 
  Trash2, 
  ArrowRight, 
  ArrowLeft, 
  TreePine, 
  TrendingUp, 
  HelpCircle,
  Check
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { CalculatorInputs, EmissionBreakdown } from '@/types';

interface CarbonCalculatorProps {
  onCalculate: (results: EmissionBreakdown, inputs: CalculatorInputs) => void;
  highContrast: boolean;
  savedInputs?: CalculatorInputs;
}

const defaultInputs: CalculatorInputs = {
  transportType: 'petrol',
  commuteDistance: 150,
  electricityBill: 300,
  cleanEnergyRatio: 10,
  dietType: 'balanced',
  waterShowerTime: 8,
  wasteBags: 3,
  recycleHabits: 'partial'
};

export default function CarbonCalculator({ onCalculate, highContrast, savedInputs }: CarbonCalculatorProps) {
  const [step, setStep] = useState<number>(1);
  const [inputs, setInputs] = useState<CalculatorInputs>(savedInputs || defaultInputs);
  const [results, setResults] = useState<EmissionBreakdown | null>(null);

  const calculateEmissions = () => {
    // 1. Transportation
    let transportFactor = 0.17; // petrol default
    if (inputs.transportType === 'diesel') transportFactor = 0.19;
    else if (inputs.transportType === 'hybrid') transportFactor = 0.10;
    else if (inputs.transportType === 'electric') transportFactor = 0.05;
    else if (inputs.transportType === 'public') transportFactor = 0.04;
    else if (inputs.transportType === 'walk-bike') transportFactor = 0.00;
    
    // Formula: km/week * 52 weeks * factor / 1000 = metric tons CO2 / year
    const transportVal = (inputs.commuteDistance * 52 * transportFactor) / 1000;

    // 2. Electricity
    // Formula: kWh/month * 12 months * 0.4 kg CO2/kWh * (1 - clean energy ratio) / 1000
    const electricityVal = (inputs.electricityBill * 12 * 0.4 * (1 - inputs.cleanEnergyRatio / 100)) / 1000;

    // 3. Dietary Habits
    let dietVal = 2.5; // balanced default (tons/year)
    if (inputs.dietType === 'vegan') dietVal = 1.3;
    else if (inputs.dietType === 'vegetarian') dietVal = 1.7;
    else if (inputs.dietType === 'meat-heavy') dietVal = 3.3;

    // 4. Water
    // Shower standard 8L/min. 0.0003 tons CO2 per liter (heating + pumping)
    // Formula: mins/day * 8 L/min * 365 days * 0.0003 tons/L + base consumption (0.1)
    const waterVal = (inputs.waterShowerTime * 8 * 365 * 0.0003) + 0.1;

    // 5. Waste
    // Average waste bag: 20 kg CO2 (0.02 tons).
    let recycleMultiplier = 1.0;
    if (inputs.recycleHabits === 'partial') recycleMultiplier = 0.7;
    else if (inputs.recycleHabits === 'full') recycleMultiplier = 0.3;
    
    const wasteVal = inputs.wasteBags * 52 * 0.02 * recycleMultiplier;

    const total = Number((transportVal + electricityVal + dietVal + waterVal + wasteVal).toFixed(2));

    const breakdown: EmissionBreakdown = {
      transport: Number(transportVal.toFixed(2)),
      electricity: Number(electricityVal.toFixed(2)),
      food: Number(dietVal.toFixed(2)),
      water: Number(waterVal.toFixed(2)),
      waste: Number(wasteVal.toFixed(2)),
      total: total
    };

    setResults(breakdown);
    onCalculate(breakdown, inputs);
  };

  const nextStep = () => {
    if (step < 5) setStep(step + 1);
    else calculateEmissions();
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const resetCalculator = () => {
    setResults(null);
    setStep(1);
    setInputs(defaultInputs);
  };

  // Chart data formatting
  const chartData = results ? [
    { name: 'Transport', YourEmissions: results.transport, Average: 1.8 },
    { name: 'Electricity', YourEmissions: results.electricity, Average: 1.5 },
    { name: 'Diet', YourEmissions: results.food, Average: 2.2 },
    { name: 'Water', YourEmissions: results.water, Average: 0.3 },
    { name: 'Waste', YourEmissions: results.waste, Average: 0.4 }
  ] : [];

  const treesOffset = results ? Math.ceil(results.total * 45) : 0; // Approx 45 trees offset 1 ton of CO2/year

  const stepIcons = [
    <Car key="1" className="h-5 w-5" />,
    <Lightbulb key="2" className="h-5 w-5" />,
    <Utensils key="3" className="h-5 w-5" />,
    <Droplet key="4" className="h-5 w-5" />,
    <Trash2 key="5" className="h-5 w-5" />
  ];

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6">
      {/* Wizard Header (Only if not displaying results) */}
      {!results && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className={`text-2xl font-bold font-display ${highContrast ? 'text-white' : 'text-slate-800'}`}>
              Carbon Footprint Calculator
            </h2>
            <span className={`text-sm font-semibold ${highContrast ? 'text-white font-bold' : 'text-emerald-600'}`}>
              Step {step} of 5
            </span>
          </div>

          {/* Progress Indicators */}
          <div className="flex items-center gap-1.5 h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            {[1, 2, 3, 4, 5].map((i) => (
              <div 
                key={i} 
                className={`h-full flex-1 transition-all duration-300 ${
                  i <= step
                    ? highContrast ? 'bg-white' : 'bg-emerald-500'
                    : highContrast ? 'bg-zinc-800' : 'bg-slate-200'
                }`}
              />
            ))}
          </div>

          <div className="flex justify-between mt-3 text-xs font-semibold text-slate-400">
            <span className={step === 1 ? 'text-emerald-500 font-bold' : ''}>Transportation</span>
            <span className={step === 2 ? 'text-emerald-500 font-bold' : ''}>Electricity</span>
            <span className={step === 3 ? 'text-emerald-500 font-bold' : ''}>Diet</span>
            <span className={step === 4 ? 'text-emerald-500 font-bold' : ''}>Water</span>
            <span className={step === 5 ? 'text-emerald-500 font-bold' : ''}>Waste</span>
          </div>
        </div>
      )}

      {/* Results View */}
      {results ? (
        <div className="space-y-8 animate-fade-in">
          <div className={`glass-panel p-6 sm:p-8 rounded-3xl shadow-sm text-center relative overflow-hidden ${
            highContrast ? 'border-2 border-white bg-black' : 'border-slate-100'
          }`}>
            {/* Visual Leaf Pattern Background */}
            <div className="absolute top-0 right-0 w-24 h-24 opacity-5 pointer-events-none">
              <TreePine className="w-full h-full" />
            </div>

            <h2 className={`text-3xl font-extrabold font-display ${highContrast ? 'text-white' : 'text-slate-800'}`}>
              Calculation Complete!
            </h2>
            <p className={`text-sm mt-1 ${highContrast ? 'text-zinc-300' : 'text-slate-500'}`}>
              Here is your estimated annual carbon footprint.
            </p>

            <div className="my-8 flex flex-col items-center justify-center">
              <div className={`w-40 h-40 rounded-full flex flex-col items-center justify-center border-4 ${
                highContrast 
                  ? 'border-white bg-zinc-900 text-white' 
                  : results.total > 4.8
                    ? 'border-amber-400 bg-amber-50/50 text-amber-700'
                    : 'border-emerald-500 bg-emerald-50/50 text-emerald-700'
              }`}>
                <span className="text-4xl font-black font-display tracking-tight">{results.total}</span>
                <span className="text-[10px] font-extrabold tracking-wider uppercase mt-1">Tons CO₂e/yr</span>
              </div>

              <div className="mt-4 max-w-md">
                {results.total > 4.8 ? (
                  <p className={`text-sm ${highContrast ? 'text-zinc-300' : 'text-slate-600'}`}>
                    Your footprint is <strong className="text-amber-600 font-bold">higher</strong> than the global urban average (4.8 tons). Try some of our personalized tips below to reduce your emissions!
                  </p>
                ) : (
                  <p className={`text-sm ${highContrast ? 'text-zinc-300' : 'text-slate-600'}`}>
                    Great job! Your footprint is <strong className="text-emerald-600 font-bold">lower</strong> than the global average. Let's see how much closer to net-zero we can get!
                  </p>
                )}
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
              <div className={`p-4 rounded-2xl flex items-center gap-3 border ${
                highContrast ? 'border-white bg-black' : 'bg-emerald-50/40 border-emerald-100/50'
              }`}>
                <div className="p-2.5 rounded-xl bg-emerald-500 text-white">
                  <TreePine className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <span className={`text-[10px] uppercase tracking-wider font-bold ${highContrast ? 'text-white' : 'text-slate-400'}`}>
                    Offset Equivalent
                  </span>
                  <p className={`text-sm font-extrabold ${highContrast ? 'text-white' : 'text-slate-800'}`}>
                    Requires {treesOffset} mature trees
                  </p>
                  <p className={`text-[11px] ${highContrast ? 'text-zinc-400' : 'text-slate-500'}`}>
                    growing for a year to absorb your output.
                  </p>
                </div>
              </div>

              <div className={`p-4 rounded-2xl flex items-center gap-3 border ${
                highContrast ? 'border-white bg-black' : 'bg-blue-50/40 border-blue-100/50'
              }`}>
                <div className="p-2.5 rounded-xl bg-blue-500 text-white">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <span className={`text-[10px] uppercase tracking-wider font-bold ${highContrast ? 'text-white' : 'text-slate-400'}`}>
                    Comparison Target
                  </span>
                  <p className={`text-sm font-extrabold ${highContrast ? 'text-white' : 'text-slate-800'}`}>
                    {results.total > 4.8 ? '+' : ''}{((results.total - 4.8) / 4.8 * 100).toFixed(0)}% from average
                  </p>
                  <p className={`text-[11px] ${highContrast ? 'text-zinc-400' : 'text-slate-500'}`}>
                    Average carbon footprint is 4.8 tons.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Recharts Bar Comparison Chart */}
          <div className={`glass-panel p-6 rounded-3xl border ${
            highContrast ? 'border-2 border-white bg-black' : 'border-slate-100'
          }`}>
            <h3 className={`text-lg font-bold font-display mb-4 ${highContrast ? 'text-white' : 'text-slate-800'}`}>
              Category Emissions Comparison (Tons CO₂/year)
            </h3>
            <div className="h-64 w-full text-xs">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={highContrast ? '#444' : '#e2e8f0'} />
                  <XAxis dataKey="name" stroke={highContrast ? '#fff' : '#64748b'} />
                  <YAxis stroke={highContrast ? '#fff' : '#64748b'} />
                  <Tooltip 
                    contentStyle={highContrast ? { background: '#000', border: '1px solid #fff', color: '#fff' } : undefined}
                  />
                  <Bar dataKey="YourEmissions" fill={highContrast ? '#00ffff' : '#10b981'} name="You" radius={[4, 4, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell 
                        key={`cell-you-${index}`} 
                        fill={highContrast ? '#ffffff' : entry.YourEmissions > entry.Average ? '#ef4444' : '#10b981'} 
                      />
                    ))}
                  </Bar>
                  <Bar dataKey="Average" fill={highContrast ? '#888' : '#cbd5e1'} name="Global Average" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center gap-6 mt-4 flex-wrap justify-center text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded ${highContrast ? 'bg-white' : 'bg-emerald-500'}`} />
                <span>Your footprint (within target)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-red-500" />
                <span>Your footprint (above average)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded ${highContrast ? 'bg-zinc-700' : 'bg-slate-300'}`} />
                <span>Global Average Target (4.8 Tons)</span>
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex items-center justify-between gap-4 flex-wrap sm:flex-nowrap">
            <button
              onClick={resetCalculator}
              className={`px-6 py-2.5 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                highContrast 
                  ? 'border-white text-white hover:bg-white hover:text-black' 
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              Reset Calculator
            </button>
            
            <button
              onClick={() => {
                // Calculator completion trigger is handled in AppShell
                resetCalculator();
              }}
              className={`flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-sm font-extrabold transition-colors cursor-pointer ${
                highContrast 
                  ? 'border-2 border-white text-white hover:bg-white hover:text-black' 
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md'
              }`}
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      ) : (
        /* Steps Content */
        <div className={`glass-panel p-6 sm:p-8 rounded-3xl shadow-sm border transition-all duration-300 ${
          highContrast ? 'border-2 border-white bg-black' : 'border-slate-100'
        }`}>
          {/* Step 1: Transportation */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <label className={`text-lg font-bold flex items-center gap-2 ${highContrast ? 'text-white' : 'text-slate-800'}`}>
                  <Car className="text-emerald-500" /> Mode of Transportation
                </label>
                <p className={`text-xs ${highContrast ? 'text-zinc-300' : 'text-slate-500'}`}>
                  Select the primary vehicle type you use for your commute.
                </p>
              </div>

              {/* Grid selectors */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { id: 'petrol', label: 'Petrol Car', desc: 'Standard internal combustion' },
                  { id: 'diesel', label: 'Diesel Car', desc: 'Higher emissions' },
                  { id: 'hybrid', label: 'Hybrid Car', desc: 'Partially electric' },
                  { id: 'electric', label: 'Electric Car', desc: 'Low grid footprint' },
                  { id: 'public', label: 'Public Transit', desc: 'Bus, Subway, Train' },
                  { id: 'walk-bike', label: 'Bicycle / Walk', desc: 'Zero emissions' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setInputs({ ...inputs, transportType: item.id as any })}
                    className={`p-4 rounded-2xl border text-left flex flex-col justify-between h-28 cursor-pointer transition-all ${
                      inputs.transportType === item.id
                        ? highContrast 
                          ? 'border-2 border-white bg-zinc-900 text-white' 
                          : 'border-emerald-500 bg-emerald-50/50 text-emerald-950 font-semibold ring-1 ring-emerald-500'
                        : highContrast
                          ? 'border-zinc-800 hover:border-white text-zinc-300'
                          : 'border-slate-200 hover:border-emerald-300 hover:bg-slate-50/50'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="font-semibold text-sm">{item.label}</span>
                      {inputs.transportType === item.id && (
                        <div className="bg-emerald-500 p-0.5 rounded-full text-white">
                          <Check className="h-3 w-3" />
                        </div>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400 mt-2 font-normal leading-normal">{item.desc}</span>
                  </button>
                ))}
              </div>

              {/* Slider for Distance */}
              <div className="space-y-4 pt-4">
                <div className="flex justify-between items-center text-sm font-semibold text-slate-700">
                  <span className={highContrast ? 'text-white' : ''}>Weekly Distance Traveled:</span>
                  <span className={`px-2.5 py-1 rounded-lg ${highContrast ? 'border border-white text-white' : 'bg-slate-100 text-slate-800'}`}>
                    {inputs.commuteDistance} km
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1000"
                  step="10"
                  value={inputs.commuteDistance}
                  onChange={(e) => setInputs({ ...inputs, commuteDistance: parseInt(e.target.value) })}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  aria-label="Weekly distance traveled"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>0 km (No Travel)</span>
                  <span>500 km</span>
                  <span>1000+ km (Long Commute)</span>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Electricity */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <label className={`text-lg font-bold flex items-center gap-2 ${highContrast ? 'text-white' : 'text-slate-800'}`}>
                  <Lightbulb className="text-amber-500" /> Electricity Usage
                </label>
                <p className={`text-xs ${highContrast ? 'text-zinc-300' : 'text-slate-500'}`}>
                  Enter your monthly household electricity consumption and renewable source ratio.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm font-semibold text-slate-700">
                  <span className={highContrast ? 'text-white' : ''}>Monthly Consumption:</span>
                  <span className={`px-2.5 py-1 rounded-lg ${highContrast ? 'border border-white text-white' : 'bg-slate-100 text-slate-800'}`}>
                    {inputs.electricityBill} kWh
                  </span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="2000"
                  step="50"
                  value={inputs.electricityBill}
                  onChange={(e) => setInputs({ ...inputs, electricityBill: parseInt(e.target.value) })}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  aria-label="Monthly electricity consumption"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>50 kWh (Eco apartment)</span>
                  <span>1000 kWh</span>
                  <span>2000+ kWh (Large house)</span>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <div className="flex justify-between items-center text-sm font-semibold text-slate-700">
                  <span className={highContrast ? 'text-white' : ''}>Renewable / Solar Energy Share:</span>
                  <span className={`px-2.5 py-1 rounded-lg ${highContrast ? 'border border-white text-white' : 'bg-emerald-50 text-emerald-700 font-bold'}`}>
                    {inputs.cleanEnergyRatio}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1000" // map to percentage below (0-100)
                  value={inputs.cleanEnergyRatio * 10}
                  onChange={(e) => setInputs({ ...inputs, cleanEnergyRatio: Math.round(parseInt(e.target.value) / 10) })}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  aria-label="Renewable energy share percentage"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>0% (Standard Grid)</span>
                  <span>50%</span>
                  <span>100% (100% Green / Solar panels)</span>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Diet */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <label className={`text-lg font-bold flex items-center gap-2 ${highContrast ? 'text-white' : 'text-slate-800'}`}>
                  <Utensils className="text-emerald-500" /> Dietary Habits
                </label>
                <p className={`text-xs ${highContrast ? 'text-zinc-300' : 'text-slate-500'}`}>
                  Food production is responsible for ~26% of global greenhouse emissions. Which best describes your diet?
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { id: 'vegan', label: 'Vegan / Plant-Based', co2: 'Low (1.3 tons CO₂e/yr)', desc: 'Zero animal product consumption. Minimizes deforestation and livestock methane emissions.' },
                  { id: 'vegetarian', label: 'Vegetarian', co2: 'Moderate-Low (1.7 tons CO₂e/yr)', desc: 'No meat, but consumes dairy and eggs. Substantial ecological savings.' },
                  { id: 'balanced', label: 'Balanced / Poultry Mix', co2: 'Average (2.5 tons CO₂e/yr)', desc: 'Consumes fish, chicken, and moderate red meat. Global benchmark standard.' },
                  { id: 'meat-heavy', label: 'Meat-Heavy (Beef & Pork)', co2: 'High (3.3 tons CO₂e/yr)', desc: 'High frequency of red meat (beef/lamb/pork) which require intensive feed and land.' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setInputs({ ...inputs, dietType: item.id as any })}
                    className={`p-4 rounded-2xl border text-left flex flex-col justify-between cursor-pointer transition-all ${
                      inputs.dietType === item.id
                        ? highContrast
                          ? 'border-2 border-white bg-zinc-900 text-white font-bold'
                          : 'border-emerald-500 bg-emerald-50/50 text-emerald-950 font-semibold ring-1 ring-emerald-500'
                        : highContrast
                          ? 'border-zinc-800 text-zinc-300 hover:border-white'
                          : 'border-slate-200 hover:border-emerald-300 hover:bg-slate-50/50'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-1">
                      <span className="font-semibold text-sm">{item.label}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
                        inputs.dietType === item.id
                          ? highContrast ? 'border border-white' : 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-100 text-slate-500'
                      }`}>{item.co2}</span>
                    </div>
                    <span className="text-[11px] text-slate-400 mt-2 font-normal leading-normal">{item.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Water */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <label className={`text-lg font-bold flex items-center gap-2 ${highContrast ? 'text-white' : 'text-slate-800'}`}>
                  <Droplet className="text-blue-500" /> Daily Water Usage
                </label>
                <p className={`text-xs ${highContrast ? 'text-zinc-300' : 'text-slate-500'}`}>
                  Pumping, heating, and filtering water produces carbon emissions. Select your average daily shower duration.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center text-sm font-semibold text-slate-700">
                  <span className={highContrast ? 'text-white' : ''}>Average Daily Shower Duration:</span>
                  <span className={`px-2.5 py-1 rounded-lg ${highContrast ? 'border border-white text-white' : 'bg-slate-100 text-slate-800'}`}>
                    {inputs.waterShowerTime} minutes
                  </span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="30"
                  step="1"
                  value={inputs.waterShowerTime}
                  onChange={(e) => setInputs({ ...inputs, waterShowerTime: parseInt(e.target.value) })}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  aria-label="Daily shower duration in minutes"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>2 minutes (Navy shower)</span>
                  <span>15 minutes</span>
                  <span>30 minutes (High consumption)</span>
                </div>

                <div className={`p-4 rounded-xl border flex items-start gap-3 mt-4 ${
                  highContrast ? 'border-white bg-black' : 'bg-blue-50/50 border-blue-100/50'
                }`}>
                  <HelpCircle className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                  <div className="text-xs leading-normal">
                    <p className={`font-semibold ${highContrast ? 'text-white' : 'text-blue-900'}`}>Eco Tip:</p>
                    <p className={highContrast ? 'text-zinc-300' : 'text-blue-700'}>
                      Reducing your shower time from 10 minutes to 5 minutes saves up to 40 liters of heated water per day, cutting your water carbon emissions by ~50%!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Waste */}
          {step === 5 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <label className={`text-lg font-bold flex items-center gap-2 ${highContrast ? 'text-white' : 'text-slate-800'}`}>
                  <Trash2 className="text-red-500" /> Waste & Recycling
                </label>
                <p className={`text-xs ${highContrast ? 'text-zinc-300' : 'text-slate-500'}`}>
                  Enter how many bags of garbage your household produces and your recycling habits.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm font-semibold text-slate-700">
                  <span className={highContrast ? 'text-white' : ''}>Weekly Garbage Bags (Standard size):</span>
                  <span className={`px-2.5 py-1 rounded-lg ${highContrast ? 'border border-white text-white' : 'bg-slate-100 text-slate-800'}`}>
                    {inputs.wasteBags} bags
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="15"
                  step="1"
                  value={inputs.wasteBags}
                  onChange={(e) => setInputs({ ...inputs, wasteBags: parseInt(e.target.value) })}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  aria-label="Weekly garbage bags"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>0 bags (Zero-Waste lifestyle)</span>
                  <span>7 bags</span>
                  <span>15 bags (High landfill waste)</span>
                </div>
              </div>

              <div className="space-y-3 pt-4">
                <label className={`text-sm font-semibold ${highContrast ? 'text-white' : 'text-slate-700'}`}>
                  Recycling & Composting level:
                </label>
                <div className="flex gap-2">
                  {[
                    { id: 'none', label: 'None', desc: 'No recycling' },
                    { id: 'partial', label: 'Partial', desc: 'Recycle cans/paper' },
                    { id: 'full', label: 'Full / Compost', desc: 'Compost + Recycle all' }
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setInputs({ ...inputs, recycleHabits: item.id as any })}
                      className={`flex-1 py-3 px-2 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                        inputs.recycleHabits === item.id
                          ? highContrast
                            ? 'border-2 border-white bg-zinc-950 text-white font-bold'
                            : 'border-emerald-500 bg-emerald-50 text-emerald-800'
                          : highContrast
                            ? 'border-zinc-800 text-zinc-400 hover:border-white'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <div className="font-bold">{item.label}</div>
                      <div className="text-[9px] text-slate-400 mt-0.5">{item.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-100">
            <button
              onClick={prevStep}
              disabled={step === 1}
              className={`flex items-center gap-1 px-4 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                highContrast 
                  ? 'text-white border border-white hover:bg-white hover:text-black disabled:opacity-30' 
                  : 'text-slate-600 border border-slate-200 hover:bg-slate-50 disabled:opacity-40'
              }`}
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>

            <button
              onClick={nextStep}
              className={`flex items-center gap-1 px-5 py-2.5 text-sm font-extrabold rounded-lg transition-colors cursor-pointer ${
                highContrast 
                  ? 'border border-white text-white hover:bg-white hover:text-black' 
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
              }`}
            >
              {step === 5 ? 'Calculate Footprint' : 'Continue'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
