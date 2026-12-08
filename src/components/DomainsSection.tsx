import React, { useState } from 'react';
import { DomainKey, ENGINEERING_DOMAINS } from '../data/portfolioData';
import { DomainTechnicalGraphic } from './DomainVisuals';
import { SafeImage } from './SafeImage';

interface DomainsSectionProps {
  onSelectRelatedBuilds: (domain: DomainKey) => void;
}

const ICON_COLOR_MAP: Record<'primary' | 'tertiary' | 'secondary', string> = {
  primary: 'text-primary',
  tertiary: 'text-tertiary',
  secondary: 'text-secondary',
};

export const DomainsSection: React.FC<DomainsSectionProps> = ({ onSelectRelatedBuilds }) => {
  const [activeKey, setActiveKey] = useState<DomainKey>('software');
  const activeDomain =
    ENGINEERING_DOMAINS.find((d) => d.key === activeKey) || ENGINEERING_DOMAINS[0];

  return (
    <section
      id="domains"
      className="py-12 md:py-24 border-b border-outline-variant bg-surface-container-lowest"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-8 md:gap-12">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-label-md text-tertiary">WHAT WE BUILD</span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
            Five Engineering Domains. One Unified Architecture.
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant">
            Select a domain to inspect our capabilities across software, automation, intelligent
            agents, machine learning, and physical hardware.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Interactive Domain Selector */}
          <div
            className="lg:col-span-5 flex flex-col gap-3"
            role="tablist"
            aria-label="Engineering Domains"
          >
            {ENGINEERING_DOMAINS.map((domain) => {
              const isSelected = domain.key === activeKey;
              return (
                <button
                  key={domain.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveKey(domain.key)}
                  className={`text-left p-4 md:p-5 rounded-lg border flex items-center justify-between transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-primary ${
                    isSelected
                      ? 'bg-surface-container border-primary'
                      : 'bg-surface-container-low border-outline-variant hover:border-outline'
                  }`}
                >
                  <div className="flex items-center gap-3 md:gap-gutter-md">
                    <span
                      className={`material-symbols-outlined ${ICON_COLOR_MAP[domain.iconAccent]} text-headline-md`}
                      aria-hidden="true"
                    >
                      {domain.icon}
                    </span>
                    <div>
                      <h3 className="font-headline text-title-md md:text-title-lg text-on-surface">
                        {domain.shortTitle}
                      </h3>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {domain.subtitle}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`material-symbols-outlined shrink-0 ${
                      isSelected ? 'text-primary' : 'text-outline'
                    }`}
                    aria-hidden="true"
                  >
                    chevron_right
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Domain Detail Panel */}
          <div
            role="tabpanel"
            aria-label={activeDomain.title}
            className="lg:col-span-7 p-6 md:p-8 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col gap-gutter-lg lg:min-h-96 justify-between"
          >
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-3">
                <span className="px-3 py-1 rounded-full bg-surface-container-high text-primary font-label text-label-sm md:text-label-md border border-outline-variant">
                  {activeDomain.badge}
                </span>
                <span
                  className={`material-symbols-outlined ${
                    ICON_COLOR_MAP[activeDomain.iconAccent]
                  } text-headline-lg md:text-display-md`}
                  aria-hidden="true"
                >
                  {activeDomain.icon}
                </span>
              </div>

              <h3 className="font-headline text-headline-md md:text-headline-lg text-on-surface">
                {activeDomain.title}
              </h3>

              <p className="font-body text-body-md md:text-body-lg text-on-surface-variant">
                {activeDomain.description}
              </p>

              <div className="pt-4 border-t border-outline-variant">
                <span className="font-label text-label-md text-outline">CORE CAPABILITIES</span>
                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeDomain.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-center gap-2 font-body text-body-md text-on-surface"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Domain Visual Showcase (Photo for Automation/Hardware, Custom Vector Schematic for Software/AI/ML) */}
            <div className="p-4 rounded-lg bg-surface-container-lowest border border-outline-variant flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              {activeDomain.visualImg ? (
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <SafeImage
                    src={activeDomain.visualImg}
                    alt={activeDomain.visualAlt || activeDomain.title}
                    width={1152}
                    height={896}
                    loading="lazy"
                    className="w-36 h-24 rounded-md object-cover border border-outline-variant shrink-0"
                    fallbackIcon={activeDomain.icon}
                    fallbackLabel={activeDomain.shortTitle}
                  />
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {activeDomain.visualAlt}
                  </span>
                </div>
              ) : (
                <div className="flex-1 min-w-0">
                  <DomainTechnicalGraphic domain={activeDomain.key} />
                </div>
              )}

              <button
                type="button"
                onClick={() => onSelectRelatedBuilds(activeDomain.key)}
                className="inline-flex items-center justify-center gap-1 font-label text-label-md text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary rounded whitespace-nowrap shrink-0 self-end sm:self-center"
              >
                <span>See related builds</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
