import React from 'react';
import StepWrapper from '../StepWrapper.jsx';

export default function S02_FinancialYear({
  goNext,
  goBack,
  reset,
  step,
  progressStep,
  showProgress,
  TOTAL_PROGRESS,
  data,
}) {
  return (
    <StepWrapper
      goBack={goBack}
      reset={reset}
      step={step}
      progressStep={progressStep}
      showProgress={showProgress}
      TOTAL_PROGRESS={TOTAL_PROGRESS}
      data={data}
      stepName="Financial Year"
    >
      <div className="space-y-6">
        {/* Section Header */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-xs shrink-0">
            📅
          </div>
          <span className="text-xs font-medium text-indigo-600 uppercase tracking-wide">
            Financial Year
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-xl font-bold text-gray-900 leading-tight">
          Which financial year are you calculating tax for?
        </h2>

        {/* Pre-selected option card */}
        <div className="p-4 bg-indigo-50 border-2 border-indigo-600 rounded-xl relative flex items-center justify-between">
          <div>
            <div className="text-sm font-bold text-indigo-900">FY 2025-26</div>
            <div className="text-xs text-indigo-700 mt-0.5">April 2025 to March 2026</div>
          </div>
          {/* Custom Radio Circle - Selected */}
          <div className="w-5 h-5 rounded-full border-2 border-indigo-600 bg-indigo-600 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-white" />
          </div>
        </div>

        {/* Info text box */}
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-3.5 flex items-start gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-xs text-blue-700 leading-relaxed">
            This calculator is configured with the latest tax slab changes introduced in the Budget 2024 and updated policies applicable for FY 2025-26.
          </p>
        </div>

        {/* Action Button */}
        <button
          onClick={goNext}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 active:from-indigo-800 active:to-purple-800 text-white font-bold py-3 px-6 rounded-xl text-sm transition-all shadow-md shadow-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 flex items-center justify-center gap-1"
        >
          <span>Continue</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </StepWrapper>
  );
}
