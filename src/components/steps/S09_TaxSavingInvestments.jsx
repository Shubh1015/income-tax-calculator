import React, { useState, useRef } from 'react';
import StepWrapper from '../StepWrapper.jsx';
import NumberInput from '../NumberInput.jsx';
import ConfusedLink from '../ConfusedLink.jsx';
import CommonQuestions from '../CommonQuestions.jsx';
import { toNum, fmt } from '../../utils.js';

const FREQ_DEFAULTS = {
  epf: 'monthly',
  elss: 'monthly',
  homeLoanPrincipal: 'monthly',
  ppf: 'annual',
  lic: 'annual',
};

const INVESTMENT_ITEMS = [
  {
    key: 'epf',
    label: 'EPF — Employee Provident Fund',
    emoji: '💼',
    tag: '80C',
    description: 'Your monthly payroll deduction. Your company deducts ~12% of your basic pay.',
  },
  {
    key: 'lic',
    label: 'LIC or other life insurance premiums',
    emoji: '🛡️',
    tag: '80C',
    description: 'Term plans or life insurance premiums you personally pay for yourself or family.',
  },
  {
    key: 'ppf',
    label: 'PPF — Public Provident Fund',
    emoji: '📮',
    tag: '80C',
    description: 'Government-backed savings scheme with a 15-year lock-in.',
  },
  {
    key: 'elss',
    label: 'ELSS — Tax saving mutual funds (SIP)',
    emoji: '📈',
    tag: '80C',
    description: 'Equity Linked Savings Schemes. Mutual funds with a 3-year lock-in.',
  },
  {
    key: 'tuition',
    label: "Children's tuition fees",
    emoji: '🎓',
    tag: '80C',
    description: 'Full-time school or college tuition fees paid for up to 2 children.',
  },
  {
    key: 'homeLoanPrincipal',
    label: 'Home loan — principal repayment',
    emoji: '🏡',
    tag: '80C',
    description: 'The principal portion of your home loan EMI paid during the year.',
  },
  {
    key: 'nsc',
    label: 'NSC or Post Office time deposit',
    emoji: '📬',
    tag: '80C',
    description: 'National Savings Certificates or 5-year tax-saver Post Office FDs.',
  },
];

function FreqToggle({ freq, onChange }) {
  return (
    <div className="flex items-center justify-between py-1 bg-indigo-50/50 rounded-lg px-2 border border-indigo-100/60 my-2">
      <span className="text-[11px] text-indigo-600 font-medium">How are you entering this?</span>
      <div className="inline-flex rounded-lg border border-indigo-200 overflow-hidden bg-white p-0.5 gap-0.5">
        <button
          type="button"
          onClick={() => onChange('monthly')}
          className={`px-2.5 py-0.5 text-[10px] font-semibold transition-all rounded-md focus:outline-none ${
            freq === 'monthly'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-indigo-400 hover:text-indigo-600'
          }`}
        >
          Per month
        </button>
        <button
          type="button"
          onClick={() => onChange('annual')}
          className={`px-2.5 py-0.5 text-[10px] font-semibold transition-all rounded-md focus:outline-none ${
            freq === 'annual'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-indigo-400 hover:text-indigo-600'
          }`}
        >
          Per year
        </button>
      </div>
    </div>
  );
}

