import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';
import { Footer } from '../components/Footer';

interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const getInputClassName = (hasError?: boolean) =>
  `w-full rounded-xl border ${
    hasError
      ? 'border-[#D92D20] focus:border-[#D92D20]'
      : 'border-[#E5DBFC] focus:border-[#6F48E5]'
  } bg-[#FAF8FF]/60 px-4 py-3 text-sm text-[#1A1625] placeholder:text-[#9A90B3] transition-colors focus:bg-white focus:outline-none disabled:cursor-not-allowed disabled:opacity-60`;

function validateContactForm(values: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedSubject = values.subject.trim();
  const trimmedMessage = values.message.trim();

  if (!trimmedName) {
    errors.name = 'Please enter your name.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!trimmedSubject) {
    errors.subject = 'Please enter a subject.';
  } else if (trimmedSubject.length < 2) {
    errors.subject = 'Subject must be at least 2 characters.';
  }

  if (!trimmedMessage) {
    errors.message = 'Please enter your message.';
  } else if (trimmedMessage.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

export function ContactPage() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState<ContactFormErrors>({});

  useEffect(() => {
    document.title = 'Contact — Rishanthi S';
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const clearFieldError = (field: keyof ContactFormErrors) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (errorMsg) {
      setErrorMsg('');
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) {
      return;
    }

    const errors = validateContactForm({ name, email, subject, message });
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setErrorMsg('Please review the highlighted fields and try again.');
      return;
    }

    const scriptUrl = import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL?.trim();
    if (!scriptUrl) {
      setErrorMsg(
        'Contact form endpoint is not configured. Please set VITE_GOOGLE_APPS_SCRIPT_URL in your environment variables.'
      );
      return;
    }

    setFieldErrors({});
    setErrorMsg('');
    setIsSubmitting(true);

    try {
      const response = await fetch(scriptUrl, {
        method: 'POST',
        headers: {
          // text/plain avoids a CORS preflight OPTIONS request, which Google Apps Script does not support.
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed (status ${response.status}). Please try again.`);
      }

      const rawText = await response.text();
      if (!rawText) {
        throw new Error('Email service returned an empty response. Message delivery could not be confirmed.');
      }

      let result: { ok?: boolean; status?: string; result?: string; error?: string } | null = null;
      try {
        result = JSON.parse(rawText);
      } catch {
        throw new Error('Received an unexpected response from the email service.');
      }

      const isConfirmedSuccess =
        result !== null &&
        (result.ok === true || result.status === 'success' || result.result === 'success');

      if (!isConfirmedSuccess) {
        throw new Error(
          result?.error || 'Email service did not confirm delivery. Please try again.'
        );
      }

      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error && err.message
          ? err.message
          : 'Unable to send your message right now. Please try again or email directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setErrorMsg('');
    setFieldErrors({});
  };

  return (
    <div className="flex min-h-[calc(100svh-4rem)] flex-col bg-gradient-to-b from-[#FAF8FF] via-white to-[#FAF8FF]">
      <section className="relative flex-1 overflow-hidden py-16 sm:py-20 lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="animate-ambient-slow absolute -top-24 left-[8%] h-80 w-80 rounded-full bg-[#DFD2FD]/45 blur-3xl" />
          <div className="animate-ambient-reverse absolute bottom-8 right-[8%] h-72 w-72 rounded-full bg-[#E9E0FE]/50 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            {/* Left Editorial Contact Info */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <p className="text-sm font-medium text-[#6F48E5] tabular-nums">
                04. Contact
              </p>
              <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.08] tracking-[-0.015em] text-[#1A1625]">
                {SITE_CONFIG.contact.headline}
              </h1>
              <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#564F6B]">
                {SITE_CONFIG.contact.subcopy}
              </p>

              {/* Direct Email + Copy */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#6F48E5] px-6 py-2.5 text-sm font-medium text-white shadow-[0_12px_24px_-10px_rgba(111,72,229,0.52)] transition-colors hover:bg-[#5835C4] whitespace-nowrap shrink-0"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email Me</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#DDD1FA] bg-white px-4 py-2.5 text-sm font-medium text-[#3E3752] transition-colors hover:border-[#B396F9] hover:text-[#1A1625] whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#6F48E5]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#6F48E5]" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              {/* Clean Hairline Contact Details */}
              <div className="mt-10 divide-y divide-[#ECE3FD] border-y border-[#ECE3FD] text-sm">
                <div className="flex items-center justify-between gap-4 py-4">
                  <span className="text-[#7D7496]">Email</span>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="font-medium text-[#1A1625] transition-colors hover:text-[#6F48E5] truncate"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </div>

                <div className="flex items-center justify-between gap-4 py-4">
                  <span className="text-[#7D7496]">Phone</span>
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="inline-flex items-center gap-1.5 font-medium text-[#1A1625] transition-colors hover:text-[#6F48E5] tabular-nums"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#6F48E5]" aria-hidden="true" />
                    <span>{SITE_CONFIG.contact.phone}</span>
                  </a>
                </div>

                <div className="flex items-center justify-between gap-4 py-4">
                  <span className="text-[#7D7496]">Location</span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#1A1625]">
                    <MapPin className="h-3.5 w-3.5 text-[#6F48E5]" aria-hidden="true" />
                    <span>{SITE_CONFIG.contact.location}</span>
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 py-4">
                  <span className="text-[#7D7496]">GitHub</span>
                  <a
                    href={SITE_CONFIG.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 font-medium text-[#1A1625] transition-colors hover:text-[#6F48E5]"
                  >
                    <Github className="h-4 w-4 text-[#6F48E5]" aria-hidden="true" />
                    <span>{SITE_CONFIG.contact.githubHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="flex items-center justify-between gap-4 py-4">
                  <span className="text-[#7D7496]">LinkedIn</span>
                  <a
                    href={SITE_CONFIG.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 font-medium text-[#1A1625] transition-colors hover:text-[#6F48E5]"
                  >
                    <Linkedin className="h-4 w-4 text-[#6F48E5]" aria-hidden="true" />
                    <span>Connect</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="flex items-center justify-between gap-4 py-4">
                  <span className="text-[#7D7496]">Resume</span>
                  <a
                    href={SITE_CONFIG.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 font-medium text-[#1A1625] transition-colors hover:text-[#6F48E5]"
                  >
                    <FileText className="h-4 w-4 text-[#6F48E5]" aria-hidden="true" />
                    <span>View PDF</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Right Minimal Inquiry Composer */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="rounded-[26px] border border-[#E6DCFE] bg-white p-7 sm:p-9 shadow-[0_24px_60px_-30px_rgba(111,72,229,0.2)]">
                {submitted ? (
                  <div role="status" aria-live="polite" className="py-8 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F3EEFF] text-[#6F48E5]">
                      <Check className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h2 className="mt-5 font-display text-3xl font-medium text-[#1A1625]">
                      Message sent successfully.
                    </h2>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#564F6B]">
                      Thank you, {name.trim()}. Your message has been sent to Rishanthi&apos;s inbox and she will get back to you soon.
                    </p>
                    <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="inline-flex min-h-[44px] items-center rounded-full bg-[#6F48E5] px-6 py-2.5 text-sm font-medium text-white shadow-[0_12px_24px_-10px_rgba(111,72,229,0.52)] transition-colors hover:bg-[#5835C4] whitespace-nowrap"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div>
                      <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#1A1625]">
                        Send a note
                      </h2>
                      <p className="mt-1 text-sm text-[#645B7A]">
                        Share your project idea, timeline, or role details.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-[#4F4866] mb-1.5"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            clearFieldError('name');
                          }}
                          placeholder="Alex Morgan"
                          required
                          disabled={isSubmitting}
                          aria-invalid={Boolean(fieldErrors.name)}
                          aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                          className={getInputClassName(Boolean(fieldErrors.name))}
                        />
                        {fieldErrors.name && (
                          <p id="contact-name-error" className="mt-1.5 text-xs text-[#B42318]">
                            {fieldErrors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-[#4F4866] mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            clearFieldError('email');
                          }}
                          placeholder="alex@studio.com"
                          required
                          disabled={isSubmitting}
                          aria-invalid={Boolean(fieldErrors.email)}
                          aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                          className={getInputClassName(Boolean(fieldErrors.email))}
                        />
                        {fieldErrors.email && (
                          <p id="contact-email-error" className="mt-1.5 text-xs text-[#B42318]">
                            {fieldErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-medium text-[#4F4866] mb-1.5"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        value={subject}
                        onChange={(e) => {
                          setSubject(e.target.value);
                          clearFieldError('subject');
                        }}
                        placeholder="Project inquiry or collaboration"
                        required
                        disabled={isSubmitting}
                        aria-invalid={Boolean(fieldErrors.subject)}
                        aria-describedby={fieldErrors.subject ? 'contact-subject-error' : undefined}
                        className={getInputClassName(Boolean(fieldErrors.subject))}
                      />
                      {fieldErrors.subject && (
                        <p id="contact-subject-error" className="mt-1.5 text-xs text-[#B42318]">
                          {fieldErrors.subject}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-[#4F4866] mb-1.5"
                      >
                        Project or Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          clearFieldError('message');
                        }}
                        placeholder="Tell me about what you are building..."
                        required
                        disabled={isSubmitting}
                        aria-invalid={Boolean(fieldErrors.message)}
                        aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                        className={`${getInputClassName(Boolean(fieldErrors.message))} resize-none`}
                      />
                      {fieldErrors.message && (
                        <p id="contact-message-error" className="mt-1.5 text-xs text-[#B42318]">
                          {fieldErrors.message}
                        </p>
                      )}
                    </div>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="rounded-xl border border-[#FECDCA] bg-[#FEF3F2] px-4 py-3 text-xs font-medium text-[#B42318]"
                      >
                        {errorMsg}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <p className="text-xs text-[#7D7496]">
                        Responds via {SITE_CONFIG.contact.email}
                      </p>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#6F48E5] px-7 py-2.5 text-sm font-medium text-white shadow-[0_12px_24px_-10px_rgba(111,72,229,0.52)] transition-colors hover:bg-[#5835C4] disabled:cursor-not-allowed disabled:opacity-70 whitespace-nowrap shrink-0"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Message</span>
                            <Send className="h-3.5 w-3.5" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
