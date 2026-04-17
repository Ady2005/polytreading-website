import React from 'react';
import { useNavigate } from 'react-router-dom';

const Card = ({ event }) => {
  const navigate = useNavigate();

  const data = event || {
    _id: '1',
    title: "Will OpenAI release GPT-5 in 2026?",
    totalVolume: 70000,
    category: 'AI',
    endDate: 'Dec 31',
    traders: 1204,
  };

  const formatVol = (n) => {
    if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
    if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}K`;
    return `$${n}`;
  };

  return (
    <div
      onClick={() => navigate?.(`/trading/${data._id}`)}
      className="bg-[#1a1d24] border border-[#2a2d36] hover:border-[#3f4150] transition-colors duration-200 rounded-2xl p-4 w-full max-w-sm cursor-pointer"
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        <div className="w-11 h-11 rounded-xl bg-[#252830] border border-[#2d3040] flex items-center justify-center shrink-0 text-xl">
          📊
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[15px] font-semibold text-white leading-snug mb-1.5">
            {data.title}
          </p>
          <div className="flex items-center gap-1.5">
            {data.category && (
              <span className="text-[11px] text-zinc-400 bg-[#252830] border border-[#2d3040] rounded-md px-2 py-0.5">
                {data.category}
              </span>
            )}
            {data.endDate && (
              <span className="text-[11px] text-zinc-500">· {data.endDate}</span>
            )}
          </div>
        </div>
        <button
          onClick={e => e.stopPropagation()}
          className="text-zinc-600 hover:text-zinc-300 transition-colors p-1 shrink-0 mt-0.5"
        >
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </button>
      </div>

      {/* Buy Buttons */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        <button
          onClick={e => e.stopPropagation()}
          className="bg-green-700/60 hover:bg-green-700/80 border border-green-600/40 text-green-300 rounded-xl py-2.5 text-sm font-semibold transition-colors"
        >
          Buy Yes
        </button>
        <button
          onClick={e => e.stopPropagation()}
          className="bg-red-900/50 hover:bg-red-900/70 border border-red-700/40 text-red-400 rounded-xl py-2.5 text-sm font-semibold transition-colors"
        >
          Buy No
        </button>
      </div>

      {/* Footer */}
      <div className="flex items-center gap-4 pt-3 border-t border-[#252830]">
        <div className="flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          <span className="text-xs text-zinc-500">
            {formatVol(data.totalVolume)} vol.
          </span>
        </div>
        {data.traders && (
          <div className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" strokeWidth="2" />
              <path strokeLinecap="round" strokeWidth="2" d="M12 6v6l4 2" />
            </svg>
            <span className="text-xs text-zinc-500">
              {data.traders.toLocaleString()} traders
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;