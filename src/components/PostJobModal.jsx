import React, { useState } from 'react';
import { X, PlusCircle } from 'lucide-react';
import { CATEGORIES } from '../data/jobsData';

export default function PostJobModal({ isOpen, onClose, onCreateJob }) {
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [category, setCategory] = useState('Development');
  const [type, setType] = useState('FULL TIME');
  const [salary, setSalary] = useState('$110k - $140k');
  const [hq, setHq] = useState('Worldwide');
  const [tagsInput, setTagsInput] = useState('React, TypeScript, Remote');
  const [description, setDescription] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const newJob = {
      id: `job-${Date.now()}`,
      title: title.trim(),
      company: company.trim(),
      companyLogo: company.trim().toLowerCase(),
      location: 'Worldwide (Remote)',
      hq: hq.trim() || 'Worldwide',
      type,
      category,
      tags: tags.length > 0 ? tags : ['Remote'],
      salary: salary.trim() || 'Competitive',
      salaryMin: 110,
      postedAt: 'Just now',
      postedDays: 0,
      featured: true,
      applicants: 1,
      experience: '2+ years',
      timezone: 'Flexible / Async',
      description:
        description.trim() ||
        `Join ${company.trim()} as a remote ${title.trim()} and collaborate with a distributed global team.`,
      responsibilities: [
        'Collaborate asynchronously with cross-functional remote product teams.',
        'Deliver high-quality work with clear communication and ownership.',
      ],
      requirements: [
        'Proven experience in a similar remote role.',
        'Strong communication skills across time zones.',
      ],
      benefits: ['100% Remote Worldwide', 'Flexible Schedule', 'Home Office Stipend'],
    };

    onCreateJob(newJob);
    setTitle('');
    setCompany('');
    setDescription('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Post a Remote Job</h2>
            <p className="text-xs text-slate-500">Reach remote talent worldwide on ApplyRemote</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Job Title</label>
              <input
                required
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Senior UI/UX Designer"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-[#146EF5]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Company Name</label>
              <input
                required
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Acme Studio"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-[#146EF5]"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-[#146EF5]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Job Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-[#146EF5]"
              >
                <option value="FULL TIME">FULL TIME</option>
                <option value="FREELANCE">FREELANCE</option>
                <option value="PART TIME">PART TIME</option>
                <option value="CONTRACT">CONTRACT</option>
              </select>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Salary Range</label>
              <input
                type="text"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                placeholder="$100k - $130k"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-[#146EF5]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Company HQ / Region</label>
              <input
                type="text"
                value={hq}
                onChange={(e) => setHq(e.target.value)}
                placeholder="Worldwide / Europe / US"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-[#146EF5]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Skills (comma-separated)
            </label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="React, Figma, TypeScript"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-[#146EF5]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Role Description</label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the responsibilities, team culture, and remote workflow..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-[#146EF5]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#146EF5] hover:bg-blue-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-md shadow-blue-500/25 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            Publish Remote Job
          </button>
        </form>
      </div>
    </div>
  );
}
