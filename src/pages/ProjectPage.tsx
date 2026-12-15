import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectsSection } from '../components/ProjectsSection';
import { Footer } from '../components/Footer';

export function ProjectPage() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = 'Projects — Rishanthi';
  }, []);

  return (
    <div className="bg-white">
      {/* Subtle Lavender Editorial Page Lead */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8FF] to-white pt-14 pb-4 border-b border-[#F2EBFE]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="animate-ambient-reverse absolute -top-16 left-[12%] h-64 w-64 rounded-full bg-[#E6DCFE]/45 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-3 pb-8 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <p className="text-sm font-medium text-[#6F48E5]">Portfolio Archive</p>
              <h1 className="mt-2 font-display text-4xl sm:text-5xl font-medium leading-[1.1] tracking-[-0.015em] text-[#1A1625]">
                Projects &amp; Case Studies
              </h1>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-[#5E5673]">
              Hover or navigate through the interactive showcase below, or click any preview to launch the live site.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Innovative Interactive Gallery Showcase */}
      <ProjectsSection />

      {/* Quiet Collaboration Strip */}
      <section className="border-t border-[#EFE8FE] bg-[#FAF8FF]/70 py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#1A1625]">
              Want to collaborate on your next web product?
            </h2>
            <p className="mt-1.5 text-sm text-[#5E5673]">
              Let&apos;s discuss design systems, frontend architecture, or bespoke websites.
            </p>
          </div>

          <Link
            to="/contact"
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#6F48E5] px-6 py-2.5 text-sm font-medium text-white shadow-[0_12px_24px_-10px_rgba(111,72,229,0.5)] transition-colors hover:bg-[#5835C4] whitespace-nowrap shrink-0"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
