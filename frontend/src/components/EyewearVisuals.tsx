import React from 'react';
import { Product } from '../types/domain';

interface EyewearIllustrationProps {
  styleKey: Product['frameStyleKey'];
  colorHex?: string;
  isSunglass?: boolean;
  className?: string;
}

export const EyewearIllustration: React.FC<EyewearIllustrationProps> = ({
  styleKey,
  colorHex = '#1E293B',
  isSunglass = false,
  className = 'w-full h-32',
}) => {
  const lensFill = isSunglass ? 'rgba(15, 23, 42, 0.78)' : 'rgba(226, 232, 240, 0.32)';
  const strokeWidth = styleKey === 'rimless' ? 2 : styleKey === 'round' || styleKey === 'aviator' ? 3.2 : 5;

  if (styleKey === 'contact') {
    return (
      <svg viewBox="0 0 240 120" className={className} fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="lensGrad" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="70%" stopColor="#7DD3FC" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0.85" />
          </radialGradient>
        </defs>
        <ellipse cx="95" cy="64" rx="42" ry="30" fill="url(#lensGrad)" stroke="#0284C7" strokeWidth="2.5" />
        <ellipse cx="148" cy="56" rx="42" ry="30" fill="url(#lensGrad)" stroke="#0369A1" strokeWidth="2.5" />
        <path d="M72 52 C82 44, 100 44, 112 50" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
        <path d="M128 44 C138 37, 155 37, 166 42" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      </svg>
    );
  }

  if (styleKey === 'round') {
    return (
      <svg viewBox="0 0 240 120" className={className} fill="none" aria-hidden="true">
        <circle cx="75" cy="62" r="32" fill={lensFill} stroke={colorHex} strokeWidth={strokeWidth} />
        <circle cx="165" cy="62" r="32" fill={lensFill} stroke={colorHex} strokeWidth={strokeWidth} />
        <path d="M107 58 Q120 50 133 58" stroke={colorHex} strokeWidth={strokeWidth} strokeLinecap="round" />
        <line x1="22" y1="54" x2="43" y2="57" stroke={colorHex} strokeWidth={strokeWidth} strokeLinecap="round" />
        <line x1="197" y1="57" x2="218" y2="54" stroke={colorHex} strokeWidth={strokeWidth} strokeLinecap="round" />
        <path d="M56 46 L68 38" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
        <path d="M146 46 L158 38" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
      </svg>
    );
  }

  if (styleKey === 'aviator') {
    return (
      <svg viewBox="0 0 240 120" className={className} fill="none" aria-hidden="true">
        <path
          d="M36 42 C36 36, 98 34, 105 46 C108 72, 92 94, 68 94 C44 94, 34 68, 36 42 Z"
          fill={lensFill}
          stroke={colorHex}
          strokeWidth={strokeWidth}
        />
        <path
          d="M204 42 C204 36, 142 34, 135 46 C132 72, 148 94, 172 94 C196 94, 206 68, 204 42 Z"
          fill={lensFill}
          stroke={colorHex}
          strokeWidth={strokeWidth}
        />
        <line x1="92" y1="36" x2="148" y2="36" stroke={colorHex} strokeWidth="3" strokeLinecap="round" />
        <path d="M105 50 Q120 44 135 50" stroke={colorHex} strokeWidth="3" strokeLinecap="round" />
        <line x1="20" y1="42" x2="36" y2="42" stroke={colorHex} strokeWidth="3" strokeLinecap="round" />
        <line x1="204" y1="42" x2="220" y2="42" stroke={colorHex} strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  if (styleKey === 'cateye') {
    return (
      <svg viewBox="0 0 240 120" className={className} fill="none" aria-hidden="true">
        <path
          d="M32 38 Q70 42 104 48 C106 74, 90 90, 68 88 C44 86, 34 64, 32 38 Z"
          fill={lensFill}
          stroke={colorHex}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
        <path
          d="M208 38 Q170 42 136 48 C134 74, 150 90, 172 88 C196 86, 206 64, 208 38 Z"
          fill={lensFill}
          stroke={colorHex}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
        <path d="M104 52 Q120 46 136 52" stroke={colorHex} strokeWidth="4.5" strokeLinecap="round" />
        <line x1="20" y1="40" x2="34" y2="40" stroke={colorHex} strokeWidth="4" strokeLinecap="round" />
        <line x1="206" y1="40" x2="220" y2="40" stroke={colorHex} strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  if (styleKey === 'rimless') {
    return (
      <svg viewBox="0 0 240 120" className={className} fill="none" aria-hidden="true">
        <rect x="38" y="38" width="68" height="44" rx="10" fill="rgba(226, 232, 240, 0.45)" stroke="#94A3B8" strokeWidth="1.8" />
        <rect x="134" y="38" width="68" height="44" rx="10" fill="rgba(226, 232, 240, 0.45)" stroke="#94A3B8" strokeWidth="1.8" />
        <path d="M106 54 Q120 47 134 54" stroke={colorHex} strokeWidth="3.2" strokeLinecap="round" />
        <line x1="20" y1="49" x2="40" y2="51" stroke={colorHex} strokeWidth="3.2" strokeLinecap="round" />
        <line x1="200" y1="51" x2="220" y2="49" stroke={colorHex} strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="44" cy="51" r="2" fill={colorHex} />
        <circle cx="196" cy="51" r="2" fill={colorHex} />
      </svg>
    );
  }

  // Wayfarer & Rectangle
  const radius = styleKey === 'rectangle' ? 10 : 16;
  return (
    <svg viewBox="0 0 240 120" className={className} fill="none" aria-hidden="true">
      <rect
        x="35"
        y="36"
        width="72"
        height="48"
        rx={radius}
        fill={lensFill}
        stroke={colorHex}
        strokeWidth={strokeWidth}
      />
      <rect
        x="133"
        y="36"
        width="72"
        height="48"
        rx={radius}
        fill={lensFill}
        stroke={colorHex}
        strokeWidth={strokeWidth}
      />
      <path d="M107 51 Q120 46 133 51" stroke={colorHex} strokeWidth={strokeWidth} strokeLinecap="round" />
      <line x1="20" y1="45" x2="36" y2="47" stroke={colorHex} strokeWidth={strokeWidth} strokeLinecap="round" />
      <line x1="204" y1="47" x2="220" y2="45" stroke={colorHex} strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M48 48 L64 42" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />
      <path d="M146 48 L162 42" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />
    </svg>
  );
};

export const LensLoopLogo: React.FC<{ darkText?: boolean }> = ({ darkText = false }) => (
  <div className="flex items-center gap-2.5 select-none">
    <svg width="36" height="22" viewBox="0 0 44 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="#FF981A" strokeWidth="3.2" />
      <circle cx="32" cy="12" r="8.5" stroke="#A78BFA" strokeWidth="3.2" />
      <path d="M20.5 11.5 C21.5 9.5, 22.5 9.5, 23.5 11.5" stroke="#FF981A" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
    <span className={`text-xl font-extrabold tracking-tight ${darkText ? 'text-brand-900' : 'text-white'}`}>
      Lens<span className="text-accent-500">Loop</span>
    </span>
  </div>
);
