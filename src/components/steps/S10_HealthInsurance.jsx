import React, { useState, useRef } from 'react';
import StepWrapper from '../StepWrapper.jsx';
import NumberInput from '../NumberInput.jsx';
import CommonQuestions from '../CommonQuestions.jsx';
import { toNum } from '../../utils.js';

function InsuranceCard({
  title,
  badgeNumber,
  badgeText,
  subtitle,
  cap,
  checked, // boolean or null
  onToggle, // (val: boolean) => void
  amount,
  onAmountChange,
  amountError,
  children,
}) {
  return (
    <div
      className={`rounded-xl border-2 overflow-hidden transition-all text-left ${
        checked === true ? 'border-indigo-600' : 'border-gray-200'
      }`}
    >
      {/* Card Header */}
      <div className={`px-4 py-3 flex items-start gap-3 ${checked === true ? 'bg-indigo-50/50' : 'bg-gray-50'}`}>
        <div className="w-6 h-6 rounded-full bg-white border border-gray-200 text-[10px] font-bold text-gray-500 flex items-center justify-center shrink-0 shadow-sm">
          {badgeNumber}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-bold text-gray-900">{title}</span>
            {badgeText && (
              <span className="text-[9px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded">
                {badgeText}
              </span>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{subtitle}</p>
        </div>
      </div>

      {/* Yes/No Toggle */}
      <div className="px-4 py-3 bg-white border-t border-gray-100 space-y-2">
        <div className="text-xs font-semibold text-gray-700">
          Do you personally pay a premium for this group?
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onToggle(true)}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg border-2 transition-all focus:outline-none ${
              checked === true
                ? 'border-indigo-600 bg-indigo-600 text-white'
                : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
            }`}
          >
            Yes, I pay
          </button>
          <button
            type="button"
            onClick={() => onToggle(false)}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg border-2 transition-all focus:outline-none ${
              checked === false
                ? 'border-indigo-600 bg-indigo-600 text-white'
                : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
            }`}
          >
            No
          </button>
        </div>
      </div>

      {/* Amount area when checked Yes */}
      {checked === true && (
        <div className="px-4 pb-4 bg-indigo-50/20 border-t border-indigo-100/60 pt-3 space-y-3">
          <NumberInput
            id={`premium-input-${badgeNumber}`}
            label="How much do you pay per year?"
            value={amount}
            onChange={onAmountChange}
            required
            placeholder="e.g. 15,000"
            note={`Tax benefit capped at ₹${cap.toLocaleString('en-IN')} per year`}
            error={amountError}
          />
          {children}
        </div>
      )}
    </div>
  );
}

