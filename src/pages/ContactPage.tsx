import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';
import { Footer } from '../components/Footer';

export function ContactPage() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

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

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please fill in your name, email address, and message.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const mailtoDraftHref = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Hi Rishanthi,\n\n${message}\n\nBest regards,\n${name}\n${email}`
  )}`;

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
                  <div className="py-8 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F3EEFF] text-[#6F48E5]">
                      <Check className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h2 className="mt-5 font-display text-3xl font-medium text-[#1A1625]">
                      Message ready to send.
                    </h2>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#564F6B]">
                      Thank you, {name}. Click below to open this pre-filled note in your email client, or copy Rishanthi&apos;s address directly.
                    </p>
                    <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={mailtoDraftHref}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#6F48E5] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#5835C4] whitespace-nowrap"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setEmail('');
                          setMessage('');
                        }}
                        className="inline-flex min-h-[44px] items-center rounded-full border border-[#E3D8FC] bg-white px-5 py-2.5 text-sm font-medium text-[#3E3752] transition-colors hover:border-[#B396F9] hover:text-[#1A1625] whitespace-nowrap"
                      >
                        Write Another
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
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Alex Morgan"
                          required
                          className="w-full rounded-xl border border-[#E5DBFC] bg-[#FAF8FF]/60 px-4 py-3 text-sm text-[#1A1625] placeholder:text-[#9A90B3] transition-colors focus:border-[#6F48E5] focus:bg-white focus:outline-none"
                        />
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
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex@studio.com"
                          required
                          className="w-full rounded-xl border border-[#E5DBFC] bg-[#FAF8FF]/60 px-4 py-3 text-sm text-[#1A1625] placeholder:text-[#9A90B3] transition-colors focus:border-[#6F48E5] focus:bg-white focus:outline-none"
                        />
                      </div>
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
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about what you are building..."
                        required
                        className="w-full resize-none rounded-xl border border-[#E5DBFC] bg-[#FAF8FF]/60 px-4 py-3 text-sm text-[#1A1625] placeholder:text-[#9A90B3] transition-colors focus:border-[#6F48E5] focus:bg-white focus:outline-none"
                      />
                    </div>

                    {errorMsg && (
                      <p role="alert" className="text-xs font-medium text-[#B42318]">
                        {errorMsg}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <p className="text-xs text-[#7D7496]">
                        Responds via {SITE_CONFIG.contact.email}
                      </p>
                      <button
                        type="submit"
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#6F48E5] px-7 py-2.5 text-sm font-medium text-white shadow-[0_12px_24px_-10px_rgba(111,72,229,0.52)] transition-colors hover:bg-[#5835C4] whitespace-nowrap shrink-0"
                      >
                        <span>Prepare Message</span>
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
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
