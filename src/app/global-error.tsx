'use client';

import React from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col justify-center items-center bg-slate-950 text-slate-100 antialiased p-6 font-sans">
        <div className="relative max-w-md w-full bg-slate-900/60 backdrop-blur-xl rounded-3xl p-8 border border-slate-800 shadow-2xl space-y-6 text-center overflow-hidden">
          {/* Subtle colored glow blobs */}
          <div className="absolute -top-12 -left-12 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl pointer-events-none" />
          <div className="absolute -bottom-12 -right-12 w-24 h-24 bg-rose-500/10 rounded-full blur-xl pointer-events-none" />

          {/* Icon */}
          <div className="flex justify-center">
            <div className="p-4 bg-rose-500/10 rounded-2xl border border-rose-500/20 text-rose-500 animate-pulse">
              <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>

          {/* Heading */}
          <div className="space-y-2">
            <h2 className="text-2xl font-black tracking-tight bg-gradient-to-r from-slate-100 to-slate-400 bg-clip-text text-transparent">
              Application Error
            </h2>
            <p className="text-sm text-slate-400">
              EcoSphere encountered an unexpected runtime exception.
            </p>
          </div>

          {/* Error Details */}
          <div className="space-y-1.5 text-left">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
              Diagnostics
            </span>
            <div className="bg-slate-950/80 border border-slate-800/80 rounded-xl p-4 font-mono text-[11px] text-rose-400 leading-relaxed overflow-auto max-h-36">
              <p className="font-semibold text-slate-300 mb-1">
                {error?.name || 'Error'}:
              </p>
              <p className="break-words">
                {error?.message || 'A critical rendering error occurred at the root level.'}
              </p>
              {error?.digest && (
                <p className="text-slate-600 mt-2">
                  Digest ID: {error.digest}
                </p>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => reset()}
              className="w-full py-3 px-4 rounded-xl text-xs font-extrabold bg-emerald-600 hover:bg-emerald-700 text-white transition-all cursor-pointer shadow-lg shadow-emerald-950/30 hover:scale-[1.02] active:scale-100"
            >
              Reload Application
            </button>
            <button
              onClick={() => window.location.reload()}
              className="w-full py-3 px-4 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all cursor-pointer hover:scale-[1.02] active:scale-100"
            >
              Refresh Browser
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
