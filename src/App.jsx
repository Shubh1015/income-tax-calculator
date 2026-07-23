import React, { useState } from 'react';
import S01_Landing from './components/steps/S01_Landing.jsx';
import S02_FinancialYear from './components/steps/S02_FinancialYear.jsx';
import S03_AgeGroup from './components/steps/S03_AgeGroup.jsx';
import S04_SalaryDetails from './components/steps/S04_SalaryDetails.jsx';
import S05_SalaryComponents from './components/steps/S05_SalaryComponents.jsx';
import S06_OtherIncome from './components/steps/S06_OtherIncome.jsx';
import S07_PaysRent from './components/steps/S07_PaysRent.jsx';
import S08_RentDetails from './components/steps/S08_RentDetails.jsx';
import S09_TaxSavingInvestments from './components/steps/S09_TaxSavingInvestments.jsx';
import S10_HealthInsurance from './components/steps/S10_HealthInsurance.jsx';
import S11_HomeLoan from './components/steps/S11_HomeLoan.jsx';
import S12_TDS from './components/steps/S12_TDS.jsx';
import S13_Calculating from './components/steps/S13_Calculating.jsx';
import S14_Results from './components/steps/S14_Results.jsx';
import StepWrapper from './components/StepWrapper.jsx';

const INITIAL_STATE = {
  fy: '2025-26',
  ageGroup: null,              // 'below60' | 'senior' | 'superSenior'
  basicSalaryMonthly: '',
  takeHomeSalaryMonthly: '',
  hasBonus: null,              // boolean | null
  bonus: '',                   // annual figure
  hasHRA: false,
  hraMonthly: '',
  hasProfTax: false,
  professionalTax: '',         // annual, capped at 2500 in engine
  hasEmployerNPS: false,
  employerNPS: '',             // annual, capped at 14% of basic in engine
  hasOtherIncome: null,        // boolean | null
  fdInterest: '',
  savingsInterest: '',
  paysRent: null,              // boolean | null
  monthlyRent: '',
  cityType: null,              // 'metro' | 'nonMetro'
  hasHRAInSalary: null,        // boolean | null
  investments80C: {
    epf: '',
    lic: '',
    ppf: '',
    elss: '',
    tuition: '',
    homeLoanPrincipal: '',
    nsc: '',
  },
  has80CItems: [],             // array of selected 80C keys e.g. ['epf', 'ppf']
  hasPersonalNPS: null,        // boolean | null
  personalNPS: '',             // annual
  hasSelfInsurance: null,      // boolean | null
  selfInsurancePremium: '',    // annual
  hasParentInsurance: null,    // boolean | null
  parentInsurancePremium: '',  // annual
  parentsAbove60: null,        // boolean | null
  hasHomeLoan: null,           // boolean | null
  loanOwnership: null,         // 'own' | 'joint' | 'other'
  homeLoanInterest: '',        // annual
  hasTDS: null,                // boolean | null
  tdsDeducted: '',             // employer TDS for the year
  bankTDS: '',                 // bank TDS on FD interest
};

export default function App() {
  const [step, setStep] = useState(1); // 1–14
  const [data, setData] = useState(INITIAL_STATE);
  const [results, setResults] = useState(null);

  function update(fields) {
    setData((prev) => ({ ...prev, ...fields }));
  }
  function goNext() {
    setStep((s) => s + 1);
  }
  function goBack() {
    setStep((s) => {
      if (s === 9 && !data.paysRent) return 7;
      return Math.max(1, s - 1);
    });
  }
  function skipTo(targetStep) {
    setStep(targetStep);
  }
  function reset() {
    setData(INITIAL_STATE);
    setResults(null);
    setStep(1);
  }

  const PROGRESS_STEPS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12]; // steps shown in progress
  const TOTAL_PROGRESS = 10;
  const progressStep = PROGRESS_STEPS.indexOf(step) + 1;
  const showProgress = PROGRESS_STEPS.includes(step);

  const sharedProps = {
    data,
    update,
    goNext,
    goBack,
    skipTo,
    step,
    progressStep,
    showProgress,
    TOTAL_PROGRESS,
    reset,
  };

  // Step names dictionary for progress indicator
  const STEP_NAMES = {
    3: 'Your Age Group',
    4: 'Salary Details',
    5: 'Salary Components',
    6: 'Other Income',
    7: 'Housing',
    8: 'Rent Details',
    9: 'Investments',
    10: 'Health Insurance',
    11: 'Home Loan',
    12: 'TDS Deducted',
  };

  const currentStepName = STEP_NAMES[step] || '';

  // Render wizard steps
  switch (step) {
    case 1:
      return <S01_Landing goNext={goNext} skipTo={skipTo} />;
    case 2:
      return <S02_FinancialYear {...sharedProps} />;
    case 3:
      return <S03_AgeGroup {...sharedProps} />;
    case 4:
      return <S04_SalaryDetails {...sharedProps} />;
    case 5:
      return <S05_SalaryComponents {...sharedProps} />;
    case 6:
      return <S06_OtherIncome {...sharedProps} />;
    case 7:
      return <S07_PaysRent {...sharedProps} />;
    case 8:
      return <S08_RentDetails {...sharedProps} />;
    case 9:
      return <S09_TaxSavingInvestments {...sharedProps} />;
    case 10:
      return <S10_HealthInsurance {...sharedProps} />;
    case 11:
      return <S11_HomeLoan {...sharedProps} />;
    case 12:
      return <S12_TDS {...sharedProps} />;
    case 13:
      return <S13_Calculating data={data} goNext={goNext} setResults={setResults} />;
    case 14:
      return <S14_Results data={data} results={results} skipTo={skipTo} reset={reset} />;
    
    // Placeholder rendering for future steps (built in subsequent phases)
    default:
      return (
        <StepWrapper {...sharedProps} stepName={currentStepName}>
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900 leading-tight">
              Step {step}: {currentStepName || 'Calculation Step'}
            </h2>
            <p className="text-sm text-gray-500">
              This input card is a placeholder for Phase 6. The calculations and deductions for this section will be implemented in subsequent phases.
            </p>
            <div className="flex gap-4">
              <button
                onClick={goBack}
                className="w-1/2 border border-gray-300 hover:bg-gray-100 text-gray-700 font-bold py-3 px-6 rounded-xl text-sm transition-colors focus:outline-none"
              >
                Go Back
              </button>
              <button
                onClick={step === 14 ? reset : goNext}
                className="w-1/2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl text-sm transition-colors focus:outline-none"
              >
                {step === 14 ? 'Start Over' : 'Continue Placeholder'}
              </button>
            </div>
          </div>
        </StepWrapper>
      );
  }
}
