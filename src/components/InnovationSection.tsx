import React from 'react';
import { TALLY_PROTOTYPE_IMAGE_URL } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

export const InnovationSection: React.FC = () => {
  return (
    <section
      id="innovation"
      className="py-12 md:py-24 border-b border-outline-variant bg-surface-container-lowest"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-8 md:gap-12">
        <div className="flex flex-col gap-gutter-sm max-w-3xl">
          <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant">
            <span className="w-2 h-2 rounded-full bg-warning shrink-0" />
            <span className="font-label text-label-sm md:text-label-md text-warning">
              REAL-WORLD PROBLEM SOLVING // ONGOING R&amp;D
            </span>
          </div>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
            Bringing Business Accounting Closer to Your Pocket.
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant">
            We identified an accessibility challenge in traditional desktop-oriented accounting
            workflows. Our ongoing initiative explores practical approaches to make Tally accessible
            and usable through mobile devices.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 p-5 md:p-8 rounded-xl bg-surface-container-low border border-outline-variant">
          {/* Left: Problem, Approach, Architecture & Progress Timeline */}
          <div className="lg:col-span-8 flex flex-col gap-6 md:gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm md:text-label-md text-tertiary">
                FEATURED INITIATIVE // NOT AN OFFICIAL TALLY INTEGRATION
              </span>
              <h3 className="font-headline text-headline-md md:text-headline-lg text-on-surface">
                Making Tally Run on Mobile Phones
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="p-4 md:p-5 rounded-lg bg-surface-container border border-outline-variant flex flex-col gap-2">
                <h4 className="font-headline text-title-md text-on-surface">
                  Problem Identification
                </h4>
                <p className="font-body text-body-md text-on-surface-variant">
                  Desktop accounting software runs locally on an office PC, preventing owners away
                  from their desk from raising GST bills or checking ledgers securely from a
                  smartphone.
                </p>
              </div>
              <div className="p-4 md:p-5 rounded-lg bg-surface-container border border-outline-variant flex flex-col gap-2">
                <h4 className="font-headline text-title-md text-on-surface">
                  Research &amp; Exploration
                </h4>
                <p className="font-body text-body-md text-on-surface-variant">
                  Exploring a PIN-protected Python/FastAPI bridge over a private WireGuard VPN
                  tunnel that communicates locally with XML/HTTP accounting endpoints without public
                  internet exposure.
                </p>
              </div>
            </div>

            {/* Architecture Workflow Diagram */}
            <div className="p-4 md:p-5 rounded-lg bg-surface-container-lowest border border-outline-variant flex flex-col gap-3">
              <span className="font-label text-label-md text-outline">
                PROPOSED TECHNICAL ARCHITECTURE
              </span>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 py-2">
                <div className="flex-1 p-3 rounded bg-surface-container border border-outline-variant text-center">
                  <span className="font-label text-label-md text-primary block">Mobile Web PWA</span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    PIN Auth &amp; GST Billing
                  </span>
                </div>
                <span
                  className="material-symbols-outlined text-outline self-center rotate-90 sm:rotate-0"
                  aria-hidden="true"
                >
                  sync_alt
                </span>
                <div className="flex-1 p-3 rounded bg-surface-container border border-outline-variant text-center">
                  <span className="font-label text-label-md text-secondary block">
                    Private VPN Tunnel
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Tailscale WireGuard IP
                  </span>
                </div>
                <span
                  className="material-symbols-outlined text-outline self-center rotate-90 sm:rotate-0"
                  aria-hidden="true"
                >
                  sync_alt
                </span>
                <div className="flex-1 p-3 rounded bg-surface-container border border-outline-variant text-center">
                  <span className="font-label text-label-md text-tertiary block">
                    Local FastAPI Bridge
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    XML Sync &amp; A4 PDF
                  </span>
                </div>
              </div>
            </div>

            {/* Development Progress Timeline */}
            <div className="flex flex-col gap-3">
              <span className="font-label text-label-md text-outline">
                DEVELOPMENT TIMELINE &amp; CURRENT PROGRESS
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="p-3 rounded-lg bg-surface-container border border-success/40">
                  <span className="font-label text-label-sm text-success">STAGE 1 // EXPLORED</span>
                  <p className="font-body text-body-sm text-on-surface mt-1 font-medium">
                    XML Core &amp; Ledger Sync
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-surface-container border border-primary/50">
                  <span className="font-label text-label-sm text-primary">
                    STAGE 2 // IN PROGRESS
                  </span>
                  <p className="font-body text-body-sm text-on-surface mt-1 font-medium">
                    FastAPI &amp; PIN Auth UI
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-surface-container border border-warning/50">
                  <span className="font-label text-label-sm text-warning">
                    STAGE 3 // ONGOING R&amp;D
                  </span>
                  <p className="font-body text-body-sm text-on-surface mt-1 font-medium">
                    A4 Tax Invoice &amp; Print
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-surface-container border border-outline-variant">
                  <span className="font-label text-label-sm text-outline">FUTURE ROADMAP</span>
                  <p className="font-body text-body-sm text-on-surface-variant mt-1">
                    Broader Field Validation
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Mobile Prototype Visual + Future Slot */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant flex flex-col gap-3">
              <SafeImage
                src={TALLY_PROTOTYPE_IMAGE_URL}
                alt="Conceptual R&D visualization showing mobile accounting ledger interface synced with desktop accounting system"
                width={896}
                height={1152}
                loading="lazy"
                className="w-full aspect-[3/4] object-cover rounded-lg"
                fallbackIcon="smartphone"
                fallbackLabel="Mobile Accounting Bridge Concept"
              />
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-sm md:text-label-md text-on-surface-variant">
                  MOBILE R&amp;D CONCEPT
                </span>
                <span className="font-label text-label-sm md:text-label-md text-warning shrink-0">
                  ONGOING R&amp;D
                </span>
              </div>
            </div>

            <div className="p-5 rounded-lg bg-surface-container border border-dashed border-outline-variant flex flex-col gap-2">
              <span className="font-label text-label-md text-outline">NEXT INITIATIVE SLOT</span>
              <h4 className="font-headline text-title-md text-on-surface">
                [Future Real-World Problem]
              </h4>
              <p className="font-body text-body-sm text-on-surface-variant">
                Dedicated space for upcoming self-initiated engineering experiments.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