export default function S09_TaxSavingInvestments({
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
  const [errors, setErrors] = useState({});
  const faqRef = useRef(null);

  const [frequencies, setFrequencies] = useState(() => {
    const init = {};
    INVESTMENT_ITEMS.forEach(({ key }) => {
      init[key] = FREQ_DEFAULTS[key] || 'annual';
    });
    return init;
  });

  const [npsFreq, setNpsFreq] = useState('annual');

  const FAQ_ITEMS = [
    {
      q: 'What is the Section 80C cap?',
      a: 'Under the old regime, Section 80C allows a deduction of up to ₹1,50,000. Any investment beyond this cap does not reduce your tax liability. There is no 80C deduction in the new regime.',
    },
    {
      q: 'Should I declare my employee EPF contribution?',
      a: 'Yes, if your company deducts EPF from your salary monthly, check your salary slip for the amount, select EPF, set the frequency to monthly, and enter it. It counts towards the ₹1.5 Lakh 80C limit.',
    },
    {
      q: 'What is the Section 80CCD(1B) Personal NPS benefit?',
      a: 'Under the old regime, you can claim a deduction of up to ₹50,000 for your personal contributions to the National Pension System (NPS). This limit is over and above the ₹1.5 Lakh 80C cap, providing a total benefit of up to ₹2 Lakh.',
    },
    {
      q: 'Is life insurance premium tax-deductible?',
      a: 'Yes. Life insurance premium paid for policies covering yourself, your spouse, or your children is eligible for deduction under Section 80C (old regime).',
    },
    {
      q: 'Can I claim both home loan principal and interest deductions?',
      a: 'Yes, the principal repayment component of your home loan EMI is eligible for deduction under Section 80C (up to ₹1.5 Lakh). The interest component is claimed under Section 24(b) (up to ₹2 Lakh), which is covered in a subsequent step.',
    },
  ];

  const handleCheckboxToggle = (key) => {
    let nextItems = [...data.has80CItems];
    const investments = { ...data.investments80C };

    if (nextItems.includes(key)) {
      nextItems = nextItems.filter((k) => k !== key);
      investments[key] = '';
    } else {
      nextItems.push(key);
      investments[key] = '';
    }

    update({
      has80CItems: nextItems,
      investments80C: investments,
    });

    if (errors[key]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  };

  const handleItemValueChange = (key, val) => {
    const freq = frequencies[key];
    const investments = { ...data.investments80C };

    if (val === '') {
      investments[key] = '';
    } else {
      const numVal = Number(val);
      // We store the annual value in state
      investments[key] = freq === 'monthly' ? numVal * 12 : numVal;
    }

    update({ investments80C: investments });

    if (errors[key]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  };

  const handleFreqChange = (key, newFreq) => {
    setFrequencies((prev) => ({ ...prev, [key]: newFreq }));
    // Reset stored value to avoid wrong conversion
    const investments = { ...data.investments80C };
    investments[key] = '';
    update({ investments80C: investments });
  };

  const handleNpsValueChange = (val) => {
    if (val === '') {
      update({ personalNPS: '' });
    } else {
      const numVal = Number(val);
      update({ personalNPS: npsFreq === 'monthly' ? numVal * 12 : numVal });
    }

    if (errors.personalNPS) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy.personalNPS;
        return copy;
      });
    }
  };

  const handleNpsFreqChange = (newFreq) => {
    setNpsFreq(newFreq);
    update({ personalNPS: '' });
  };

  const handleContinue = () => {
    const nextErrors = {};

    // Validate selected 80C items
    data.has80CItems.forEach((key) => {
      const annualVal = toNum(data.investments80C[key]);
      if (annualVal <= 0) {
        nextErrors[key] = 'Amount is required.';
      }
    });

    // Validate NPS
    if (data.hasPersonalNPS === null) {
      nextErrors.hasPersonalNPS = 'Please select if you personally invest in NPS.';
    } else if (data.hasPersonalNPS === true && toNum(data.personalNPS) <= 0) {
      nextErrors.personalNPS = 'NPS investment amount is required.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    goNext();
  };

  const handleBack = () => {
    if (!data.paysRent) {
      skipTo(7); // Skip S08 and go directly to S07
    } else {
      goBack();
    }
  };

  // Calculations for running total
  const total80C = data.has80CItems.reduce((sum, key) => sum + toNum(data.investments80C[key]), 0);
  const cappedTotal = Math.min(total80C, 150000);
  const progressPercent = Math.min(100, Math.round((total80C / 150000) * 100));
  const remaining = 150000 - total80C;

  return (
    <StepWrapper
      goBack={handleBack}
      reset={reset}
      step={step}
      progressStep={progressStep}
      showProgress={showProgress}
      TOTAL_PROGRESS={TOTAL_PROGRESS}
      data={data}
      stepName="Investments"
    >
      <div className="space-y-6">
        {/* Section Header */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-xs shrink-0">
            📊
          </div>
          <div className="flex items-center justify-between w-full">
            <span className="text-xs font-medium text-indigo-600 uppercase tracking-wide">
              Tax Saving Investments
            </span>
            <ConfusedLink faqRef={faqRef} label="What are these?" />
          </div>
        </div>

        {/* Heading */}
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-gray-900 leading-tight">
            Do you make any of these investments?
          </h2>
          <p className="text-sm text-gray-500 text-left">
            These reduce your tax under the old regime only. Tick all that apply.
          </p>
        </div>

        {/* 80C Items Checklist */}
        <div className="space-y-3">
          {INVESTMENT_ITEMS.map((item) => {
            const isChecked = data.has80CItems.includes(item.key);
            const freq = frequencies[item.key];
            const hasFreqToggle = FREQ_DEFAULTS[item.key] !== undefined;
            const storedValue = toNum(data.investments80C[item.key]);

            const displayVal =
              storedValue > 0
                ? freq === 'monthly'
                  ? Math.round(storedValue / 12)
                  : storedValue
                : '';

            return (
              <div
                key={item.key}
                className={`rounded-xl border-2 overflow-hidden transition-all text-left ${
                  isChecked ? 'border-indigo-600' : 'border-gray-200'
                }`}
              >
                {/* Checkbox Header */}
                <div
                  onClick={() => handleCheckboxToggle(item.key)}
                  className={`flex items-start gap-3 p-4 cursor-pointer select-none transition-colors ${
                    isChecked ? 'bg-indigo-50/50' : 'bg-white hover:bg-gray-50'
                  }`}
                >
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
                  <div className="flex-1">
                    <span className="text-sm font-bold text-gray-900">{item.label}</span>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                      {item.emoji} {item.description}
                    </p>
                  </div>
                </div>

                {/* Sub-inputs when checked */}
                {isChecked && (
                  <div className="px-4 pb-4 bg-indigo-50/30 border-t border-indigo-100/60 pt-3 space-y-2">
                    {hasFreqToggle ? (
                      <FreqToggle freq={freq} onChange={(f) => handleFreqChange(item.key, f)} />
                    ) : (
                      <div className="text-xs text-indigo-600 font-semibold mb-2">
                        Enter the annual total.
                      </div>
                    )}
                    <NumberInput
                      id={`input-${item.key}`}
                      label={freq === 'monthly' ? 'Amount per month' : 'Amount per year'}
                      value={displayVal}
                      onChange={(v) => handleItemValueChange(item.key, v)}
                      required
                      placeholder="e.g. 5,000"
                      error={errors[item.key]}
                    />
                    {freq === 'monthly' && storedValue > 0 && (
                      <p className="text-[10px] text-indigo-600 font-medium reveal">
                        = {fmt(storedValue)} per year (what we use for tax calculation)
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Running 80C Total Indicator */}
        {data.has80CItems.length > 0 && (
          <div className="reveal p-4 bg-white border-2 border-gray-200 rounded-xl space-y-2 text-left">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-gray-700">Your 80C Total</span>
              <span className={`font-extrabold ${total80C >= 150000 ? 'text-green-600' : 'text-gray-900'}`}>
                {fmt(cappedTotal)} / {fmt(150000)}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div
                style={{ width: `${progressPercent}%` }}
                className={`h-full transition-all duration-500 rounded-full ${
                  total80C >= 150000 ? 'bg-green-500' : 'bg-indigo-600'
                }`}
              />
            </div>
            {total80C >= 150000 ? (
              <p className="text-[10px] text-green-700 font-medium">
                🎉 You've hit the ₹1,50,000 cap! Any further 80C declarations won't reduce tax further.
              </p>
            ) : (
              <p className="text-[10px] text-gray-500">
                {fmt(remaining)} more can still earn a tax benefit under the old regime.
              </p>
            )}
          </div>
        )}

        {/* Personal NPS Section */}
        <div className="pt-4 border-t border-gray-100 space-y-3 text-left">
          <div>
            <h3 className="text-sm font-semibold text-gray-800">Do you personally invest in NPS?</h3>
            <p className="text-xs text-gray-500 leading-relaxed mt-0.5">
              NPS = National Pension System. A government retirement scheme. You can claim up to ₹50,000 extra benefit under Section 80CCD(1B).
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                update({ hasPersonalNPS: true, personalNPS: '' });
                if (errors.hasPersonalNPS) {
                  setErrors((prev) => {
                    const copy = { ...prev };
                    delete copy.hasPersonalNPS;
                    return copy;
                  });
                }
              }}
              className={`p-3 rounded-xl border-2 font-bold text-sm text-center transition-all focus:outline-none ${
                data.hasPersonalNPS === true
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              Yes, I invest in NPS
            </button>
            <button
              type="button"
              onClick={() => {
                update({ hasPersonalNPS: false, personalNPS: '' });
                if (errors.hasPersonalNPS) {
                  setErrors((prev) => {
                    const copy = { ...prev };
                    delete copy.hasPersonalNPS;
                    return copy;
                  });
                }
              }}
              className={`p-3 rounded-xl border-2 font-bold text-sm text-center transition-all focus:outline-none ${
                data.hasPersonalNPS === false
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              No NPS investments
            </button>
          </div>
          {errors.hasPersonalNPS && <p role="alert" className="text-xs font-semibold text-red-600">{errors.hasPersonalNPS}</p>}

          {/* NPS Sub-inputs */}
          {data.hasPersonalNPS === true && (
            <div className="reveal space-y-4 p-4 bg-blue-50 border border-blue-100 rounded-xl">
              <FreqToggle freq={npsFreq} onChange={handleNpsFreqChange} />
              
              <NumberInput
                id="npsAmountInput"
                label={npsFreq === 'monthly' ? 'Amount per month' : 'Amount per year'}
                value={
                  data.personalNPS > 0
                    ? npsFreq === 'monthly'
                      ? Math.round(toNum(data.personalNPS) / 12)
                      : toNum(data.personalNPS)
                    : ''
                }
                onChange={handleNpsValueChange}
                required
                placeholder="e.g. 5,000"
                note="Capped at ₹50,000 for deduction. Any extra doesn't reduce tax further."
                error={errors.personalNPS}
              />
              {npsFreq === 'monthly' && toNum(data.personalNPS) > 0 && (
                <p className="text-[10px] text-indigo-600 font-medium reveal">
                  = {fmt(data.personalNPS)} per year (auto-calculated)
                </p>
              )}
            </div>
          )}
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
