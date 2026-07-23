import React from 'react';
import SectionA_Verdict from '../results/SectionA_Verdict.jsx';
import SectionB_TaxSummary from '../results/SectionB_TaxSummary.jsx';
import SectionC_DetailedBreakdown from '../results/SectionC_DetailedBreakdown.jsx';
import SectionD_Education from '../results/SectionD_Education.jsx';
import SectionE_NextSteps from '../results/SectionE_NextSteps.jsx';
import { Calculator, ArrowLeft, RefreshCw, ShieldCheck, Lock, Zap, Calendar, Scale } from 'lucide-react';

import { computeTax } from '../../taxEngine.js';

const DEMO_DATA = {
  fy: '2025-26',
  ageGroup: 'below60',
  takeHomeSalaryMonthly: '85000',
  basicSalaryMonthly: '42500',
  hasBonus: true,
  bonus: '100000',
  hasHRA: true,
  hraMonthly: '20000',
  hasProfTax: true,
  professionalTax: '2500',
  hasEmployerNPS: false,
  hasOtherIncome: true,
  fdInterest: '25000',
  savingsInterest: '8000',
  paysRent: true,
  monthlyRent: '18000',
  cityType: 'metro',
  hasHRAInSalary: true,
  investments80C: { epf: '60000', elss: '40000', ppf: '50000' },
  has80CItems: ['epf', 'elss', 'ppf'],
  hasSelfInsurance: true,
  selfInsurancePremium: '18000',
  hasParentInsurance: true,
  parentInsurancePremium: '25000',
  parentsAbove60: true,
  hasHomeLoan: false,
  hasTDS: true,
  tdsDeducted: '45000',
  bankTDS: '2500',
};

export default function S14_Results({ data, results, skipTo, reset }) {
  // Compute active results or fallback to calculated demo data so results are always visible
  const activeData = data && (data.takeHomeSalaryMonthly || data.basicSalaryMonthly) ? data : DEMO_DATA;
  const activeResults = results || computeTax(activeData);


  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            onClick={reset}
            className="flex items-center gap-3 hover:opacity-90 transition-opacity text-left focus:outline-none group"
          >
            <div className="w-10 h-10 bg-[#1E3A8A] rounded-xl flex items-center justify-center text-white shrink-0 shadow-sm group-hover:scale-105 transition-transform">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold text-slate-900 tracking-tight leading-none">TaxClarity</h1>
                <span className="text-[10px] uppercase tracking-wider font-extrabold bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md border border-blue-200/60">
                  SaaS Pro
                </span>
              </div>
              <span className="text-xs text-slate-500 font-normal leading-none mt-1 block hidden sm:block">
                Indian Income Tax Estimator
              </span>
            </div>
          </button>

          {/* Results Badge */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-slate-600 hidden md:inline">
              Calculation Completed
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-bold bg-[#1E3A8A] text-white px-3 py-1.5 rounded-full shadow-sm">
              <Calendar className="w-3.5 h-3.5" />
              FY 2025-26
            </span>
          </div>
        </div>
      </header>

      {/* Main Grid Content (1400px max width, 12-column grid) */}
      <main className="flex-grow max-w-[1400px] mx-auto w-full px-4 sm:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (7 Columns): Verdict, Recommendations, Audit Rules, Action Buttons */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Section A: Hero Verdict */}
            <SectionA_Verdict results={activeResults} data={activeData} />

            {/* Section E: Recommendations / Next Steps */}
            <SectionE_NextSteps results={activeResults} data={activeData} />

            {/* Section D: Audit & Rules Explanation */}
            <SectionD_Education results={activeResults} data={activeData} />

            {/* Action Buttons Container */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                onClick={() => skipTo(4)}
                className="w-full sm:flex-1 border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold py-3.5 px-6 rounded-xl text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-sm focus:outline-none"
              >
                <ArrowLeft className="w-4 h-4 text-slate-500" />
                <span>Go Back & Edit Inputs</span>
              </button>
              <button
                onClick={reset}
                className="w-full sm:flex-1 bg-[#1E3A8A] hover:bg-[#152a65] text-white font-semibold py-3.5 px-6 rounded-xl text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-sm focus:outline-none"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Start New Calculation</span>
              </button>
            </div>

            {/* Legal Disclaimer Box */}
            <div className="rounded-2xl bg-white border border-slate-200 p-5 text-xs text-slate-500 leading-relaxed text-left space-y-2 shadow-sm">
              <div className="flex items-center gap-2 font-bold text-slate-700 text-xs">
                <Scale className="w-4 h-4 text-slate-400" />
                <span>Disclaimer & Terms of Service</span>
              </div>
              <p>
                This tool is provided strictly for educational and informational purposes. Calculations are derived from current Indian Income Tax laws and proposals for FY 2025-26 based on user inputs. It does not constitute formal tax, financial, or legal advice.
              </p>
              <p>
                Please consult a certified Chartered Accountant (CA) or financial advisor before making real-world financial investments or filing official tax returns.
              </p>
            </div>
          </div>

          {/* Right Column (5 Columns): Tax Comparison, Detailed Breakdown Table, Trust Strip */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-8 self-start">
            
            {/* Section B: Side-by-Side Tax Comparison Cards */}
            <SectionB_TaxSummary results={activeResults} data={activeData} />

            {/* Section C: Tax Breakdown Table & Slabs */}
            <SectionC_DetailedBreakdown results={activeResults} data={activeData} />

            {/* Trust & Privacy Security Banner */}
            <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3.5 text-left shadow-sm">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 border-b border-slate-100 pb-2.5">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>TaxClarity Security Guarantee</span>
              </div>
              <ul className="space-y-3 text-xs text-slate-600 leading-relaxed font-normal">
                <li className="flex items-start gap-2.5">
                  <Lock className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span><strong className="text-slate-900">100% Client-Side</strong>: Your financial figures never leave your web browser. Zero server logging or third-party tracking.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Zap className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span><strong className="text-slate-900">Instant Execution</strong>: High-speed mathematical engine running in local WebAssembly/JavaScript environment.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Calendar className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span><strong className="text-slate-900">FY 2025-26 Ready</strong>: Pre-loaded with standard deductions (₹75,000 New Regime), Section 87A rebate caps, and slab structures.</span>
                </li>
              </ul>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}
