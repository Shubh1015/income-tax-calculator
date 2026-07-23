import React, { useState } from 'react';
import { toNum, fmtNum } from '../utils.js';

export default function FrequencyInput({
  id,
  label,
  value, // Annual value in parent state
  onChange,
  placeholder = '0',
  hint,
  note,
  required = false,
  max,
  prefix = '₹',
  error,
}) {
  const [freq, setFreq] = useState('annual'); // 'monthly' | 'annual'

  const handleInputChange = (e) => {
    const raw = e.target.value.replace(/[^0-9]/g, '');
    if (raw === '') {
      onChange('');
    } else {
      const numVal = Number(raw);
      if (freq === 'monthly') {
        const annualEquivalent = numVal * 12;
        if (max !== undefined && annualEquivalent > max) {
          onChange(max);
        } else {
          onChange(annualEquivalent);
        }
      } else {
        if (max !== undefined && numVal > max) {
          onChange(max);
        } else {
          onChange(numVal);
        }
      }
    }
  };

  const handleFreqChange = (newFreq) => {
    setFreq(newFreq);
  };

  // Convert annual value to display value based on active frequency selection
  const displayVal =
    value !== '' && value !== null && value !== undefined && value !== 0
      ? freq === 'monthly'
        ? Math.round(toNum(value) / 12)
        : toNum(value)
      : '';

  const isValid = value !== '' && value !== null && value !== undefined && Number(value) > 0;

  return (
    <div className="space-y-1.5 text-left">
      {/* Top Row: Label on Left, Toggle on Right */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        {label && (
          <label htmlFor={id} className="block text-sm font-medium text-gray-700">
            {label} {required && <span className="text-red-500">*</span>}
          </label>
        )}
        <div className="flex rounded-full border border-gray-200 overflow-hidden bg-gray-50 p-0.5 gap-0.5 shrink-0">
          <button
            type="button"
            onClick={() => handleFreqChange('monthly')}
            className={`px-3 py-1 text-xs font-semibold transition-all rounded-full focus:outline-none ${
              freq === 'monthly'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => handleFreqChange('annual')}
            className={`px-3 py-1 text-xs font-semibold transition-all rounded-full focus:outline-none ${
              freq === 'annual'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Per year
          </button>
        </div>
      </div>

      {/* Input Control */}
      <div className="relative rounded-xl">
        {prefix && (
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <span className="text-gray-400 text-sm font-medium">{prefix}</span>
          </div>
        )}

        <input
          type="text"
          id={id}
          value={displayVal}
          onChange={handleInputChange}
          inputMode="numeric"
          pattern="[0-9]*"
          placeholder={placeholder}
          aria-describedby={hint ? `${id}-hint` : undefined}
          className={`block w-full rounded-xl border py-2.5 text-sm text-gray-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none placeholder:text-gray-400 transition-all ${
            error
              ? 'border-red-300 bg-red-50/10'
              : isValid
              ? 'border-green-300 bg-green-50/30'
              : 'border-gray-200'
          } ${prefix ? 'pl-8' : 'px-3'} ${isValid ? 'pr-9' : 'pr-3'}`}
        />

        {/* Green Checkmark */}
        {isValid && !error && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 text-green-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && <p role="alert" className="text-xs font-semibold text-red-600">{error}</p>}

      {/* Annual Equivalent Hint */}
      {freq === 'monthly' && isValid && !error && (
        <p className="text-xs text-indigo-600 font-medium reveal">
          = {prefix}{fmtNum(value)} per year (auto-calculated)
        </p>
      )}

      {/* Note */}
      {note && (
        <div className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-md px-2 py-1 leading-snug">
          {note}
        </div>
      )}

      {/* Hint */}
      {hint && (
        <p id={`${id}-hint`} className="text-xs text-gray-400">
          {hint}
        </p>
      )}
    </div>
  );
}
