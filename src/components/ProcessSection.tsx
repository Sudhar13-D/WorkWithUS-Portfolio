import React from 'react';
import { PROCESS_STEPS } from '../data/portfolioData';

export const ProcessSection: React.FC = () => {
  return (
    <section className="py-12 md:py-24 border-b border-outline-variant bg-surface">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-8 md:gap-12">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-label-md text-primary">DEVELOPMENT PROCESS</span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-surface">
            From Raw Problem to Working Product
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 items-stretch">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.title}
              className="p-5 rounded-lg bg-surface-container-low border border-outline-variant flex flex-col gap-3"
            >
              <span
                className={`material-symbols-outlined ${step.iconColor} text-headline-md`}
                aria-hidden="true"
              >
                {step.icon}
              </span>
              <h3 className="font-headline text-title-md text-on-surface">{step.title}</h3>
              <p className="font-body text-body-sm text-on-surface-variant">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
