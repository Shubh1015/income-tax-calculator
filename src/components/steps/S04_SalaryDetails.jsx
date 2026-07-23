import React, { useState, useRef } from 'react';
import StepWrapper from '../StepWrapper.jsx';
import NumberInput from '../NumberInput.jsx';
import FrequencyInput from '../FrequencyInput.jsx';
import ConfusedLink from '../ConfusedLink.jsx';
import CommonQuestions from '../CommonQuestions.jsx';
import { toNum, fmt } from '../../utils.js';

export default function S04_SalaryDetails({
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
      q: 'Should I enter my CTC?',
      a: 'No. Enter your actual monthly take-home salary (the amount credited to your bank account) and your monthly Basic Pay. CTC includes retirement benefits and non-cash perks which are not part of your regular bank credit.',
    },
    {
      q: 'What is Basic Pay and where do I find it?',
      a: 'Basic pay is the core part of your salary before allowances and deductions. You can find it listed as "Basic Salary" or "Basic Pay" on the earnings side of your salary slip.',
    },
    {
      q: 'Why does the calculator ask for my Basic Pay?',
      a: 'Basic Pay is the mathematical base for calculating several tax exemptions and deductions, such as the House Rent Allowance (HRA) exemption and Employer NPS contributions (capped at 14% of basic).',
    },
    {
      q: 'What if my monthly salary changed during the year?',
      a: 'You can estimate your average monthly take-home and basic pay across the 12 months and enter those average monthly values here.',
    },
    {
      q: 'What counts as a Bonus / Variable Pay?',
      a: 'Include annual performance payouts, one-time joining/retention bonuses, festival bonuses, or variable sales commissions. Do not include your regular monthly salary.',
    },
  ];

  const handleContinue = () => {
    const nextErrors = {};
    const monthlyTakeHome = toNum(data.takeHomeSalaryMonthly);
    const monthlyBasic = toNum(data.basicSalaryMonthly);

    if (monthlyTakeHome <= 0) {
      nextErrors.takeHomeSalaryMonthly = 'Monthly take-home salary is required.';
    }
    if (monthlyBasic <= 0) {
      nextErrors.basicSalaryMonthly = 'Monthly basic pay is required.';
    }
    if (data.hasBonus === null) {
      nextErrors.hasBonus = 'Please select if you receive an annual bonus.';
    } else if (data.hasBonus === true && toNum(data.bonus) <= 0) {
      nextErrors.bonus = 'Bonus amount is required when enabled.';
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

  const annualTakeHome = toNum(data.takeHomeSalaryMonthly) * 12;
  const basicExceedsTakeHome = toNum(data.basicSalaryMonthly) > toNum(data.takeHomeSalaryMonthly);
  const showSurchargeWarning = annualTakeHome > 5000000;
  const bonusVal = data.hasBonus ? toNum(data.bonus) : 0;

  return (
    <StepWrapper
      goBack={goBack}
      reset={reset}
      step={step}
      progressStep={progressStep}
      showProgress={showProgress}
      TOTAL_PROGRESS={TOTAL_PROGRESS}
      data={data}
      stepName="Salary Details"
    >
      <div className="space-y-6">
        {/* Section Header */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-xs shrink-0">
            💰
          </div>
          <span className="text-xs font-medium text-indigo-600 uppercase tracking-wide">
            Your Salary
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-xl font-bold text-gray-900 leading-tight">
          What does your salary look like?
        </h2>

        {/* Side-by-side Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <NumberInput
            id="takeHomeSalary"
            label="Take-home salary (monthly)"
            value={data.takeHomeSalaryMonthly}
            onChange={(val) => setField('takeHomeSalaryMonthly', val)}
            required
            hint="The amount credited to your bank account each month — not your CTC."
            placeholder="e.g. 85,000"
            error={errors.takeHomeSalaryMonthly}
          />
          <div>
            <div className="flex items-center justify-between mb-1">
              <label htmlFor="basicSalary" className="block text-sm font-medium text-gray-700">
                Basic Pay (monthly) <span className="text-red-500">*</span>
              </label>
              <ConfusedLink faqRef={faqRef} label="What is this?" />
            </div>
            <NumberInput
              id="basicSalary"
              value={data.basicSalaryMonthly}
              onChange={(val) => setField('basicSalaryMonthly', val)}
              required
              hint="Check your salary slip under Earnings. Typically 40-50% of CTC."
              placeholder="e.g. 40,000"
              error={errors.basicSalaryMonthly}
            />
          </div>
        </div>

        {/* Live Annual fixed preview */}
        {annualTakeHome > 0 && (
          <div className="reveal px-4 py-2.5 bg-indigo-50 border border-indigo-100 rounded-xl flex items-center justify-between text-xs">
            <span className="text-gray-500 font-medium">Annual fixed salary equivalent</span>
            <span className="font-bold text-indigo-700">{fmt(annualTakeHome)}</span>
          </div>
        )}

        {/* Warnings */}
        {basicExceedsTakeHome && (
          <div role="alert" className="bg-amber-50 border border-amber-200 text-amber-800 rounded-xl p-3.5 flex items-start gap-2 text-xs leading-relaxed reveal">
            <span className="text-base shrink-0 mt-0.5">⚠️</span>
            <div>
              <span className="font-bold block">Basic Pay &gt; Take-home Salary</span>
              Your monthly basic pay should always be lower than your take-home salary. Please check your salary slip and correct the inputs.
            </div>
          </div>
        )}

        {showSurchargeWarning && (
          <div role="alert" className="bg-amber-50 border border-amber-200 text-amber-800 rounded-xl p-3.5 flex items-start gap-2 text-xs leading-relaxed reveal">
            <span className="text-base shrink-0 mt-0.5">⚠️</span>
            <div>
              <span className="font-bold block">Surcharge Warning (Incomes above ₹50 Lakh)</span>
              Salaried incomes exceeding ₹50 Lakh may attract surcharges (ranging from 10% to 37%) which this quick calculator does not support. We recommend consulting a Chartered Accountant for accurate computations.
            </div>
          </div>
        )}

        {/* Bonus Section */}
        <div className="space-y-3 pt-2">
          <label className="block text-sm font-semibold text-gray-800">
            Do you get any extra money apart from your fixed monthly salary?
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                setField('hasBonus', true);
                setField('bonus', '');
              }}
              className={`p-3 rounded-xl border-2 font-bold text-sm text-center transition-all focus:outline-none ${
                data.hasBonus === true
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
              }`}
            >
              Yes, I get a bonus/variable pay
            </button>
            <button
              type="button"
              onClick={() => {
                setField('hasBonus', false);
                setField('bonus', '');
              }}
              className={`p-3 rounded-xl border-2 font-bold text-sm text-center transition-all focus:outline-none ${
                data.hasBonus === false
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
              }`}
            >
              No, my fixed salary is all I get
            </button>
          </div>
          {errors.hasBonus && <p role="alert" className="text-xs font-semibold text-red-600">{errors.hasBonus}</p>}

          {/* Bonus input box if Yes */}
          {data.hasBonus === true && (
            <div className="reveal space-y-4 p-4 bg-blue-50 border border-blue-100 rounded-xl">
              <FrequencyInput
                id="bonusInput"
                label="Annual bonus or variable payout"
                value={data.bonus}
                onChange={(val) => setField('bonus', val)}
                required
                placeholder="e.g. 1,50,000"
                error={errors.bonus}
              />
              <div className="bg-white rounded-xl p-3 border border-blue-200/60 shadow-sm text-xs leading-relaxed text-gray-600">
                <span className="font-semibold block text-gray-800 mb-1">💡 Not sure of the exact amount?</span>
                Enter a conservative estimate of the variables, performance incentives, or joining bonuses you received or expect to receive in FY 2025-26. Do not include your fixed salary.
              </div>
            </div>
          )}

          {/* Confirmation if No */}
          {data.hasBonus === false && (
            <div className="reveal bg-gray-50 border border-gray-200 rounded-xl p-3.5 text-xs text-gray-600 font-medium">
              Got it — we'll use only your fixed monthly salary for tax computations.
            </div>
          )}
        </div>

        {/* Combined Annual salary + bonus preview */}
        {annualTakeHome > 0 && bonusVal > 0 && (
          <div className="reveal bg-green-50 border border-green-200 rounded-xl p-4 flex items-center justify-between text-xs">
            <span className="text-green-800 font-bold">Combined annual salary + bonus</span>
            <span className="font-extrabold text-green-700">{fmt(annualTakeHome + bonusVal)}</span>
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

        {/* FAQ accordion */}
        <CommonQuestions ref={faqRef} questions={FAQ_ITEMS} />
      </div>
    </StepWrapper>
  );
}
