import React, { useState, useRef } from 'react';
import StepWrapper from '../StepWrapper.jsx';
import CommonQuestions from '../CommonQuestions.jsx';

export default function S03_AgeGroup({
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
  const [error, setError] = useState('');
  const faqRef = useRef(null);

  const AGE_OPTIONS = [
    {
      value: 'below60',
      label: 'Below 60 years',
      tag: '',
      description: 'Basic exemption: ₹2,50,000 under old regime',
    },
    {
      value: 'senior',
      label: '60 to 79 years',
      tag: 'Senior Citizen',
      description: 'Basic exemption: ₹3,00,000 under old regime',
    },
    {
      value: 'superSenior',
      label: '80 years or above',
      tag: 'Super Senior Citizen',
      description: 'Basic exemption: ₹5,00,000 under old regime',
    },
  ];

  const FAQ_ITEMS = [
    {
      q: 'Does age affect tax calculation?',
      a: 'Yes, under the old tax regime, senior citizens (60-79 years) get a higher basic tax exemption limit of ₹3,00,000, and super senior citizens (80+ years) get ₹5,00,000. In the new regime, the basic exemption is ₹4,00,000 for everyone regardless of age.',
    },
    {
      q: 'How is my age calculated for this financial year?',
      a: 'For the financial year 2025-26, if you turn 60 at any point between April 1, 2025, and March 31, 2026, you qualify as a Senior Citizen. If you turn 80 in this period, you qualify as a Super Senior Citizen.',
    },
    {
      q: 'Can I claim Senior Citizen benefits if I am 59 years old?',
      a: 'No, you must have completed 60 years of age during the financial year (on or before March 31, 2026) to claim senior citizen benefits.',
    },
  ];

  function handleContinue() {
    if (!data.ageGroup) {
      setError('Please select your age group to continue.');
      return;
    }
    setError('');
    goNext();
  }

  function handleSelect(val) {
    update({ ageGroup: val });
    setError('');
  }

  return (
    <StepWrapper
      goBack={goBack}
      reset={reset}
      step={step}
      progressStep={progressStep}
      showProgress={showProgress}
      TOTAL_PROGRESS={TOTAL_PROGRESS}
      data={data}
      stepName="Your Age Group"
    >
      <div className="space-y-6">
        {/* Section Header */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-xs shrink-0">
            🎂
          </div>
          <span className="text-xs font-medium text-indigo-600 uppercase tracking-wide">
            About You
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-xl font-bold text-gray-900 leading-tight">
          Which age group do you fall in?
        </h2>

        {/* Age Group Options */}
        <div className="space-y-3">
          {AGE_OPTIONS.map((opt) => {
            const isSelected = data.ageGroup === opt.value;
            return (
              <div
                key={opt.value}
                onClick={() => handleSelect(opt.value)}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-start gap-3 ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50'
                    : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                {/* Radio Circle */}
                <div
                  className={`w-5 h-5 rounded-full border-2 mt-0.5 shrink-0 flex items-center justify-center transition-all ${
                    isSelected ? 'border-indigo-600 bg-indigo-600' : 'border-gray-300 bg-white'
                  }`}
                >
                  {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                </div>

                {/* Option Text */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-sm font-bold ${isSelected ? 'text-indigo-900' : 'text-gray-900'}`}>
                      {opt.label}
                    </span>
                    {opt.tag && (
                      <span className="text-[10px] font-semibold text-indigo-600 bg-indigo-100/60 px-2 py-0.5 rounded">
                        {opt.tag}
                      </span>
                    )}
                  </div>
                  <p className={`text-xs mt-1 ${isSelected ? 'text-indigo-700' : 'text-gray-500'}`}>
                    {opt.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Error Alert */}
        {error && (
          <p role="alert" className="text-xs font-semibold text-red-600">
            {error}
          </p>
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
