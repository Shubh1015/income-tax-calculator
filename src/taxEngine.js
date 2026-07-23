import { toNum, calc80CTotal } from './utils.js';
import * as c from './constants.js';

// Apply progressive slabs to taxable income
export function applySlabs(income, slabs) {
  if (income <= 0) return 0;
  let tax = 0;
  let prev = 0;
  for (const { upTo, rate } of slabs) {
    if (upTo === null) {
      tax += (income - prev) * rate;
      break;
    }
    if (income <= upTo) {
      tax += (income - prev) * rate;
      break;
    }
    tax += (upTo - prev) * rate;
    prev = upTo;
  }
  return Math.round(tax);
}

// Calculate annual gross income (salary + bonus + other incomes)
export function calculateGrossIncome(data) {
  const takeHomeSalary = toNum(data.takeHomeSalaryMonthly) * 12;
  const bonus = data.hasBonus ? toNum(data.bonus) : 0;
  const fdInterest = data.hasOtherIncome ? toNum(data.fdInterest) : 0;
  const savingsInterest = data.hasOtherIncome ? toNum(data.savingsInterest) : 0;
  return takeHomeSalary + bonus + fdInterest + savingsInterest;
}

// Calculate HRA Exemption (Old Regime only)
export function calculateHRAExemption(data) {
  if (!data.paysRent || !data.hasHRA || toNum(data.hraMonthly) <= 0) return 0;

  const annualHRAReceived = toNum(data.hraMonthly) * 12;
  const annualBasic = toNum(data.basicSalaryMonthly) * 12;
  const annualRentPaid = toNum(data.monthlyRent) * 12;

  // Metro city (50%) vs Non-metro (40%) of basic
  const hraPct = data.cityType === 'metro' ? c.HRA_METRO_PCT : c.HRA_NONMETRO_PCT;
  const condition1 = annualHRAReceived;
  const condition2 = hraPct * annualBasic;
  const condition3 = annualRentPaid - (0.10 * annualBasic);

  const exemption = Math.min(condition1, condition2, condition3);
  return Math.max(0, Math.round(exemption));
}

// Compute New Regime Tax
export function calculateNewRegimeTax(data) {
  const grossIncome = calculateGrossIncome(data);
  const annualBasic = toNum(data.basicSalaryMonthly) * 12;

  // Employer NPS deduction capped at 14% of basic salary
  const employerNPS = data.hasEmployerNPS ? toNum(data.employerNPS) : 0;
  const employerNPSDeduction = Math.min(employerNPS, c.EMPLOYER_NPS_PCT_OF_BASIC * annualBasic);

  const standardDeduction = c.STANDARD_DEDUCTION_NEW;
  
  // Taxable income under New Regime
  const taxableIncome = Math.max(0, grossIncome - standardDeduction - employerNPSDeduction);

  const slabTax = applySlabs(taxableIncome, c.NEW_REGIME_SLABS);

  // Rebate under 87A: Income up to 12 Lakh gets rebate of slabTax capped at 60k
  const rebate = taxableIncome <= c.REBATE_87A_NEW_INCOME_LIMIT ? Math.min(slabTax, c.REBATE_87A_NEW_MAX) : 0;

  const taxAfterRebate = slabTax - rebate;

  // Marginal Relief for New Regime near 12 Lakh
  let marginalRelief = 0;
  if (taxableIncome > c.REBATE_87A_NEW_INCOME_LIMIT && rebate === 0) {
    const excessIncome = taxableIncome - c.MARGINAL_RELIEF_THRESHOLD;
    if (taxAfterRebate > excessIncome) {
      marginalRelief = taxAfterRebate - excessIncome;
    }
  }

  const taxAfterRelief = Math.max(0, taxAfterRebate - marginalRelief);
  const cess = Math.round(taxAfterRelief * c.CESS_RATE);
  const totalTax = taxAfterRelief + cess;

  return {
    grossIncome,
    taxableIncome,
    standardDeduction,
    professionalTaxDeduction: 0,
    hraExemption: 0,
    deduction80C: 0,
    deduction80D: 0,
    deductionPersonalNPS: 0,
    employerNPSDeduction,
    deductionHomeLoanInterest: 0,
    deduction80TTA_TTB: 0,
    slabTax,
    rebate,
    marginalRelief,
    cess,
    totalTax,
  };
}

