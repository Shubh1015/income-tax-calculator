import { computeTax } from './src/taxEngine.js';

// Base clean payload
const getBaseData = () => ({
  fy: '2025-26',
  ageGroup: 'below60',
  takeHomeSalaryMonthly: '0',
  basicSalaryMonthly: '0',
  hasBonus: false,
  bonus: '',
  hasOtherIncome: false,
  fdInterest: '',
  savingsInterest: '',
  hasHRA: false,
  hraMonthly: '',
  hasProfTax: false,
  professionalTax: '',
  hasEmployerNPS: false,
  employerNPS: '',
  paysRent: false,
  monthlyRent: '',
  cityType: null,
  hasHRAInSalary: null,
  has80CItems: [],
  investments80C: {},
  hasPersonalNPS: false,
  personalNPS: '',
  hasSelfInsurance: null,
  selfInsurancePremium: '',
  hasParentInsurance: null,
  parentInsurancePremium: '',
  parentsAbove60: null,
  hasHomeLoan: null,
  loanOwnership: null,
  homeLoanInterest: '',
  hasTDS: null,
  tdsDeducted: '',
  bankTDS: '',
});

const scenarios = [
  {
    name: '1. Gross ₹10L, no deductions -> New Regime wins (Budget 2025 = ₹0 tax)',
    data: {
      ...getBaseData(),
      takeHomeSalaryMonthly: String(10_00_000 / 12),
      basicSalaryMonthly: String(5_00_000 / 12),
    },
    validate: (res) => res.recommended === 'new' && res.newRegime.totalTax === 0,
  },
  {
    name: '2. Gross ₹10L, max deductions -> New Regime still wins under Budget 2025 due to ₹12L rebate limit (₹0 tax)',
    data: {
      ...getBaseData(),
      takeHomeSalaryMonthly: String(10_00_000 / 12),
      basicSalaryMonthly: String(4_80_000 / 12),
      hasHRA: true,
      hraMonthly: String(2_40_000 / 12),
      paysRent: true,
      monthlyRent: String(2_40_000 / 12),
      cityType: 'metro',
      hasHRAInSalary: true,
      has80CItems: ['ppf'],
      investments80C: { ppf: 150000 },
      hasPersonalNPS: true,
      personalNPS: '50000',
      hasSelfInsurance: true,
      selfInsurancePremium: '25000',
      hasParentInsurance: false,
    },
    validate: (res) => res.recommended === 'new' && res.newRegime.totalTax === 0 && res.oldRegime.totalTax === 19864,
  },
  {
    name: '3. Gross ₹12.75L, new regime',
    data: {
      ...getBaseData(),
      takeHomeSalaryMonthly: String(12_75_000 / 12),
      basicSalaryMonthly: String(6_00_000 / 12),
    },
    validate: (res) => res.newRegime.totalTax === 0,
  },
  {
    name: '4. Gross ₹12L exactly, new regime',
    data: {
      ...getBaseData(),
      takeHomeSalaryMonthly: String(12_00_000 / 12),
      basicSalaryMonthly: String(6_00_000 / 12),
    },
    validate: (res) => res.newRegime.totalTax === 0,
  },
  {
    name: '5. Gross ₹12.01L taxable (excl. std deduction, i.e., gross = 12.76L)',
    data: {
      ...getBaseData(),
      takeHomeSalaryMonthly: String(12_76_000 / 12),
      basicSalaryMonthly: String(6_00_000 / 12),
    },
    validate: (res) => res.newRegime.totalTax === 1040, // 1,000 tax + 4% cess = 1,040
  },
  {
    name: '6. Senior (60-79), ₹3L gross old (no salary standard deduction)',
    data: {
      ...getBaseData(),
      ageGroup: 'senior',
      hasOtherIncome: true,
      fdInterest: '300000',
      savingsInterest: '0',
    },
    validate: (res) => res.oldRegime.totalTax === 0,
  },
  {
    name: '7. Super senior (80+), ₹5L gross old (no salary standard deduction)',
    data: {
      ...getBaseData(),
      ageGroup: 'superSenior',
      hasOtherIncome: true,
      fdInterest: '500000',
      savingsInterest: '0',
    },
    validate: (res) => res.oldRegime.totalTax === 0,
  },
  {
    name: '8. Super senior, ₹6.1L gross interest old (5.1L taxable after 50k standard and 50k 80TTB)',
    data: {
      ...getBaseData(),
      ageGroup: 'superSenior',
      hasOtherIncome: true,
      fdInterest: '610000',
      savingsInterest: '0',
    },
    validate: (res) => res.oldRegime.totalTax === 2080, // 2,000 tax + 80 cess = 2,080
  },
  {
    name: '9. FD interest ₹20K, senior, old (no salary)',
    data: {
      ...getBaseData(),
      ageGroup: 'senior',
      hasOtherIncome: true,
      fdInterest: '20000',
    },
    validate: (res) => res.oldRegime.deduction80TTA_TTB === 20000,
  },
  {
    name: '10. TDS ₹50K, totalTax ₹0 (taxable = 9.25L, i.e., gross = 10L)',
    data: {
      ...getBaseData(),
      takeHomeSalaryMonthly: String(10_00_000 / 12),
      basicSalaryMonthly: String(5_00_000 / 12),
      hasTDS: true,
      tdsDeducted: '50000',
    },
    validate: (res) => res.tds.type === 'refund' && res.tds.amount === 50000,
  },
  {
    name: '11. Professional tax ₹2,500, new regime',
    data: {
      ...getBaseData(),
      takeHomeSalaryMonthly: '50000',
      basicSalaryMonthly: '25000',
      hasProfTax: true,
      professionalTax: '2500',
    },
    validate: (res) => res.newRegime.professionalTaxDeduction === 0,
  },
  {
    name: '12. Professional tax ₹2,500, old regime',
    data: {
      ...getBaseData(),
      takeHomeSalaryMonthly: '50000',
      basicSalaryMonthly: '25000',
      hasProfTax: true,
      professionalTax: '2500',
    },
    validate: (res) => res.oldRegime.professionalTaxDeduction === 2500,
  },
  {
    name: '13. 80C ₹2L entered is capped',
    data: {
      ...getBaseData(),
      takeHomeSalaryMonthly: '50000',
      has80CItems: ['ppf'],
      investments80C: { ppf: 200000 },
    },
    validate: (res) => res.oldRegime.deduction80C === 150000,
  },
  {
    name: '14. Home loan in someone else\'s name',
    data: {
      ...getBaseData(),
      hasHomeLoan: true,
      loanOwnership: 'other',
      homeLoanInterest: '100000',
    },
    validate: (res) => res.oldRegime.deductionHomeLoanInterest === 0,
  },
  {
    name: '15. New regime, no employer NPS',
    data: {
      ...getBaseData(),
      takeHomeSalaryMonthly: '50000',
      hasEmployerNPS: false,
    },
    validate: (res) => res.newRegime.employerNPSDeduction === 0 && res.newRegime.standardDeduction === 75000,
  },
  {
    name: '16. Cess when tax = 0 (after 87A)',
    data: {
      ...getBaseData(),
      takeHomeSalaryMonthly: String(12_00_000 / 12),
    },
    validate: (res) => res.newRegime.cess === 0 && res.newRegime.totalTax === 0,
  },
  {
    name: '17. Equal tax both regimes',
    data: {
      ...getBaseData(),
      takeHomeSalaryMonthly: String(75_000 / 12), // gross under exemption limits
    },
    validate: (res) => res.recommended === 'new' && res.savings === 0,
  },
];

console.log('--- Starting Programmatic Verification of Tax Scenarios ---');
let passed = 0;
scenarios.forEach((scen) => {
  try {
    const results = computeTax(scen.data);
    const ok = scen.validate(results);
    if (ok) {
      console.log(`✅ [PASSED] ${scen.name}`);
      passed++;
    } else {
      console.error(`❌ [FAILED] ${scen.name}`);
      console.error('Calculated Result Details:', JSON.stringify(results, null, 2));
    }
  } catch (err) {
    console.error(`💥 [ERROR] ${scen.name} threw error:`, err);
  }
});

console.log(`\nVerification Summary: ${passed} / ${scenarios.length} scenarios passed.`);
if (passed === scenarios.length) {
  console.log('🎉 ALL TAX CORRECTNESS TESTS PASSED ACCORDING TO SPEC!');
} else {
  process.exit(1);
}
