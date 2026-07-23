import React, { useState, useRef } from 'react';
import StepWrapper from '../StepWrapper.jsx';
import NumberInput from '../NumberInput.jsx';
import CommonQuestions from '../CommonQuestions.jsx';
import { toNum } from '../../utils.js';

export default function S12_TDS({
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

  const fdInterest = data.hasOtherIncome ? toNum(data.fdInterest) : 0;
  const showBankTDS = data.hasOtherIncome && fdInterest > 0;

  const FAQ_ITEMS = [
    {
      q: 'What is TDS (Tax Deducted at Source)?',
      a: 'TDS is a mechanism where tax is deducted directly at the source of your income (like by your employer on salary, or by banks on FD interest) and deposited to the Government on your behalf. It represents tax you have already paid.',
    },
    {
      q: 'Where do I find my total TDS deducted by my employer?',
      a: 'You can find it on your monthly salary slips under the deductions column (labeled "Income Tax" or "TDS"). At the end of the year, it is summarized in Part A of Form 16 or on your Form 26AS statement.',
    },
    {
      q: 'What is Form 16?',
      a: 'Form 16 is a certificate issued annually by your employer summarizing the total salary paid to you and the tax (TDS) deducted and deposited on your behalf during the financial year.',
    },
    {
      q: 'Why did the bank deduct TDS on my FD interest?',
      a: 'Banks are legally required to deduct 10% TDS on FD interest if your interest income exceeds ₹40,000 (₹50,000 for senior citizens) across bank branches. If you do not provide your PAN, the bank will deduct 20% TDS.',
    },
    {
      q: 'What if my total income is not taxable but the bank still deducted TDS?',
      a: 'If your total taxable income is below the exemption limit (₹7L / ₹3L depending on regime/age), you can submit Form 15G (Form 15H for senior citizens) to the bank at the start of the year to prevent them from deducting TDS.',
    },
    {
      q: 'What if I don\'t know the exact TDS amount?',
      a: 'You can check your Form 26AS or Annual Information Statement (AIS) on the Income Tax e-filing portal. They show all tax credits deposited against your PAN. Alternatively, you can enter an estimate for now.',
    },
    {
      q: 'What happens if I enter an incorrect TDS amount?',
      a: 'This calculator is purely for estimation. Entering a wrong amount here will not affect your official records, but you must enter the exact matching figures from Form 16 / 26AS when actually filing your tax returns.',
    },
  ];

  const handleToggle = (val) => {
    update({
      hasTDS: val,
      tdsDeducted: '',
    });
    setErrors({});
  };

  const handleContinue = () => {
    const nextErrors = {};

    if (data.hasTDS === null) {
      nextErrors.hasTDS = 'Please select if tax is deducted from your salary.';
    } else if (data.hasTDS === true && toNum(data.tdsDeducted) <= 0) {
      nextErrors.tdsDeducted = 'Employer TDS amount is required.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    goNext();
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
      stepName="TDS Deducted"
    >
      <div className="space-y-6 font-sans">
        {/* Section Header */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-xs shrink-0">
            🧾
          </div>
          <span className="text-xs font-medium text-indigo-600 uppercase tracking-wide">
            Almost done
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-xl font-bold text-gray-900 leading-tight text-left">
          Does your employer deduct income tax from your salary every month?
        </h2>

        {/* Explainer Box */}
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-xs text-left leading-relaxed text-blue-800 space-y-2">
          <div className="font-bold text-blue-900">How to find this:</div>
          <ol className="list-decimal list-inside space-y-1 text-blue-700">
            <li>Open a recent salary slip or check your annual Form 16.</li>
            <li>Look for "TDS", "Income Tax", or "IT" in the deductions panel.</li>
            <li>Enter the total amount deducted for the financial year.</li>
            <li>Don't worry if you don't know the exact sum — an estimate works fine!</li>
          </ol>
        </div>

        {/* Yes/No Selector */}
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleToggle(true)}
              className={`py-4 rounded-xl border-2 font-bold text-sm text-center transition-all focus:outline-none ${
                data.hasTDS === true
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              Yes, tax is deducted
            </button>
            <button
              type="button"
              onClick={() => handleToggle(false)}
              className={`py-4 rounded-xl border-2 font-bold text-sm text-center transition-all focus:outline-none ${
                data.hasTDS === false
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              No, no tax deducted
            </button>
          </div>
          {errors.hasTDS && <p role="alert" className="text-xs font-semibold text-red-600">{errors.hasTDS}</p>}
        </div>

        {/* Employer TDS Input */}
        {data.hasTDS === true && (
          <div className="reveal p-4 bg-blue-50/50 border border-blue-100 rounded-xl text-left">
            <NumberInput
              id="tdsDeductedInput"
              label="Total employer TDS deducted for the year"
              value={data.tdsDeducted}
              onChange={(val) => {
                update({ tdsDeducted: val });
                if (errors.tdsDeducted) {
                  setErrors((prev) => {
                    const copy = { ...prev };
                    delete copy.tdsDeducted;
                    return copy;
                  });
                }
              }}
              required
              placeholder="e.g. 80,000"
              hint="Check Form 16 Part A or multiply your monthly slip IT deduction by 12."
              error={errors.tdsDeducted}
            />
          </div>
        )}

        {/* No TDS warning */}
        {data.hasTDS === false && (
          <div role="alert" className="reveal bg-amber-50 border border-amber-200 text-amber-800 rounded-xl p-3.5 flex items-start gap-2 text-xs leading-relaxed text-left">
            <span className="text-base shrink-0 mt-0.5">⚠️</span>
            <div>
              <span className="font-bold block">Full Tax Liability Due</span>
              Without TDS credits, you will have to pay the entire calculated tax amount (plus potential interest under Section 234) at the time of filing your tax return.
            </div>
          </div>
        )}

        {/* Conditional Bank TDS Section */}
        {showBankTDS && (
          <div className="reveal p-4 bg-blue-50 border border-blue-100 rounded-xl text-left space-y-3">
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-blue-900">TDS on FD Interest</h4>
              <p className="text-[10px] text-blue-700 leading-normal">
                If your annual FD interest exceeded ₹40,000 (₹50,000 for senior citizens), the bank may have deducted 10% TDS automatically.
              </p>
            </div>
            <NumberInput
              id="bankTDSInput"
              label="Did the bank deduct TDS on your FD interest? If yes, how much?"
              value={data.bankTDS}
              onChange={(val) => update({ bankTDS: val })}
              placeholder="e.g. 2,400"
              hint="Optional. Leave blank or enter 0 if the bank did not deduct TDS."
            />
          </div>
        )}

        {/* Green Calculate CTA Button */}
        <button
          onClick={handleContinue}
          className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 active:from-green-800 active:to-emerald-800 text-white font-bold py-3.5 px-6 rounded-xl text-sm transition-all shadow-md shadow-green-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 flex items-center justify-center gap-1.5"
        >
          <span>Calculate My Tax</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* FAQs */}
        <CommonQuestions ref={faqRef} questions={FAQ_ITEMS} />
      </div>
    </StepWrapper>
  );
}
