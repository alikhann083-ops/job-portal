import React from 'react';
import { Bookmark, MapPin, Clock, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { CompanyLogo } from './CompanyLogo';

const TYPE_STYLES = {
  'FULL TIME': 'bg-[#146EF5] text-white',
  FREELANCE: 'bg-[#F59E0B] text-white',
  'PART TIME': 'bg-emerald-500 text-white',
  CONTRACT: 'bg-indigo-600 text-white',
};

export default function JobCard({ job, isSaved, isApplied, onToggleSave, onSelect }) {
  const badgeStyle = TYPE_STYLES[job.type] || 'bg-slate-800 text-white';

  return (
    <div
      onClick={() => onSelect(job)}
      className="group bg-white rounded-2xl border border-slate-100 hover:border-blue-200 p-5 sm:p-6 card-shadow hover:shadow-xl hover:shadow-slate-200/60 transition-all duration-200 cursor-pointer flex flex-col justify-between gap-4"
    >
      <div>
        {/* Top Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <CompanyLogo companyKey={job.companyLogo} companyName={job.company} />
            <div className="min-w-0">
              <h3 className="text-base sm:text-[17px] font-bold text-slate-900 group-hover:text-[#146EF5] transition-colors truncate">
                {job.title}
              </h3>
              <div className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-500 mt-0.5">
                <span className="font-medium text-slate-700">{job.company}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1 truncate">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  {job.hq || job.location}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span
              className={`px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-bold tracking-wider uppercase ${badgeStyle}`}
            >
              {job.type}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(job.id);
              }}
              aria-label={isSaved ? 'Remove bookmark' : 'Save job'}
              className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-blue-50 border-blue-200 text-[#146EF5]'
                  : 'border-slate-100 text-slate-400 hover:text-[#146EF5] hover:border-blue-100'
              }`}
            >
              <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-1.5 mt-4">
          {job.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-md bg-slate-50 border border-slate-100 text-[11px] font-medium text-slate-600"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-3 text-slate-500">
          <span className="font-semibold text-slate-800">{job.salary}</span>
          <span className="inline-flex items-center gap-1 text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            {job.postedAt}
          </span>
        </div>

        {isApplied ? (
          <span className="inline-flex items-center gap-1 font-semibold text-emerald-600">
            <CheckCircle2 className="w-4 h-4" />
            Applied
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 font-semibold text-[#146EF5] group-hover:translate-x-0.5 transition-transform">
            Details
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        )}
      </div>
    </div>
  );
}
