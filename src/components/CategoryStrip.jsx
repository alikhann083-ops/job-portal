import React from 'react';
import { Image, Code2, ShieldCheck, Binoculars, Gamepad2, Megaphone } from 'lucide-react';
import { CATEGORIES } from '../data/jobsData';

const ICON_MAP = {
  Design: Image,
  Development: Code2,
  Security: ShieldCheck,
  Research: Binoculars,
  Gaming: Gamepad2,
  Marketing: Megaphone,
};

export default function CategoryStrip({ selectedCategory, onSelectCategory }) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl sm:text-[22px] font-bold text-slate-900 tracking-tight">
          Categories
        </h2>
        {selectedCategory !== 'All' && (
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className="text-xs sm:text-sm font-semibold text-[#146EF5] hover:underline cursor-pointer"
          >
            Reset filter ({selectedCategory})
          </button>
        )}
      </div>

      <div className="flex md:grid md:grid-cols-6 gap-4 overflow-x-auto no-scrollbar pb-3">
        {CATEGORIES.map((cat) => {
          const Icon = ICON_MAP[cat.id] || Code2;
          const isSelected = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(isSelected ? 'All' : cat.id)}
              className={`group shrink-0 w-[136px] md:w-auto h-[132px] rounded-2xl flex flex-col items-center justify-center gap-3 transition-all duration-200 cursor-pointer border ${
                isSelected
                  ? 'bg-[#146EF5] border-[#146EF5] text-white blue-glow -translate-y-0.5'
                  : 'bg-[#F8FAFC] border-slate-100 text-slate-700 hover:bg-[#146EF5] hover:border-[#146EF5] hover:text-white hover:shadow-lg hover:shadow-blue-500/25 hover:-translate-y-0.5'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                  isSelected
                    ? 'bg-white/15 text-white'
                    : 'bg-white text-slate-600 shadow-xs group-hover:bg-white/15 group-hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={1.9} />
              </div>
              <div className="text-center">
                <div className="text-sm font-semibold leading-tight">{cat.label}</div>
                <div
                  className={`text-[11px] mt-0.5 transition-colors ${
                    isSelected ? 'text-blue-100' : 'text-slate-400 group-hover:text-blue-100'
                  }`}
                >
                  {cat.count} jobs
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
