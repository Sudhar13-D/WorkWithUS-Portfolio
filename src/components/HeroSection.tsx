import React, { useEffect, useState } from 'react';
import { EXPERTISE_ROTATOR_ITEMS, HERO_IMAGE_URL } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onNavigateSection: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigateSection }) => {
  const [focusIdx, setFocusIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFocusIdx((prev) => (prev + 1) % EXPERTISE_ROTATOR_ITEMS.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    onNavigateSection(id);
  };

  return (
    <section
      id="home"
      className="relative py-10 md:pt-20 md:pb-24 border-b border-outline-variant bg-tech-grid"
    >
      {/* Subtle Ambient Radial Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-primary-container/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-secondary-container/10 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Hero Copy */}
        <div className="lg:col-span-7 flex flex-col gap-5 md:gap-gutter-lg">
          <div className="inline-flex items-center gap-2 md:gap-gutter-sm self-start px-3 py-1 md:py-1.5 rounded-full bg-surface-container-low border border-outline-variant">
            <span className="w-2 h-2 rounded-full bg-tertiary shrink-0" />
            <span className="font-label text-label-sm md:text-label-md text-on-surface-variant">
              Technology Engineering &amp; Product Development Studio
            </span>
          </div>

          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            We Don&apos;t Just Build Projects. We Engineer Solutions.
          </h1>

          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
            We are a team of three technology enthusiasts building intelligent software, AI-powered
            solutions, automation systems, and hardware products to solve real-world problems.
          </p>

          {/* Animated Expertise Rotator */}
          <div className="flex flex-wrap items-center gap-gutter-sm py-1 md:py-2">
            <span className="font-label text-label-md text-outline">ACTIVE FOCUS //</span>
            <span
              aria-live="polite"
              className="font-label text-label-md text-tertiary transition-opacity duration-150"
            >
              {EXPERTISE_ROTATOR_ITEMS[focusIdx]}
            </span>
          </div>

          {/* Dual CTAs */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 md:gap-gutter-md pt-1 md:pt-2">
            <a
              href="#work"
              onClick={(e) => handleAnchor(e, 'work')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary-container text-on-primary-container font-body text-label-lg font-medium hover:bg-primary hover:text-on-primary transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-primary"
            >
              <span>Explore Our Work</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_downward
              </span>
            </a>

            <a
              href="#contact"
              onClick={(e) => handleAnchor(e, 'contact')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-surface-container-high text-on-surface border border-outline-variant font-body text-label-lg font-medium hover:bg-surface-bright hover:border-primary transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-primary"
            >
              <span>Let&apos;s Build Something</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_outward
              </span>
            </a>
          </div>

          {/* Capability Indicators */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 md:pt-6 border-t border-outline-variant">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
                code
              </span>
              <span className="font-label text-label-md text-on-surface-variant">Software</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-tertiary text-title-md" aria-hidden="true">
                account_tree
              </span>
              <span className="font-label text-label-md text-on-surface-variant">Automation</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-secondary text-title-md" aria-hidden="true">
                neurology
              </span>
              <span className="font-label text-label-md text-on-surface-variant">AI &amp; ML</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-tertiary text-title-md" aria-hidden="true">
                memory
              </span>
              <span className="font-label text-label-md text-on-surface-variant">Hardware</span>
            </div>
          </div>
        </div>

        {/* Right 3D-Inspired Tech Graphic */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          <div className="relative w-full rounded-xl bg-surface-container-low border border-outline-variant p-2.5 md:p-3 animate-float">
            <SafeImage
              src={HERO_IMAGE_URL}
              alt="3D geometric neural architecture sculpture representing software, AI, and hardware engineering"
              width={1024}
              height={1024}
              loading="eager"
              className="w-full h-56 sm:h-72 lg:h-auto lg:aspect-square object-cover rounded-lg"
              fallbackIcon="hub"
              fallbackLabel="Multi-Domain System Architecture"
            />
            <div className="mt-3 px-3 py-2 rounded bg-surface-container flex items-center justify-between border border-outline-variant gap-2">
              <span className="font-label text-label-sm md:text-label-md text-on-surface-variant truncate">
                SYSTEM ARCHITECTURE // MULTI-DOMAIN
              </span>
              <span className="font-label text-label-sm md:text-label-md text-success shrink-0">
                ONLINE
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
