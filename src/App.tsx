import { useEffect, useState } from 'react';
import { AboutTeamSection } from './components/AboutTeamSection';
import { AdminEnquiriesModal } from './components/AdminEnquiriesModal';
import { CaseStudyView } from './components/CaseStudyView';
import { ContactSection } from './components/ContactSection';
import { DomainsSection } from './components/DomainsSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InnovationSection } from './components/InnovationSection';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { TechStackSection } from './components/TechStackSection';
import { WorkSection } from './components/WorkSection';
import { AuthProvider, useAuth } from './context/AuthContext';
import {
  CaseStudyProject,
  DEFAULT_PROJECTS,
  DivisionKey,
  DomainKey,
  ProjectId,
} from './data/portfolioData';
import {
  loadProjectsFromFirestore,
  resetCaseStudyInFirestore,
  saveCaseStudyToFirestore,
} from './services/firestoreService';

function getProjectFromUrl(): ProjectId | null {
  const params = new URLSearchParams(window.location.search);
  const proj = params.get('project');
  if (proj === 'teleagent' || proj === 'greviance-ai') {
    return proj;
  }
  return null;
}

function PortfolioApp() {
  const { user, isAdmin } = useAuth();
  const [projects, setProjects] = useState<Record<ProjectId, CaseStudyProject>>(DEFAULT_PROJECTS);
  const [activeProject, setActiveProject] = useState<ProjectId | null>(getProjectFromUrl);
  const [focusMedia, setFocusMedia] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [divisionFilter, setDivisionFilter] = useState<DivisionKey>('all');
  const [domainFilter, setDomainFilter] = useState<'all' | DomainKey>('all');
  const [adminModalOpen, setAdminModalOpen] = useState(false);

  // Load published case study overrides from Firestore once on mount
  useEffect(() => {
    let active = true;
    loadProjectsFromFirestore()
      .then((loaded) => {
        if (active) setProjects(loaded);
      })
      .catch(() => {
        // Fallback to DEFAULT_PROJECTS if network unavailable
      });
    return () => {
      active = false;
    };
  }, []);

  // Sync browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setActiveProject(getProjectFromUrl());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Track active scroll section on home portfolio view
  useEffect(() => {
    if (activeProject) return;
    const sectionIds = ['home', 'about', 'team', 'domains', 'work', 'innovation', 'contact'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 120;
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeProject]);

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    if (activeProject) {
      setActiveProject(null);
      setFocusMedia(false);
      const url = new URL(window.location.href);
      url.searchParams.delete('project');
      window.history.pushState({}, '', `${url.pathname}#${sectionId}`);
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openCaseStudy = (id: ProjectId, shouldFocusMedia = false) => {
    setActiveProject(id);
    setFocusMedia(shouldFocusMedia);
    const url = new URL(window.location.href);
    url.searchParams.set('project', id);
    window.history.pushState({}, '', `${url.pathname}?${url.searchParams.toString()}`);
  };

  const handleSelectRelatedBuilds = (domain: DomainKey) => {
    setDivisionFilter('all');
    setDomainFilter(domain);
    scrollToSection('work');
  };

  const handleSaveProject = async (id: ProjectId, updated: CaseStudyProject) => {
    if (!user || !isAdmin) {
      throw new Error('Admin authentication is required to save changes.');
    }
    await saveCaseStudyToFirestore(id, updated, user.uid);
    setProjects((prev) => ({
      ...prev,
      [id]: updated,
    }));
  };

  const handleResetProject = async (id: ProjectId) => {
    if (!user || !isAdmin) {
      throw new Error('Admin authentication is required to reset case study defaults.');
    }
    await resetCaseStudyInFirestore(id);
    setProjects((prev) => ({
      ...prev,
      [id]: DEFAULT_PROJECTS[id],
    }));
  };

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col">
      <Navbar
        activeSection={activeSection}
        isCaseStudyView={activeProject !== null}
        onNavigateSection={scrollToSection}
      />

      {activeProject ? (
        <CaseStudyView
          projectId={activeProject}
          projects={projects}
          focusMediaOnLoad={focusMedia}
          onSelectProject={(id) => openCaseStudy(id, false)}
          onBackToWork={() => scrollToSection('work')}
          onSaveProject={handleSaveProject}
          onResetProject={handleResetProject}
          onOpenAdminModal={() => setAdminModalOpen(true)}
        />
      ) : (
        <main className="min-h-screen w-full overflow-x-hidden flex-1">
          <HeroSection onNavigateSection={scrollToSection} />
          <AboutTeamSection />
          <DomainsSection onSelectRelatedBuilds={handleSelectRelatedBuilds} />
          <WorkSection
            projects={projects}
            divisionFilter={divisionFilter}
            domainFilter={domainFilter}
            onDivisionChange={setDivisionFilter}
            onDomainChange={setDomainFilter}
            onOpenCaseStudy={openCaseStudy}
          />
          <InnovationSection />
          <ProcessSection />
          <TechStackSection />
          <ContactSection />
        </main>
      )}

      <Footer onOpenAdminModal={() => setAdminModalOpen(true)} />
      <AdminEnquiriesModal open={adminModalOpen} onClose={() => setAdminModalOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <PortfolioApp />
      </AuthProvider>
    </ErrorBoundary>
  );
}
