import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';
import { ABOUT_CONTENT, EXPERIENCE_LIST, SITE_CONFIG } from '../data/portfolio';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const currentRole = EXPERIENCE_LIST[0];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-white py-20 sm:py-24 lg:py-28 border-t border-[#F0E9FE]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Editorial Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-medium text-[#6F48E5] tabular-nums">
              {ABOUT_CONTENT.sectionIndex}. {ABOUT_CONTENT.sectionLabel}
            </p>
            <h2
              id="about-heading"
              className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-medium leading-[1.14] tracking-[-0.015em] text-[#1A1625]"
            >
              {ABOUT_CONTENT.pullQuote}
            </h2>

            <p className="mt-5 text-xs font-medium text-[#6B6282]">
              {currentRole.role} · {currentRole.organization} · {SITE_CONFIG.contact.location}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/about"
                className="group inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#DFD3FB] bg-[#FAF8FF] px-5 py-2 text-xs font-medium text-[#5835C4] transition-colors hover:border-[#B396F9] hover:bg-[#F3EEFF] whitespace-nowrap"
              >
                <span>Full Experience &amp; Education</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <a
                href={SITE_CONFIG.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#E6DCFE] bg-white px-4 py-2 text-xs font-medium text-[#3E3752] transition-colors hover:border-[#B396F9] hover:text-[#1A1625] whitespace-nowrap"
              >
                <FileText className="h-3.5 w-3.5 text-[#6F48E5]" aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
            </div>
          </motion.div>

          {/* Right Editorial Prose + Focus Pillars */}
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-5 text-[15px] sm:text-base leading-[1.8] text-[#4F4866] max-w-2xl"
            >
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </motion.div>

            <div className="mt-10 divide-y divide-[#ECE3FD] border-y border-[#ECE3FD]">
              {ABOUT_CONTENT.principles.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.1 + idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6 items-baseline"
                >
                  <h3 className="sm:col-span-5 text-sm font-semibold text-[#1A1625]">
                    {item.title}
                  </h3>
                  <p className="sm:col-span-7 text-sm leading-relaxed text-[#5E5673]">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
