import React from 'react';

export default function HeroIllustration() {
  return (
    <div className="relative w-full max-w-[460px] mx-auto select-none">
      <svg
        viewBox="0 0 520 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-sm"
        aria-label="Remote worker at desk with laptop"
      >
        {/* Subtle Soft Background Blob & Clouds matching screenshot */}
        <path
          d="M72 288C44 242 54 156 112 108C170 60 278 46 356 84C434 122 478 202 452 268C426 334 100 334 72 288Z"
          fill="#EEF3FA"
        />
        {/* Floating Soft Clouds */}
        <path
          d="M92 142C92 135 98 130 105 130C108 122 117 118 126 121C133 116 144 119 147 128C154 129 159 134 159 141C159 148 153 153 146 153H103C97 153 92 148 92 142Z"
          fill="#FFFFFF"
        />
        <path
          d="M394 114C394 108 399 103 405 103C408 96 416 93 423 96C429 91 439 94 441 102C447 103 451 107 451 113C451 119 446 124 440 124H404C398 124 394 119 394 114Z"
          fill="#FFFFFF"
        />

        {/* Floor Shadow Line */}
        <line x1="78" y1="322" x2="462" y2="322" stroke="#DCE5F2" strokeWidth="3" strokeLinecap="round" />

        {/* Desk Legs (Wooden / Warm Taupe) */}
        <rect x="278" y="218" width="10" height="104" rx="4" fill="#C9A892" />
        <rect x="404" y="218" width="10" height="104" rx="4" fill="#C9A892" />
        {/* Desk Crossbar */}
        <rect x="284" y="276" width="124" height="6" rx="3" fill="#D8BCAE" />
        {/* Desk Top */}
        <rect x="242" y="206" width="194" height="14" rx="7" fill="#D3AF98" />

        {/* Potted Plant / Coffee Cup Accent on Desk */}
        <rect x="394" y="186" width="16" height="20" rx="3" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        <path d="M410 190C415 190 416 198 410 199" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />

        {/* Laptop on Desk */}
        <path d="M276 206H348L344 201H272L276 206Z" fill="#334155" />
        <path d="M312 201L294 166H346L358 201H312Z" fill="#1E293B" />
        <path d="M315 197L300 170H342L352 197H315Z" fill="#60A5FA" opacity="0.35" />

        {/* Office Chair */}
        {/* Chair Base & Legs */}
        <path d="M168 262V318" stroke="#64748B" strokeWidth="6" strokeLinecap="round" />
        <path d="M140 318H196" stroke="#64748B" strokeWidth="6" strokeLinecap="round" />
        <circle cx="144" cy="321" r="4" fill="#334155" />
        <circle cx="192" cy="321" r="4" fill="#334155" />
        {/* Chair Seat & Backrest */}
        <rect x="132" y="246" width="76" height="14" rx="7" fill="#3B82F6" />
        <rect x="128" y="168" width="16" height="84" rx="8" fill="#2563EB" />

        {/* Person Sitting */}
        {/* Back Leg */}
        <path
          d="M196 244L238 248L262 308"
          stroke="#D7B29D"
          strokeWidth="18"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Front Leg */}
        <path
          d="M174 244L224 246L242 312"
          stroke="#E5C5B2"
          strokeWidth="19"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Shoes */}
        <path d="M236 312H258C262 312 264 316 262 320H234V312Z" fill="#1E293B" />
        <path d="M256 308H278C282 308 284 312 282 316H254V308Z" fill="#0F172A" />

        {/* Torso / Blue Vest over Dark Long-Sleeve */}
        <path
          d="M158 164C158 152 172 146 186 146C202 146 212 156 212 170L208 246H158L158 164Z"
          fill="#146EF5"
        />
        {/* Left Raised Arm (Waving / Greeting like screenshot) */}
        <path
          d="M204 162L232 144L244 108"
          stroke="#1E293B"
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="245" cy="104" r="7" fill="#F2B89B" />

        {/* Right Arm (Towards Laptop) */}
        <path
          d="M168 166L176 206L236 196"
          stroke="#1E293B"
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="240" cy="196" r="6.5" fill="#F2B89B" />

        {/* Head & Hair */}
        <rect x="177" y="130" width="14" height="18" rx="6" fill="#F2B89B" />
        <circle cx="186" cy="116" r="18" fill="#F2B89B" />
        {/* Hair */}
        <path
          d="M168 112C168 100 178 94 190 96C200 98 205 106 203 114C198 108 188 106 178 109C174 110 170 113 168 112Z"
          fill="#EA7A57"
        />

        {/* Floating Remote UI Badges */}
        <g transform="translate(362, 128)">
          <rect x="0" y="0" width="88" height="34" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
          <circle cx="16" cy="17" r="6" fill="#10B981" />
          <rect x="28" y="11" width="46" height="5" rx="2.5" fill="#1E293B" />
          <rect x="28" y="20" width="32" height="4" rx="2" fill="#94A3B8" />
        </g>

        <g transform="translate(76, 200)">
          <rect x="0" y="0" width="46" height="46" rx="14" fill="#146EF5" />
          <path
            d="M23 14L25.8 19.6L32 20.5L27.5 24.9L28.6 31L23 28.1L17.4 31L18.5 24.9L14 20.5L20.2 19.6L23 14Z"
            fill="#FFFFFF"
          />
        </g>
      </svg>
    </div>
  );
}
