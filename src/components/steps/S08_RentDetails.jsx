import React, { useState, useRef } from 'react';
import StepWrapper from '../StepWrapper.jsx';
import NumberInput from '../NumberInput.jsx';
import CommonQuestions from '../CommonQuestions.jsx';
import { toNum } from '../../utils.js';

export default function S08_RentDetails({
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
      q: 'Which cities qualify as "Metro" for HRA calculations?',
      a: 'Under Indian Income Tax rules, only Delhi, Mumbai, Kolkata, and Chennai qualify as Metro cities (allowing 50% of Basic Pay as HRA cap). All other major IT hubs like Bangalore, Hyderabad, Pune, Noida, and Gurgaon are considered "Non-Metro" (allowing 40% of Basic Pay as HRA cap).',
    },
    {
      q: 'Why does "HRA in salary slip" matter?',
      a: 'To claim HRA exemption under Section 10(13A), HRA must be a distinct component of your salary earnings. If your employer does not provide HRA, you cannot claim this exemption, and rent paid will not reduce your taxable income under corporate HRA rules.',
    },
    {
      q: 'What if I pay rent for only a portion of the year?',
      a: 'Calculate your average monthly rent across the months you actually paid rent, and enter it. Note that HRA exemption is calculated on a pro-rata basis for the period the rent was paid.',
    },
    {
      q: 'Can I claim HRA if my landlord is a relative?',
      a: 'Yes, but the transaction must be genuine. You must have a lease agreement, make bank transfers, your landlord must file taxes reporting this rental income, and if the annual rent exceeds ₹1 Lakh, your landlord\'s PAN is required.',
    },
  ];

  const handleContinue = () => {
    const nextErrors = {};

    if (toNum(data.monthlyRent) <= 0) {
      nextErrors.monthlyRent = 'Monthly rent amount is required.';
    }
    if (data.cityType === null) {
      nextErrors.cityType = 'Please select your city type.';
    }
    if (data.hasHRAInSalary === null) {
      nextErrors.hasHRAInSalary = 'Please select if HRA is present in your salary slip.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    goNext();
  };

  const setField = (field, val) => {
    update({ [field]: val });
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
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
      stepName="Rent Details"
    >
      <div className="space-y-6">
        {/* Section Header */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-xs shrink-0">
            🏠
          </div>
          <span className="text-xs font-medium text-indigo-600 uppercase tracking-wide">
            Rent Details
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-xl font-bold text-gray-900 leading-tight">
          Tell us about your rent
        </h2>

        {/* Monthly Rent Input */}
        <NumberInput
          id="monthlyRentInput"
          label="How much rent do you pay per month?"
          value={data.monthlyRent}
          onChange={(val) => setField('monthlyRent', val)}
          required
          placeholder="e.g. 15,000"
          error={errors.monthlyRent}
        />

        {/* Metro/Non-metro Radio Buttons */}
        <div className="space-y-2 text-left">
          <label className="block text-sm font-medium text-gray-700">
            Where is the rented house located? <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Metro */}
            <div
              onClick={() => setField('cityType', 'metro')}
              className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-start gap-3 ${
                data.cityType === 'metro'
                  ? 'border-indigo-600 bg-indigo-50'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full border-2 mt-0.5 shrink-0 flex items-center justify-center transition-all ${
                  data.cityType === 'metro' ? 'border-indigo-600 bg-indigo-600' : 'border-gray-300 bg-white'
                }`}
              >
                {data.cityType === 'metro' && <div className="w-2 h-2 rounded-full bg-white" />}
              </div>
              <div>
                <span className={`text-sm font-bold block ${data.cityType === 'metro' ? 'text-indigo-900' : 'text-gray-950'}`}>
                  Metro City
                </span>
                <span className="text-xs text-gray-400">Delhi, Mumbai, Kolkata, Chennai (Allows 50% HRA cap)</span>
              </div>
            </div>

            {/* Non-Metro */}
            <div
              onClick={() => setField('cityType', 'nonMetro')}
              className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-start gap-3 ${
                data.cityType === 'nonMetro'
                  ? 'border-indigo-600 bg-indigo-50'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full border-2 mt-0.5 shrink-0 flex items-center justify-center transition-all ${
                  data.cityType === 'nonMetro' ? 'border-indigo-600 bg-indigo-600' : 'border-gray-300 bg-white'
                }`}
              >
                {data.cityType === 'nonMetro' && <div className="w-2 h-2 rounded-full bg-white" />}
              </div>
              <div>
                <span className={`text-sm font-bold block ${data.cityType === 'nonMetro' ? 'text-indigo-900' : 'text-gray-950'}`}>
                  Non-Metro City
                </span>
                <span className="text-xs text-gray-400">Bangalore, Pune, Hyderabad, Gurgaon, etc. (Allows 40% HRA cap)</span>
              </div>
            </div>
          </div>
          {errors.cityType && <p role="alert" className="text-xs font-semibold text-red-600">{errors.cityType}</p>}
        </div>

        {/* HRA in Salary Toggle */}
        <div className="space-y-3 pt-2 text-left">
          <label className="block text-sm font-medium text-gray-700">
            Is HRA mentioned as an allowance on your salary slip? <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setField('hasHRAInSalary', true)}
              className={`p-3 rounded-xl border-2 font-bold text-sm text-center transition-all focus:outline-none ${
                data.hasHRAInSalary === true
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              Yes, I receive HRA
            </button>
            <button
              type="button"
              onClick={() => setField('hasHRAInSalary', false)}
              className={`p-3 rounded-xl border-2 font-bold text-sm text-center transition-all focus:outline-none ${
                data.hasHRAInSalary === false
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              No HRA in salary
            </button>
          </div>
          {errors.hasHRAInSalary && <p role="alert" className="text-xs font-semibold text-red-600">{errors.hasHRAInSalary}</p>}
        </div>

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
