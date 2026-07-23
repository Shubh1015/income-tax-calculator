import React, { useState, useRef } from 'react';
import StepWrapper from '../StepWrapper.jsx';
import CommonQuestions from '../CommonQuestions.jsx';

export default function S07_PaysRent({
  goNext,
  goBack,
  skipTo,
  reset,
  step,
  progressStep,
  showProgress,
  TOTAL_PROGRESS,
  data,
  update,
}) {
  const [error, setError] = useState('');
  const faqRef = useRef(null);

  const FAQ_ITEMS = [
    {
      q: 'Can I claim HRA if I pay rent to my parents?',
      a: 'Yes, you can pay rent to your parents and claim HRA exemption, provided they own the property, you pay them via bank transfer or cheque, and they declare this rent as rental income in their income tax returns. You cannot pay rent to your spouse.',
    },
    {
      q: 'Do I need rent receipts or landlord PAN?',
      a: 'Yes, if your annual rent exceeds ₹1,00,000, declaring your landlord\'s PAN is mandatory to claim the HRA tax benefit. Keeping monthly rent receipts and a rent agreement is highly recommended in case of an IT department audit.',
    },
    {
      q: 'What if I pay rent but don\'t receive HRA in my salary components?',
      a: 'If your employer does not pay you HRA, you can claim a tax deduction under Section 80GG (up to ₹60,000/year under the old regime). This calculator, however, primarily compares standard salaried HRA structures.',
    },
  ];

  const handleContinue = () => {
    if (data.paysRent === null) {
      setError('Please select whether you pay rent to continue.');
      return;
    }

    setError('');
    if (data.paysRent === false) {
      // Clear rent details and skip to step 9 (Investments)
      update({
        monthlyRent: '',
        cityType: null,
        hasHRAInSalary: null,
      });
      skipTo(9);
    } else {
      goNext();
    }
  };

  const handleToggle = (val) => {
    update({ paysRent: val });
    setError('');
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
      stepName="Housing"
    >
      <div className="space-y-6">
        {/* Section Header */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-xs shrink-0">
            🏠
          </div>
          <span className="text-xs font-medium text-indigo-600 uppercase tracking-wide">
            Housing
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-xl font-bold text-gray-900 leading-tight">
          Do you live in a rented house and personally pay the rent?
        </h2>

        {/* Yes/No Selector */}
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleToggle(true)}
              className={`py-4 rounded-xl border-2 font-bold text-sm text-center transition-all focus:outline-none ${
                data.paysRent === true
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              Yes, I pay rent
            </button>
            <button
              type="button"
              onClick={() => handleToggle(false)}
              className={`py-4 rounded-xl border-2 font-bold text-sm text-center transition-all focus:outline-none ${
                data.paysRent === false
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              No rent paid
            </button>
          </div>
          {error && <p role="alert" className="text-xs font-semibold text-red-600">{error}</p>}
        </div>

        {/* Conditional Amber Warning if No */}
        {data.paysRent === false && (
          <div role="alert" className="reveal bg-amber-50 border border-amber-200 text-amber-800 rounded-xl p-3.5 flex items-start gap-2 text-xs leading-relaxed text-left">
            <span className="text-base shrink-0 mt-0.5">⚠️</span>
            <div>
              <span className="font-bold block">No HRA Rent Exemption</span>
              Since you don't pay rent, you cannot claim HRA tax exemptions. Under the old regime, your entire HRA component will be fully taxable. Standard rules will still apply.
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

        {/* FAQs */}
        <CommonQuestions ref={faqRef} questions={FAQ_ITEMS} />
      </div>
    </StepWrapper>
  );
}
