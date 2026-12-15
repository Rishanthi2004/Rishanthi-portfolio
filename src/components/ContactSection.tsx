import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/portfolio';

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-[#EAE0FE] bg-gradient-to-b from-[#FAF8FF] via-[#F6F1FE] to-[#F1EAFE]"
    >
      {/* Subtle floating ambient lavender atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-ambient-slow absolute left-[12%] top-10 h-72 w-72 rounded-full bg-[#DFD2FD]/50 blur-3xl" />
      </div>

      {/* Contact Focal Block */}
      <div className="relative mx-auto max-w-4xl px-6 pb-20 pt-24 text-center sm:pt-28 lg:px-8 lg:pt-32">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-sm font-medium text-[#6F48E5] tabular-nums">
            04. Contact
          </p>

          <h2
            id="contact-heading"
            className="mt-4 font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-medium leading-[1.08] tracking-[-0.015em] text-[#1A1625]"
          >
            {SITE_CONFIG.contact.headline}
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-[15px] sm:text-base leading-relaxed text-[#564F6B]">
            {SITE_CONFIG.contact.subcopy}
          </p>

          {/* Primary Email Action + Convenient Copy Action */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
            <motion.a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#6F48E5] px-7 py-3 text-sm font-medium text-white shadow-[0_14px_30px_-10px_rgba(111,72,229,0.52)] transition-colors duration-200 hover:bg-[#5835C4] whitespace-nowrap shrink-0"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email Me</span>
            </motion.a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#DDD1FA] bg-white/90 px-5 py-3 text-sm font-medium text-[#3E3752] transition-colors duration-200 hover:border-[#B396F9] hover:text-[#1A1625] whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#6F48E5]" aria-hidden="true" />
                  <span>Copied Email</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#6F48E5]" aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.email}</span>
                </>
              )}
            </button>
          </div>

          {/* Direct Links: Phone, GitHub, LinkedIn, Resume */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#4F4866] transition-colors hover:text-[#6F48E5] whitespace-nowrap tabular-nums"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{SITE_CONFIG.contact.phone}</span>
            </a>

            <span aria-hidden="true" className="hidden sm:inline text-[#CFC0FA]">
              ·
            </span>

            <a
              href={SITE_CONFIG.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#4F4866] transition-colors hover:text-[#6F48E5] whitespace-nowrap"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <span aria-hidden="true" className="hidden sm:inline text-[#CFC0FA]">
              ·
            </span>

            <a
              href={SITE_CONFIG.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#4F4866] transition-colors hover:text-[#6F48E5] whitespace-nowrap"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <span aria-hidden="true" className="hidden sm:inline text-[#CFC0FA]">
              ·
            </span>

            <a
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#4F4866] transition-colors hover:text-[#6F48E5] whitespace-nowrap"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Resume</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Simple Editorial Footer Bar */}
      <div className="relative border-t border-[#E4D9FC]/90">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-7 text-xs text-[#6B6282] sm:flex-row lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <span className="font-medium text-[#3E3752]">
              © {currentYear} {SITE_CONFIG.fullName}
            </span>
            <span aria-hidden="true" className="text-[#C7B7F7]">
              ·
            </span>
            <span>{SITE_CONFIG.contact.location}</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-5">
              {NAV_LINKS.slice(0, 4).map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="transition-colors hover:text-[#6F48E5] whitespace-nowrap"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll back to top"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#4F4866] transition-colors hover:text-[#6F48E5] whitespace-nowrap"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
