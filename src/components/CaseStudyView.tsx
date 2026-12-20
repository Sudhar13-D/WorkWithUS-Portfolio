import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { CaseStudyProject, ProjectId } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface CaseStudyViewProps {
  projectId: ProjectId;
  projects: Record<ProjectId, CaseStudyProject>;
  focusMediaOnLoad?: boolean;
  onSelectProject: (id: ProjectId) => void;
  onBackToWork: () => void;
  onSaveProject: (id: ProjectId, updated: CaseStudyProject) => Promise<void>;
  onResetProject: (id: ProjectId) => Promise<void>;
  onOpenAdminModal: () => void;
}

export const CaseStudyView: React.FC<CaseStudyViewProps> = ({
  projectId,
  projects,
  focusMediaOnLoad = false,
  onSelectProject,
  onBackToWork,
  onSaveProject,
  onResetProject,
  onOpenAdminModal,
}) => {
  const { authReady, user, isAdmin, authLoading, signInWithGoogle, signOut } = useAuth();
  const project = projects[projectId] || projects.teleagent;

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<CaseStudyProject>(project);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  // Sync draft when project changes or exits edit mode
  useEffect(() => {
    setDraft(project);
    setEditing(false);
    setSaveError(null);
    setSaveSuccess(false);
  }, [projectId, project]);

  // Exit edit mode immediately if admin signs out
  useEffect(() => {
    if (!isAdmin && editing) {
      setEditing(false);
      setDraft(project);
    }
  }, [isAdmin, editing, project]);

  useEffect(() => {
    if (focusMediaOnLoad) {
      const el = document.getElementById('media-showcase');
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 60);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [projectId, focusMediaOnLoad]);

  const activeData = editing ? draft : project;

  const updateDraftField = <K extends keyof CaseStudyProject>(
    key: K,
    value: CaseStudyProject[K]
  ) => {
    setDraft((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const updateDraftContribution = (index: number, text: string) => {
    setDraft((prev) => ({
      ...prev,
      contributions: prev.contributions.map((c, idx) =>
        idx === index ? { ...c, text } : c
      ),
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    setSaveError(null);
    setSaveSuccess(false);
    try {
      await onSaveProject(project.id, draft);
      setEditing(false);
      setSaveSuccess(true);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Unable to save changes.');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    setSaving(true);
    setSaveError(null);
    try {
      await onResetProject(project.id);
      setEditing(false);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Unable to reset defaults.');
    } finally {
      setSaving(false);
    }
  };

  const trimmedDemoUrl = activeData.demoUrl.trim();
  const hasValidExternalUrl =
    /^(https?:\/\/|\/)/i.test(trimmedDemoUrl) &&
    !trimmedDemoUrl.includes('[EDITABLE');

  const isVideoFileUrl = /\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmedDemoUrl);

  const handlePrimaryDemoAction = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (hasValidExternalUrl && !isVideoFileUrl) {
      window.open(trimmedDemoUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setDemoModalOpen(true);
  };

  return (
    <main className="min-h-screen w-full py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-8 md:gap-12">
        {/* Contextual Back Link, Project Switcher & Admin Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToWork}
            className="inline-flex items-center gap-2 font-label text-label-md text-on-surface-variant hover:text-primary transition-colors focus-visible:outline-2 focus-visible:outline-primary rounded"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>BACK TO OUR WORK</span>
          </button>

          <div className="flex flex-wrap items-center gap-3">
            {/* Project Switcher */}
            <div
              role="tablist"
              aria-label="Case Study Switcher"
              className="inline-flex items-center gap-1 p-1 rounded-md bg-surface-container-low border border-outline-variant"
            >
              <button
                type="button"
                role="tab"
                aria-selected={project.id === 'teleagent'}
                onClick={() => onSelectProject('teleagent')}
                className={`px-3 md:px-3.5 py-1.5 rounded font-label text-label-sm md:text-label-md transition-colors whitespace-nowrap ${
                  project.id === 'teleagent'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                TeleAgent (Professional)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={project.id === 'greviance-ai'}
                onClick={() => onSelectProject('greviance-ai')}
                className={`px-3 md:px-3.5 py-1.5 rounded font-label text-label-sm md:text-label-md transition-colors whitespace-nowrap ${
                  project.id === 'greviance-ai'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Greviance AI (College)
              </button>
            </div>

            {/* Admin Auth / Edit Controls */}
            {authReady && isAdmin && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    if (editing) {
                      setDraft(project);
                      setEditing(false);
                    } else {
                      setDraft(project);
                      setSaveSuccess(false);
                      setEditing(true);
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded border font-label text-label-md transition-colors whitespace-nowrap ${
                    editing
                      ? 'bg-primary/15 border-primary text-primary'
                      : 'bg-surface-container-high border-outline-variant text-on-surface hover:border-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    edit
                  </span>
                  <span>{editing ? 'Cancel Editing' : 'Edit Project Details'}</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenAdminModal}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-surface-container-high border border-outline-variant text-on-surface hover:border-primary font-label text-label-md transition-colors whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    inbox
                  </span>
                  <span>Enquiries</span>
                </button>
              </>
            )}

            {authReady && !user && (
              <button
                type="button"
                disabled={authLoading}
                onClick={() => void signInWithGoogle()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-primary font-label text-label-md transition-colors whitespace-nowrap disabled:opacity-60"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  lock
                </span>
                <span>{authLoading ? 'Signing in...' : 'Admin Sign In'}</span>
              </button>
            )}

            {authReady && user && !isAdmin && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-surface-container-low border border-outline-variant">
                <span className="font-label text-label-sm text-on-surface-variant">
                  View-only ({user.email})
                </span>
                <button
                  type="button"
                  onClick={() => void signOut()}
                  className="font-label text-label-sm text-primary hover:underline"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Save confirmation */}
        {saveSuccess && !editing && (
          <div
            role="status"
            className="p-3.5 rounded-lg bg-surface-container-high border border-success/50 flex items-center justify-between gap-4"
          >
            <span className="font-label text-label-md text-success">
              Case study updates published to database.
            </span>
            <button
              type="button"
              onClick={() => setSaveSuccess(false)}
              className="font-label text-label-sm text-on-surface-variant hover:text-on-surface"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Editable Notice Banner (visible ONLY to signed-in admins in Edit Mode) */}
        {isAdmin && editing && (
          <div className="p-4 rounded-lg bg-surface-container-high border border-primary flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary" aria-hidden="true">
                tune
              </span>
              <span className="font-body text-body-md text-on-surface">
                Admin Edit Mode active: edit any highlighted field below or update the Demo / Video
                URL, then click Save Changes.
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {saveError && (
                <span role="alert" className="font-label text-label-sm text-error mr-2">
                  {saveError}
                </span>
              )}
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleReset()}
                className="px-3.5 py-1.5 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface font-label text-label-md transition-colors disabled:opacity-60"
              >
                Reset Defaults
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleSave()}
                className="px-4 py-1.5 rounded bg-primary text-on-primary font-label text-label-md font-medium transition-colors disabled:opacity-60"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        )}

        {/* Case Study Hero Header */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-surface-container-high text-primary font-label text-label-sm md:text-label-md border border-outline-variant">
                {activeData.divisionBadge}
              </span>
              <span className="px-3 py-1 rounded-full bg-surface-container-high text-secondary font-label text-label-sm md:text-label-md border border-outline-variant">
                {activeData.demoBadge}
              </span>
            </div>

            {isAdmin && editing ? (
              <input
                type="text"
                maxLength={200}
                value={draft.title}
                onChange={(e) => updateDraftField('title', e.target.value)}
                aria-label="Project Title"
                className="w-full bg-surface-container-low font-headline text-display-md-mobile md:text-display-md text-on-surface ring-1 ring-primary rounded px-3 py-2 focus:outline-none"
              />
            ) : (
              <h1 className="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
                {activeData.title}
              </h1>
            )}

            {isAdmin && editing ? (
              <textarea
                rows={3}
                maxLength={2000}
                value={draft.overview}
                onChange={(e) => updateDraftField('overview', e.target.value)}
                aria-label="Project Overview"
                className="w-full bg-surface-container-low font-body text-body-md md:text-body-lg text-on-surface-variant ring-1 ring-primary rounded px-3 py-2 focus:outline-none"
              />
            ) : (
              <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
                {activeData.overview}
              </p>
            )}

            {/* Action Buttons & Admin-Only Editable Demo URL Bar */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={handlePrimaryDemoAction}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-body text-label-lg font-semibold hover:bg-primary-container hover:text-on-primary-container transition-colors whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {activeData.primaryIcon}
                </span>
                <span>{activeData.primaryLabel}</span>
              </button>

              {isAdmin && editing && (
                <div className="flex items-center gap-2 px-3 py-2 rounded bg-surface-container-low border border-primary">
                  <span className="font-label text-label-sm text-outline shrink-0">DEMO URL:</span>
                  <input
                    type="text"
                    maxLength={500}
                    value={draft.demoUrl}
                    onChange={(e) => updateDraftField('demoUrl', e.target.value)}
                    aria-label="Editable Demo or Video URL"
                    className="bg-transparent border-0 p-0 text-on-surface font-label text-label-md focus:ring-0 focus:outline-none w-52 sm:w-64"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Metadata Summary Card */}
          <aside className="lg:col-span-5 p-6 rounded-xl bg-surface-container-low border border-outline-variant grid grid-cols-2 gap-5">
            <div>
              <span className="font-label text-label-sm text-outline block">PROJECT TYPE</span>
              <span className="font-body text-body-md text-on-surface font-medium">
                {activeData.metaType}
              </span>
            </div>
            <div>
              <span className="font-label text-label-sm text-outline block">CATEGORY</span>
              <span className="font-body text-body-md text-on-surface font-medium">
                {activeData.metaCategory}
              </span>
            </div>
            <div>
              <span className="font-label text-label-sm text-outline block">DEMO FORMAT</span>
              <span className="font-body text-body-md text-on-surface font-medium">
                {activeData.metaDemo}
              </span>
            </div>
            <div>
              <span className="font-label text-label-sm text-outline block">CONTRIBUTORS</span>
              <span className="font-body text-body-md text-on-surface font-medium">
                {activeData.metaTeam}
              </span>
            </div>
            <div className="col-span-2 pt-3 border-t border-outline-variant">
              <span className="font-label text-label-sm text-outline block mb-2">
                TECHNOLOGIES USED
              </span>
              <div className="flex flex-wrap gap-2">
                {activeData.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded bg-surface-container font-label text-label-sm md:text-label-md text-on-surface-variant border border-outline-variant"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </section>

        {/* Large Primary Showcase Image */}
        <section className="rounded-xl overflow-hidden bg-surface-container-low border border-outline-variant p-2.5 md:p-3">
          <SafeImage
            src={activeData.heroImg}
            alt={activeData.heroImgAlt}
            width={1408}
            height={768}
            loading="eager"
            className="w-full aspect-video object-cover rounded-lg"
            fallbackIcon={activeData.id === 'teleagent' ? 'smart_display' : 'web'}
            fallbackLabel={activeData.title}
          />
        </section>

        {/* Problem Statement vs Solution */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <div className="p-6 md:p-8 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-error text-title-lg" aria-hidden="true">
                report_problem
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">Problem Statement</h2>
            </div>
            {isAdmin && editing ? (
              <textarea
                rows={4}
                maxLength={2000}
                value={draft.problem}
                onChange={(e) => updateDraftField('problem', e.target.value)}
                aria-label="Problem Statement"
                className="w-full bg-surface-container font-body text-body-md text-on-surface-variant ring-1 ring-primary rounded px-3 py-2 focus:outline-none"
              />
            ) : (
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {activeData.problem}
              </p>
            )}
          </div>

          <div className="p-6 md:p-8 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span
                className="material-symbols-outlined text-success text-title-lg"
                aria-hidden="true"
              >
                check_circle
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">Solution Developed</h2>
            </div>
            {isAdmin && editing ? (
              <textarea
                rows={4}
                maxLength={2000}
                value={draft.solution}
                onChange={(e) => updateDraftField('solution', e.target.value)}
                aria-label="Solution Developed"
                className="w-full bg-surface-container font-body text-body-md text-on-surface-variant ring-1 ring-primary rounded px-3 py-2 focus:outline-none"
              />
            ) : (
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {activeData.solution}
              </p>
            )}
          </div>
        </section>

        {/* Key Functionalities & Video / Screenshot Showcase */}
        <section id="media-showcase" className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
          <div className="lg:col-span-6 p-6 md:p-8 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col gap-4">
            <h2 className="font-headline text-headline-md text-on-surface">Key Functionalities</h2>
            <ul className="flex flex-col gap-3">
              {activeData.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-primary text-title-md mt-0.5 shrink-0"
                    aria-hidden="true"
                  >
                    verified
                  </span>
                  <span className="font-body text-body-md text-on-surface-variant">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Video Showcase / Application Screenshots */}
          <div className="lg:col-span-6 p-6 md:p-8 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col justify-between gap-4">
            <div>
              <h2 className="font-headline text-headline-md text-on-surface">
                {activeData.mediaTitle}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant mt-2">
                {activeData.mediaDesc}
              </p>
            </div>

            <div className="relative rounded-lg bg-surface-container-lowest border border-dashed border-outline-variant overflow-hidden min-h-52 flex flex-col items-center justify-center gap-3 p-6">
              {hasValidExternalUrl && isVideoFileUrl && !(isAdmin && editing) && (
                <>
                  <SafeImage
                    src={activeData.heroImg}
                    alt={activeData.heroImgAlt}
                    width={1408}
                    height={768}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover"
                    fallbackIcon={activeData.mediaIcon}
                    fallbackLabel={activeData.cardTitle}
                  />
                  <div className="absolute inset-0 bg-background/65 backdrop-blur-[1px]" aria-hidden="true" />
                </>
              )}
              <button
                type="button"
                onClick={handlePrimaryDemoAction}
                aria-label={`Open ${activeData.primaryLabel}`}
                className="relative z-10 w-14 h-14 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors focus-visible:outline-2 focus-visible:outline-primary"
              >
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  {activeData.mediaIcon}
                </span>
              </button>

              {isAdmin && editing ? (
                <input
                  type="text"
                  maxLength={300}
                  value={draft.mediaPlaceholder}
                  onChange={(e) => updateDraftField('mediaPlaceholder', e.target.value)}
                  aria-label="Media Placeholder Description"
                  className="relative z-10 w-full bg-surface-container font-label text-label-md text-on-surface text-center ring-1 ring-primary rounded px-3 py-1.5 focus:outline-none"
                />
              ) : (
                <span className="relative z-10 font-label text-label-md text-on-surface text-center">
                  {hasValidExternalUrl && isVideoFileUrl
                    ? activeData.mediaPlaceholder
                    : hasValidExternalUrl
                      ? activeData.demoUrl
                      : activeData.mediaPlaceholder}
                </span>
              )}
            </div>
          </div>
        </section>

        {/* Team / Development Contributions */}
        <section className="p-6 md:p-8 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col gap-4">
          <h2 className="font-headline text-headline-md text-on-surface">
            Development Contributions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeData.contributions.map((contrib, idx) => (
              <div
                key={contrib.role}
                className="p-4 rounded-lg bg-surface-container border border-outline-variant"
              >
                <span className="font-label text-label-md text-primary block">{contrib.role}</span>
                {isAdmin && editing ? (
                  <textarea
                    rows={3}
                    maxLength={1500}
                    value={contrib.text}
                    onChange={(e) => updateDraftContribution(idx, e.target.value)}
                    aria-label={`${contrib.role} contribution`}
                    className="w-full mt-2 bg-surface-container-low font-body text-body-md text-on-surface-variant ring-1 ring-primary rounded px-2.5 py-1.5 focus:outline-none"
                  />
                ) : (
                  <p className="font-body text-body-md text-on-surface-variant mt-1">
                    {contrib.text}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Interactive Demo / Media Walkthrough Modal */}
      {demoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeData.cardTitle} Demo Preview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/85 backdrop-blur-sm p-4"
        >
          <div className="w-full max-w-3xl rounded-xl bg-surface-container-low border border-outline-variant p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-4 border-b border-outline-variant pb-4">
              <div>
                <span className="font-label text-label-sm text-primary block">
                  {activeData.divisionBadge}
                </span>
                <h3 className="font-headline text-title-lg text-on-surface mt-0.5">
                  {activeData.cardTitle} — {activeData.metaDemo}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDemoModalOpen(false)}
                aria-label="Close demo preview"
                className="w-9 h-9 rounded bg-surface-container border border-outline-variant text-on-surface hover:border-primary flex items-center justify-center transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            {hasValidExternalUrl && isVideoFileUrl ? (
              <video
                src={trimmedDemoUrl}
                poster={activeData.heroImg}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="w-full aspect-video rounded-lg bg-surface-container-lowest border border-outline-variant"
              />
            ) : (
              <div className="rounded-lg bg-surface-container-lowest border border-outline-variant overflow-hidden">
                <SafeImage
                  src={activeData.heroImg}
                  alt={activeData.heroImgAlt}
                  width={1408}
                  height={768}
                  loading="lazy"
                  className="w-full aspect-video object-cover"
                  fallbackIcon={activeData.mediaIcon}
                  fallbackLabel={activeData.cardTitle}
                />
                <div className="p-4 border-t border-outline-variant flex flex-col gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-label text-label-md text-tertiary">
                      {hasValidExternalUrl
                        ? `Linked URL: ${activeData.demoUrl}`
                        : activeData.mediaPlaceholder}
                    </span>
                    {hasValidExternalUrl && (
                      <a
                        href={activeData.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-primary text-on-primary font-label text-label-md font-medium hover:bg-primary-container hover:text-on-primary-container transition-colors"
                      >
                        <span>Open External Link</span>
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          open_in_new
                        </span>
                      </a>
                    )}
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {hasValidExternalUrl
                      ? 'Your live demo URL is active and ready to open.'
                      : isAdmin
                        ? 'Enter Edit Mode and paste an MP4 video URL or deployed application URL into DEMO URL to publish a live demo.'
                        : 'Demo media walkthrough preview.'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
};
