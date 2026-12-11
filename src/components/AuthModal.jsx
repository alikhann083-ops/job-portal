import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { BrandLogo } from './CompanyLogo';

export default function AuthModal({ mode, isOpen, onClose, onAuthSuccess }) {
  const [activeMode, setActiveMode] = useState(mode || 'login');
  const [role, setRole] = useState('candidate');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (mode) setActiveMode(mode);
  }, [mode]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const displayName =
      activeMode === 'signup' && name.trim()
        ? name.trim()
        : email.split('@')[0] || 'Remote Talent';
    onAuthSuccess({ name: displayName, email, role });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-5">
          <BrandLogo size="sm" />
          <h2 className="text-xl font-bold text-slate-900 mt-4">
            {activeMode === 'login' ? 'Welcome back' : 'Create your account'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {activeMode === 'login'
              ? 'Sign in to track saved jobs and applications'
              : 'Join thousands of remote professionals worldwide'}
          </p>
        </div>

        {/* Role Switch */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 mb-4">
          {['candidate', 'employer'].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`py-2 rounded-lg text-xs font-semibold capitalize transition-all cursor-pointer ${
                role === r ? 'bg-white text-[#146EF5] shadow-xs' : 'text-slate-600'
              }`}
            >
              {r === 'candidate' ? 'Job Seeker' : 'Employer'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {activeMode === 'signup' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-[#146EF5]"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-[#146EF5]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-[#146EF5]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-[#146EF5] hover:bg-blue-700 text-white font-semibold text-sm shadow-md shadow-blue-500/25 cursor-pointer"
          >
            {activeMode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="mt-4 text-center text-xs text-slate-500">
          {activeMode === 'login' ? (
            <>
              Don&apos;t have an account?{' '}
              <button
                type="button"
                onClick={() => setActiveMode('signup')}
                className="font-semibold text-[#146EF5] hover:underline cursor-pointer"
              >
                Sign Up
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => setActiveMode('login')}
                className="font-semibold text-[#146EF5] hover:underline cursor-pointer"
              >
                Login
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
