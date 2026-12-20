import React, { useEffect, useState } from 'react';
import { ABOUT_PILLARS, TEAM_MEMBERS, TeamMember } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

const ACCENT_CLASSES: Record<
  TeamMember['accentColor'],
  { borderHover: string; roleText: string; linkHover: string }
> = {
  primary: {
    borderHover: 'hover:border-primary',
    roleText: 'text-primary',
    linkHover: 'hover:text-primary',
  },
  tertiary: {
    borderHover: 'hover:border-tertiary',
    roleText: 'text-tertiary',
    linkHover: 'hover:text-tertiary',
  },
  secondary: {
    borderHover: 'hover:border-secondary',
    roleText: 'text-secondary',
    linkHover: 'hover:text-secondary',
  },
};

export const AboutTeamSection: React.FC = () => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  useEffect(() => {
    if (!selectedMember) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedMember(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedMember]);

  return (
    <section id="about" className="py-12 md:py-24 border-b border-outline-variant bg-surface">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-10 md:gap-16">
        {/* About Overview + 2x2 Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-primary">ABOUT OUR TEAM</span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
              Three Minds. One Mission. Building Technology That Solves Real Problems.
            </h2>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {ABOUT_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="p-5 md:p-6 rounded-lg bg-surface-container-low border border-outline-variant flex flex-col gap-gutter-xs"
              >
                <span className={`material-symbols-outlined ${pillar.iconColor} text-title-lg`} aria-hidden="true">
                  {pillar.icon}
                </span>
                <h3 className="font-headline text-title-lg text-on-surface">{pillar.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Member Profile Cards */}
        <div id="team" className="flex flex-col gap-gutter-lg pt-6 md:pt-8 border-t border-outline-variant">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="font-label text-label-md text-outline">CORE ENGINEERING UNIT</span>
              <h3 className="font-headline text-headline-md md:text-headline-lg text-on-surface mt-1">
                Meet the Three Builders
              </h3>
            </div>
            <span className="font-label text-label-md text-on-surface-variant">
              AI, Hardware &amp; Full-Stack
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-stretch">
            {TEAM_MEMBERS.map((member) => {
              const accent = ACCENT_CLASSES[member.accentColor];
              return (
                <article
                  key={member.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedMember(member)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedMember(member);
                    }
                  }}
                  aria-label={`View ${member.name} profile`}
                  className={`h-full flex flex-col justify-between gap-4 md:gap-gutter-md p-4 md:p-6 rounded-lg bg-surface-container-low border border-outline-variant ${accent.borderHover} hover:bg-surface-container transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary`}
                >
                  <div className="flex flex-col gap-4 md:gap-gutter-md">
                    <div className="flex items-center gap-3 md:gap-gutter-md">
                      <div className="w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden border border-outline-variant bg-surface-container shrink-0">
                        <SafeImage
                          src={member.image}
                          alt={member.name}
                          width={128}
                          height={128}
                          loading="lazy"
                          className="w-full h-full object-cover object-top"
                          fallbackIcon="person"
                          fallbackLabel={member.initials}
                        />
                      </div>
                      <div>
                        <h4 className="font-headline text-title-md md:text-title-lg text-on-surface">
                          {member.name}
                        </h4>
                        <p className={`font-label text-label-md ${accent.roleText}`}>{member.role}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 md:gap-2">
                      {member.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 md:px-2.5 py-0.5 md:py-1 rounded bg-surface-container text-on-surface-variant font-label text-label-sm md:text-label-md border border-outline-variant"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <footer className="flex items-center justify-between gap-4 pt-3 md:pt-4 border-t border-outline-variant">
                    <div className="flex items-center gap-4">
                      <a
                        href={member.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className={`inline-flex items-center gap-1.5 font-label text-label-md text-on-surface-variant ${accent.linkHover} transition-colors`}
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          code
                        </span>
                        <span>GitHub</span>
                      </a>
                      <a
                        href={member.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className={`inline-flex items-center gap-1.5 font-label text-label-md text-on-surface-variant ${accent.linkHover} transition-colors`}
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          work
                        </span>
                        <span>LinkedIn</span>
                      </a>
                    </div>
                    <span className={`inline-flex items-center gap-1 font-label text-label-sm ${accent.roleText}`}>
                      <span>View</span>
                      <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                        open_in_full
                      </span>
                    </span>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Team Member Profile Popup Modal */}
      {selectedMember && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedMember.name} Profile`}
          onClick={() => setSelectedMember(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/85 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl rounded-xl bg-surface-container-low border border-outline-variant overflow-hidden shadow-2xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Left: Clear Portrait Image */}
              <div className="md:col-span-5 bg-surface-container-lowest border-b md:border-b-0 md:border-r border-outline-variant">
                <SafeImage
                  src={selectedMember.image}
                  alt={selectedMember.name}
                  width={600}
                  height={750}
                  loading="eager"
                  className="w-full h-72 sm:h-80 md:h-full md:min-h-[380px] object-cover object-top"
                  fallbackIcon="person"
                  fallbackLabel={selectedMember.initials}
                />
              </div>

              {/* Right: Name & Full Details */}
              <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-5">
                  <div className="flex items-start justify-between gap-4 border-b border-outline-variant pb-4">
                    <div>
                      <span className="font-label text-label-sm text-outline block">
                        CORE ENGINEERING UNIT
                      </span>
                      <h3 className="font-headline text-headline-md text-on-surface mt-1">
                        {selectedMember.name}
                      </h3>
                      <p
                        className={`font-label text-label-md mt-1 ${
                          ACCENT_CLASSES[selectedMember.accentColor].roleText
                        }`}
                      >
                        {selectedMember.role}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedMember(null)}
                      aria-label="Close profile popup"
                      className="w-9 h-9 rounded bg-surface-container border border-outline-variant text-on-surface hover:border-primary flex items-center justify-center transition-colors shrink-0"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        close
                      </span>
                    </button>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <span className="font-label text-label-sm text-outline">
                      CORE CAPABILITIES &amp; EXPERTISE
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {selectedMember.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded bg-surface-container text-on-surface-variant font-label text-label-md border border-outline-variant"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-outline-variant">
                  <a
                    href={selectedMember.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded bg-surface-container border border-outline-variant text-on-surface hover:border-primary font-label text-label-md transition-colors"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      code
                    </span>
                    <span>GitHub</span>
                  </a>
                  <a
                    href={selectedMember.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container font-label text-label-md font-medium transition-colors"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      work
                    </span>
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
