import React, { useState, useRef } from 'react';
import StepWrapper from '../StepWrapper.jsx';
import NumberInput from '../NumberInput.jsx';
import CommonQuestions from '../CommonQuestions.jsx';
import { toNum } from '../../utils.js';

export default function S11_HomeLoan({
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
      q: 'What is the limit for claiming home loan interest?',
      a: 'Under Section 24(b) of the old tax regime, the maximum interest deduction allowed for a self-occupied property is ₹2,00,000 per financial year. Any excess interest paid is not tax-deductible. This deduction is not available under the new regime.',
    },
    {
      q: 'Can co-borrowers claim the home loan benefits?',
      a: 'Yes, if you have a joint home loan and are also a co-owner of the property, both you and your co-borrower can claim the deduction up to ₹2,00,000 each for interest (under Section 24b) and up to ₹1,50,000 each for principal (under Section 80C) in proportion to your ownership shares.',
    },
    {
      q: 'Can I claim both HRA and home loan deductions?',
      a: 'Yes, you can claim both HRA and home loan interest deductions if you live in a rented house in one city (e.g. for work) and own a house in another city, or if you reside in a rented property because your owned property is too far from your workplace.',
    },
    {
      q: 'Where do I find the exact interest paid?',
      a: 'You can download the annual "Home Loan Interest Certificate" or "EMI Certificate" from your lender\'s portal. It lists the exact division of principal and interest paid during the financial year.',
    },
    {
      q: 'Can I claim interest if the property is still under construction?',
      a: 'No. You can only start claiming interest deductions once the construction is completed and you obtain the possession certificate. Pre-construction interest can be accumulated and claimed in 5 equal yearly installments starting from the year construction finishes.',
    },
  ];

  const handleToggle = (val) => {
    update({
      hasHomeLoan: val,
      loanOwnership: null,
      homeLoanInterest: '',
    });
    setErrors({});
  };

  const handleOwnershipChange = (val) => {
    update({
      loanOwnership: val,
      homeLoanInterest: '',
    });
    setErrors({});
  };

  const handleContinue = () => {
    const nextErrors = {};

    if (data.hasHomeLoan === null) {
      nextErrors.hasHomeLoan = 'Please select if you have a home loan.';
    } else if (data.hasHomeLoan === true) {
      if (!data.loanOwnership) {
        nextErrors.loanOwnership = 'Please select the loan ownership type.';
      } else if (
        (data.loanOwnership === 'own' || data.loanOwnership === 'joint') &&
        toNum(data.homeLoanInterest) <= 0
      ) {
        nextErrors.homeLoanInterest = 'Interest paid amount is required.';
      }
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    goNext();
  };

  const OWNERSHIP_OPTIONS = [
    { value: 'own', label: 'In my name only' },
    { value: 'joint', label: 'Joint with spouse or co-borrower' },
    { value: 'other', label: 'In someone else\'s name' },
  ];

  return (
    <StepWrapper
      goBack={goBack}
      reset={reset}
      step={step}
      progressStep={progressStep}
      showProgress={showProgress}
      TOTAL_PROGRESS={TOTAL_PROGRESS}
      data={data}
      stepName="Home Loan"
    >
      <div className="space-y-6 font-sans">
        {/* Section Header */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-xs shrink-0">
            🏡
          </div>
          <div className="flex items-center justify-between w-full">
            <span className="text-xs font-medium text-indigo-600 uppercase tracking-wide">
              Home Loan
            </span>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              Section 24(b) · Old Regime Only
            </span>
          </div>
        </div>

        {/* Heading */}
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-gray-900 leading-tight text-left">
            Do you have a home loan for a house you currently live in?
          </h2>
          <p className="text-xs text-gray-500 text-left">
            Home loan interest reduces taxable income under the old regime only, up to a maximum of ₹2,00,000 for self-occupied properties.
          </p>
        </div>

        {/* Yes/No Selector */}
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleToggle(true)}
              className={`py-4 rounded-xl border-2 font-bold text-sm text-center transition-all focus:outline-none ${
                data.hasHomeLoan === true
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              Yes, I have a loan
            </button>
            <button
              type="button"
              onClick={() => handleToggle(false)}
              className={`py-4 rounded-xl border-2 font-bold text-sm text-center transition-all focus:outline-none ${
                data.hasHomeLoan === false
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              No home loan
            </button>
          </div>
          {errors.hasHomeLoan && <p role="alert" className="text-xs font-semibold text-red-600">{errors.hasHomeLoan}</p>}
        </div>

        {/* Conditional Ownership details */}
        {data.hasHomeLoan === true && (
          <div className="reveal space-y-4 pt-2 text-left">
            <fieldset className="space-y-2.5">
              <legend className="text-sm font-semibold text-gray-800">
                Is this loan in your name? <span className="text-red-500">*</span>
              </legend>
              <div className="grid grid-cols-1 gap-3">
                {OWNERSHIP_OPTIONS.map((opt) => {
                  const isSelected = data.loanOwnership === opt.value;
                  return (
                    <div
                      key={opt.value}
                      onClick={() => handleOwnershipChange(opt.value)}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-start gap-3 ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50'
                          : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full border-2 mt-0.5 shrink-0 flex items-center justify-center transition-all ${
                          isSelected ? 'border-indigo-600 bg-indigo-600' : 'border-gray-300 bg-white'
                        }`}
                      >
                        {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>
                      <span className={`text-sm font-bold ${isSelected ? 'text-indigo-900' : 'text-gray-900'}`}>
                        {opt.label}
                      </span>
                    </div>
                  );
                })}
              </div>
              {errors.loanOwnership && <p role="alert" className="text-xs font-semibold text-red-600">{errors.loanOwnership}</p>}
            </fieldset>

            {/* Other Name warning */}
            {data.loanOwnership === 'other' && (
              <div role="alert" className="reveal bg-amber-50 border border-amber-200 text-amber-800 rounded-xl p-3.5 flex items-start gap-2 text-xs leading-relaxed">
                <span className="text-base shrink-0 mt-0.5">⚠️</span>
                <div>
                  <span className="font-bold block">Deduction Not Claimable</span>
                  You cannot claim this deduction. Under Section 24(b), the loan must be in your name to claim tax benefits. Even if you pay the EMIs, you cannot claim interest deductions unless you are a co-borrower and co-owner of the property.
                </div>
              </div>
            )}

            {/* Interest Input for Own/Joint */}
            {(data.loanOwnership === 'own' || data.loanOwnership === 'joint') && (
              <div className="reveal space-y-3 p-4 bg-indigo-50/30 border border-indigo-100/60 rounded-xl">
                <NumberInput
                  id="homeLoanInterestInput"
                  label="How much interest did you pay on this home loan last year?"
                  value={data.homeLoanInterest}
                  onChange={(val) => {
                    update({ homeLoanInterest: val });
                    if (errors.homeLoanInterest) {
                      setErrors((prev) => {
                        const copy = { ...prev };
                        delete copy.homeLoanInterest;
                        return copy;
                      });
                    }
                  }}
                  required
                  placeholder="e.g. 1,80,000"
                  note="Cap: ₹2,00,000. Check your bank's home loan interest certificate."
                  error={errors.homeLoanInterest}
                  hint={
                    data.loanOwnership === 'joint'
                      ? 'Enter only your share — typically 50% of total interest. Each co-borrower can claim up to ₹2,00,000.'
                      : undefined
                  }
                />
              </div>
            )}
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

        {/* FAQs */}
        <CommonQuestions ref={faqRef} questions={FAQ_ITEMS} />
      </div>
    </StepWrapper>
  );
}
