import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';
import {
  ABOUT_CONTENT,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  SITE_CONFIG,
} from '../data/portfolio';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { SkillsSection } from '../components/SkillsSection';
import { Footer } from '../components/Footer';

export function AboutPage() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = 'About — Rishanthi S';
  }, []);

  return (
    <div className="bg-white">
      {/* Editorial Monograph Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8FF] to-white pt-14 pb-16 sm:pt-20 sm:pb-24 border-b border-[#F0E9FE]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="animate-ambient-slow absolute -top-20 right-[8%] h-72 w-72 rounded-full bg-[#E6DCFE]/50 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-center">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <p className="text-sm font-medium text-[#6F48E5] tabular-nums">
                {ABOUT_CONTENT.sectionIndex}. About {SITE_CONFIG.fullName} · {SITE_CONFIG.contact.location}
              </p>
              <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-medium leading-[1.08] tracking-[-0.015em] text-[#1A1625]">
                {ABOUT_CONTENT.pullQuote}
              </h1>

              <div className="mt-6 space-y-4 text-[15px] sm:text-base leading-[1.8] text-[#4F4866] max-w-2xl">
                {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={SITE_CONFIG.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#6F48E5] px-6 py-2.5 text-sm font-medium text-white shadow-[0_12px_24px_-10px_rgba(111,72,229,0.5)] transition-colors hover:bg-[#5835C4] whitespace-nowrap shrink-0"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>View Resume PDF</span>
                </a>

                <Link
                  to="/project"
                  className="group inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#E3D8FC] bg-white px-6 py-2.5 text-sm font-medium text-[#3E3752] transition-colors hover:border-[#B396F9] hover:text-[#1A1625] whitespace-nowrap shrink-0"
                >
                  <span>Explore Projects</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </motion.div>

            {/* Editorial Framed Portrait */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <div className="w-full max-w-[330px] rounded-[28px] border border-[#DDD1FA] bg-white p-2.5 shadow-[0_28px_64px_-24px_rgba(111,72,229,0.22)]">
                <div className="aspect-[3/4] w-full overflow-hidden rounded-[18px] bg-gradient-to-b from-[#FAF8FF] via-[#F3EEFF] to-[#E9DFFE] ring-1 ring-inset ring-[#E6DCFE]">
                  <ImageWithFallback
                    src={SITE_CONFIG.heroImages.centerPortrait}
                    alt={SITE_CONFIG.heroImages.centerPortraitAlt}
                    fallbackTitle={SITE_CONFIG.fullName}
                    loading="eager"
                    className="h-full w-full object-contain object-bottom pt-3 px-2 drop-shadow-[0_14px_24px_rgba(88,53,196,0.16)]"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Work Experience, Internships & Course */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16 items-start">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#6F48E5]">Experience &amp; Training</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-medium leading-[1.15] text-[#1A1625]">
                Design, development, and hands-on internships.
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#ECE3FD] border-y border-[#ECE3FD]">
              {EXPERIENCE_LIST.map((exp) => (
                <div key={exp.id} className="py-6">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <p className="text-xs font-medium text-[#6F48E5]">{exp.type}</p>
                      <h3 className="mt-1 text-base font-semibold text-[#1A1625]">
                        {exp.role}{' '}
                        <span className="font-normal text-[#645B7A]">
                          · {exp.organization}
                        </span>
                      </h3>
                    </div>
                    <span className="text-xs font-medium text-[#7D7496] tabular-nums whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[#524B68]">
                    {exp.highlights.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Compact Skills Section */}
      <SkillsSection />

      {/* Education, Languages & Personal Interests */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#6F48E5]">Education &amp; Background</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-medium leading-[1.15] text-[#1A1625]">
                Academic foundation &amp; personal craft.
              </h2>

              <div className="mt-8 space-y-5 border-t border-[#ECE3FD] pt-6 text-sm">
                <div>
                  <p className="text-xs font-medium text-[#7D7496]">Languages</p>
                  <p className="mt-1 font-medium text-[#1A1625]">
                    {ABOUT_CONTENT.languages.map((l) => `${l.name} (${l.level})`).join(' · ')}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-[#7D7496]">Hobbies</p>
                  <p className="mt-1 leading-relaxed text-[#524B68]">
                    {ABOUT_CONTENT.hobbies}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#ECE3FD] border-y border-[#ECE3FD]">
              {EDUCATION_LIST.map((edu) => (
                <div
                  key={edu.period}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-3 text-xs font-medium text-[#6F48E5] tabular-nums">
                    {edu.period}
                  </span>
                  <div className="sm:col-span-6">
                    <h3 className="text-sm font-semibold text-[#1A1625]">
                      {edu.qualification}
                    </h3>
                    <p className="mt-0.5 text-sm text-[#5E5673]">{edu.institution}</p>
                  </div>
                  <span className="sm:col-span-3 sm:text-right text-sm font-medium text-[#3E3752] tabular-nums">
                    {edu.score}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
