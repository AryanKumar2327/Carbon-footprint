'use client';

import React, { useState } from 'react';
import { 
  Leaf, 
  Menu, 
  X, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  Eye, 
  CheckSquare, 
  ChevronDown, 
  User, 
  LogOut,
  Moon,
  Sun
} from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  highContrast: boolean;
  setHighContrast: (val: boolean) => void;
  auditScores: {
    codeQuality: number;
    security: number;
    efficiency: number;
    testing: number;
    accessibility: number;
  };
  isLoggedIn: boolean;
  username: string;
  onLogout: () => void;
  onLoginClick: () => void;
}

export default function Navbar({
  currentTab,
  setCurrentTab,
  highContrast,
  setHighContrast,
  auditScores,
  isLoggedIn,
  username,
  onLogout,
  onLoginClick
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navigationItems = [
    { id: 'home', label: 'Home' },
    { id: 'calculator', label: 'Calculator' },
    { id: 'dashboard', label: 'My Impact' },
    { id: 'goals', label: 'Challenges' },
    { id: 'education', label: 'Learn' }
  ];

  const parameterItems = [
    { id: 'codeQuality', label: 'Code Quality', score: auditScores.codeQuality, icon: <Sparkles className="h-4 w-4 text-emerald-500" /> },
    { id: 'security', label: 'Security', score: auditScores.security, icon: <ShieldCheck className="h-4 w-4 text-cyan-500" /> },
    { id: 'efficiency', label: 'Efficiency', score: auditScores.efficiency, icon: <Zap className="h-4 w-4 text-amber-500" /> },
    { id: 'testing', label: 'Testing', score: auditScores.testing, icon: <CheckSquare className="h-4 w-4 text-indigo-500" /> },
    { id: 'accessibility', label: 'Accessibility', score: auditScores.accessibility, icon: <Eye className="h-4 w-4 text-sky-500" /> },
  ];

  const getScoreBadgeClass = (score: number) => {
    if (highContrast) return 'border border-white text-white';
    if (score >= 95) return 'bg-emerald-100 text-emerald-800';
    if (score >= 85) return 'bg-amber-100 text-amber-800';
    return 'bg-red-100 text-red-800';
  };

  const handleParamClick = (paramId: string) => {
    setCurrentTab('parameters');
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    setTimeout(() => {
      const element = document.getElementById(`param-card-${paramId}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        element.classList.add('ring-2', 'ring-emerald-500');
        setTimeout(() => element.classList.remove('ring-2', 'ring-emerald-500'), 2000);
      }
    }, 100);
  };

  return (
    <header className={`sticky top-0 z-50 transition-colors ${
      highContrast ? 'bg-black border-b-2 border-white' : 'bg-white/80 border-b border-slate-100 backdrop-blur-md'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button 
            onClick={() => setCurrentTab('home')}
            className="flex items-center gap-2 group cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-lg p-1"
          >
            <div className={`p-1.5 rounded-xl ${highContrast ? 'border border-white' : 'bg-emerald-50 group-hover:bg-emerald-100'} transition-all`}>
              <Leaf className={`h-6 w-6 text-emerald-500`} />
            </div>
            <span className={`text-xl font-extrabold tracking-tight font-display ${
              highContrast ? 'text-white' : 'text-slate-800'
            }`}>
              EcoSphere
            </span>
          </button>

          {/* Core Desktop Navigation */}
          <nav className="desktop-nav" aria-label="Main Navigation">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`nav-link ${
                  currentTab === item.id
                    ? highContrast
                      ? 'border border-white text-white font-bold'
                      : 'nav-link-active'
                    : highContrast
                      ? 'text-zinc-300 hover:text-white'
                      : 'nav-link-inactive'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Audit Parameters Section */}
          <div className="hidden md:flex items-center gap-2 relative">
            <button
              onClick={() => setActiveDropdown(activeDropdown === 'audit' ? null : 'audit')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                currentTab === 'parameters'
                  ? highContrast ? 'border border-white text-white' : 'bg-emerald-50 text-emerald-700 font-semibold'
                  : highContrast ? 'text-zinc-300 hover:text-white' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
              aria-expanded={activeDropdown === 'audit'}
              aria-haspopup="true"
            >
              <span>Audit Parameters</span>
              <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${
                activeDropdown === 'audit' ? 'transform rotate-180' : ''
              }`} />
            </button>

            {/* Parameters Dropdown menu */}
            {activeDropdown === 'audit' && (
              <div 
                className={`absolute right-0 mt-38 w-64 rounded-xl shadow-lg border p-2 py-3 z-50 transition-all ${
                  highContrast ? 'bg-black border-2 border-white' : 'bg-white border-slate-100'
                }`}
                role="menu"
              >
                <div className={`px-3 py-1 mb-2 text-xs font-bold uppercase tracking-wider ${
                  highContrast ? 'text-white' : 'text-slate-400'
                }`}>
                  Platform Health Audit
                </div>
                <div className="space-y-1">
                  {parameterItems.map((param) => (
                    <button
                      key={param.id}
                      onClick={() => handleParamClick(param.id)}
                      className={`w-full text-left flex items-center justify-between p-2 rounded-lg text-sm transition-colors cursor-pointer ${
                        highContrast 
                          ? 'hover:bg-zinc-800 text-white' 
                          : 'hover:bg-slate-50 text-slate-700'
                      }`}
                      role="menuitem"
                    >
                      <div className="flex items-center gap-2">
                        {param.icon}
                        <span className="font-medium">{param.label}</span>
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-bold font-mono ${getScoreBadgeClass(param.score)}`}>
                        {param.score}%
                      </span>
                    </button>
                  ))}
                </div>
                <div className={`h-[1px] ${highContrast ? 'bg-white' : 'bg-slate-100'} my-2`} />
                <button
                  onClick={() => {
                    setCurrentTab('parameters');
                    setActiveDropdown(null);
                  }}
                  className={`w-full text-center py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    highContrast 
                      ? 'border border-white text-white hover:bg-white hover:text-black' 
                      : 'bg-emerald-500 text-white hover:bg-emerald-600'
                  }`}
                >
                  View Performance Audit Page
                </button>
              </div>
            )}
          </div>

          {/* Accessibility & Auth Section */}
          <div className="hidden lg:flex items-center gap-3">
            {/* High Contrast Mode Toggle */}
            <button
              onClick={() => setHighContrast(!highContrast)}
              className={`p-2 rounded-lg border transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                highContrast 
                  ? 'border-white text-white bg-black hover:bg-zinc-800' 
                  : 'border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
              title="Toggle High Contrast Mode (Accessibility)"
              aria-label="Toggle High Contrast Mode"
            >
              {highContrast ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            {/* Authentication Action */}
            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-semibold ${
                  highContrast ? 'border-white text-white' : 'bg-emerald-50 border-emerald-100 text-emerald-700'
                }`}>
                  <User className="h-4 w-4 text-emerald-500" />
                  <span className="max-w-[80px] truncate">{username}</span>
                </div>
                <button
                  onClick={onLogout}
                  className={`p-2 rounded-lg border transition-all cursor-pointer ${
                    highContrast 
                      ? 'border-white text-white hover:bg-white hover:text-black' 
                      : 'border-slate-200 text-slate-500 hover:bg-red-50 hover:text-red-600 hover:border-red-100'
                  }`}
                  title="Logout"
                  aria-label="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onLoginClick}
                className={`flex items-center gap-1.5 px-4 py-2 text-sm font-bold rounded-lg transition-all cursor-pointer ${
                  highContrast
                    ? 'border border-white text-white hover:bg-white hover:text-black'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-100'
                }`}
              >
                <User className="h-4 w-4" />
                Sign In
              </button>
            )}
          </div>

          {/* Mobile Menu Action button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setHighContrast(!highContrast)}
              className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                highContrast ? 'border-white text-white' : 'border-slate-200 text-slate-500'
              }`}
              aria-label="Toggle High Contrast"
            >
              {highContrast ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-1.5 rounded-lg border transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                highContrast ? 'border-white text-white' : 'border-slate-200 text-slate-700'
              }`}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Open Panel */}
      {mobileMenuOpen && (
        <div className={`lg:hidden px-4 pt-2 pb-4 space-y-2 border-t mt-1 ${
          highContrast ? 'bg-black border-white text-white' : 'bg-slate-50 border-slate-100'
        }`}>
          {/* Main Pages Navigation */}
          <div className="space-y-1">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-base font-semibold ${
                  currentTab === item.id
                    ? highContrast ? 'border border-white bg-zinc-800' : 'bg-emerald-100 text-emerald-900'
                    : highContrast ? 'text-zinc-300 hover:bg-zinc-900' : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className={`h-[1px] ${highContrast ? 'bg-white' : 'bg-slate-200'} my-2`} />

          {/* Audit parameters for Mobile */}
          <div>
            <div className={`px-3 py-1 mb-1 text-xs font-extrabold uppercase tracking-wider ${
              highContrast ? 'text-white' : 'text-slate-400'
            }`}>
              Audit Metrics
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {parameterItems.map((param) => (
                <button
                  key={param.id}
                  onClick={() => handleParamClick(param.id)}
                  className={`flex items-center justify-between p-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                    highContrast 
                      ? 'border-white hover:bg-zinc-800' 
                      : 'bg-white border-slate-100 hover:bg-slate-100'
                  }`}
                >
                  <span className="truncate">{param.label}</span>
                  <span className="font-mono text-emerald-600 font-bold">{param.score}%</span>
                </button>
              ))}
            </div>
          </div>

          <div className={`h-[1px] ${highContrast ? 'bg-white' : 'bg-slate-200'} my-2`} />

          {/* User Sign In mobile */}
          {isLoggedIn ? (
            <div className="flex items-center justify-between px-3 py-2">
              <span className="text-sm font-semibold">{username}</span>
              <button
                onClick={() => {
                  onLogout();
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg border ${
                  highContrast ? 'border-white hover:bg-white hover:text-black' : 'border-slate-200 hover:bg-red-50 hover:text-red-600'
                }`}
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                onLoginClick();
                setMobileMenuOpen(false);
              }}
              className={`w-full py-2.5 text-center font-bold text-sm rounded-lg ${
                highContrast ? 'border border-white hover:bg-white hover:text-black' : 'bg-emerald-600 hover:bg-emerald-700 text-white'
              }`}
            >
              Sign In
            </button>
          )}
        </div>
      )}
    </header>
  );
}
