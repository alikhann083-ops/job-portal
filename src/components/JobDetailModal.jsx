import React, { useState } from 'react';
import {
  X,
  MapPin,
  Clock,
  DollarSign,
  Globe,
  Bookmark,
  CheckCircle2,
  Briefcase,
  Send,
} from 'lucide-react';
import { CompanyLogo } from './CompanyLogo';

export default function JobDetailModal({
  job,
  isSaved,
  isApplied,
  onToggleSave,
  onApply,
  onClose,
  user,
}) {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [portfolio, setPortfolio] = useState('');
  const [note, setNote] = useState('');

  if (!job) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onApply(job.id, { name, email, portfolio, note });
    setShowForm(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-slate-100 px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <CompanyLogo companyKey={job.companyLogo} companyName={job.company} />
            <div className="min-w-0">
              <h2 className="text-lg font-bold text-slate-900 truncate">{job.title}</h2>
              <p className="text-sm text-slate-500 truncate">
                {job.company} · {job.location}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(job.id)}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-blue-50 border-blue-200 text-[#146EF5]'
                  : 'border-slate-200 text-slate-500 hover:text-[#146EF5]'
              }`}
              title={isSaved ? 'Saved' : 'Save job'}
            >
              <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Quick Meta Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <div className="text-[11px] font-medium text-slate-400 flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5" /> Salary
              </div>
              <div className="text-sm font-bold text-slate-900 mt-0.5">{job.salary}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <div className="text-[11px] font-medium text-slate-400 flex items-center gap-1">
                <Briefcase className="w-3.5 h-3.5" /> Type
              </div>
              <div className="text-sm font-bold text-slate-900 mt-0.5">{job.type}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <div className="text-[11px] font-medium text-slate-400 flex items-center gap-1">
                <Globe className="w-3.5 h-3.5" /> Timezone
              </div>
              <div className="text-sm font-bold text-slate-900 mt-0.5">{job.timezone || 'Worldwide'}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <div className="text-[11px] font-medium text-slate-400 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> Posted
              </div>
              <div className="text-sm font-bold text-slate-900 mt-0.5">{job.postedAt}</div>
            </div>
          </div>

          {/* Skills */}
          <div className="flex flex-wrap gap-2">
            {job.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-lg bg-blue-50 text-[#146EF5] text-xs font-semibold"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Description */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">
              About the Role
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">{job.description}</p>
          </div>

          {job.responsibilities?.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">
                Responsibilities
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-5">
                {job.responsibilities.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {job.requirements?.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">
                Requirements
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-5">
                {job.requirements.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {job.benefits?.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">
                Remote Benefits
              </h3>
              <div className="flex flex-wrap gap-2">
                {job.benefits.map((b) => (
                  <span
                    key={b}
                    className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-medium"
                  >
                    ✓ {b}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Application Section */}
          {isApplied ? (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-emerald-800">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <div className="text-sm">
                <span className="font-bold">Application Submitted!</span> Your application for{' '}
                <span className="font-semibold">{job.title}</span> at {job.company} has been recorded.
              </div>
            </div>
          ) : showForm ? (
            <form
              onSubmit={handleSubmit}
              className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-900 text-sm">
                  Apply for {job.title} at {job.company}
                </h4>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Full Name</label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-[#146EF5]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Email Address</label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-[#146EF5]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Portfolio / LinkedIn / Resume URL
                </label>
                <input
                  required
                  type="url"
                  value={portfolio}
                  onChange={(e) => setPortfolio(e.target.value)}
                  placeholder="https://linkedin.com/in/yourname"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-[#146EF5]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Why are you a great fit? (Optional)
                </label>
                <textarea
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Share relevant remote experience or key projects..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-[#146EF5]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-[#146EF5] hover:bg-blue-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Submit Application
              </button>
            </form>
          ) : (
            <div className="flex items-center justify-between gap-4 pt-2">
              <div className="text-xs text-slate-500 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-slate-400" />
                Open to candidates worldwide · {job.applicants} applicants
              </div>
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="px-6 py-2.5 rounded-xl bg-[#146EF5] hover:bg-blue-700 text-white font-semibold text-sm shadow-md shadow-blue-500/25 transition-all cursor-pointer"
              >
                Apply Now
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
