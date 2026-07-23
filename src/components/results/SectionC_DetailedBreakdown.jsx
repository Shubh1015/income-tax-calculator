import React, { useState } from 'react';
import { fmt, toNum } from '../../utils.js';
import {
  NEW_REGIME_SLABS,
  OLD_REGIME_SLABS_BELOW60,
  OLD_REGIME_SLABS_SENIOR,
  OLD_REGIME_SLABS_SUPER_SENIOR,
} from '../../constants.js';
import { ChevronDown, Layers, Calculator, Info } from 'lucide-react';

export default function SectionC_DetailedBreakdown({ results, data }) {
  const [isOpen, setIsOpen] = useState(true);
  const { newRegime, oldRegime, employerTDS, bankTDS } = results;

  const tds = toNum(employerTDS) + toNum(bankTDS);

  // Get old regime slabs based on age group
  let oldSlabs = OLD_REGIME_SLABS_BELOW60;
  if (data.ageGroup === 'senior') oldSlabs = OLD_REGIME_SLABS_SENIOR;
  else if (data.ageGroup === 'superSenior') oldSlabs = OLD_REGIME_SLABS_SUPER_SENIOR;

  // Helper for computing slab break down list
  const getSlabBreakdown = (taxableIncome, slabs) => {
    if (taxableIncome <= 0) return [];
    const rows = [];
    let prev = 0;
    for (const { upTo, rate } of slabs) {
      let bracketText = '';
      let taxableInBracket = 0;

      if (upTo === null) {
        bracketText = `Above ₹${(prev / 100000).toFixed(1)}L`;
        taxableInBracket = Math.max(0, taxableIncome - prev);
      } else {
        bracketText = `₹${(prev / 100000).toFixed(1)}L - ₹${(upTo / 100000).toFixed(1)}L`;
        if (taxableIncome <= upTo) {
          taxableInBracket = Math.max(0, taxableIncome - prev);
        } else {
          taxableInBracket = upTo - prev;
        }
      }

      const tax = Math.round(taxableInBracket * rate);

      rows.push({
        bracket: bracketText,
        rate: `${Math.round(rate * 100)}%`,
        taxable: taxableInBracket,
        tax: tax,
      });

      if (upTo === null || taxableIncome <= upTo) {
        break;
      }
      prev = upTo;
    }
    return rows;
  };

  const newSlabBreakdown = getSlabBreakdown(newRegime.taxableIncome, NEW_REGIME_SLABS);
  const oldSlabBreakdown = getSlabBreakdown(oldRegime.taxableIncome, oldSlabs);

  const CompRow = ({ label, newVal, oldVal, isHeader, isTotal, isSubItem }) => {
    let rowClass = 'border-b border-slate-100 py-2 px-3 text-xs hover:bg-slate-50/60 transition-colors';
    let labelClass = 'text-slate-600 font-medium';
    let valueClass = 'font-semibold text-slate-900';

    if (isHeader) {
      rowClass = 'border-b border-slate-200 py-2.5 px-3 font-bold text-xs uppercase tracking-wider text-slate-800 bg-slate-100/70 mt-4 rounded-lg';
      labelClass = 'text-slate-800 font-bold';
      valueClass = 'font-bold text-slate-950';
    } else if (isTotal) {
      rowClass = 'border-t-2 border-b-2 border-slate-200 py-2.5 px-3 bg-slate-50 font-bold text-xs text-slate-900 my-1 rounded-lg';
      labelClass = 'text-slate-900 font-bold';
      valueClass = 'font-extrabold text-blue-900';
    } else if (isSubItem) {
      rowClass = 'border-b border-slate-100/80 py-1.5 px-3 text-xs pl-6 text-slate-500 hover:bg-slate-50/40';
      labelClass = 'text-slate-500 font-normal';
      valueClass = 'font-medium text-slate-700';
    }

    return (
      <div className={`grid grid-cols-12 gap-2 items-center ${rowClass}`}>
        <div className={`col-span-6 flex items-center gap-2 ${labelClass}`}>
          {isSubItem && <span className="text-slate-300 font-light">└</span>}
          <span>{label}</span>
        </div>
        <div className={`col-span-3 text-right ${valueClass}`}>{newVal === '-' ? '-' : fmt(newVal)}</div>
        <div className={`col-span-3 text-right ${valueClass}`}>{oldVal === '-' ? '-' : fmt(oldVal)}</div>
      </div>
    );
  };

  const itemLabels80C = {
    epf: 'EPF (Employee Provident Fund)',
    lic: 'LIC / Life Insurance Premiums',
    ppf: 'PPF (Public Provident Fund)',
    elss: 'ELSS Tax Mutual Funds',
    tuition: 'School / College Tuition Fees',
    homeLoanPrincipal: 'Home Loan Principal component',
    nsc: 'NSC / Post Office Deposits',
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden text-left font-sans transition-all duration-200">
      {/* Header Accordion Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-5 bg-white cursor-pointer select-none transition-colors hover:bg-slate-50 focus:outline-none"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-blue-50 text-blue-600 shrink-0">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-base text-slate-900">Tax Breakdown & Slab Comparison</span>
              <span className="text-[10px] bg-blue-100 text-blue-800 rounded-full px-2.5 py-0.5 font-bold uppercase tracking-wider">
                Full Compare
              </span>
            </div>
            <span className="text-xs text-slate-500 font-normal">Side-by-side computation of income, deductions, and tax slabs</span>
          </div>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Accordion Content */}
      {isOpen && (
        <div className="p-5 border-t border-slate-100 space-y-6 text-xs reveal">
          
          {/* Comparative Table Container */}
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <div className="min-w-[500px]">
              {/* Table Sticky Header */}
              <div className="grid grid-cols-12 gap-2 text-[10px] uppercase tracking-wider font-extrabold text-slate-500 bg-slate-100/90 py-3 px-3 border-b border-slate-200 sticky top-0">
                <div className="col-span-6 flex items-center gap-1.5">
                  <Calculator className="w-3.5 h-3.5 text-slate-400" />
                  <span>Computation Row</span>
                </div>
                <div className="col-span-3 text-right text-blue-900">New Regime</div>
                <div className="col-span-3 text-right text-emerald-900">Old Regime</div>
              </div>

              {/* SECTION: GROSS INCOME */}
              <CompRow label="1. Income Breakdown" newVal="-" oldVal="-" isHeader />
              <CompRow
                label="Annualized Salary"
                newVal={toNum(data.takeHomeSalaryMonthly) * 12}
                oldVal={toNum(data.takeHomeSalaryMonthly) * 12}
                isSubItem
              />
              {data.hasBonus && (
                <CompRow
                  label="Variable Annual Bonus"
                  newVal={toNum(data.bonus)}
                  oldVal={toNum(data.bonus)}
                  isSubItem
                />
              )}
              {data.hasOtherIncome && toNum(data.fdInterest) > 0 && (
                <CompRow
                  label="Fixed Deposit (FD) Interest"
                  newVal={toNum(data.fdInterest)}
                  oldVal={toNum(data.fdInterest)}
                  isSubItem
                />
              )}
              {data.hasOtherIncome && toNum(data.savingsInterest) > 0 && (
                <CompRow
                  label="Savings Account Interest"
                  newVal={toNum(data.savingsInterest)}
                  oldVal={toNum(data.savingsInterest)}
                  isSubItem
                />
              )}
              <CompRow label="Gross Annual Income" newVal={newRegime.grossIncome} oldVal={oldRegime.grossIncome} isTotal />

              {/* SECTION: EXPENSES & DEDUCTIONS */}
              <CompRow label="2. Deductions & Exemptions" newVal="-" oldVal="-" isHeader />
              <CompRow label="Standard Deduction (Sec 16(ia))" newVal={newRegime.standardDeduction} oldVal={oldRegime.standardDeduction} />
              
              {data.hasProfTax && (
                <CompRow label="Professional Tax (Sec 16(iii))" newVal={0} oldVal={oldRegime.professionalTaxDeduction} />
              )}
              
              {data.paysRent && data.hasHRAInSalary && (
                <CompRow label="HRA Rent Exemption (Sec 10(13A))" newVal={0} oldVal={oldRegime.hraExemption} />
              )}

              {/* Section 80C detailed items */}
              {data.has80CItems && data.has80CItems.length > 0 && (
                <>
                  <CompRow label="Section 80C Declarations" newVal="-" oldVal="-" isSubItem />
                  {data.has80CItems.map((key) => (
                    <CompRow
                      key={key}
                      label={itemLabels80C[key] || key}
                      newVal={0}
                      oldVal={toNum(data.investments80C[key])}
                      isSubItem
                    />
                  ))}
                  <CompRow label="Capped Section 80C Deduction" newVal={0} oldVal={oldRegime.deduction80C} />
                </>
              )}

              {/* Section 80D detailed items */}
              {(data.hasSelfInsurance || data.hasParentInsurance) && (
                <>
                  <CompRow label="Section 80D Health Insurance Premiums" newVal="-" oldVal="-" isSubItem />
                  {data.hasSelfInsurance && (
                    <CompRow
                      label="Self / Spouse / Children premium"
                      newVal={0}
                      oldVal={toNum(data.selfInsurancePremium)}
                      isSubItem
                    />
                  )}
                  {data.hasParentInsurance && (
                    <CompRow
                      label={`Parents premium (${data.parentsAbove60 ? 'Senior' : 'Below 60'})`}
                      newVal={0}
                      oldVal={toNum(data.parentInsurancePremium)}
                      isSubItem
                    />
                  )}
                  <CompRow label="Capped Section 80D Deduction" newVal={0} oldVal={oldRegime.deduction80D} />
                </>
              )}

              {data.hasPersonalNPS && (
                <CompRow label="Personal NPS (Sec 80CCD(1B))" newVal={0} oldVal={oldRegime.deductionPersonalNPS} />
              )}

              {data.hasEmployerNPS && (
                <CompRow label="Employer NPS (Sec 80CCD(2))" newVal={newRegime.employerNPSDeduction} oldVal={oldRegime.employerNPSDeduction} />
              )}

              {data.hasHomeLoan && data.loanOwnership !== 'other' && (
                <CompRow label="Home Loan Interest (Sec 24(b))" newVal={0} oldVal={oldRegime.deductionHomeLoanInterest} />
              )}

              {data.hasOtherIncome && (
                <CompRow label="Interest Exemption (Sec 80TTA/TTB)" newVal={0} oldVal={oldRegime.deduction80TTA_TTB} />
              )}

              <CompRow label="Total Deductions & Exemptions" newVal={newRegime.totalDeductions} oldVal={oldRegime.totalDeductions} isTotal />

              {/* SECTION: TAX CALCULATION */}
              <CompRow label="3. Tax Computation" newVal="-" oldVal="-" isHeader />
              <CompRow label="Net Taxable Income" newVal={newRegime.taxableIncome} oldVal={oldRegime.taxableIncome} isTotal />
              <CompRow label="Progressive Slab Tax" newVal={newRegime.slabTax} oldVal={oldRegime.slabTax} />
              
              {(newRegime.rebate > 0 || newRegime.marginalRelief > 0 || oldRegime.rebate > 0) && (
                <CompRow
                  label="Less: Rebates (Sec 87A / Marginal Relief)"
                  newVal={newRegime.rebate + newRegime.marginalRelief}
                  oldVal={oldRegime.rebate}
                />
              )}
              
              <CompRow label="Add: Health & Education Cess (4%)" newVal={newRegime.cess} oldVal={oldRegime.cess} />
              <CompRow label="Total Tax Liability" newVal={newRegime.totalTax} oldVal={oldRegime.totalTax} isTotal />
              <CompRow label="Less: TDS Credits Paid (Salary + Bank)" newVal={tds} oldVal={tds} />

              {/* Net Payable / Refundable Summary Line */}
              <div className="grid grid-cols-12 gap-2 items-center bg-slate-900 text-white py-3 px-3 rounded-b-xl font-bold text-xs mt-2">
                <div className="col-span-6 font-bold flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-blue-400" />
                  <span>Net Outstanding (+) / Refund (−)</span>
                </div>
                <div className="col-span-3 text-right font-extrabold text-blue-200">
                  {fmt(newRegime.totalTax - tds)}
                </div>
                <div className="col-span-3 text-right font-extrabold text-emerald-200">
                  {fmt(oldRegime.totalTax - tds)}
                </div>
              </div>
            </div>
          </div>

          {/* Part 2: Progressive Slabs Comparison Cards */}
          <div className="pt-4 border-t border-slate-200 space-y-3">
            <span className="text-sm font-bold text-slate-900 block">
              Progressive Slabs Calculations (FY 2025-26)
            </span>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* New Regime Slabs */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
                <div className="font-bold text-xs text-blue-900 uppercase tracking-wider border-b border-slate-200 pb-2 flex justify-between items-center">
                  <span>New Regime Slabs</span>
                  <span className="text-[10px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full font-bold">Standard</span>
                </div>
                {newSlabBreakdown.length === 0 ? (
                  <p className="text-xs text-slate-400 py-2">No taxable income under the new regime.</p>
                ) : (
                  <div className="space-y-2">
                    {newSlabBreakdown.map((row, idx) => (
                      <div key={idx} className="flex justify-between items-center py-1.5 border-b border-slate-200/60 last:border-b-0 text-xs">
                        <div>
                          <span className="font-semibold text-slate-900 block">{row.bracket} ({row.rate})</span>
                          <span className="text-[11px] text-slate-500">Taxable in slab: {fmt(row.taxable)}</span>
                        </div>
                        <span className="font-bold text-slate-900 text-right shrink-0">
                          {row.tax > 0 ? fmt(row.tax) : '₹0'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Old Regime Slabs */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
                <div className="font-bold text-xs text-emerald-900 uppercase tracking-wider border-b border-slate-200 pb-2 flex justify-between items-center">
                  <span>Old Regime Slabs</span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">Exemptions</span>
                </div>
                {oldSlabBreakdown.length === 0 ? (
                  <p className="text-xs text-slate-400 py-2">No taxable income under the old regime.</p>
                ) : (
                  <div className="space-y-2">
                    {oldSlabBreakdown.map((row, idx) => (
                      <div key={idx} className="flex justify-between items-center py-1.5 border-b border-slate-200/60 last:border-b-0 text-xs">
                        <div>
                          <span className="font-semibold text-slate-900 block">{row.bracket} ({row.rate})</span>
                          <span className="text-[11px] text-slate-500">Taxable in slab: {fmt(row.taxable)}</span>
                        </div>
                        <span className="font-bold text-slate-900 text-right shrink-0">
                          {row.tax > 0 ? fmt(row.tax) : '₹0'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          </div>

        </div>
      )}
    </div>
  );
}
