import React from 'react';
import { fmt } from '../../utils.js';
import { Sparkles, CheckCircle2, TrendingUp, ShieldCheck, ArrowRight } from 'lucide-react';

export default function SectionA_Verdict({ results, data }) {
  const { newRegime, oldRegime, recommended, savings } = results;

  const isNewWins = recommended === 'new';
  const winnerRegime = isNewWins ? newRegime : oldRegime;
  const winnerName = isNewWins ? 'New Tax Regime' : 'Old Tax Regime';
  const loserName = isNewWins ? 'Old Regime' : 'New Regime';
  const loserTax = isNewWins ? oldRegime.totalTax : newRegime.totalTax;

  const getVerdictSentence = () => {
    if (recommended === 'new' && newRegime.totalTax === 0) {
      return 'Your income falls under ₹12.75 Lakh. Under the new regime you pay zero tax this year. No investments needed, no paperwork required.';
    }
    
    if (savings < 5000) {
      const winner = isNewWins ? 'New Regime' : 'Old Regime';
      return `It's close — just ${fmt(savings)} difference. ${winner} edges out. But if your deductions change next year, revisit this calculation.`;
    }

    if (isNewWins) {
      const pt = oldRegime.professionalTaxDeduction || 0;
      const hra = oldRegime.hraExemption || 0;
      const c80 = oldRegime.deduction80C || 0;
      const d80 = oldRegime.deduction80D || 0;
      const nps = oldRegime.deductionPersonalNPS || 0;
      const npsEmp = oldRegime.employerNPSDeduction || 0;
      const loan = oldRegime.deductionHomeLoanInterest || 0;
      const tta = oldRegime.deduction80TTA_TTB || 0;
      const std = oldRegime.standardDeduction || 0;
      
      const totalOldDeductions = std + pt + hra + c80 + d80 + nps + npsEmp + loan + tta;

      return `Even with ${fmt(totalOldDeductions)} in deductions under the old regime, the new regime's lower slab rates still save you more. Under the new regime, you automatically get a ₹75,000 standard deduction without any lock-in of funds.`;
    }

    const reasons = [];
    if (oldRegime.hraExemption > 0) reasons.push('HRA tax exemption');
    if (oldRegime.deduction80C > 0) reasons.push('80C tax investments');
    if (oldRegime.deduction80D > 0) reasons.push('80D health insurance premium');
    if (oldRegime.deductionPersonalNPS > 0) reasons.push('NPS contribution');
    if (oldRegime.deductionHomeLoanInterest > 0) reasons.push('home loan interest deduction');

    let reasonText = 'Your declared tax deductions';
    if (reasons.length > 0) {
      if (reasons.length === 1) {
        reasonText = `Your ${reasons[0]} reduces`;
      } else if (reasons.length === 2) {
        reasonText = `Your ${reasons[0]} and ${reasons[1]} bring`;
      } else {
        const last = reasons.pop();
        reasonText = `Your ${reasons.join(', ')}, and ${last} bring`;
      }
    } else {
      reasonText = `${reasonText} bring`;
    }

    return `${reasonText} your taxable income down significantly. These deductions outweigh the new regime's lower rates in your case.`;
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1E3A8A] via-[#1e293b] to-[#0f172a] p-8 md:p-10 text-white shadow-hero card-enter border border-blue-900/40">
      {/* Decorative ambient backdrop light */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative z-10 space-y-6">
        {/* Top Badges & Status */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/20 px-3.5 py-1.5 text-xs font-semibold text-blue-200 border border-blue-400/30 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-blue-300 shrink-0" />
            <span>Recommended Regime: {winnerName}</span>
          </div>

          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>FY 2025-26 Budget Rules Applied</span>
          </div>
        </div>

        {/* Hero Amount & Savings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end pt-2">
          <div className="md:col-span-7 space-y-2">
            <div className="text-xs uppercase tracking-wider font-semibold text-blue-200/80">
              Tax Payable ({winnerName})
            </div>
            {winnerRegime.totalTax === 0 ? (
              <div>
                <div className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
                  ₹0
                </div>
                <div className="text-sm text-emerald-300 font-medium mt-1 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Zero tax liability under FY 2025-26 rules
                </div>
              </div>
            ) : (
              <div>
                <div className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
                  {fmt(winnerRegime.totalTax)}
                </div>
                {savings > 0 && (
                  <div className="text-sm text-emerald-300 font-medium mt-1.5 flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                    <span>You save <strong className="text-white font-bold">{fmt(savings)}</strong> compared to {loserName} ({fmt(loserTax)})</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Quick Metrics Badge */}
          <div className="md:col-span-5 flex flex-col justify-end">
            <div className="rounded-2xl bg-white/10 p-4 border border-white/10 backdrop-blur-md space-y-2">
              <div className="flex justify-between items-center text-xs text-slate-300">
                <span>Gross Income</span>
                <span className="font-semibold text-white">{fmt(winnerRegime.grossSalary)}</span>
              </div>
              <div className="flex justify-between items-center text-xs text-slate-300">
                <span>Total Deductions</span>
                <span className="font-semibold text-emerald-300">− {fmt(winnerRegime.totalDeductions)}</span>
              </div>
              <div className="pt-1.5 border-t border-white/10 flex justify-between items-center text-xs font-semibold text-white">
                <span>Net Taxable Income</span>
                <span className="text-sm font-bold text-blue-200">{fmt(winnerRegime.taxableIncome)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Verdict Explanation Banner */}
        <div className="rounded-2xl bg-slate-900/60 p-4 md:p-5 border border-white/10 text-xs md:text-sm text-slate-200 leading-relaxed font-normal backdrop-blur-md">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-blue-500/20 text-blue-300 shrink-0 mt-0.5">
              <ArrowRight className="w-4 h-4" />
            </div>
            <div>
              <span className="font-semibold text-white block mb-0.5">Why {winnerName} is optimal for you:</span>
              {getVerdictSentence()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
