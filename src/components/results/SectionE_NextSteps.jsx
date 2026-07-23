import React from 'react';
import { toNum, fmt } from '../../utils.js';
import { Target, FolderCheck, Scale, Landmark, Lightbulb, AlertTriangle, ArrowRight } from 'lucide-react';

export default function SectionE_NextSteps({ results, data }) {
  const { recommended, savings } = results;
  const isNewWins = recommended === 'new';

  const fdInterest = data.hasOtherIncome ? toNum(data.fdInterest) : 0;
  const savingsInterest = data.hasOtherIncome ? toNum(data.savingsInterest) : 0;
  const totalInterest = fdInterest + savingsInterest;

  const suggestions = [];

  // Suggestion 1: If New Regime Wins
  if (isNewWins) {
    suggestions.push({
      icon: Target,
      iconBg: 'bg-blue-50 text-blue-600',
      title: 'Free up locked-in cash',
      desc: 'Since the New Regime is recommended, you pay less tax without needing to lock up funds in PPF, LIC, or ELSS. Consider re-routing these savings into high-yield mutual funds or personal retirement plans without locking constraints.',
    });
  } else {
    // Suggestion 2: If Old Regime Wins
    suggestions.push({
      icon: FolderCheck,
      iconBg: 'bg-emerald-50 text-emerald-600',
      title: 'Submit proofs to your HR',
      desc: 'Ensure you upload HRA lease agreements, rent receipts, 80C investment proofs, and health insurance premiums to your employer\'s HR portal (usually by Jan/Feb) to prevent heavy TDS deductions in your March salary.',
    });
  }

  // Suggestion 3: Narrow margin
  if (savings > 0 && savings < 5000) {
    suggestions.push({
      icon: Scale,
      iconBg: 'bg-amber-50 text-amber-600',
      title: 'Consider New Regime for liquidity',
      desc: `The difference is just ${fmt(savings)}. While the ${isNewWins ? 'New' : 'Old'} regime edges out, opting for the New Regime frees you from tax-saving paperwork and gives you full control over how you spend or invest your money.`,
    });
  }

  // Suggestion 4: NPS optimization (Old Regime only)
  if (!isNewWins && !data.hasPersonalNPS) {
    suggestions.push({
      icon: Landmark,
      iconBg: 'bg-indigo-50 text-indigo-600',
      title: 'Optimize tax with Section 80CCD(1B)',
      desc: 'You can claim an extra deduction of up to ₹50,000 under the Old Regime by investing in a National Pension System (NPS) Tier-1 account. This is over and above the ₹1.5 Lakh 80C limit.',
    });
  }

  // Suggestion 5: FD Interest tax reminder
  const limit = (data.ageGroup === 'senior' || data.ageGroup === 'superSenior') ? 50000 : 10000;
  if (totalInterest > limit && toNum(data.bankTDS) === 0) {
    suggestions.push({
      icon: Lightbulb,
      iconBg: 'bg-yellow-50 text-yellow-600',
      title: 'Review FD Interest TDS credits',
      desc: `You declared ${fmt(totalInterest)} in bank interest. Since the bank interest exceeds ₹${limit.toLocaleString('en-IN')}, check if the bank has deducted TDS. If not, you may owe self-assessment tax at filing time to prevent Section 234 interest penalties.`,
    });
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 md:p-8 text-left font-sans space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Recommended Next Steps</h3>
          <p className="text-xs text-slate-500 font-normal">Actionable financial insights customized for your tax scenario</p>
        </div>
        <span className="text-xs bg-slate-100 text-slate-700 px-3 py-1 rounded-full font-bold">
          {suggestions.length} Suggestions
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {suggestions.map((s, idx) => {
          const IconComp = s.icon;
          return (
            <div
              key={idx}
              className="flex items-start gap-4 p-4 md:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm transition-all duration-200 hover:shadow-card-hover hover:-translate-y-0.5"
            >
              <div className={`p-3 rounded-xl shrink-0 ${s.iconBg}`}>
                <IconComp className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-slate-900 text-sm">{s.title}</h4>
                <p className="text-slate-600 text-xs leading-relaxed font-normal">{s.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Advisory Warning Footer */}
      <div className="rounded-xl bg-amber-50/60 border border-amber-200/70 p-3.5 flex items-start gap-2.5 text-xs text-amber-900 leading-relaxed font-normal">
        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <strong className="font-semibold text-amber-950">Advisory Note:</strong> Tax estimations are generated based on Budget 2025 proposals. Please consult a qualified tax consultant or Chartered Accountant before taking final investment actions or submitting declarations.
        </div>
      </div>
    </div>
  );
}
