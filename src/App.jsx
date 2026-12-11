import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  ArrowRight,
  SlidersHorizontal,
  Building2,
  Globe,
  Sparkles,
  CheckCircle2,
  X,
} from 'lucide-react';
import Navbar from './components/Navbar';
import HeroIllustration from './components/HeroIllustration';
import CategoryStrip from './components/CategoryStrip';
import JobCard from './components/JobCard';
import JobDetailModal from './components/JobDetailModal';
import PostJobModal from './components/PostJobModal';
import AuthModal from './components/AuthModal';
import { CompanyLogo, BrandLogo } from './components/CompanyLogo';
import { INITIAL_JOBS, POPULAR_TAGS, COMPANIES, CATEGORIES } from './data/jobsData';

const JOB_TYPES = ['All', 'FULL TIME', 'FREELANCE', 'PART TIME', 'CONTRACT'];

export default function App() {
  const [jobs, setJobs] = useState(() => {
    try {
      const saved = localStorage.getItem('applyremote_jobs');
      return saved ? JSON.parse(saved) : INITIAL_JOBS;
    } catch {
      return INITIAL_JOBS;
    }
  });

  const [savedIds, setSavedIds] = useState(() => {
    try {
      const saved = localStorage.getItem('applyremote_saved');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [appliedIds, setAppliedIds] = useState(() => {
    try {
      const saved = localStorage.getItem('applyremote_applied');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('applyremote_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [activeTab, setActiveTab] = useState('home');
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedCompany, setSelectedCompany] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  const [activeJob, setActiveJob] = useState(null);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [authModal, setAuthModal] = useState({ open: false, mode: 'login' });
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem('applyremote_jobs', JSON.stringify(jobs));
    } catch {}
  }, [jobs]);

  useEffect(() => {
    try {
      localStorage.setItem('applyremote_saved', JSON.stringify(savedIds));
    } catch {}
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem('applyremote_applied', JSON.stringify(appliedIds));
    } catch {}
  }, [appliedIds]);

  useEffect(() => {
    try {
      if (user) localStorage.setItem('applyremote_user', JSON.stringify(user));
      else localStorage.removeItem('applyremote_user');
    } catch {}
  }, [user]);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3200);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchQuery(searchInput.trim());
    if (activeTab === 'companies') {
      setActiveTab('jobs');
    }
  };

  const handlePopularClick = (tag) => {
    const next = searchQuery.toLowerCase() === tag.toLowerCase() ? '' : tag;
    setSearchInput(next);
    setSearchQuery(next);
  };

  const handleToggleSave = (jobId) => {
    setSavedIds((prev) => {
      const exists = prev.includes(jobId);
      showToast(exists ? 'Removed from saved jobs' : 'Job saved to your bookmarks');
      return exists ? prev.filter((id) => id !== jobId) : [...prev, jobId];
    });
  };

  const handleApply = (jobId) => {
    if (!appliedIds.includes(jobId)) {
      setAppliedIds((prev) => [...prev, jobId]);
      setJobs((prev) =>
        prev.map((j) => (j.id === jobId ? { ...j, applicants: (j.applicants || 0) + 1 } : j))
      );
      showToast('Application submitted successfully!');
    }
  };

  const handleCreateJob = (newJob) => {
    setJobs((prev) => [newJob, ...prev]);
    setSelectedCategory('All');
    setSelectedType('All');
    setSelectedCompany('All');
    setSearchInput('');
    setSearchQuery('');
    setActiveTab('jobs');
    showToast(`"${newJob.title}" published live!`);
  };

  const clearAllFilters = () => {
    setSearchInput('');
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedType('All');
    setSelectedCompany('All');
  };

  const filteredJobs = useMemo(() => {
    const q = searchQuery.toLowerCase();

    const list = jobs.filter((job) => {
      if (activeTab === 'saved' && !savedIds.includes(job.id)) return false;
      if (selectedCategory !== 'All' && job.category !== selectedCategory) return false;
      if (selectedType !== 'All' && job.type !== selectedType) return false;
      if (selectedCompany !== 'All' && job.company.toLowerCase() !== selectedCompany.toLowerCase()) {
        return false;
      }

      if (q) {
        const hay = `${job.title} ${job.company} ${job.category} ${job.tags.join(' ')} ${
          job.description
        }`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });

    if (sortBy === 'salary') {
      return [...list].sort((a, b) => (b.salaryMin || 0) - (a.salaryMin || 0));
    }
    return [...list].sort((a, b) => (a.postedDays ?? 0) - (b.postedDays ?? 0));
  }, [jobs, activeTab, savedIds, selectedCategory, selectedType, selectedCompany, searchQuery, sortBy]);

  const homeFeaturedJobs = useMemo(() => {
    const hasFilter =
      searchQuery || selectedCategory !== 'All' || selectedType !== 'All' || selectedCompany !== 'All';
    if (hasFilter) return filteredJobs;
    return filteredJobs.slice(0, 6);
  }, [filteredJobs, searchQuery, selectedCategory, selectedType, selectedCompany]);

  const hasActiveFilters =
    Boolean(searchQuery) ||
    selectedCategory !== 'All' ||
    selectedType !== 'All' ||
    selectedCompany !== 'All';

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar
        activeTab={activeTab}
        onNavigate={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenAuth={(mode) => setAuthModal({ open: true, mode })}
        onOpenPostJob={() => setIsPostModalOpen(true)}
        user={user}
        onLogout={() => {
          setUser(null);
          showToast('Signed out');
        }}
        savedCount={savedIds.length}
      />

      <main className="flex-1">
        {/* HOME VIEW */}
        {activeTab === 'home' && (
          <>
            {/* HERO SECTION (matches ApplyRemote screenshot) */}
            <section className="hero-bg relative overflow-hidden border-b border-slate-100/80">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
                <div className="grid lg:grid-cols-12 gap-10 lg:gap-6 items-center">
                  {/* Left Column */}
                  <div className="lg:col-span-6 space-y-6">
                    <h1 className="text-[36px] sm:text-[46px] lg:text-[52px] font-extrabold leading-[1.14] tracking-tight text-slate-900">
                      Find <span className="text-[#146EF5]">Remote</span>
                      <br />
                      Job in <span className="text-[#146EF5]">Worldwide_</span>
                    </h1>

                    <p className="text-sm sm:text-base text-slate-500 max-w-md leading-relaxed">
                      Work remotely to companies in worldwide. Discover vetted full-time, freelance,
                      and contract roles across time zones.
                    </p>

                    {/* Search Bar Card */}
                    <form
                      onSubmit={handleSearchSubmit}
                      className="bg-white rounded-2xl p-2 search-shadow border border-slate-100 flex items-center gap-2 max-w-lg"
                    >
                      <div className="flex items-center gap-2.5 pl-3 flex-1 min-w-0">
                        <Search className="w-5 h-5 text-slate-400 shrink-0" />
                        <input
                          type="text"
                          value={searchInput}
                          onChange={(e) => {
                            setSearchInput(e.target.value);
                            setSearchQuery(e.target.value);
                          }}
                          placeholder="Search for job title"
                          className="w-full py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none bg-transparent"
                        />
                        {searchInput && (
                          <button
                            type="button"
                            onClick={() => {
                              setSearchInput('');
                              setSearchQuery('');
                            }}
                            className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                            aria-label="Clear search"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      <button
                        type="submit"
                        className="px-5 sm:px-7 py-2.5 sm:py-3 rounded-xl bg-[#146EF5] hover:bg-blue-700 text-white text-sm font-semibold shadow-sm shadow-blue-500/30 transition-all shrink-0 cursor-pointer"
                      >
                        Search
                      </button>
                    </form>

                    {/* Popular Chips */}
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <span className="text-xs font-medium text-slate-400 mr-1">Popular:</span>
                      {POPULAR_TAGS.map((tag) => {
                        const active = searchQuery.toLowerCase() === tag.toLowerCase();
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => handlePopularClick(tag)}
                            className={`px-3 py-1 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                              active
                                ? 'bg-[#146EF5] text-white border-[#146EF5]'
                                : 'bg-white/80 text-slate-500 border-slate-200 hover:border-blue-300 hover:text-[#146EF5]'
                            }`}
                          >
                            {tag}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Column Illustration */}
                  <div className="lg:col-span-6 hidden sm:block">
                    <HeroIllustration />
                  </div>
                </div>
              </div>
            </section>

            {/* CATEGORIES SECTION */}
            <CategoryStrip
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />

            {/* FEATURED JOBS SECTION */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-xl sm:text-[22px] font-bold text-slate-900 tracking-tight">
                    {hasActiveFilters ? 'Matching Remote Jobs' : 'Featured Jobs'}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                    {hasActiveFilters
                      ? `Showing ${filteredJobs.length} remote role${filteredJobs.length === 1 ? '' : 's'}`
                      : 'Handpicked remote opportunities from top global teams'}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={clearAllFilters}
                      className="text-xs sm:text-sm font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
                    >
                      Clear filters
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveTab('jobs')}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#146EF5] hover:text-blue-700 cursor-pointer"
                  >
                    View all jobs
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {homeFeaturedJobs.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-10 text-center">
                  <p className="text-sm font-semibold text-slate-700">
                    No remote jobs matched your current search or category filter.
                  </p>
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="mt-3 px-4 py-2 rounded-xl bg-[#146EF5] text-white text-xs font-semibold cursor-pointer"
                  >
                    Show all featured jobs
                  </button>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-5">
                  {homeFeaturedJobs.map((job) => (
                    <JobCard
                      key={job.id}
                      job={job}
                      isSaved={savedIds.includes(job.id)}
                      isApplied={appliedIds.includes(job.id)}
                      onToggleSave={handleToggleSave}
                      onSelect={setActiveJob}
                    />
                  ))}
                </div>
              )}

              {/* Employer / Post Job Callout Banner */}
              <div className="mt-14 rounded-3xl bg-[#146EF5] text-white p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 blue-glow">
                <div className="space-y-2 max-w-xl">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />
                    Hire Worldwide Talent
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                    Hiring for a remote team?
                  </h3>
                  <p className="text-sm text-blue-100 leading-relaxed">
                    Publish your open role in seconds and connect directly with vetted designers,
                    developers, researchers, and product leaders globally.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsPostModalOpen(true)}
                  className="px-6 py-3.5 rounded-xl bg-white text-[#146EF5] hover:bg-blue-50 font-bold text-sm shadow-lg transition-all shrink-0 cursor-pointer"
                >
                  Post a Remote Job
                </button>
              </div>
            </section>
          </>
        )}

        {/* ALL REMOTE JOBS / SAVED JOBS VIEW */}
        {(activeTab === 'jobs' || activeTab === 'saved') && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {activeTab === 'saved' ? 'Saved Remote Jobs' : 'Explore Remote Jobs'}
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                  {filteredJobs.length} open remote position{filteredJobs.length === 1 ? '' : 's'}{' '}
                  available worldwide
                </p>
              </div>

              {/* Search & Sort */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 w-full sm:w-64">
                  <Search className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={searchInput}
                    onChange={(e) => {
                      setSearchInput(e.target.value);
                      setSearchQuery(e.target.value);
                    }}
                    placeholder="Filter by title, skill, company..."
                    className="w-full text-sm bg-transparent focus:outline-none text-slate-800"
                  />
                </div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 focus:outline-none focus:border-[#146EF5]"
                >
                  <option value="newest">Sort: Newest</option>
                  <option value="salary">Sort: Highest Salary</option>
                </select>
              </div>
            </div>

            {/* Filter Pills */}
            <div className="bg-[#F8FAFC] border border-slate-100 rounded-2xl p-4 mb-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 mr-1">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Type:
                </span>
                {JOB_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      selectedType === type
                        ? 'bg-[#146EF5] text-white shadow-xs'
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 focus:outline-none"
                >
                  <option value="All">All Categories</option>
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>

                {selectedCompany !== 'All' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 text-[#146EF5] text-xs font-semibold">
                    Company: {selectedCompany}
                    <button
                      type="button"
                      onClick={() => setSelectedCompany('All')}
                      className="hover:text-blue-900 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                )}

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="text-xs font-semibold text-[#146EF5] hover:underline cursor-pointer"
                  >
                    Reset all
                  </button>
                )}
              </div>
            </div>

            {filteredJobs.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-12 text-center">
                <p className="text-base font-bold text-slate-800">
                  {activeTab === 'saved' ? 'No saved jobs yet' : 'No matching jobs found'}
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  {activeTab === 'saved'
                    ? 'Bookmark any remote job card to save it for later.'
                    : 'Try adjusting your search keywords or clearing filters.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    clearAllFilters();
                    if (activeTab === 'saved') setActiveTab('jobs');
                  }}
                  className="mt-4 px-5 py-2.5 rounded-xl bg-[#146EF5] text-white text-sm font-semibold cursor-pointer"
                >
                  Browse Remote Jobs
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-5">
                {filteredJobs.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    isSaved={savedIds.includes(job.id)}
                    isApplied={appliedIds.includes(job.id)}
                    onToggleSave={handleToggleSave}
                    onSelect={setActiveJob}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* COMPANIES DIRECTORY VIEW */}
        {activeTab === 'companies' && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-16">
            <div className="mb-8">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Remote-First Companies
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Explore global companies actively hiring remote talent across borders
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {COMPANIES.map((comp) => {
                const openRoles = jobs.filter(
                  (j) => j.company.toLowerCase() === comp.name.toLowerCase()
                ).length;

                return (
                  <div
                    key={comp.id}
                    className="bg-white rounded-2xl border border-slate-100 hover:border-blue-200 p-6 card-shadow transition-all flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <CompanyLogo companyKey={comp.id} companyName={comp.name} />
                        <span className="px-2.5 py-1 rounded-full bg-blue-50 text-[#146EF5] text-xs font-bold">
                          {openRoles} open role{openRoles === 1 ? '' : 's'}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-lg font-bold text-slate-900">{comp.name}</h3>
                        <p className="text-xs font-medium text-[#146EF5] mt-0.5">{comp.industry}</p>
                        <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                          {comp.description}
                        </p>
                      </div>

                      <div className="space-y-1.5 text-xs text-slate-500">
                        <div className="flex items-center gap-2">
                          <Globe className="w-3.5 h-3.5 text-slate-400" />
                          <span>{comp.remotePolicy}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Building2 className="w-3.5 h-3.5 text-slate-400" />
                          <span>
                            {comp.hq} · {comp.size}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCompany(comp.name);
                        setSelectedCategory('All');
                        setSelectedType('All');
                        setActiveTab('jobs');
                      }}
                      className="w-full py-2.5 rounded-xl border border-blue-200 text-[#146EF5] hover:bg-[#146EF5] hover:text-white hover:border-[#146EF5] font-semibold text-sm transition-all cursor-pointer"
                    >
                      View Open Positions
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-100 bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <BrandLogo size="sm" />
          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-500">
            <button
              type="button"
              onClick={() => setActiveTab('home')}
              className="hover:text-[#146EF5] cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('jobs')}
              className="hover:text-[#146EF5] cursor-pointer"
            >
              Remote Jobs
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('companies')}
              className="hover:text-[#146EF5] cursor-pointer"
            >
              Companies
            </button>
            <button
              type="button"
              onClick={() => setIsPostModalOpen(true)}
              className="hover:text-[#146EF5] cursor-pointer"
            >
              Post Job
            </button>
          </div>
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} ApplyRemote. Work remotely worldwide.
          </p>
        </div>
      </footer>

      {/* MODALS */}
      <JobDetailModal
        job={activeJob}
        isSaved={activeJob ? savedIds.includes(activeJob.id) : false}
        isApplied={activeJob ? appliedIds.includes(activeJob.id) : false}
        onToggleSave={handleToggleSave}
        onApply={handleApply}
        onClose={() => setActiveJob(null)}
        user={user}
      />

      <PostJobModal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
        onCreateJob={handleCreateJob}
      />

      <AuthModal
        mode={authModal.mode}
        isOpen={authModal.open}
        onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
        onAuthSuccess={(u) => {
          setUser(u);
          showToast(`Signed in as ${u.name}`);
        }}
      />

      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-sm font-medium animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
