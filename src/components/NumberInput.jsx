import React from 'react';
import { toNum, fmtNum } from '../utils.js';

export default function NumberInput({
  id,
  label,
  value,
  onChange,
  placeholder = '0',
  hint,
  note,
  required = false,
  max,
  prefix = '₹',
  error,
}) {
  const handleChange = (e) => {
    const raw = e.target.value.replace(/[^0-9]/g, '');
    if (raw === '') {
      onChange('');
    } else {
      const numVal = Number(raw);
      if (max !== undefined && numVal > max) {
        onChange(max);
      } else {
        onChange(numVal);
      }
    }
  };

  const displayValue = value !== '' && value !== null && value !== undefined && value !== 0 ? fmtNum(value) : '';
  const isValid = value !== '' && value !== null && value !== undefined && Number(value) > 0;

  return (
    <div className="space-y-1.5 text-left">
      {/* Label */}
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-gray-700">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}

      {/* Input Wrapper */}
      <div className="relative rounded-xl">
        {/* Prefix (e.g. ₹) */}
        {prefix && (
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <span className="text-gray-400 text-sm font-medium">{prefix}</span>
          </div>
        )}

        {/* Input Control */}
        <input
          type="text"
          id={id}
          value={displayValue}
          onChange={handleChange}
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

      {/* Note */}
      {note && (
        <div className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-md px-2 py-1 leading-snug">
          {note}
        </div>
      )}

      {/* Hint */}
      {hint && (
        <p id={`${id}-hint`} className="text-xs text-gray-500">
          {hint}
        </p>
      )}
    </div>
  );
}