export default function S10_HealthInsurance({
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
      q: 'Does group health insurance from my employer qualify?',
      a: 'Only if the premium is deducted from your salary and paid by you. If your employer provides it completely free, you cannot claim a tax benefit. Check your salary slip or Form 16 to confirm.',
    },
    {
      q: 'Can I claim preventive health check-up costs?',
      a: 'Yes, preventive health check-ups are deductible under Section 80D up to a limit of ₹5,000 per year (within the overall policy caps). Unlike insurance premiums, check-ups can be paid in cash.',
    },
    {
      q: 'Can I claim health insurance paid for my in-laws?',
      a: 'No. Under Section 80D, deductions are strictly limited to policies covering yourself, your spouse, dependent children, and your own parents. Policies for in-laws or siblings are not eligible.',
    },
    {
      q: 'What if my senior parents are uninsured but I pay their medical bills?',
      a: 'If your senior parents (60+ years) do not have a health insurance policy, you can claim a deduction of up to ₹50,000 for actual medical expenses (doctor consultations, hospital bills, medicines) paid for them during the year.',
    },
    {
      q: 'Can I pay the premium in cash and claim tax benefits?',
      a: 'No. Insurance premiums paid in cash are strictly disqualified from Section 80D deductions. Only checkups can be paid in cash. Premiums must be paid via digital modes, bank transfers, or cards.',
    },
  ];

  const handleSelfToggle = (val) => {
    update({ hasSelfInsurance: val });
    if (!val) update({ selfInsurancePremium: '' });
    
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy.hasSelfInsurance;
      delete copy.selfInsurancePremium;
      return copy;
    });
  };

  const handleParentToggle = (val) => {
    update({ hasParentInsurance: val });
    if (!val) {
      update({ parentInsurancePremium: '', parentsAbove60: null });
    }
    
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy.hasParentInsurance;
      delete copy.parentInsurancePremium;
      delete copy.parentsAbove60;
      return copy;
    });
  };

  const handleContinue = () => {
    const nextErrors = {};

    if (data.hasSelfInsurance === null) {
      nextErrors.hasSelfInsurance = 'Please answer Card 1.';
    } else if (data.hasSelfInsurance === true && toNum(data.selfInsurancePremium) <= 0) {
      nextErrors.selfInsurancePremium = 'Premium amount is required.';
    }

    if (data.hasParentInsurance === null) {
      nextErrors.hasParentInsurance = 'Please answer Card 2.';
    } else if (data.hasParentInsurance === true) {
      if (toNum(data.parentInsurancePremium) <= 0) {
        nextErrors.parentInsurancePremium = 'Premium amount is required.';
      }
      if (data.parentsAbove60 === null) {
        nextErrors.parentsAbove60 = 'Please select your parents\' age group.';
      }
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    goNext();
  };

  // Determine caps dynamically
  const selfCap = (data.ageGroup === 'senior' || data.ageGroup === 'superSenior') ? 50000 : 25000;
  const parentCap = data.parentsAbove60 === true ? 50000 : 25000;

  const showNeitherWarning =
    data.hasSelfInsurance === false && data.hasParentInsurance === false;

  return (
    <StepWrapper
      goBack={goBack}
      reset={reset}
      step={step}
      progressStep={progressStep}
      showProgress={showProgress}
      TOTAL_PROGRESS={TOTAL_PROGRESS}
      data={data}
      stepName="Health Insurance"
    >
      <div className="space-y-6 font-sans">
        {/* Section Header */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-xs shrink-0">
            🏥
          </div>
          <div className="flex items-center justify-between w-full">
            <span className="text-xs font-medium text-indigo-600 uppercase tracking-wide">
              Health Insurance
            </span>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              Section 80D · Old Regime Only
            </span>
          </div>
        </div>

        {/* Heading */}
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-gray-900 leading-tight text-left">
            Do you pay for health insurance?
          </h2>
          <p className="text-xs text-gray-500 text-left">
            There are <strong>two separate tax benefits</strong> here — one for insuring yourself and one for insuring your parents. Answer both cards below.
          </p>
        </div>

        {/* Card 1: Self policy */}
        <InsuranceCard
          title="For you, your spouse or children"
          badgeNumber="1"
          badgeText="Your policy"
          subtitle="Any health insurance policy that covers you or your immediate family."
          cap={selfCap}
          checked={data.hasSelfInsurance}
          onToggle={handleSelfToggle}
          amount={data.selfInsurancePremium}
          onAmountChange={(val) => update({ selfInsurancePremium: val })}
          amountError={errors.selfInsurancePremium}
        />
        {errors.hasSelfInsurance && <p role="alert" className="text-left text-xs font-semibold text-red-600 -mt-2">{errors.hasSelfInsurance}</p>}

        {/* Card 2: Parent policy */}
        <InsuranceCard
          title="For your mother or father"
          badgeNumber="2"
          badgeText="Your parents' policy"
          subtitle="A separate policy covering your own parents (does not include in-laws)."
          cap={parentCap}
          checked={data.hasParentInsurance}
          onToggle={handleParentToggle}
          amount={data.parentInsurancePremium}
          onAmountChange={(val) => update({ parentInsurancePremium: val })}
          amountError={errors.parentInsurancePremium}
        >
          {/* Children Slot - Parent age group check */}
          <div className="space-y-2 border-t border-indigo-100/60 pt-3">
            <div className="text-xs font-semibold text-indigo-700">How old are your parents?</div>
            <p className="text-[10px] text-indigo-600/90 leading-relaxed">
              This changes the deduction limit — up to ₹50,000 if either parent is 60 or above, otherwise ₹25,000.
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  update({ parentsAbove60: true });
                  setErrors((prev) => {
                    const copy = { ...prev };
                    delete copy.parentsAbove60;
                    return copy;
                  });
                }}
                className={`px-2.5 py-1.5 text-xs font-bold rounded-lg border-2 transition-all focus:outline-none ${
                  data.parentsAbove60 === true
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                }`}
              >
                Above 60 years
              </button>
              <button
                type="button"
                onClick={() => {
                  update({ parentsAbove60: false });
                  setErrors((prev) => {
                    const copy = { ...prev };
                    delete copy.parentsAbove60;
                    return copy;
                  });
                }}
                className={`px-2.5 py-1.5 text-xs font-bold rounded-lg border-2 transition-all focus:outline-none ${
                  data.parentsAbove60 === false
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                }`}
              >
                Below 60 years
              </button>
            </div>
            {errors.parentsAbove60 && <p role="alert" className="text-xs font-semibold text-red-600">{errors.parentsAbove60}</p>}
          </div>
        </InsuranceCard>
        {errors.hasParentInsurance && <p role="alert" className="text-left text-xs font-semibold text-red-600 -mt-2">{errors.hasParentInsurance}</p>}

        {/* Neither Warning */}
        {showNeitherWarning && (
          <div role="alert" className="reveal bg-amber-50 border border-amber-200 text-amber-800 rounded-xl p-3.5 flex items-start gap-2 text-xs leading-relaxed text-left">
            <span className="text-base shrink-0 mt-0.5">⚠️</span>
            <div>
              <span className="font-bold block">No Health Insurance Deductions</span>
              No Section 80D deductions will be applied. Under the old regime, you won't save any tax through medical insurance. Standard tax computation rules will apply.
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
