import React, { useState } from 'react';
import { EnquiryType, submitEnquiryToFirestore } from '../services/firestoreService';

const CONTACT_EMAIL = 'sudharsand25012007@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

const ENQUIRY_LABELS: Record<EnquiryType, string> = {
  software: 'Software Development',
  automation: 'Automation',
  'ai-agents': 'Artificial Intelligence & AI Agents',
  ml: 'Machine Learning',
  hardware: 'Hardware & Product Development',
};

async function sendEnquiryEmail(input: {
  name: string;
  email: string;
  enquiryType: EnquiryType;
  description: string;
}): Promise<void> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(FORMSUBMIT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      signal: controller.signal,
      body: JSON.stringify({
        name: input.name,
        email: input.email,
        _replyto: input.email,
        _subject: `WorkWithUs Enquiry: ${ENQUIRY_LABELS[input.enquiryType]} — ${input.name}`,
        enquiryType: ENQUIRY_LABELS[input.enquiryType],
        message: input.description,
        _template: 'table',
      }),
    });

    if (!response.ok) {
      throw new Error(`Email service returned ${response.status}`);
    }

    const data = (await response.json().catch(() => null)) as { success?: boolean | string; message?: string } | null;
    if (data && (data.success === false || data.success === 'false')) {
      throw new Error(data.message || 'Email delivery failed.');
    }
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [enquiryType, setEnquiryType] = useState<EnquiryType>('software');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedDesc = description.trim();

    if (!trimmedName || !trimmedEmail || !trimmedDesc) {
      setErrorMsg('Please complete all required fields before submitting.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setErrorMsg('');
    setSubmitting(true);
    try {
      // Save to Firestore in the background so slow/blocked Firebase never delays the email response.
      void submitEnquiryToFirestore({
        name: trimmedName,
        email: trimmedEmail,
        enquiryType,
        description: trimmedDesc,
      }).catch(() => {});

      await sendEnquiryEmail({
        name: trimmedName,
        email: trimmedEmail,
        enquiryType,
        description: trimmedDesc,
      });

      setSubmitted(true);
      setName('');
      setEmail('');
      setDescription('');
    } catch {
      setErrorMsg('Could not send your email right now. Please try again or email us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-12 md:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left CTA Copy & Direct Links */}
        <div className="lg:col-span-5 flex flex-col gap-5 md:gap-gutter-lg">
          <span className="font-label text-label-md text-primary">LET&apos;S WORK TOGETHER</span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
            Have a Problem? Let&apos;s Build the Solution.
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
            Looking for a technology partner to turn your idea into reality? Let&apos;s collaborate
            and build something meaningful.
          </p>

          <div className="flex flex-col gap-3 pt-4 border-t border-outline-variant">
            <span className="font-label text-label-md text-outline">DIRECT CHANNELS</span>
            <a
              href="mailto:sudharsand25012007@gmail.com"
              className="inline-flex items-center gap-2 px-4 py-2.5 self-start rounded bg-surface-container-high border border-outline-variant font-label text-label-md text-primary hover:border-primary transition-colors break-all"
            >
              <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                mail
              </span>
              <span>sudharsand25012007@gmail.com</span>
            </a>
            <div className="flex flex-wrap items-center gap-3 md:gap-4 pt-2">
              <a
                href="https://github.com/Sudhar13-D"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded bg-surface-container-low border border-outline-variant font-label text-label-md text-on-surface-variant hover:text-on-surface hover:border-primary transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/sudharsan-d-30bb79364/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded bg-surface-container-low border border-outline-variant font-label text-label-md text-on-surface-variant hover:text-on-surface hover:border-primary transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Right Project Enquiry Contact Form */}
        <div className="lg:col-span-7 p-5 md:p-8 rounded-xl bg-surface-container-low border border-outline-variant">
          <form onSubmit={(e) => void handleSubmit(e)} className="flex flex-col gap-5" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <label className="w-full flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface-variant">Name</span>
                <input
                  type="text"
                  required
                  maxLength={120}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Your name or organization"
                  className="w-full px-4 py-3 rounded bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-body text-body-md"
                />
              </label>

              <label className="w-full flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface-variant">Email</span>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined absolute left-3.5 text-outline text-title-md pointer-events-none"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <input
                    type="email"
                    required
                    maxLength={200}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="you@company.com"
                    className="w-full pl-11 pr-4 py-3 rounded bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-body text-body-md"
                  />
                </div>
              </label>
            </div>

            <label className="w-full flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface-variant">
                Project Enquiry Type
              </span>
              <select
                value={enquiryType}
                onChange={(e) => setEnquiryType(e.target.value as EnquiryType)}
                className="w-full px-4 py-3 rounded bg-surface-container-lowest border border-outline-variant text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-body text-body-md"
              >
                <option value="software">Software Development</option>
                <option value="automation">Automation</option>
                <option value="ai-agents">Artificial Intelligence &amp; AI Agents</option>
                <option value="ml">Machine Learning</option>
                <option value="hardware">Hardware &amp; Product Development</option>
              </select>
            </label>

            <label className="w-full flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface-variant">
                Project Description
              </span>
              <textarea
                rows={4}
                required
                maxLength={3000}
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="Describe the problem you want solved, key constraints, and target timeline..."
                className="w-full px-4 py-3 rounded bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-body text-body-md"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              {errorMsg && (
                <span role="alert" className="font-label text-label-md text-error">
                  {errorMsg}
                </span>
              )}
              {!errorMsg && submitted && (
                <span role="status" className="font-label text-label-md text-success">
                  Email sent! We received your project brief and will reply shortly.
                </span>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="ml-auto inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-primary-container text-on-primary-container font-body text-label-lg font-medium hover:bg-primary hover:text-on-primary transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-60"
              >
                <span>{submitting ? 'Sending...' : 'Send Project Brief'}</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  send
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
