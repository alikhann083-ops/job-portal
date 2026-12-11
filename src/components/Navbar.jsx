import React, { useState } from 'react';
import { Menu, X, Bookmark, User, LogOut } from 'lucide-react';
import { BrandLogo } from './CompanyLogo';

export default function Navbar({
  activeTab,
  onNavigate,
  onOpenAuth,
  onOpenPostJob,
  user,
  onLogout,
  savedCount,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'jobs', label: 'Remote Jobs' },
    { id: 'companies', label: 'Companies' },
  ];

  const handleNav = (id) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="focus:outline-none cursor-pointer"
        >
          <BrandLogo />
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`text-sm font-medium transition-colors cursor-pointer relative py-1 ${
                  isActive ? 'text-[#146EF5] font-semibold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#146EF5] rounded-full" />
                )}
              </button>
            );
          })}
          {savedCount > 0 && (
            <button
              type="button"
              onClick={() => handleNav('saved')}
              className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors cursor-pointer ${
                activeTab === 'saved' ? 'text-[#146EF5] font-semibold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Bookmark className="w-4 h-4" />
              Saved
              <span className="px-1.5 py-0.5 text-[11px] font-semibold bg-blue-50 text-[#146EF5] rounded-full">
                {savedCount}
              </span>
            </button>
          )}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-2.5 mr-1">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700">
                <User className="w-3.5 h-3.5 text-[#146EF5]" />
                <span>{user.name}</span>
              </div>
              <button
                type="button"
                onClick={onLogout}
                title="Sign out"
                className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="px-3.5 py-2 text-sm font-medium text-slate-600 hover:text-[#146EF5] transition-colors cursor-pointer"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="px-4 py-2 text-sm font-semibold text-[#146EF5] border border-blue-200 hover:border-[#146EF5] hover:bg-blue-50/50 rounded-lg transition-all cursor-pointer"
              >
                Sign Up
              </button>
            </>
          )}
          <button
            type="button"
            onClick={onOpenPostJob}
            className="px-4 py-2 text-sm font-semibold text-white bg-[#146EF5] hover:bg-blue-700 rounded-lg shadow-sm shadow-blue-500/25 transition-all cursor-pointer"
          >
            Post Job
          </button>
        </div>

        {/* Mobile Right Actions (matching screenshot mobile header) */}
        <div className="flex md:hidden items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenPostJob}
            className="px-3 py-1.5 text-xs font-semibold text-white bg-[#146EF5] hover:bg-blue-700 rounded-md shadow-sm cursor-pointer"
          >
            Post Job
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-2 shadow-lg">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer ${
                activeTab === item.id
                  ? 'bg-blue-50 text-[#146EF5] font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNav('saved')}
            className={`flex items-center justify-between w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer ${
              activeTab === 'saved'
                ? 'bg-blue-50 text-[#146EF5] font-semibold'
                : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            <span>Saved Jobs</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-[#146EF5]">{savedCount}</span>
          </button>

          <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
            {user ? (
              <button
                type="button"
                onClick={() => {
                  onLogout();
                  setMobileOpen(false);
                }}
                className="w-full py-2 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg cursor-pointer"
              >
                Sign out ({user.name})
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth('login');
                  }}
                  className="flex-1 py-2 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg cursor-pointer"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth('signup');
                  }}
                  className="flex-1 py-2 text-sm font-semibold text-[#146EF5] border border-blue-200 bg-blue-50/40 rounded-lg cursor-pointer"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