// Compute Old Regime Tax
export function calculateOldRegimeTax(data) {
  const grossIncome = calculateGrossIncome(data);
  const annualBasic = toNum(data.basicSalaryMonthly) * 12;

  // 1. Standard Deduction
  const standardDeduction = c.STANDARD_DEDUCTION_OLD;

  // 2. Professional Tax
  const professionalTaxDeduction = data.hasProfTax ? Math.min(toNum(data.professionalTax), c.PROF_TAX_CAP) : 0;

  // 3. HRA Exemption
  const hraExemption = calculateHRAExemption(data);

  // 4. Section 80C
  const raw80C = calc80CTotal(data);
  const deduction80C = Math.min(raw80C, c.CAP_80C);

  // 5. Section 80D (Health Insurance)
  const selfCap = (data.ageGroup === 'senior' || data.ageGroup === 'superSenior')
    ? c.CAP_80D_SELF_ABOVE60
    : c.CAP_80D_SELF_BELOW60;
  const parentCap = data.parentsAbove60 ? c.CAP_80D_PARENTS_ABOVE60 : c.CAP_80D_PARENTS_BELOW60;

  const selfPremium = data.hasSelfInsurance ? toNum(data.selfInsurancePremium) : 0;
  const parentPremium = data.hasParentInsurance ? toNum(data.parentInsurancePremium) : 0;

  const selfDeduction = Math.min(selfPremium, selfCap);
  const parentDeduction = Math.min(parentPremium, parentCap);
  const deduction80D = selfDeduction + parentDeduction;

  // 6. Section 80CCD(1B) (Personal NPS)
  const personalNPS = data.hasPersonalNPS ? toNum(data.personalNPS) : 0;
  const deductionPersonalNPS = Math.min(personalNPS, c.CAP_80CCD1B);

  // 7. Section 80CCD(2) (Employer NPS)
  const employerNPS = data.hasEmployerNPS ? toNum(data.employerNPS) : 0;
  const employerNPSDeduction = Math.min(employerNPS, c.EMPLOYER_NPS_PCT_OF_BASIC * annualBasic);

  // 8. Section 24(b) (Home Loan Interest)
  const homeLoanInterest = data.hasHomeLoan && data.loanOwnership !== 'other' ? toNum(data.homeLoanInterest) : 0;
  const deductionHomeLoanInterest = Math.min(homeLoanInterest, c.CAP_24B);

  // 9. Section 80TTA / 80TTB (Bank Interest Deduction)
  let deduction80TTA_TTB = 0;
  const fdInterest = data.hasOtherIncome ? toNum(data.fdInterest) : 0;
  const savingsInterest = data.hasOtherIncome ? toNum(data.savingsInterest) : 0;

  if (data.ageGroup === 'senior' || data.ageGroup === 'superSenior') {
    // 80TTB covers both Savings and FD interest up to 50k
    deduction80TTA_TTB = Math.min(savingsInterest + fdInterest, c.CAP_80TTB);
  } else {
    // 80TTA covers only Savings interest up to 10k
    deduction80TTA_TTB = Math.min(savingsInterest, c.CAP_80TTA);
  }

  // Sum of all deductions
  const totalDeductions =
    standardDeduction +
    professionalTaxDeduction +
    hraExemption +
    deduction80C +
    deduction80D +
    deductionPersonalNPS +
    employerNPSDeduction +
    deductionHomeLoanInterest +
    deduction80TTA_TTB;

  const taxableIncome = Math.max(0, grossIncome - totalDeductions);

  // Get slabs based on age
  let slabs = c.OLD_REGIME_SLABS_BELOW60;
  if (data.ageGroup === 'senior') slabs = c.OLD_REGIME_SLABS_SENIOR;
  else if (data.ageGroup === 'superSenior') slabs = c.OLD_REGIME_SLABS_SUPER_SENIOR;

  const slabTax = applySlabs(taxableIncome, slabs);

  // Rebate under 87A (Old Regime): Income up to 5 Lakh gets rebate up to 12.5k (NOT for super seniors)
  const rebate = (data.ageGroup !== 'superSenior' && taxableIncome <= c.REBATE_87A_OLD_INCOME_LIMIT)
    ? Math.min(slabTax, c.REBATE_87A_OLD_MAX)
    : 0;

  const taxAfterRebate = Math.max(0, slabTax - rebate);
  const cess = Math.round(taxAfterRebate * c.CESS_RATE);
  const totalTax = taxAfterRebate + cess;

  return {
    grossIncome,
    taxableIncome,
    standardDeduction,
    professionalTaxDeduction,
    hraExemption,
    deduction80C,
    deduction80D,
    deductionPersonalNPS,
    employerNPSDeduction,
    deductionHomeLoanInterest,
    deduction80TTA_TTB,
    slabTax,
    rebate,
    marginalRelief: 0,
    cess,
    totalTax,
  };
}

// Compare regimes to find recommended option and savings
export function compareRegimes(newResult, oldResult) {
  const recommended = newResult.totalTax <= oldResult.totalTax ? 'new' : 'old';
  const savings = Math.abs(newResult.totalTax - oldResult.totalTax);
  return { recommended, savings };
}

// Calculate TDS status (payable / refund / settled)
export function calculateTDSPosition(totalTax, tdsDeducted) {
  if (tdsDeducted > totalTax) {
    return { type: 'refund', amount: tdsDeducted - totalTax };
  } else if (tdsDeducted < totalTax) {
    return { type: 'payable', amount: totalTax - tdsDeducted };
  } else {
    return { type: 'settled', amount: 0 };
  }
}

// Aggregated master tax calculator
export function computeTax(data) {
  const newRegime = calculateNewRegimeTax(data);
  const oldRegime = calculateOldRegimeTax(data);
  const { recommended, savings } = compareRegimes(newRegime, oldRegime);

  const employerTDS = data.hasTDS ? toNum(data.tdsDeducted) : 0;
  const bankTDS = (data.hasOtherIncome && toNum(data.fdInterest) > 0) ? toNum(data.bankTDS) : 0;
  const totalTDS = employerTDS + bankTDS;

  const activeTax = recommended === 'new' ? newRegime.totalTax : oldRegime.totalTax;
  const tds = calculateTDSPosition(activeTax, totalTDS);

  return {
    newRegime,
    oldRegime,
    recommended,
    savings,
    tds,
    tdsDeducted: totalTDS,
    employerTDS,
    bankTDS,
  };
}
