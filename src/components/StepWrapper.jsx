import React from 'react';
import ProgressBar from './ProgressBar.jsx';
import TaxPreviewPanel from './TaxPreviewPanel.jsx';
import { Calculator, ArrowLeft, ShieldCheck } from 'lucide-react';

export default function StepWrapper({
  children,
  goBack,
  reset,
  showProgress,
  progressStep,
  TOTAL_PROGRESS,
  step,
  data,
  stepName,
}) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      {/* 1. Sticky Nav Header */}
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-3 flex items-center gap-4">
          {/* Logo */}
          <button
            onClick={reset}
            className="flex items-center gap-3 hover:opacity-90 transition-opacity text-left focus:outline-none group"
          >
            <div className="w-9 h-9 bg-[#1E3A8A] rounded-xl flex items-center justify-center text-white shrink-0 shadow-sm group-hover:scale-105 transition-transform">
              <Calculator className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-bold text-slate-900 tracking-tight leading-none">TaxClarity</h1>
                <span className="text-[9px] uppercase tracking-wider font-extrabold bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md border border-blue-200/60">
                  FY 2025-26
                </span>
              </div>
              <span className="text-xs text-slate-500 font-normal leading-none mt-0.5 block hidden sm:block">
                Indian Tax Calculator
              </span>
            </div>
          </button>

          {/* Back button pill */}
          {step > 1 && (
            <button
              onClick={goBack}
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-full px-3.5 py-1.5 transition-colors shrink-0 focus:outline-none"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-slate-500" />
              <span>Back</span>
            </button>
          )}

          {/* Progress bar */}
          {showProgress && (
            <div className="flex-1 min-w-0 ml-2">
              <ProgressBar current={progressStep} total={TOTAL_PROGRESS} stepName={stepName} />
            </div>
          )}

          {/* Trust badge */}
          <div className="hidden md:flex items-center gap-2 shrink-0 ml-auto text-right">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <div>
              <div className="text-[11px] font-bold text-slate-700 leading-none">100% Private</div>
              <div className="text-[10px] text-slate-400 leading-none mt-0.5">Calculations stay in your browser</div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Content Area */}
      <main className="flex-1 max-w-[1400px] mx-auto w-full px-4 sm:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Form Column */}
          <div className="lg:col-span-7">
            <div className="saas-card card-enter">
              {children}
            </div>
          </div>

          {/* Sticky Preview Panel Column */}
          {data && (
            <div className="hidden lg:block lg:col-span-5">
              <div className="sticky top-24">
                <TaxPreviewPanel data={data} />
              </div>
            </div>
          )}
        </div>
      </main>

      {/* 3. Footer */}
      <footer className="max-w-[1400px] mx-auto w-full px-4 sm:px-8 pb-6">
        <p className="text-xs text-center text-slate-400 font-normal">
          Salaried individuals · FY 2025-26 Budget Proposals · 100% Client-Side Computation
        </p>
      </footer>
    </div>
  );
}
