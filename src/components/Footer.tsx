import React from 'react';
import { useAuth } from '../context/AuthContext';

interface FooterProps {
  onOpenAdminModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdminModal }) => {
  const { authReady, isAdmin, user } = useAuth();

  return (
    <footer className="border-t border-outline-variant bg-surface-container-lowest py-6 md:py-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 md:gap-3">
          <span className="font-headline text-title-md text-on-surface">WorkWithUs</span>
          <span className="hidden md:inline font-label text-label-md text-outline">
            // Three Minds. One Mission.
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <span className="font-body text-body-sm text-on-surface-variant">
            We Don&apos;t Just Build Projects. We Engineer Solutions.
          </span>
          {authReady && (
            <button
              type="button"
              onClick={onOpenAdminModal}
              className="font-label text-label-sm text-outline hover:text-primary transition-colors whitespace-nowrap"
            >
              {isAdmin ? 'Admin Portal' : user ? 'Account' : 'Admin Sign In'}
            </button>
          )}
        </div>
      </div>
    </footer>
  );
};
