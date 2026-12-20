import React from 'react';
import { useAuth } from '../context/AuthContext';
import {
  CaseStudyProject,
  DOMAIN_FILTER_OPTIONS,
  DivisionKey,
  DomainKey,
  ProjectId,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface WorkSectionProps {
  projects: Record<ProjectId, CaseStudyProject>;
  divisionFilter: DivisionKey;
  domainFilter: 'all' | DomainKey;
  onDivisionChange: (div: DivisionKey) => void;
  onDomainChange: (domain: 'all' | DomainKey) => void;
  onOpenCaseStudy: (id: ProjectId, focusMedia?: boolean) => void;
}

export const WorkSection: React.FC<WorkSectionProps> = ({
  projects,
  divisionFilter,
  domainFilter,
  onDivisionChange,
  onDomainChange,
  onOpenCaseStudy,
}) => {
  const { isAdmin } = useAuth();
  const proProjects = Object.values(projects).filter((p) => p.division === 'pro');
  const collegeProjects = Object.values(projects).filter((p) => p.division === 'college');

  const matchesDomain = (p: CaseStudyProject) =>
    domainFilter === 'all' || p.domainFilter === domainFilter;

  const visiblePro = divisionFilter === 'college' ? [] : proProjects.filter(matchesDomain);
  const visibleCollege = divisionFilter === 'pro' ? [] : collegeProjects.filter(matchesDomain);
  const hasVisibleProjects = visiblePro.length > 0 || visibleCollege.length > 0;

  const renderProjectCard = (project: CaseStudyProject) => {
    const isPro = project.division === 'pro';
    const secondaryLabel =
      !isPro && !isAdmin ? 'Live Demo Preview' : project.cardSecondaryLinkLabel;
    return (
      <article
        key={project.id}
        className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 p-4 md:p-6 rounded-xl bg-surface-container-low border border-outline-variant ${
          isPro ? 'hover:border-primary' : 'hover:border-secondary'
        } transition-colors duration-150`}
      >
        {/* Left Showcase Preview */}
        <div
          onClick={() => onOpenCaseStudy(project.id, false)}
          className="lg:col-span-6 self-center relative overflow-hidden rounded-lg bg-surface-container-lowest border border-outline-variant group cursor-pointer"
        >
          <SafeImage
            src={project.heroImg}
            alt={project.heroImgAlt}
            width={1408}
            height={768}
            loading="lazy"
            className="w-full aspect-video object-cover group-hover:scale-[1.02] transition-transform duration-300"
            fallbackIcon={isPro ? 'smart_display' : 'smart_toy'}
            fallbackLabel={project.cardTitle}
          />
          <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded bg-surface-container-lowest/90 border border-outline-variant flex items-center gap-2">
            {project.overlayIcon ? (
              <span className="material-symbols-outlined text-secondary text-title-md" aria-hidden="true">
                {project.overlayIcon}
              </span>
            ) : (
              <span className="w-2 h-2 rounded-full bg-success" />
            )}
            <span className="font-label text-label-sm md:text-label-md text-on-surface">
              {project.overlayText}
            </span>
          </div>
        </div>

        {/* Right Details */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-2">
              <span
                className={`font-label text-label-sm md:text-label-md ${
                  isPro ? 'text-tertiary' : 'text-secondary'
                }`}
              >
                {project.cardCategoryLabel}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full bg-surface-container-high ${
                  isPro ? 'text-secondary' : 'text-success'
                } font-label text-label-sm md:text-label-md border border-outline-variant shrink-0`}
              >
                {project.cardDemoLabel}
              </span>
            </div>

            <h3 className="font-headline text-title-lg md:text-headline-md text-on-surface">
              {project.cardTitle}
            </h3>

            <p className="font-body text-body-sm md:text-body-md text-on-surface-variant">
              {project.cardDescription}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 pt-2">
              <div className="p-3 rounded bg-surface-container border border-outline-variant">
                <span className="font-label text-label-sm text-outline block">PROBLEM</span>
                <span className="font-body text-body-sm text-on-surface">
                  {project.cardProblem}
                </span>
              </div>
              <div className="p-3 rounded bg-surface-container border border-outline-variant">
                <span className="font-label text-label-sm text-outline block">OUR SOLUTION</span>
                <span className="font-body text-body-sm text-on-surface">
                  {project.cardSolution}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {project.cardTech.map((techItem) => (
                <span
                  key={techItem}
                  className="px-2.5 py-1 rounded bg-surface-container-high font-label text-label-sm md:text-label-md text-on-surface-variant"
                >
                  {techItem}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-outline-variant">
            {!isPro &&
            /^https?:\/\/.+/i.test(project.demoUrl.trim()) &&
            !project.demoUrl.includes('[EDITABLE') ? (
              <a
                href={project.demoUrl.trim()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-label text-label-md text-success hover:underline focus-visible:outline-2 focus-visible:outline-primary rounded"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  open_in_new
                </span>
                <span>{secondaryLabel}</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onOpenCaseStudy(project.id, isPro)}
                className={`inline-flex items-center gap-1.5 font-label text-label-md ${
                  isPro ? 'text-secondary' : 'text-success'
                } hover:underline focus-visible:outline-2 focus-visible:outline-primary rounded`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {isPro ? 'smart_display' : 'open_in_new'}
                </span>
                <span>{secondaryLabel}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onOpenCaseStudy(project.id, false)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded bg-primary text-on-primary font-body text-label-lg font-medium hover:bg-primary-container hover:text-on-primary-container transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-primary"
            >
              <span>View Case Study</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section id="work" className="py-12 md:py-24 border-b border-outline-variant bg-surface">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-8 md:gap-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-primary">OUR WORK</span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-surface">
              Engineered Systems &amp; Applied Research
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-on-surface-variant">
              Separated into client-ready professional deployments and college AI engineering builds.
            </p>
          </div>

          {/* Division Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Project Divisions"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-md bg-surface-container-low border border-outline-variant"
          >
            <button
              type="button"
              role="tab"
              aria-selected={divisionFilter === 'all'}
              onClick={() => onDivisionChange('all')}
              className={`px-3 md:px-4 py-2 rounded font-body text-label-md md:text-label-lg font-medium transition-colors duration-150 whitespace-nowrap ${
                divisionFilter === 'all'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              All Projects
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={divisionFilter === 'pro'}
              onClick={() => onDivisionChange('pro')}
              className={`px-3 md:px-4 py-2 rounded font-body text-label-md md:text-label-lg font-medium transition-colors duration-150 whitespace-nowrap ${
                divisionFilter === 'pro'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Division B: Professional
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={divisionFilter === 'college'}
              onClick={() => onDivisionChange('college')}
              className={`px-3 md:px-4 py-2 rounded font-body text-label-md md:text-label-lg font-medium transition-colors duration-150 whitespace-nowrap ${
                divisionFilter === 'college'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Division A: College
            </button>
          </div>
        </div>

        {/* Domain Filter Chips */}
        <div
          className="flex flex-wrap items-center gap-2 md:gap-3"
          role="group"
          aria-label="Filter projects by domain"
        >
          {DOMAIN_FILTER_OPTIONS.map((opt) => {
            const isPressed = domainFilter === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                aria-pressed={isPressed}
                onClick={() => onDomainChange(opt.key)}
                className={`px-3.5 md:px-4 py-1.5 rounded-full font-label text-label-sm md:text-label-md transition-colors duration-150 whitespace-nowrap ${
                  isPressed
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-low text-on-surface-variant border border-outline-variant hover:border-primary'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Division B: Professional Projects */}
        {visiblePro.length > 0 && (
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 md:px-5 py-3 rounded-lg bg-surface-container-low border border-outline-variant">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-primary-container shrink-0" />
                <span className="font-headline text-title-md text-on-surface">
                  Division B — Professional Projects
                </span>
              </div>
              <span className="font-label text-label-sm md:text-label-md text-primary">
                PRODUCTION &amp; AUTOMATION
              </span>
            </div>
            {visiblePro.map(renderProjectCard)}
          </div>
        )}

        {/* Division A: College Projects */}
        {visibleCollege.length > 0 && (
          <div className="flex flex-col gap-6 pt-2 md:pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 md:px-5 py-3 rounded-lg bg-surface-container-low border border-outline-variant">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary shrink-0" />
                <span className="font-headline text-title-md text-on-surface">
                  Division A — College Projects
                </span>
              </div>
              <span className="font-label text-label-sm md:text-label-md text-secondary">
                ACADEMIC INNOVATION
              </span>
            </div>
            {visibleCollege.map(renderProjectCard)}
          </div>
        )}

        {/* Empty State when filter yields 0 projects */}
        {!hasVisibleProjects && (
          <div className="p-8 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-md text-outline">FILTERED VIEW</span>
              <p className="font-body text-body-md text-on-surface-variant">
                No case studies match this specific division and domain filter yet. Reset filters to view TeleAgent and Greviance AI.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onDivisionChange('all');
                onDomainChange('all');
              }}
              className="px-4 py-2 rounded bg-primary text-on-primary font-body text-label-lg font-medium hover:bg-primary-container hover:text-on-primary-container transition-colors whitespace-nowrap shrink-0"
            >
              Show All Projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
