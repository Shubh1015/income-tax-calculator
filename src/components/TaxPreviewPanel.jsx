import React, { useState } from 'react';
import { computeTax } from '../taxEngine.js';
import { toNum, fmt, fmtNum } from '../utils.js';
import {
  NEW_REGIME_SLABS,
  OLD_REGIME_SLABS_BELOW60,
  OLD_REGIME_SLABS_SENIOR,
  OLD_REGIME_SLABS_SUPER_SENIOR,
} from '../constants.js';
import { Calculator, ShieldCheck, CheckCircle2, TrendingUp, Sparkles, AlertCircle } from 'lucide-react';

const EMPTY_REGIME = {
  grossIncome: 0,
  taxableIncome: 0,
  standardDeduction: 0,
  professionalTaxDeduction: 0,
  hraExemption: 0,
  deduction80C: 0,
  deduction80D: 0,
  deductionPersonalNPS: 0,
  employerNPSDeduction: 0,
  deductionHomeLoanInterest: 0,
  deduction80TTA_TTB: 0,
  slabTax: 0,
  rebate: 0,
  marginalRelief: 0,
  cess: 0,
  totalTax: 0,
};

function getOldSlabs(ageGroup) {
  if (ageGroup === 'senior') return OLD_REGIME_SLABS_SENIOR;
  if (ageGroup === 'superSenior') return OLD_REGIME_SLABS_SUPER_SENIOR;
  return OLD_REGIME_SLABS_BELOW60;
}

function slabLabel(prevLimit, upTo) {
  if (prevLimit === 0) {
    return `Up to ₹${(upTo / 100000).toFixed(0)}L`;
  }
  if (upTo === null) {
    return `Above ₹${(prevLimit / 100000).toFixed(0)}L`;
  }
  return `₹${(prevLimit / 100000).toFixed(0)}L – ₹${(upTo / 100000).toFixed(0)}L`;
}

function computeSlabRows(taxableIncome, slabs) {
  let prev = 0;
  return slabs.map((slab) => {
    const upper = slab.upTo === null ? Infinity : slab.upTo;
    const incomeInBand = Math.max(0, Math.min(taxableIncome, upper) - prev);
    const tax = Math.round(incomeInBand * slab.rate);
    const active = incomeInBand > 0 && slab.rate > 0;
    const label = slabLabel(prev, slab.upTo);
    prev = upper;
    return { label, rate: slab.rate, incomeInBand, tax, active };
  });
}

function SectionLabel({ letter, text }) {
  return (
    <div className="flex items-center gap-2 mb-2 px-4 pt-3 text-left">
      <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold flex items-center justify-center shrink-0">
        {letter}
      </div>
      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
        {text}
      </span>
    </div>
  );
}

function LineRow({ label, amount, green, muted }) {
  return (
    <div className="flex justify-between items-center py-1 px-4 text-left">
      <span className={`text-xs ${muted ? 'text-slate-400' : 'text-slate-600'}`}>{label}</span>
      <span
        className={`text-xs font-semibold ${
          green ? 'text-emerald-600' : muted ? 'text-slate-400' : 'text-slate-800'
        }`}
      >
        {amount}
      </span>
    </div>
  );
}

function ResultBox({ label, amount, indigo }) {
  return (
    <div className="mx-4 mt-2 mb-3">
      <div
        className={`flex justify-between items-center rounded-xl px-3.5 py-2.5 border text-left ${
          indigo
            ? 'bg-blue-50/80 border-blue-100 text-blue-900'
            : 'bg-slate-100/80 border-slate-200 text-slate-600'
        }`}
      >
        <span className="text-xs font-semibold">= {label}</span>
        <span className={`text-sm font-extrabold ${indigo ? 'text-blue-900' : 'text-slate-900'}`}>
          {amount}
        </span>
      </div>
    </div>
  );
}

