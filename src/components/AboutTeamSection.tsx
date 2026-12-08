import React from 'react';
import { ABOUT_PILLARS, TEAM_MEMBERS, TeamMember } from '../data/portfolioData';
import { TeamAbstractAvatar } from './DomainVisuals';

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
                  className={`h-full flex flex-col justify-between gap-4 md:gap-gutter-md p-4 md:p-6 rounded-lg bg-surface-container-low border border-outline-variant ${accent.borderHover} transition-colors duration-150`}
                >
                  <div className="flex flex-col gap-4 md:gap-gutter-md">
                    <div className="flex items-center gap-3 md:gap-gutter-md">
                      <TeamAbstractAvatar
                        initials={member.initials}
                        accentColor={member.accentColor}
                        discipline={member.discipline}
                      />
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

                  <footer className="flex items-center gap-4 pt-3 md:pt-4 border-t border-outline-variant">
                    <a
                      href={member.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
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
                      className={`inline-flex items-center gap-1.5 font-label text-label-md text-on-surface-variant ${accent.linkHover} transition-colors`}
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        work
                      </span>
                      <span>LinkedIn</span>
                    </a>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
