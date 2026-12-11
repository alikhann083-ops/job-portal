import React from 'react';

export function BrandLogo({ size = 'md' }) {
  const boxSize = size === 'sm' ? 'w-7 h-7' : 'w-8 h-8';
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${boxSize} rounded-lg bg-[#146EF5] flex items-center justify-center shadow-sm shadow-blue-500/30`}
      >
        <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 text-white" fill="none">
          <path
            d="M12 3.5L19 19.5H15.3L13.7 15.6H10.3L8.7 19.5H5L12 3.5ZM11.2 12.8H12.8L12 10.6L11.2 12.8Z"
            fill="currentColor"
          />
          <circle cx="17.5" cy="6.5" r="2" fill="#93C5FD" />
        </svg>
      </div>
      <span className="font-bold tracking-tight text-[#146EF5] text-[19px]">
        Apply<span className="text-slate-900">Remote</span>
      </span>
    </div>
  );
}

export function CompanyLogo({ companyKey, companyName }) {
  const key = (companyKey || companyName || '').toLowerCase();

  if (key.includes('google')) {
    return (
      <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
        <svg viewBox="0 0 24 24" className="w-6 h-6">
          <path
            fill="#EA4335"
            d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z"
          />
          <path
            fill="#4285F4"
            d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z"
          />
          <path
            fill="#FBBC05"
            d="M5.3 14.8c-.2-.8-.4-1.6-.4-2.5s.2-1.7.4-2.5L1.6 7C.6 9 0 11.2 0 13.5s.6 4.5 1.6 6.5l3.7-2.9z"
          />
          <path
            fill="#34A853"
            d="M12 23c3.2 0 6-1.1 8-2.9l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.9C3.5 20.4 7.4 23 12 23z"
          />
        </svg>
      </div>
    );
  }

  if (key.includes('meta') || key.includes('facebook')) {
    return (
      <div className="w-11 h-11 rounded-xl bg-[#1877F2] flex items-center justify-center shrink-0 shadow-sm">
        <span className="text-white font-extrabold text-xl leading-none">f</span>
      </div>
    );
  }

  if (key.includes('stripe')) {
    return (
      <div className="w-11 h-11 rounded-xl bg-[#635BFF] flex items-center justify-center shrink-0 shadow-sm">
        <span className="text-white font-extrabold text-lg leading-none">S</span>
      </div>
    );
  }

  if (key.includes('cloudflare')) {
    return (
      <div className="w-11 h-11 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center shrink-0">
        <span className="text-[#F38020] font-extrabold text-lg leading-none">CF</span>
      </div>
    );
  }

  if (key.includes('notion')) {
    return (
      <div className="w-11 h-11 rounded-xl bg-slate-900 flex items-center justify-center shrink-0">
        <span className="text-white font-serif font-bold text-lg leading-none">N</span>
      </div>
    );
  }

  if (key.includes('discord')) {
    return (
      <div className="w-11 h-11 rounded-xl bg-[#5865F2] flex items-center justify-center shrink-0">
        <span className="text-white font-bold text-lg leading-none">D</span>
      </div>
    );
  }

  if (key.includes('linear')) {
    return (
      <div className="w-11 h-11 rounded-xl bg-indigo-950 flex items-center justify-center shrink-0">
        <span className="text-indigo-300 font-bold text-lg leading-none">L</span>
      </div>
    );
  }

  if (key.includes('figma')) {
    return (
      <div className="w-11 h-11 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center shrink-0">
        <span className="text-rose-500 font-extrabold text-lg leading-none">Fg</span>
      </div>
    );
  }

  const initial = (companyName || 'A').slice(0, 2).toUpperCase();
  return (
    <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
      <span className="text-[#146EF5] font-bold text-sm">{initial}</span>
    </div>
  );
}
