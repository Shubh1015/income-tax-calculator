import React from 'react';
import { Calculator, ArrowRight, ShieldCheck, Zap, Sparkles, Clock, Lock, Scale, Receipt, BookOpen } from 'lucide-react';

export default function S01_Landing({ goNext, skipTo }) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      {/* Header */}
      <header className="w-full max-w-[1400px] mx-auto px-6 sm:px-10 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#1E3A8A] rounded-xl flex items-center justify-center text-white shrink-0 shadow-sm">
            <Calculator className="w-5 h-5" />
          </div>
          <span className="text-base font-bold text-slate-900 tracking-tight">TaxClarity</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => skipTo(14)}
            className="text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200/80 hover:bg-blue-100 px-3.5 py-1.5 rounded-full transition-all"
          >
            Preview Results Dashboard
          </button>
          <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3.5 py-1.5 rounded-full hidden sm:inline">
            FY 2025-26
          </span>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 w-full max-w-[1400px] mx-auto px-6 sm:px-10 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col text-left">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200/80 rounded-full px-3.5 py-1.5 w-fit mb-6">
              <Sparkles className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>Know. Compare. Save.</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1] tracking-tight mb-6">
              Find out{' '}
              <span className="text-[#2563EB]">
                which tax regime
              </span>{' '}
              saves you more money this year.
            </h1>
            
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-xl font-normal">
              Answer a few simple questions about your salary and expenses. We'll compare both tax regimes and show you which one saves you more money — with a clear rupee-by-rupee estimate.
            </p>
            
            {/* Trust Bullets */}
            <div className="flex flex-wrap gap-4 mb-10">
              <div className="flex items-center gap-2.5 bg-white px-4 py-2 rounded-2xl border border-slate-200 shadow-sm text-xs text-slate-600 font-medium">
                <Clock className="w-4 h-4 text-blue-600 shrink-0" />
                <div>
                  <span className="font-bold text-slate-900">2 min</span>
                  <span className="text-slate-400 ml-1">· Quick</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5 bg-white px-4 py-2 rounded-2xl border border-slate-200 shadow-sm text-xs text-slate-600 font-medium">
                <Lock className="w-4 h-4 text-emerald-600 shrink-0" />
                <div>
                  <span className="font-bold text-slate-900">100% Free</span>
                  <span className="text-slate-400 ml-1">· No sign-up</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5 bg-white px-4 py-2 rounded-2xl border border-slate-200 shadow-sm text-xs text-slate-600 font-medium">
                <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0" />
                <div>
                  <span className="font-bold text-slate-900">Private</span>
                  <span className="text-slate-400 ml-1">· No data stored</span>
                </div>
              </div>
            </div>
            
            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={goNext}
                className="bg-[#1E3A8A] hover:bg-[#152a65] text-white font-semibold py-4 px-8 rounded-2xl text-sm transition-all shadow-md flex items-center justify-center gap-2 focus:outline-none"
              >
                <span>Start Calculation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => skipTo(14)}
                className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold py-4 px-8 rounded-2xl text-sm transition-all shadow-sm flex items-center justify-center gap-2 focus:outline-none"
              >
                <span>View Results Dashboard</span>
              </button>
            </div>
            
            <p className="mt-4 text-xs text-slate-400 font-normal">
              Built for salaried individuals · FY 2025-26 Budget Rules
            </p>
          </div>

          {/* Right Column - Mock Result Card */}
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 bg-blue-100/50 rounded-3xl blur-3xl opacity-60 scale-95 translate-y-4" />
            
            <div className="relative bg-white rounded-3xl shadow-card border border-slate-200 p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Sample Tax Summary</h3>
                  <p className="text-lg font-extrabold text-slate-900 mt-0.5">FY 2025-26</p>
                </div>
                <div className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">
                  🎉 You Save ₹18,540
                </div>
              </div>
              
              {/* Winner Verdict */}
              <div className="rounded-2xl bg-gradient-to-br from-[#1E3A8A] to-[#1e293b] p-5 text-white shadow-hero">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold bg-blue-500/20 text-blue-200 px-2.5 py-1 rounded-full w-fit mb-2 border border-blue-400/30">
                  <Sparkles className="w-3.5 h-3.5 text-blue-300" />
                  <span>Recommended Regime</span>
                </div>
                <h4 className="text-xl font-bold">New Tax Regime</h4>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed font-normal">
                  Standard deduction of ₹75,000 applies automatically. You save more under this regime compared to the old regime.
                </p>
              </div>

              {/* Slabs breakdown visual */}
              <div className="space-y-3 pt-2">
                <div className="flex justify-between text-xs text-slate-600 font-medium">
                  <span>New Regime Tax</span>
                  <span className="font-bold text-slate-900">₹42,500</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-[#2563EB] h-full w-[45%]" />
                </div>
                
                <div className="flex justify-between text-xs text-slate-600 font-medium pt-1">
                  <span>Old Regime Tax</span>
                  <span className="font-bold text-slate-900">₹61,040</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-slate-400 h-full w-[65%]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="mt-20 lg:mt-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="saas-card-subtle">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3.5">
                <Scale className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 mb-1.5">Old vs New Compare</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-normal">
                Rupee-by-rupee comparison of old vs new regime slabs with all deductions applied.
              </p>
            </div>
            <div className="saas-card-subtle">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3.5">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 mb-1.5">Exact Savings Amount</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-normal">
                Find out exactly which option leaves more cash in your hand based on your declarations.
              </p>
            </div>
            <div className="saas-card-subtle">
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-3.5">
                <Receipt className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 mb-1.5">Refund or Tax Due</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-normal">
                Determine if you will get a refund from the IT department or if you have tax payable left.
              </p>
            </div>
            <div className="saas-card-subtle">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3.5">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 mb-1.5">No CA Jargon</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-normal">
                Explanations written in plain English, with helpful hints to guide you through salary details.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white/50 py-6 text-center">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-normal">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>100% Private & Secure · Computation stays local</span>
          </div>
          <div>
            <span>© {new Date().getFullYear()} TaxClarity. Salaried Tax Calculator FY 2025-26.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
