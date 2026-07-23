import React, { useState, useRef } from 'react';
import StepWrapper from '../StepWrapper.jsx';
import FrequencyInput from '../FrequencyInput.jsx';
import ConfusedLink from '../ConfusedLink.jsx';
import CommonQuestions from '../CommonQuestions.jsx';
import { toNum } from '../../utils.js';

export default function S06_OtherIncome({
  goNext,
  goBack,
  reset,
  step,
  progressStep,
  showProgress,
  TOTAL_PROGRESS,
  data,
  update,
}) {
  const [errors, setErrors] = useState({});
  const faqRef = useRef(null);

  const FAQ_ITEMS = [
    {
      q: 'Why is bank interest taxed?',
      a: 'Under Indian tax laws, interest earned on savings accounts, recurring deposits (RD), and Fixed Deposits (FD) is treated as "Income from Other Sources" and added to your gross income. It is taxed at your regular slab rates.',
    },
    {
      q: 'Are there any tax deductions on bank interest?',
      a: 'Yes, under the old tax regime, Section 80TTA allows a deduction of up to ₹10,000 on savings account interest for individuals below 60. For senior citizens (60+), Section 80TTB allows a deduction of up to ₹50,000 on both savings and FD interest. These are not available in the new regime.',
    },
    {
      q: 'What if the bank has already deducted TDS on my FD?',
      a: 'Even if the bank deducted TDS (usually 10%), you must report the gross interest earned. The TDS deducted is not a tax waiver; you will claim credit for it in the final TDS section of this calculator to reduce your tax due.',
    },
    {
      q: 'Do I need to declare PPF or EPF interest?',
      a: 'No. Interest earned on Public Provident Fund (PPF) is fully tax-exempt. EPF interest is also tax-exempt (unless your annual employee contributions exceed ₹2.5 Lakh). Do not declare them as other income.',
    },
    {
      q: 'What if I earned interest on joint accounts?',
      a: 'Interest income is taxable in the hands of the primary account holder. If you are the first holder, you should declare the full interest amount.',
    },
    {
      q: 'How do I find my exact interest earnings?',
      a: 'You can download the interest certificates from your banking apps, or download your Annual Information Statement (AIS) / Form 26AS from the Income Tax e-filing portal to see reported interest credits.',
    },
  ];

  const handleContinue = () => {
    if (data.hasOtherIncome === null) {
      setErrors({ hasOtherIncome: 'Please select if you received bank interest.' });
      return;
    }

    if (data.hasOtherIncome === true) {
      const nextErrors = {};
      // fdInterest and savingsInterest are optional, but if entered, they must be >= 0
      // We will allow blank entries as 0, but if both are blank/0, we ask them to enter at least one or select No.
      if (toNum(data.fdInterest) === 0 && toNum(data.savingsInterest) === 0) {
        nextErrors.fdInterest = 'Please enter an amount or select "No" above if you earned no interest.';
        nextErrors.savingsInterest = 'Please enter an amount or select "No" above if you earned no interest.';
      }

      if (Object.keys(nextErrors).length > 0) {
        setErrors(nextErrors);
        return;
      }
    }

    // If hasOtherIncome is No, clear the values
    if (data.hasOtherIncome === false) {
      update({
        fdInterest: '',
        savingsInterest: '',
        bankTDS: '', // Clear bank TDS too
      });
    }

    setErrors({});
    goNext();
  };

  const handleToggle = (val) => {
    update({ hasOtherIncome: val });
    setErrors({});
  };

  return (
    <StepWrapper
      goBack={goBack}
      reset={reset}
      step={step}
      progressStep={progressStep}
      showProgress={showProgress}
      TOTAL_PROGRESS={TOTAL_PROGRESS}
      data={data}
      stepName="Other Income"
    >
      <div className="space-y-6">
        {/* Section Header */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-xs shrink-0">
            💵
          </div>
          <div className="flex items-center justify-between w-full">
            <span className="text-xs font-medium text-indigo-600 uppercase tracking-wide">
              Other Income
            </span>
            <ConfusedLink faqRef={faqRef} label="What counts as interest income?" />
          </div>
        </div>

        {/* Heading */}
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-gray-900 leading-tight">
            Did your bank pay you any interest this year?
          </h2>
          <p className="text-sm text-gray-500 text-left">
            Interest from Fixed Deposits (FD) and Savings accounts is added to your taxable income. Many people forget this.
          </p>
        </div>

        {/* Explainer cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm space-y-1">
            <div className="text-base">🏦</div>
            <h4 className="text-xs font-bold text-gray-800">Fixed Deposit (FD)</h4>
            <p className="text-[11px] text-gray-400 leading-normal">
              Interest earned on locked-in deposits. Banks report this to the IT department automatically.
            </p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm space-y-1">
            <div className="text-base">💳</div>
            <h4 className="text-xs font-bold text-gray-800">Savings Account</h4>
            <p className="text-[11px] text-gray-400 leading-normal">
              Quarterly interest credited by the bank on your average balance. Tax-deductible up to limit.
            </p>
          </div>
        </div>

        {/* Yes/No Selector */}
        <div className="space-y-3 pt-2">
          <label className="block text-sm font-semibold text-gray-800">
            Did you earn any interest from FDs or savings accounts in FY 2025-26? <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleToggle(true)}
              className={`p-3 rounded-xl border-2 font-bold text-sm text-center transition-all focus:outline-none ${
                data.hasOtherIncome === true
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
              }`}
            >
              Yes, I earned interest
            </button>
            <button
              type="button"
              onClick={() => handleToggle(false)}
              className={`p-3 rounded-xl border-2 font-bold text-sm text-center transition-all focus:outline-none ${
                data.hasOtherIncome === false
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
              }`}
            >
              No interest earned
            </button>
          </div>
          {errors.hasOtherIncome && <p role="alert" className="text-xs font-semibold text-red-600">{errors.hasOtherIncome}</p>}
        </div>

        {/* Conditional Interest Inputs */}
        {data.hasOtherIncome === true && (
          <div className="reveal space-y-4 p-4 bg-blue-50 border border-blue-100 rounded-xl">
            <FrequencyInput
              id="fdInterestInput"
              label="Interest from Fixed Deposits (FD / RD)"
              value={data.fdInterest}
              onChange={(val) => update({ fdInterest: val })}
              placeholder="e.g. 12,000"
              hint="Add all FD interests together. Enter 0 if you have none."
              error={errors.fdInterest}
            />
            <FrequencyInput
              id="savingsInterestInput"
              label="Interest from Savings Accounts"
              value={data.savingsInterest}
              placeholder="e.g. 3,500"
              onChange={(val) => update({ savingsInterest: val })}
              hint="Usually a small quarterly credit. Check your statements. Enter 0 if negligible."
              error={errors.savingsInterest}
            />
            
            <div className="text-[11px] text-blue-700 bg-blue-100/50 p-2.5 rounded-lg border border-blue-200/40">
              💡 **Tip:** Open your bank app, download the statement, and search for "Interest Credit" entries to estimate.
            </div>
          </div>
        )}

        {/* Action Button */}
        <button
          onClick={handleContinue}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 active:from-indigo-800 active:to-purple-800 text-white font-bold py-3 px-6 rounded-xl text-sm transition-all shadow-md shadow-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 flex items-center justify-center gap-1"
        >
          <span>Continue</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* FAQ Section */}
        <CommonQuestions ref={faqRef} questions={FAQ_ITEMS} />
      </div>
    </StepWrapper>
  );
}
