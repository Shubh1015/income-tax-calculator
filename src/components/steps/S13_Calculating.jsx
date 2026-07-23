import React, { useState, useEffect, useRef } from 'react';
import { computeTax } from '../../taxEngine.js';

export default function S13_Calculating({ data, goNext, setResults }) {
  const started = useRef(false);
  const [activeStep, setActiveStep] = useState(0);
  const [doneSteps, setDoneSteps] = useState([]);

  const STEPS = [
    'Adding up all your income',
    'Applying your salary components',
    'Computing old regime with all deductions',
    'Computing new regime',
    'Comparing both regimes',
    'Finding the best option for you',
  ];

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    // Trigger step transitions sequentially
    STEPS.forEach((_, i) => {
      setTimeout(() => {
        setActiveStep(i);
        if (i > 0) {
          setDoneSteps((prev) => [...prev, i - 1]);
        }
      }, i * 380);
    });

    // Compute tax and advance to results
    const totalDelay = STEPS.length * 380 + 300;
    setTimeout(() => {
      setDoneSteps(STEPS.map((_, idx) => idx));
      try {
        const resultsObj = computeTax(data);
        setResults(resultsObj);
      } catch (err) {
        console.error('Tax calculations failed: ', err);
      }
      
      setTimeout(() => {
        goNext();
      }, 450);
    }, totalDelay);
  }, []);

  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-[#FAFAFA] px-4 font-sans">
      <div className="max-w-sm w-full space-y-8 text-center">
        {/* Spinner */}
        <div className="w-16 h-16 rounded-full border-4 border-indigo-100 border-t-indigo-600 animate-spin mx-auto" />
        
        <div>
          <h2 className="text-xl font-bold text-gray-900">Crunching your numbers...</h2>
          <p className="text-sm text-gray-500 mt-1">This will take just a moment</p>
        </div>

        {/* Step Checklists */}
        <div className="space-y-3 max-w-[280px] mx-auto text-left">
          {STEPS.map((stepText, idx) => {
            const isDone = doneSteps.includes(idx);
            const isActive = activeStep === idx && !isDone;
            const isUpcoming = idx > activeStep;

            return (
              <div
                key={idx}
                className={`flex items-center gap-3 transition-opacity duration-300 ${
                  isUpcoming ? 'opacity-30' : 'opacity-100'
                }`}
              >
                {/* Status Indicator Dot */}
                {isDone ? (
                  <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-2.5 h-2.5 text-white"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                ) : isActive ? (
                  <div className="w-4 h-4 rounded-full bg-indigo-600 flex items-center justify-center shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  </div>
                ) : (
                  <div className="w-4 h-4 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
                    <div className="w-1 h-1 rounded-full bg-gray-400" />
                  </div>
                )}

                {/* Step Text */}
                <span
                  className={`text-xs font-semibold ${
                    isDone
                      ? 'text-green-700 font-medium'
                      : isActive
                      ? 'text-indigo-700 font-medium'
                      : 'text-gray-400 font-normal'
                  }`}
                >
                  {stepText}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
