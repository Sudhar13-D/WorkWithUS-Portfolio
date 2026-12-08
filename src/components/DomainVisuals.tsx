import React from 'react';
import { DomainKey, TeamMember } from '../data/portfolioData';

export const TeamAbstractAvatar: React.FC<{
  initials: string;
  accentColor: TeamMember['accentColor'];
  discipline: 'ai' | 'hardware' | 'fullstack';
}> = ({ initials, accentColor, discipline }) => {
  const strokeHex =
    accentColor === 'primary'
      ? '#ADC6FF'
      : accentColor === 'tertiary'
        ? '#4CD7F6'
        : '#D0BCFF';

  const glowClass =
    accentColor === 'primary'
      ? 'from-primary-container/25 via-surface-container-high to-surface-container-lowest text-primary border-primary/40'
      : accentColor === 'tertiary'
        ? 'from-tertiary-container/25 via-surface-container-high to-surface-container-lowest text-tertiary border-tertiary/40'
        : 'from-secondary-container/30 via-surface-container-high to-surface-container-lowest text-secondary border-secondary/40';

  return (
    <div
      aria-hidden="true"
      className={`relative w-14 h-14 md:w-16 md:h-16 rounded-lg bg-gradient-to-br ${glowClass} border overflow-hidden shrink-0 flex items-center justify-center`}
    >
      <svg
        viewBox="0 0 64 64"
        className="absolute inset-0 w-full h-full opacity-45"
        fill="none"
      >
        {discipline === 'ai' && (
          <>
            <circle cx="32" cy="32" r="22" stroke={strokeHex} strokeWidth="0.8" strokeDasharray="3 3" />
            <circle cx="14" cy="18" r="2.2" fill={strokeHex} />
            <circle cx="50" cy="20" r="2.2" fill="#4CD7F6" />
            <circle cx="48" cy="48" r="2.2" fill="#D0BCFF" />
            <path d="M14 18L32 32L50 20M32 32L48 48" stroke={strokeHex} strokeWidth="0.9" />
          </>
        )}
        {discipline === 'hardware' && (
          <>
            <rect x="16" y="16" width="32" height="32" rx="4" stroke={strokeHex} strokeWidth="0.9" />
            <path
              d="M24 8V16M32 8V16M40 8V16M24 48V56M32 48V56M40 48V56M8 24H16M8 32H16M8 40H16M48 24H56M48 32H56M48 40H56"
              stroke={strokeHex}
              strokeWidth="1"
              strokeLinecap="round"
            />
          </>
        )}
        {discipline === 'fullstack' && (
          <>
            <rect x="10" y="12" width="44" height="10" rx="2" stroke={strokeHex} strokeWidth="0.9" />
            <rect x="14" y="27" width="36" height="10" rx="2" stroke="#ADC6FF" strokeWidth="0.9" />
            <rect x="18" y="42" width="28" height="10" rx="2" stroke="#4CD7F6" strokeWidth="0.9" />
          </>
        )}
      </svg>
      <span className="relative z-10 font-headline text-title-md md:text-title-lg tracking-tight">
        {initials}
      </span>
    </div>
  );
};

