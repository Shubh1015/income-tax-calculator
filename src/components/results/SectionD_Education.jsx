import React, { useState } from 'react';
import { fmt, toNum } from '../../utils.js';
import { BookOpen, ChevronDown, CheckCircle2 } from 'lucide-react';

export default function SectionD_Education({ results, data }) {
  const [isOpen, setIsOpen] = useState(false);
  const { newRegime, oldRegime } = results;

  const ledgerItems = [];

  const grossSalary = toNum(data.takeHomeSalaryMonthly) * 12 + (data.hasBonus ? toNum(data.bonus) : 0);

  // 1. Basic Salary
  ledgerItems.push({
    title: 'Salary & Earnings Breakdown',
    desc: `Your gross salary income is ${fmt(grossSalary)}. Basic pay is fully taxable under both regimes. Standard deduction is automatically applied to reduce this (₹75,000 for New Regime, ₹50,000 for Old Regime).`,
  });

  // 2. HRA
  if (data.paysRent && data.hasHRAInSalary) {
    const rentVal = toNum(data.monthlyRent) * 12;
    const exempted = oldRegime.hraExemption;
    if (exempted > 0) {
      ledgerItems.push({
        title: 'HRA Rent Exemption (Sec 10(13A))',
        desc: `You paid ₹${rentVal.toLocaleString('en-IN')} in rent this year. Based on HRA rules (comparing actual HRA, rent minus 10% basic, and 40%/50% basic caps), ₹${exempted.toLocaleString('en-IN')} was exempted from tax under the Old Regime. HRA exemptions do not apply in the New Regime.`,
      });
    } else {
      ledgerItems.push({
        title: 'HRA Rent Exemption (Sec 10(13A))',
        desc: `You paid ₹${rentVal.toLocaleString('en-IN')} in rent, but your basic salary is too high relative to the rent paid (Rent − 10% Basic is ₹0). Hence, no HRA tax exemption could be claimed under the Old Regime.`,
      });
    }
  } else if (data.paysRent && !data.hasHRAInSalary) {
    const rentVal = toNum(data.monthlyRent) * 12;
    ledgerItems.push({
      title: 'Rent Paid without HRA',
      desc: `You pay annual rent of ₹${rentVal.toLocaleString('en-IN')}, but since you do not receive HRA as a salary component, you cannot claim HRA exemption.`,
    });
  }

  // 3. 80C
  if (data.has80CItems && data.has80CItems.length > 0) {
    const raw80C = data.has80CItems.reduce((sum, key) => sum + toNum(data.investments80C[key]), 0);
    const claimed = oldRegime.deduction80C;
    ledgerItems.push({
      title: 'Section 80C Investments',
      desc: `You declared total investments of ${fmt(raw80C)} (EPF, PPF, LIC, ELSS, etc.). A deduction of ${fmt(claimed)} was applied under the Old Regime. These investments do not provide any tax benefits under the New Regime.`,
    });
  }

  // 4. 80D
  if (data.hasSelfInsurance || data.hasParentInsurance) {
    const claimed = oldRegime.deduction80D;
    const premiumSelf = data.hasSelfInsurance ? toNum(data.selfInsurancePremium) : 0;
    const premiumParents = data.hasParentInsurance ? toNum(data.parentInsurancePremium) : 0;
    ledgerItems.push({
      title: 'Section 80D Health Insurance',
      desc: `You paid health insurance premiums of ${fmt(premiumSelf + premiumParents)}. A deduction of ${fmt(claimed)} was applied under the Old Regime. Section 80D benefits are not available in the New Regime.`,
    });
  }

  // 5. Personal NPS
  if (data.hasPersonalNPS) {
    const claimed = oldRegime.deductionPersonalNPS;
    const total = toNum(data.personalNPS);
    ledgerItems.push({
      title: 'Section 80CCD(1B) Personal NPS',
      desc: `You contributed ${fmt(total)} to your NPS retirement account. Under Section 80CCD(1B), a deduction of ${fmt(claimed)} was applied under the Old Regime. NPS contributions do not reduce taxable income in the New Regime.`,
    });
  }

  // 6. Employer NPS
  if (data.hasEmployerNPS) {
    const claimedNew = newRegime.employerNPSDeduction;
    const claimedOld = oldRegime.employerNPSDeduction;
    const total = toNum(data.employerNPS);
    ledgerItems.push({
      title: 'Section 80CCD(2) Employer NPS',
      desc: `Your employer contributed ${fmt(total)} to your NPS account. A tax deduction was successfully applied in BOTH regimes (capped at 14% of Basic: ${fmt(claimedNew)} in New Regime, ${fmt(claimedOld)} in Old Regime).`,
    });
  }

  // 7. Home Loan Interest
  if (data.hasHomeLoan) {
    const claimed = oldRegime.deductionHomeLoanInterest;
    const interest = toNum(data.homeLoanInterest);
    if (data.loanOwnership === 'other') {
      ledgerItems.push({
        title: 'Home Loan Interest (Sec 24b)',
        desc: 'You declared a home loan in someone else\'s name. Under Section 24(b), you cannot claim interest deductions unless you are a legal co-owner of the property and co-borrower of the loan.',
      });
    } else {
      ledgerItems.push({
        title: 'Home Loan Interest (Sec 24b)',
        desc: `You paid home loan interest of ${fmt(interest)}. A tax deduction of ${fmt(claimed)} (capped at ₹2,00,000) was applied under the Old Regime. Home loan interest for self-occupied property cannot be deducted under the New Regime.`,
      });
    }
  }

  // 8. Other Income Interest
  if (data.hasOtherIncome) {
    const fd = toNum(data.fdInterest);
    const savings = toNum(data.savingsInterest);
    const claimed = oldRegime.deduction80TTA_TTB;
    const code = (data.ageGroup === 'senior' || data.ageGroup === 'superSenior') ? '80TTB' : '80TTA';

    ledgerItems.push({
      title: 'FD & Savings Bank Interest',
      desc: `You earned bank interest of ${fmt(fd + savings)} which is added to your taxable gross income under both regimes. Under the Old Regime, a deduction of ${fmt(claimed)} was applied under Section ${code}.`,
    });
  }

  if (ledgerItems.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden text-left font-sans transition-all duration-200">
      {/* Header Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-5 bg-white cursor-pointer select-none transition-colors hover:bg-slate-50 focus:outline-none"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-purple-50 text-purple-600 shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-base text-slate-900">How Your Declarations Were Treated</span>
              <span className="text-[10px] bg-purple-100 text-purple-800 rounded-full px-2.5 py-0.5 font-bold uppercase tracking-wider">
                Tax Audit Rules
              </span>
            </div>
            <span className="text-xs text-slate-500 font-normal">Detailed explanation of deductions, limits, and legal provisions</span>
          </div>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Content panel */}
      {isOpen && (
        <div className="p-5 border-t border-slate-100 space-y-4 text-xs reveal">
          {ledgerItems.map((item, idx) => (
            <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
                <span>{item.title}</span>
              </h4>
              <p className="text-slate-600 leading-relaxed pl-6 text-xs">{item.desc}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
