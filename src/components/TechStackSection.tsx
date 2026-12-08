import React from 'react';
import { TECH_STACK_GROUPS } from '../data/portfolioData';
import { TechCategoryBanner } from './DomainVisuals';

export const TechStackSection: React.FC = () => {
  return (
    <section className="py-12 md:py-24 border-b border-outline-variant bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-8 md:gap-12">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-tertiary">TECHNOLOGY STACK</span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-surface">
              Core Technologies &amp; Engineering Disciplines
            </h2>
          </div>
          <span className="font-label text-label-md text-outline">Verified Team Capabilities</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 items-stretch">
          {TECH_STACK_GROUPS.map((group) => (
            <div
              key={group.category}
              className="p-5 md:p-6 rounded-lg bg-surface-container-low border border-outline-variant flex flex-col gap-4"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`material-symbols-outlined ${group.iconColor} text-title-lg`}
                  aria-hidden="true"
                >
                  {group.icon}
                </span>
                <h3 className="font-headline text-title-md text-on-surface">{group.category}</h3>
              </div>

              <TechCategoryBanner category={group.category} />

              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item.name}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface-container font-label text-label-md text-on-surface border border-outline-variant"
                  >
                    <span className={`w-2 h-2 rounded-full ${item.dotColor}`} />
                    <span>{item.name}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
