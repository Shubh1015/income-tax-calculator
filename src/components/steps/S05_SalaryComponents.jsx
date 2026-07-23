import React, { useState, useRef } from 'react';
import StepWrapper from '../StepWrapper.jsx';
import NumberInput from '../NumberInput.jsx';
import FrequencyInput from '../FrequencyInput.jsx';
import ConfusedLink from '../ConfusedLink.jsx';
import CommonQuestions from '../CommonQuestions.jsx';
import { toNum } from '../../utils.js';

export default function S05_SalaryComponents({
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
      q: 'What is HRA and who can claim it?',
      a: 'HRA stands for House Rent Allowance. It is an allowance paid by employers to help cover rental accommodation. You can claim tax exemption on HRA under Section 10(13A) of the old regime only, and only if you live in rented housing and pay rent.',
    },
    {
      q: 'What is Professional Tax (PT)?',
      a: 'Professional tax is a state-level tax levied on professions and employment. It is deducted monthly from your salary slip (usually ₹200/month, capped at ₹2,500/year). It is eligible for deduction from gross income under Section 16(iii) in the old regime only.',
    },
    {
      q: 'What is Employer NPS contribution?',
      a: 'Employer NPS is the amount your company contributes to your National Pension System (NPS) account under Section 80CCD(2). It is tax-free in both regimes, capped at 14% of your basic salary for central government or corporate employees.',
    },
    {
      q: 'Can I select these if they are not in my salary slip?',
      a: 'No. Only check these components if they are explicitly mentioned on your salary slip or CTC package breakdown. Otherwise, leave them unchecked.',
    },
    {
      q: 'Does my company EPF count as Employer NPS?',
      a: 'No. Employee Provident Fund (EPF) is separate and will be entered under Section 80C investments in later steps. This section is strictly for NPS (National Pension System).',
    },
  ];

  const toggleComponent = (key) => {
    const nextVal = !data[key];
    
    // Clear sub-inputs when unchecked
    if (!nextVal) {
      if (key === 'hasHRA') update({ hasHRA: false, hraMonthly: '' });
      if (key === 'hasProfTax') update({ hasProfTax: false, professionalTax: '' });
      if (key === 'hasEmployerNPS') update({ hasEmployerNPS: false, employerNPS: '' });
    } else {
      update({ [key]: true });
    }

    if (errors[key]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  };

  const handleContinue = () => {
    const nextErrors = {};

    if (data.hasHRA && toNum(data.hraMonthly) <= 0) {
      nextErrors.hasHRA = 'Monthly HRA received is required.';
    }
    if (data.hasProfTax && toNum(data.professionalTax) <= 0) {
      nextErrors.hasProfTax = 'Professional Tax deduction amount is required.';
    }
    if (data.hasEmployerNPS && toNum(data.employerNPS) <= 0) {
      nextErrors.hasEmployerNPS = 'Employer NPS contribution amount is required.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    goNext();
  };

  const COMPONENTS = [
    {
      key: 'hasHRA',
      label: 'HRA — House Rent Allowance',
      tag: 'Section 10(13A)',
      emoji: '🏠',
      description: 'A part of your salary meant for rent. Can be partially tax-free if you pay rent.',
    },
    {
      key: 'hasProfTax',
      label: 'Professional Tax',
      tag: 'Section 16(iii)',
      emoji: '🏛️',
      description: 'State govt tax deducted monthly from your salary. Usually ₹200/month (max ₹2,500/year).',
    },
    {
      key: 'hasEmployerNPS',
      label: 'Employer NPS contribution',
      tag: 'Section 80CCD(2)',
      emoji: '🏦',
      description: "Your company puts money into your NPS retirement account as part of your pay package.",
    },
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
      stepName="Salary Components"
    >
      <div className="space-y-6">
        {/* Section Header */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-xs shrink-0">
            📋
          </div>
          <div className="flex items-center justify-between w-full">
            <span className="text-xs font-medium text-indigo-600 uppercase tracking-wide">
              Salary Components
            </span>
            <ConfusedLink faqRef={faqRef} label="What are these?" />
          </div>
        </div>

        {/* Heading */}
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-gray-900 leading-tight">
            Does your salary slip show any of these?
          </h2>
          <p className="text-sm text-gray-500">
            Tick all that appear on your slip. Leave the rest blank.
          </p>
        </div>

        {/* Checklist */}
        <div className="space-y-4">
          {COMPONENTS.map((comp) => {
            const isChecked = !!data[comp.key];
            return (
              <div
                key={comp.key}
                className={`rounded-xl border-2 overflow-hidden transition-all text-left ${
                  isChecked ? 'border-indigo-600' : 'border-gray-200'
                }`}
              >
                {/* Main Label Toggle Row */}
                <label
                  onClick={() => toggleComponent(comp.key)}
                  className={`flex items-start gap-3 p-4 cursor-pointer select-none transition-colors ${
                    isChecked ? 'bg-indigo-50/50' : 'bg-white hover:bg-gray-50'
                  }`}
                >
                  {/* Custom Checkbox */}
                  <div
                    className={`w-5 h-5 rounded border-2 mt-0.5 shrink-0 flex items-center justify-center transition-all ${
                      isChecked ? 'border-indigo-600 bg-indigo-600' : 'border-gray-300 bg-white'
                    }`}
                  >
                    {isChecked && (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-3 h-3 text-white"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </div>

                  {/* Text Details */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-bold text-gray-900">{comp.label}</span>
                      <span className="text-[10px] font-semibold text-indigo-600 bg-indigo-100/60 px-2 py-0.5 rounded">
                        {comp.tag}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                      {comp.emoji} {comp.description}
                    </p>
                  </div>
                </label>

                {/* Sub-inputs when checked */}
                {isChecked && (
                  <div className="px-4 pb-4 bg-indigo-50/30 border-t border-indigo-100/60 pt-3">
                    {comp.key === 'hasHRA' && (
                      <NumberInput
                        id="hraMonthlyInput"
                        label="How much HRA do you receive per month?"
                        value={data.hraMonthly}
                        onChange={(val) => update({ hraMonthly: val })}
                        required
                        placeholder="e.g. 15,000"
                        hint="Find it on your salary slip under Earnings."
                        error={errors.hasHRA}
                      />
                    )}
                    {comp.key === 'hasProfTax' && (
                      <FrequencyInput
                        id="profTaxInput"
                        label="How much Professional Tax is deducted?"
                        value={data.professionalTax}
                        onChange={(val) => update({ professionalTax: val })}
                        required
                        placeholder="e.g. 200"
                        note="Usually ₹200/month = ₹2,400/year. Maximum is ₹2,500 per year."
                        error={errors.hasProfTax}
                      />
                    )}
                    {comp.key === 'hasEmployerNPS' && (
                      <FrequencyInput
                        id="employerNPSInput"
                        label="How much does your employer contribute to NPS?"
                        value={data.employerNPS}
                        onChange={(val) => update({ employerNPS: val })}
                        required
                        placeholder="e.g. 80,000"
                        hint="Check your CTC breakdown or salary slip. This is your employer's contribution, not yours."
                        error={errors.hasEmployerNPS}
                      />
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Helper Info */}
        <p className="text-xs text-gray-400 text-center">
          If none of these appear on your slip, leave them all unticked and continue.
        </p>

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
