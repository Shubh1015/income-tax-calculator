import React from 'react';

export default function ProgressBar({ current, total, stepName }) {
  const percentage = Math.round((current / total) * 100);

  return (
    <div className="flex items-center gap-3 w-full">
      {/* Left side: Step info */}
      <div className="flex items-center gap-2 shrink-0">
        <span className="text-xs font-semibold text-gray-700">
          Step {current} of {total}
        </span>
        <span className="text-gray-300 hidden sm:inline">|</span>
        <span className="text-xs text-gray-500 truncate max-w-[160px] hidden sm:inline">
          {stepName}
        </span>
      </div>

      {/* Right side: Dot indicators */}
      <div className="flex items-center gap-1.5 flex-1 justify-end">
        {Array.from({ length: total }).map((_, i) => {
          const index = i + 1;
          let dotClass = 'w-1.5 h-1.5 bg-gray-200';
          if (index < current) {
            dotClass = 'w-2 h-2 bg-indigo-600';
          } else if (index === current) {
            dotClass = 'w-2 h-2 bg-indigo-300';
          }

          return (
            <div
              key={i}
              role="progressbar"
              aria-valuenow={percentage}
              aria-valuemin="0"
              aria-valuemax="100"
              className={`rounded-full transition-all duration-300 ${dotClass}`}
            />
          );
        })}
      </div>
    </div>
  );
}
