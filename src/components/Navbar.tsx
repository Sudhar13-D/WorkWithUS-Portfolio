import React, { useState } from 'react';

interface NavbarProps {
  activeSection: string;
  isCaseStudyView: boolean;
  onNavigateSection: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'domains', label: 'Domains' },
  { id: 'work', label: 'Our Work' },
  { id: 'innovation', label: 'Innovation' },
  { id: 'team', label: 'Team' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  isCaseStudyView,
  onNavigateSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-surface/85 backdrop-blur-md border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-14 md:h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="flex items-center gap-2 md:gap-gutter-sm group focus-visible:outline-2 focus-visible:outline-primary rounded shrink-0 whitespace-nowrap"
        >
          <div className="w-7 h-7 md:w-8 md:h-8 rounded bg-surface-container-high border border-outline-variant flex items-center justify-center group-hover:border-primary transition-colors duration-150">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 7L10 17L14 10L20 17"
                stroke="#ADC6FF"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="20" cy="7" r="2" fill="#4CD7F6" />
            </svg>
          </div>
          <span className="font-headline text-title-md md:text-title-lg text-on-surface">
            WorkWithUs
          </span>
        </a>

        {/* Primary Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = isCaseStudyView
              ? item.id === 'work'
              : activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`font-body text-label-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary rounded ${
                  isActive
                    ? 'text-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop Header CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="inline-flex items-center justify-center gap-gutter-xs px-4 py-2 rounded bg-primary-container text-on-primary-container font-body text-label-lg font-medium hover:bg-primary hover:text-on-primary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary"
          >
            <span>Start a Project</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container border border-outline-variant text-on-surface hover:border-primary transition-colors focus-visible:outline-2 focus-visible:outline-primary"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Collapsible Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden px-4 pb-4 pt-2 border-t border-outline-variant bg-surface-container-low flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = isCaseStudyView
              ? item.id === 'work'
              : activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`py-2.5 px-2 rounded font-body text-label-lg transition-colors ${
                  isActive
                    ? 'text-primary bg-surface-container'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="mt-2 inline-flex items-center justify-center px-4 py-2.5 rounded bg-primary-container text-on-primary-container font-body text-label-lg font-medium hover:bg-primary hover:text-on-primary transition-colors"
          >
            Start a Project
          </a>
        </nav>
      )}
    </header>
  );
};
