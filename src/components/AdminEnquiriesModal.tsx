import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  EnquiryStatus,
  FirestoreEnquiry,
  deleteEnquiryInFirestore,
  loadEnquiriesFromFirestore,
  updateEnquiryStatusInFirestore,
} from '../services/firestoreService';

interface AdminEnquiriesModalProps {
  open: boolean;
  onClose: () => void;
}

export const AdminEnquiriesModal: React.FC<AdminEnquiriesModalProps> = ({ open, onClose }) => {
  const { authReady, isAdmin, user, authLoading, authError, signInWithGoogle, signOut } =
    useAuth();
  const [enquiries, setEnquiries] = useState<FirestoreEnquiry[]>([]);
  const [loading, setLoading] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    if (!open || !authReady || !isAdmin) return;
    let active = true;
    setLoading(true);
    setActionError(null);
    loadEnquiriesFromFirestore()
      .then((items) => {
        if (active) setEnquiries(items);
      })
      .catch((err) => {
        if (active) {
          setActionError(err instanceof Error ? err.message : 'Failed to load enquiries.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [open, authReady, isAdmin]);

  if (!open) return null;

  const handleStatusChange = async (id: string, status: EnquiryStatus) => {
    setActionError(null);
    try {
      await updateEnquiryStatusInFirestore(id, status);
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Unable to update status.');
    }
  };

  const handleDelete = async (id: string) => {
    setActionError(null);
    try {
      await deleteEnquiryInFirestore(id);
      setEnquiries((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Unable to delete enquiry.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Studio Admin Portal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/85 backdrop-blur-sm p-4"
    >
      <div className="w-full max-w-3xl max-h-[85vh] rounded-xl bg-surface-container-low border border-outline-variant p-6 flex flex-col gap-5 overflow-hidden">
        <div className="flex items-center justify-between gap-4 border-b border-outline-variant pb-4">
          <div>
            <span className="font-label text-label-sm text-primary block">STUDIO ADMIN</span>
            <h2 className="font-headline text-title-lg text-on-surface mt-0.5">
              {isAdmin ? 'Project Enquiries & Access' : 'Administrator Sign-In'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close admin panel"
            className="w-9 h-9 rounded bg-surface-container border border-outline-variant text-on-surface hover:border-primary flex items-center justify-center transition-colors"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {!user ? (
          <div className="flex flex-col gap-4 py-4">
            <p className="font-body text-body-md text-on-surface-variant">
              Sign in with your authorized studio Google account to unlock case study editing and
              review submitted project enquiries.
            </p>
            {authError && (
              <p role="alert" className="font-label text-label-md text-error">
                {authError}
              </p>
            )}
            <button
              type="button"
              disabled={authLoading}
              onClick={() => void signInWithGoogle()}
              className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-body text-label-lg font-semibold hover:bg-primary-container hover:text-on-primary-container transition-colors disabled:opacity-60"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                login
              </span>
              <span>{authLoading ? 'Signing in...' : 'Sign in with Google'}</span>
            </button>
          </div>
        ) : !isAdmin ? (
          <div className="flex flex-col gap-4 py-4">
            <div className="p-4 rounded-lg bg-surface-container border border-outline-variant flex flex-col gap-1">
              <span className="font-label text-label-sm text-warning">VIEW-ONLY ACCOUNT</span>
              <p className="font-body text-body-md text-on-surface">
                Signed in as <span className="font-medium">{user.email}</span>. This account does
                not have studio admin permissions.
              </p>
            </div>
            <button
              type="button"
              disabled={authLoading}
              onClick={() => void signOut()}
              className="self-start px-4 py-2 rounded bg-surface-container-high border border-outline-variant font-label text-label-md text-on-surface hover:border-primary transition-colors"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4 overflow-y-auto pr-1">
            <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg bg-surface-container border border-outline-variant">
              <span className="font-label text-label-md text-on-surface-variant">
                Signed in as <span className="text-primary">{user.email}</span>
              </span>
              <button
                type="button"
                disabled={authLoading}
                onClick={() => void signOut()}
                className="px-3 py-1.5 rounded bg-surface-container-high border border-outline-variant font-label text-label-md text-on-surface hover:border-primary transition-colors"
              >
                Sign Out
              </button>
            </div>

            {actionError && (
              <p role="alert" className="font-label text-label-md text-error">
                {actionError}
              </p>
            )}

            {loading ? (
              <p className="font-body text-body-md text-on-surface-variant py-6 text-center">
                Loading submitted enquiries...
              </p>
            ) : enquiries.length === 0 ? (
              <div className="p-6 rounded-lg bg-surface-container-lowest border border-outline-variant text-center">
                <p className="font-body text-body-md text-on-surface-variant">
                  No project enquiries submitted yet.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {enquiries.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-lg bg-surface-container border border-outline-variant flex flex-col gap-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-headline text-title-md text-on-surface">
                          {item.name}
                        </span>
                        <span className="font-label text-label-md text-primary ml-2">
                          {item.email}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-label text-label-sm text-tertiary">
                          {item.enquiryType}
                        </span>
                        <select
                          aria-label={`Status for ${item.name}`}
                          value={item.status}
                          onChange={(e) =>
                            void handleStatusChange(item.id, e.target.value as EnquiryStatus)
                          }
                          className="px-2 py-1 rounded bg-surface-container-lowest border border-outline-variant font-label text-label-sm text-on-surface focus:outline-none focus:border-primary"
                        >
                          <option value="new">New</option>
                          <option value="reviewed">Reviewed</option>
                          <option value="archived">Archived</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => void handleDelete(item.id)}
                          aria-label={`Delete enquiry from ${item.name}`}
                          className="p-1 rounded text-on-surface-variant hover:text-error transition-colors"
                        >
                          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                            delete
                          </span>
                        </button>
                      </div>
                    </div>
                    <p className="font-body text-body-sm text-on-surface-variant whitespace-pre-wrap">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
