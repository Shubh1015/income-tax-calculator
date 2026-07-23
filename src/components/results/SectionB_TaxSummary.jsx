import React from 'react';
import { fmt, toNum } from '../../utils.js';
import { Trophy, Wallet, AlertCircle, CheckCircle2, ArrowUpRight } from 'lucide-react';

export default function SectionB_TaxSummary({ results, data }) {
  const { newRegime, oldRegime, recommended } = results;

  const tds = toNum(data.tdsDeducted) + toNum(data.bankTDS);
  const winnerRegime = recommended === 'new' ? newRegime : oldRegime;
  const finalTax = winnerRegime.totalTax;
  const balance = finalTax - tds;

  return (
    <div className="space-y-5 text-left font-sans">
      {/* Side-by-Side Comparison Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        {/* New Regime Card */}
        <div
          className={`saas-card-subtle relative overflow-hidden transition-all duration-200 ${
            recommended === 'new'
              ? 'border-2 border-blue-600 bg-blue-50/30 shadow-md ring-1 ring-blue-600/20'
              : 'border border-slate-200 bg-white hover:border-slate-300'
          }`}
        >
          {recommended === 'new' && (
            <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-bl-xl flex items-center gap-1">
              <Trophy className="w-3 h-3 text-amber-300" />
              <span>Recommended</span>
            </div>
          )}

          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-slate-900">New Regime</span>
            <span className="text-[11px] text-slate-500 font-medium">FY 2025-26</span>
          </div>
          
          <div className="mt-4 space-y-3">
            <div>
              <span className="text-xs text-slate-500 font-medium">Tax Payable</span>
              <div className="text-2xl font-extrabold text-slate-900 tracking-tight mt-0.5">
                {fmt(newRegime.totalTax)}
              </div>
            </div>

            <div className="space-y-1.5 pt-3 border-t border-slate-100 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Gross Salary</span>
                <span className="font-semibold text-slate-900">{fmt(newRegime.grossSalary)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Deductions</span>
                <span className="font-semibold text-emerald-600">− {fmt(newRegime.totalDeductions)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Taxable Income</span>
                <span className="font-semibold text-slate-900">{fmt(newRegime.taxableIncome)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Old Regime Card */}
        <div
          className={`saas-card-subtle relative overflow-hidden transition-all duration-200 ${
            recommended === 'old'
              ? 'border-2 border-emerald-600 bg-emerald-50/30 shadow-md ring-1 ring-emerald-600/20'
              : 'border border-slate-200 bg-white hover:border-slate-300'
          }`}
        >
          {recommended === 'old' && (
            <div className="absolute top-0 right-0 bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-bl-xl flex items-center gap-1">
              <Trophy className="w-3 h-3 text-amber-300" />
              <span>Recommended</span>
            </div>
          )}

          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-slate-900">Old Regime</span>
            <span className="text-[11px] text-slate-500 font-medium">FY 2025-26</span>
          </div>

          <div className="mt-4 space-y-3">
            <div>
              <span className="text-xs text-slate-500 font-medium">Tax Payable</span>
              <div className="text-2xl font-extrabold text-slate-900 tracking-tight mt-0.5">
                {fmt(oldRegime.totalTax)}
              </div>
            </div>

            <div className="space-y-1.5 pt-3 border-t border-slate-100 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Gross Salary</span>
                <span className="font-semibold text-slate-900">{fmt(oldRegime.grossSalary)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Deductions</span>
                <span className="font-semibold text-emerald-600">− {fmt(oldRegime.totalDeductions)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Taxable Income</span>
                <span className="font-semibold text-slate-900">{fmt(oldRegime.taxableIncome)}</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Balance / Refund Status Card */}
      {balance < 0 ? (
        <div className="rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50/80 via-emerald-50/40 to-white p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-700 shrink-0">
                <Wallet className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-emerald-900 uppercase tracking-wider block">Refund Claimable</span>
                <span className="text-2xl font-black text-emerald-700 tracking-tight">{fmt(Math.abs(balance))}</span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Refund Due
            </span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed font-normal pt-1 border-t border-emerald-100">
            You have paid total TDS of <strong className="text-slate-900">{fmt(tds)}</strong>, which exceeds your calculated liability of <strong className="text-slate-900">{fmt(finalTax)}</strong>. You can claim a refund of <strong className="text-emerald-700">{fmt(Math.abs(balance))}</strong> when filing your ITR.
          </p>
        </div>
      ) : balance > 0 ? (
        <div className="rounded-2xl border border-rose-200 bg-gradient-to-r from-rose-50/80 via-rose-50/40 to-white p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-xl bg-rose-100 text-rose-700 shrink-0">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-rose-900 uppercase tracking-wider block">Tax Outstanding</span>
                <span className="text-2xl font-black text-rose-700 tracking-tight">{fmt(balance)}</span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold">
              Self-Assessment
            </span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed font-normal pt-1 border-t border-rose-100">
            Your total TDS credit (<strong className="text-slate-900">{fmt(tds)}</strong>) is less than your calculated liability of <strong className="text-slate-900">{fmt(finalTax)}</strong>. You will need to pay <strong className="text-rose-700">{fmt(balance)}</strong> as self-assessment tax before filing your return.
          </p>
        </div>
      ) : (
        <div className="rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50/80 via-blue-50/40 to-white p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-xl bg-blue-100 text-blue-700 shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-blue-900 uppercase tracking-wider block">Tax Balance</span>
                <span className="text-2xl font-black text-blue-700 tracking-tight">₹0 Settled</span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold">
              Balanced
            </span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed font-normal pt-1 border-t border-blue-100">
            Your TDS paid (<strong className="text-slate-900">{fmt(tds)}</strong>) exactly matches your final calculated tax liability of <strong className="text-slate-900">{fmt(finalTax)}</strong>.
          </p>
        </div>
      )}
    </div>
  );
}