export default function TaxPreviewPanel({ data }) {
  const [userPickedRegime, setUserPickedRegime] = useState(null);

  const takeHomeSalary = (Number(data.takeHomeSalaryMonthly) || 0) * 12;
  const bonus = data.hasBonus && Number(data.bonus) > 0 ? Number(data.bonus) || 0 : 0;
  const fdInterest = data.hasOtherIncome && Number(data.fdInterest) > 0 ? Number(data.fdInterest) || 0 : 0;
  const savingsInterest = data.hasOtherIncome && Number(data.savingsInterest) > 0 ? Number(data.savingsInterest) || 0 : 0;
  
  const hasIncome = takeHomeSalary > 0;

  let newRegimeData = { ...EMPTY_REGIME };
  let oldRegimeData = { ...EMPTY_REGIME };
  let computeSuccess = false;
  
  if (hasIncome) {
    try {
      const results = computeTax(data);
      newRegimeData = results.newRegime;
      oldRegimeData = results.oldRegime;
      computeSuccess = true;
    } catch (e) {
      console.warn('Incomplete data for tax calculations: ', e);
    }
  }

  const newTotal = newRegimeData.totalTax || 0;
  const oldTotal = oldRegimeData.totalTax || 0;
  const savings = Math.abs(newTotal - oldTotal);
  const betterRegime = newTotal <= oldTotal ? 'new' : 'old';
  const regime = userPickedRegime !== null ? userPickedRegime : (computeSuccess ? betterRegime : 'new');

  const activeData = regime === 'new' ? newRegimeData : oldRegimeData;
  const slabs = regime === 'new' ? NEW_REGIME_SLABS : getOldSlabs(data.ageGroup);
  const slabRows = computeSuccess ? computeSlabRows(activeData.taxableIncome, slabs) : [];
  const otherRegimeTotal = regime === 'new' ? oldTotal : newTotal;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden font-sans">
      {/* Panel Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-slate-50/50">
        <div className="flex items-center gap-2">
          <Calculator className="w-4 h-4 text-blue-600" />
          <h3 className="text-sm font-bold text-slate-900">Live Tax Preview</h3>
        </div>
        <span className="text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200/60 rounded-full px-3 py-0.5">
          FY 2025-26
        </span>
      </div>

      {/* Regime Toggle */}
      {hasIncome && (
        <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between gap-2 bg-white">
          <div className="flex rounded-full border border-slate-200 bg-slate-50 p-1 gap-1">
            <button
              onClick={() => setUserPickedRegime('new')}
              className={`py-1.5 px-3.5 text-xs font-semibold transition-all rounded-full focus:outline-none flex items-center gap-1 ${
                regime === 'new'
                  ? 'bg-white text-blue-900 shadow-sm border border-slate-200'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <span>New Regime</span>
              {computeSuccess && betterRegime === 'new' && (
                <span className="text-emerald-600 text-[10px] font-bold">Best</span>
              )}
            </button>
            <button
              onClick={() => setUserPickedRegime('old')}
              className={`py-1.5 px-3.5 text-xs font-semibold transition-all rounded-full focus:outline-none flex items-center gap-1 ${
                regime === 'old'
                  ? 'bg-white text-blue-900 shadow-sm border border-slate-200'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <span>Old Regime</span>
              {computeSuccess && betterRegime === 'old' && (
                <span className="text-emerald-600 text-[10px] font-bold">Best</span>
              )}
            </button>
          </div>
          
          <button
            onClick={() => setUserPickedRegime(regime === 'new' ? 'old' : 'new')}
            className="text-xs text-blue-600 font-semibold hover:text-blue-800 underline decoration-dotted underline-offset-2 shrink-0 focus:outline-none"
          >
            Compare {regime === 'new' ? 'Old' : 'New'}
          </button>
        </div>
      )}

      {/* Empty State */}
      {!hasIncome && (
        <div className="px-4 py-12 text-center">
          <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-3 text-slate-400">
            <Calculator className="w-6 h-6" />
          </div>
          <p className="text-xs text-slate-500 font-medium leading-relaxed">
            Enter your salary details in the form to see live calculation updates.
          </p>
        </div>
      )}

      {/* Active Estimate Content */}
      {hasIncome && (
        <div className="pb-4">
          {/* Hero Card */}
          {computeSuccess && (
            <div className="mx-4 mt-4 rounded-2xl bg-gradient-to-br from-[#1E3A8A] via-[#1e293b] to-[#0f172a] p-4 text-white text-left shadow-hero border border-blue-900/40">
              <div className="text-[10px] text-blue-200 font-bold tracking-wider uppercase mb-1 flex items-center justify-between">
                <span>Estimated Tax Payable</span>
                <Sparkles className="w-3.5 h-3.5 text-blue-300" />
              </div>
              <div className="text-3xl font-extrabold tracking-tight text-white">
                {fmt(activeData.totalTax)}
              </div>
              <div className="text-xs text-slate-300 mt-1 font-medium">
                On annual gross salary of {fmt(activeData.grossIncome)}
              </div>
            </div>
          )}

          <div className="px-4 pt-4 pb-1 text-left">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
              Breakdown Summary
            </span>
          </div>

          {/* Section A: Your Income */}
          <SectionLabel letter="A" text="Your Income" />
          <div className="space-y-0.5">
            <LineRow label="Annual salary" amount={fmt(takeHomeSalary)} />
            {bonus > 0 && <LineRow label="Bonus / incentive" amount={fmt(bonus)} />}
            {fdInterest > 0 && <LineRow label="FD interest" amount={fmt(fdInterest)} />}
            {savingsInterest > 0 && <LineRow label="Savings account interest" amount={fmt(savingsInterest)} />}
          </div>
          <ResultBox label="Gross Income" amount={fmt(activeData.grossIncome || 0)} />

          {/* Section B: Deductions */}
          <SectionLabel letter="B" text="Deductions (−)" />
          <div className="space-y-0.5">
            <LineRow
              label="Standard deduction"
              amount={`− ${fmt(activeData.standardDeduction)}`}
              green
            />
            {regime === 'old' && activeData.professionalTaxDeduction > 0 && (
              <LineRow
                label="Professional tax"
                amount={`− ${fmt(activeData.professionalTaxDeduction)}`}
                green
              />
            )}
            {activeData.employerNPSDeduction > 0 && (
              <LineRow
                label="Employer NPS deduction (80CCD(2))"
                amount={`− ${fmt(activeData.employerNPSDeduction)}`}
                green
              />
            )}
            {regime === 'old' && activeData.hraExemption > 0 && (
              <LineRow
                label="HRA rent exemption (Sec 10(13A))"
                amount={`− ${fmt(activeData.hraExemption)}`}
                green
              />
            )}
            {regime === 'old' && activeData.deduction80C > 0 && (
              <LineRow
                label="80C Investments"
                amount={`− ${fmt(activeData.deduction80C)}`}
                green
              />
            )}
            {regime === 'old' && activeData.deduction80D > 0 && (
              <LineRow
                label="80D Health Insurance"
                amount={`− ${fmt(activeData.deduction80D)}`}
                green
              />
            )}
            {regime === 'old' && activeData.deductionPersonalNPS > 0 && (
              <LineRow
                label="NPS personal (80CCD(1B))"
                amount={`− ${fmt(activeData.deductionPersonalNPS)}`}
                green
              />
            )}
            {regime === 'old' && activeData.deductionHomeLoanInterest > 0 && (
              <LineRow
                label="Home loan interest (Sec 24(b))"
                amount={`− ${fmt(activeData.deductionHomeLoanInterest)}`}
                green
              />
            )}
            {regime === 'old' && activeData.deduction80TTA_TTB > 0 && (
              <LineRow
                label={data.ageGroup === 'senior' || data.ageGroup === 'superSenior' ? '80TTB Senior Interest' : '80TTA Savings Interest'}
                amount={`− ${fmt(activeData.deduction80TTA_TTB)}`}
                green
              />
            )}
          </div>
          <ResultBox label="Taxable Income" amount={fmt(activeData.taxableIncome)} indigo />

          {/* Section C: Slabs */}
          <SectionLabel letter="C" text="Tax on Slabs" />
          
          <div className="mx-4 mb-2">
            <div className="bg-slate-50 rounded-xl overflow-hidden border border-slate-200 flex flex-col text-left">
              <div className="grid grid-cols-4 gap-1 px-3 py-2 border-b border-slate-200 bg-slate-100/70">
                <span className="text-[10px] font-bold text-slate-500 uppercase">Slab</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase text-center">Rate</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase text-right">Income</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase text-right">Tax</span>
              </div>
              <div className="divide-y divide-slate-200/60">
                {slabRows.map((row, i) => (
                  <div
                    key={i}
                    className={`grid grid-cols-4 gap-1 px-3 py-1.5 text-xs transition-colors ${
                      row.active ? 'bg-blue-50/80 text-blue-900 font-semibold' : 'text-slate-400'
                    }`}
                  >
                    <span className="truncate">{row.label}</span>
                    <span className="text-center">{(row.rate * 100).toFixed(0)}%</span>
                    <span className="text-right">₹{fmtNum(row.incomeInBand)}</span>
                    <span className="text-right">₹{fmtNum(row.tax)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-0.5">
            {activeData.rebate > 0 && (
              <LineRow label="Section 87A rebate" amount={`− ${fmt(activeData.rebate)}`} green />
            )}
            {activeData.marginalRelief > 0 && (
              <LineRow label="Marginal relief" amount={`− ${fmt(activeData.marginalRelief)}`} green />
            )}
            <LineRow
              label="Cess (4%)"
              amount={activeData.cess > 0 ? `+ ${fmt(activeData.cess)}` : '₹0'}
              muted={activeData.cess === 0}
            />
          </div>

          {/* Final Total Tax Bar */}
          <div className="mx-4 mt-3 flex justify-between items-center bg-[#1E3A8A] rounded-xl px-4 py-3 text-left shadow-sm">
            <span className="text-xs font-bold text-blue-200">Total Tax Payable</span>
            <span className="text-xl font-extrabold text-white">{fmt(activeData.totalTax)}</span>
          </div>

          {/* Savings Banner */}
          {computeSuccess && savings > 0 && (
            <div className="mx-4 mt-3 flex items-center gap-2.5 bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-left reveal">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <div>
                <div className="text-xs font-bold text-emerald-900">
                  {betterRegime === 'new' ? 'New' : 'Old'} Regime saves you {fmt(savings)}
                </div>
                <div className="text-[10px] text-emerald-700 mt-0.5 font-medium">
                  vs {betterRegime === 'new' ? 'Old' : 'New'} Regime ({fmt(otherRegimeTotal)})
                </div>
              </div>
            </div>
          )}

          {/* Privacy Strip */}
          <div className="flex items-center justify-center gap-2 px-4 py-3 border-t border-slate-100 bg-slate-50/50 mt-4 mx-4 rounded-xl">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span className="text-[10px] text-slate-500 font-medium">
              100% Private & Secure · Computation stays local
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