export const DomainTechnicalGraphic: React.FC<{ domain: DomainKey }> = ({ domain }) => {
  if (domain === 'software') {
    return (
      <svg viewBox="0 0 360 110" className="w-full h-24 md:h-28" fill="none" aria-hidden="true">
        <rect x="8" y="14" width="96" height="82" rx="8" fill="#171B27" stroke="#ADC6FF" strokeWidth="1.4" />
        <rect x="18" y="26" width="76" height="10" rx="3" fill="#262A36" />
        <rect x="18" y="44" width="46" height="8" rx="3" fill="#3B82F6" fillOpacity="0.55" />
        <rect x="18" y="58" width="66" height="8" rx="3" fill="#313441" />
        <rect x="18" y="72" width="54" height="8" rx="3" fill="#4CD7F6" fillOpacity="0.45" />
        <path d="M104 55H136" stroke="#ADC6FF" strokeWidth="1.5" strokeDasharray="4 3" />
        <circle cx="120" cy="55" r="3" fill="#4CD7F6" />
        <rect x="136" y="22" width="88" height="66" rx="8" fill="#171B27" stroke="#4CD7F6" strokeWidth="1.4" />
        <rect x="148" y="34" width="64" height="12" rx="3" fill="#262A36" />
        <rect x="148" y="52" width="44" height="10" rx="3" fill="#4CD7F6" fillOpacity="0.4" />
        <rect x="148" y="68" width="58" height="8" rx="3" fill="#313441" />
        <path d="M224 55H256" stroke="#D0BCFF" strokeWidth="1.5" strokeDasharray="4 3" />
        <circle cx="240" cy="55" r="3" fill="#D0BCFF" />
        <rect x="256" y="18" width="96" height="74" rx="8" fill="#171B27" stroke="#D0BCFF" strokeWidth="1.4" />
        <ellipse cx="304" cy="36" rx="28" ry="8" stroke="#D0BCFF" strokeWidth="1.3" />
        <path d="M276 36V70C276 74.4 288.5 78 304 78C319.5 78 332 74.4 332 70V36" stroke="#D0BCFF" strokeWidth="1.3" />
        <path d="M276 53C276 57.4 288.5 61 304 61C319.5 61 332 57.4 332 53" stroke="#ADC6FF" strokeWidth="1.1" />
      </svg>
    );
  }

  if (domain === 'ai-agents') {
    return (
      <svg viewBox="0 0 360 110" className="w-full h-24 md:h-28" fill="none" aria-hidden="true">
        <circle cx="60" cy="55" r="32" fill="#171B27" stroke="#D0BCFF" strokeWidth="1.5" />
        <circle cx="60" cy="55" r="18" stroke="#4CD7F6" strokeWidth="1.2" strokeDasharray="3 3" />
        <circle cx="60" cy="55" r="6" fill="#D0BCFF" />
        <path d="M92 55H142" stroke="#ADC6FF" strokeWidth="1.5" />
        <rect x="142" y="16" width="76" height="32" rx="6" fill="#171B27" stroke="#ADC6FF" strokeWidth="1.4" />
        <rect x="152" y="26" width="42" height="6" rx="3" fill="#ADC6FF" fillOpacity="0.6" />
        <rect x="152" y="36" width="56" height="4" rx="2" fill="#313441" />
        <rect x="142" y="62" width="76" height="32" rx="6" fill="#171B27" stroke="#4CD7F6" strokeWidth="1.4" />
        <rect x="152" y="72" width="48" height="6" rx="3" fill="#4CD7F6" fillOpacity="0.6" />
        <rect x="152" y="82" width="52" height="4" rx="2" fill="#313441" />
        <path d="M218 32L264 55L218 78" stroke="#4CD7F6" strokeWidth="1.5" />
        <rect x="264" y="28" width="86" height="54" rx="8" fill="#171B27" stroke="#34D399" strokeWidth="1.4" />
        <path d="M282 55L296 67L328 41" stroke="#34D399" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (domain === 'ml') {
    return (
      <svg viewBox="0 0 360 110" className="w-full h-24 md:h-28" fill="none" aria-hidden="true">
        <rect x="8" y="10" width="344" height="90" rx="8" fill="#171B27" stroke="#424754" strokeWidth="1.2" />
        <path d="M28 84H332" stroke="#424754" strokeWidth="1" />
        <path d="M28 60H332" stroke="#424754" strokeWidth="0.8" strokeDasharray="3 3" />
        <path d="M28 36H332" stroke="#424754" strokeWidth="0.8" strokeDasharray="3 3" />
        <rect x="44" y="54" width="16" height="30" rx="2" fill="#3B82F6" fillOpacity="0.7" />
        <rect x="76" y="42" width="16" height="42" rx="2" fill="#4CD7F6" fillOpacity="0.7" />
        <rect x="108" y="34" width="16" height="50" rx="2" fill="#3B82F6" fillOpacity="0.75" />
        <rect x="140" y="48" width="16" height="36" rx="2" fill="#D0BCFF" fillOpacity="0.7" />
        <rect x="172" y="26" width="16" height="58" rx="2" fill="#4CD7F6" fillOpacity="0.85" />
        <path
          d="M214 72C236 68 244 40 266 44C288 48 296 22 326 24"
          stroke="#ADC6FF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="266" cy="44" r="4" fill="#4CD7F6" />
        <circle cx="326" cy="24" r="4" fill="#34D399" />
      </svg>
    );
  }

  return null;
};

export const TechCategoryBanner: React.FC<{
  category: 'Programming' | 'Frontend' | 'AI & Data' | 'Engineering';
}> = ({ category }) => {
  return (
    <div
      aria-hidden="true"
      className="w-full h-16 rounded-md bg-surface-container-lowest border border-outline-variant overflow-hidden flex items-center justify-center px-3"
    >
      {category === 'Programming' && (
        <svg viewBox="0 0 220 48" className="w-full h-12" fill="none">
          <rect x="8" y="10" width="52" height="28" rx="4" stroke="#FBBF24" strokeWidth="1.2" />
          <path d="M22 24H46" stroke="#FBBF24" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M60 24H92" stroke="#424754" strokeWidth="1.3" strokeDasharray="3 3" />
          <rect x="92" y="10" width="52" height="28" rx="4" stroke="#ADC6FF" strokeWidth="1.2" />
          <path d="M106 20H130M106 28H124" stroke="#ADC6FF" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M144 24H174" stroke="#424754" strokeWidth="1.3" strokeDasharray="3 3" />
          <circle cx="192" cy="24" r="14" stroke="#4CD7F6" strokeWidth="1.2" />
          <circle cx="192" cy="24" r="5" fill="#4CD7F6" />
        </svg>
      )}
      {category === 'Frontend' && (
        <svg viewBox="0 0 220 48" className="w-full h-12" fill="none">
          <rect x="10" y="6" width="200" height="36" rx="5" stroke="#4CD7F6" strokeWidth="1.2" />
          <path d="M10 15H210" stroke="#424754" strokeWidth="1" />
          <circle cx="20" cy="10.5" r="1.5" fill="#FFB4AB" />
          <circle cx="27" cy="10.5" r="1.5" fill="#FBBF24" />
          <circle cx="34" cy="10.5" r="1.5" fill="#34D399" />
          <rect x="20" y="21" width="52" height="15" rx="3" fill="#262A36" stroke="#ADC6FF" strokeWidth="0.9" />
          <rect x="80" y="21" width="58" height="15" rx="3" fill="#262A36" stroke="#4CD7F6" strokeWidth="0.9" />
          <rect x="146" y="21" width="54" height="15" rx="3" fill="#262A36" stroke="#D0BCFF" strokeWidth="0.9" />
        </svg>
      )}
      {category === 'AI & Data' && (
        <svg viewBox="0 0 220 48" className="w-full h-12" fill="none">
          <circle cx="28" cy="14" r="4" fill="#D0BCFF" />
          <circle cx="28" cy="34" r="4" fill="#ADC6FF" />
          <circle cx="96" cy="24" r="5" fill="#4CD7F6" />
          <circle cx="156" cy="14" r="4" fill="#ADC6FF" />
          <circle cx="156" cy="34" r="4" fill="#D0BCFF" />
          <circle cx="198" cy="24" r="5" fill="#34D399" />
          <path d="M32 14L91 24M32 34L91 24M101 24L152 14M101 24L152 34M160 14L193 24M160 34L193 24" stroke="#8C909F" strokeWidth="1.2" />
        </svg>
      )}
      {category === 'Engineering' && (
        <svg viewBox="0 0 220 48" className="w-full h-12" fill="none">
          <rect x="18" y="10" width="44" height="28" rx="4" stroke="#4CD7F6" strokeWidth="1.2" />
          <path d="M30 24H50M40 16V32" stroke="#4CD7F6" strokeWidth="1.3" />
          <path d="M62 24H96" stroke="#34D399" strokeWidth="1.4" />
          <rect x="96" y="12" width="28" height="24" rx="4" stroke="#34D399" strokeWidth="1.2" />
          <path d="M124 24H158" stroke="#ADC6FF" strokeWidth="1.4" />
          <rect x="158" y="10" width="44" height="28" rx="4" stroke="#ADC6FF" strokeWidth="1.2" />
          <circle cx="180" cy="24" r="6" stroke="#ADC6FF" strokeWidth="1.2" />
        </svg>
      )}
    </div>
  );
};
