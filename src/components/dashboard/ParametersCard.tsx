'use client';

import React, { useState } from 'react';
import { 
  CheckCircle, 
  AlertTriangle, 
  XCircle, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  Eye, 
  CheckSquare, 
  RefreshCw, 
  Play, 
  Lock
} from 'lucide-react';
import { ParameterAudit } from '@/types';

interface ParametersCardProps {
  parameterName: string;
  auditData: ParameterAudit;
  onRunTest: () => void;
  isTestingRunning: boolean;
  highContrast: boolean;
}

export default function ParametersCard({ 
  parameterName, 
  auditData, 
  onRunTest, 
  isTestingRunning,
  highContrast
}: ParametersCardProps) {
  const [showDetails, setShowDetails] = useState(true);

  const getStatusIcon = (status: 'passed' | 'warning' | 'failed') => {
    switch (status) {
      case 'passed':
        return <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0" aria-label="Passed" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0" aria-label="Warning" />;
      case 'failed':
        return <XCircle className="h-5 w-5 text-red-500 shrink-0" aria-label="Failed" />;
    }
  };

  const getScoreColor = (score: number) => {
    if (highContrast) return 'text-white border-white';
    if (score >= 95) return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    if (score >= 80) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const getIcon = () => {
    switch (parameterName.toLowerCase()) {
      case 'code quality':
        return <Sparkles className="h-6 w-6 text-emerald-500" />;
      case 'security':
        return <ShieldCheck className="h-6 w-6 text-cyan-500" />;
      case 'efficiency':
        return <Zap className="h-6 w-6 text-amber-500" />;
      case 'accessibility':
        return <Eye className="h-6 w-6 text-sky-500" />;
      case 'testing':
        return <CheckSquare className="h-6 w-6 text-indigo-500" />;
      default:
        return null;
    }
  };

  return (
    <div className={`glass-panel rounded-2xl p-6 shadow-sm border transition-all duration-300 ${
      highContrast ? 'border-2 border-white bg-black' : 'border-slate-100 hover:shadow-md'
    }`}>
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-xl ${highContrast ? 'border border-white' : 'bg-slate-50'}`}>
            {getIcon()}
          </div>
          <div>
            <h3 className={`text-xl font-bold font-display ${highContrast ? 'text-white' : 'text-slate-800'}`}>
              {parameterName}
            </h3>
            <p className={`text-sm ${highContrast ? 'text-zinc-300' : 'text-slate-500'} mt-0.5`}>
              {auditData.description}
            </p>
          </div>
        </div>

        {/* Score indicator */}
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm font-semibold ${getScoreColor(auditData.score)}`}>
          <span>Score:</span>
          <span className="text-base font-extrabold">{auditData.score}/100</span>
        </div>
      </div>

      {/* Main expanded panel */}
      {showDetails && (
        <div className="space-y-4">
          <div className={`h-[1px] ${highContrast ? 'bg-white' : 'bg-slate-100'} w-full`} />

          {/* Test Runner specific for Testing section */}
          {parameterName.toLowerCase() === 'testing' && (
            <div className={`p-4 rounded-xl flex items-center justify-between flex-wrap gap-4 ${
              highContrast ? 'border border-white' : 'bg-indigo-50/50 border border-indigo-100/50'
            }`}>
              <div className="space-y-1">
                <span className={`text-xs font-bold uppercase tracking-wider ${highContrast ? 'text-white' : 'text-indigo-600'}`}>
                  Validation Runner
                </span>
                <p className={`text-xs ${highContrast ? 'text-zinc-300' : 'text-slate-600'}`}>
                  Trigger the real-time checklist scanner to run structural and math diagnostics.
                </p>
              </div>
              <button
                onClick={onRunTest}
                disabled={isTestingRunning}
                className={`flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-all ${
                  highContrast
                    ? 'border border-white text-white hover:bg-white hover:text-black'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm shadow-indigo-100'
                } disabled:opacity-50`}
              >
                {isTestingRunning ? (
                  <>
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                    Running Audit Suite...
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current" />
                    Execute Diagnostic Scan
                  </>
                )}
              </button>
            </div>
          )}

          {/* Metrics List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {auditData.metrics.map((metric, idx) => (
              <div 
                key={idx} 
                className={`p-3.5 rounded-xl border flex items-start gap-3 transition-colors ${
                  highContrast 
                    ? 'border-white bg-black' 
                    : 'bg-slate-50/30 border-slate-100 hover:bg-slate-50/70'
                }`}
              >
                {getStatusIcon(metric.status)}
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-semibold ${highContrast ? 'text-white' : 'text-slate-700'}`}>
                      {metric.name}
                    </span>
                    <span className={`text-xs px-1.5 py-0.5 rounded-md font-mono ${
                      highContrast
                        ? 'border border-white text-white'
                        : metric.score >= 95 
                          ? 'bg-emerald-100 text-emerald-800' 
                          : metric.score >= 80 
                            ? 'bg-amber-100 text-amber-800' 
                            : 'bg-red-100 text-red-800'
                    }`}>
                      {metric.score}%
                    </span>
                  </div>
                  <p className={`text-xs leading-relaxed ${highContrast ? 'text-zinc-300' : 'text-slate-500'}`}>
                    {metric.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
