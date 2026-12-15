import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { Link } from 'react-router-dom';
import {
  Aperture,
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';
import { ImageWithFallback } from './ImageWithFallback';

export function HeroSpotlight() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [isPointerInside, setIsPointerInside] = useState(false);
  const [ambientRevealActive, setAmbientRevealActive] = useState(false);

  // Smooth spring-driven circular spotlight coordinates for hidden left/right photographs
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawRadius = useMotionValue(0);

  const spotX = useSpring(rawX, { stiffness: 210, damping: 28, mass: 0.45 });
  const spotY = useSpring(rawY, { stiffness: 210, damping: 28, mass: 0.45 });
  const spotRadius = useSpring(rawRadius, { stiffness: 165, damping: 24, mass: 0.5 });

  const revealMaskImage = useMotionTemplate`radial-gradient(circle ${spotRadius}px at ${spotX}px ${spotY}px, rgba(0, 0, 0, 0.92) 0%, rgba(0, 0, 0, 0.78) 46%, rgba(0, 0, 0, 0.28) 74%, rgba(0, 0, 0, 0) 100%)`;
  const spotlightGlow = useMotionTemplate`radial-gradient(circle ${spotRadius}px at ${spotX}px ${spotY}px, rgba(255, 255, 255, 0.25) 0%, rgba(167, 139, 250, 0.14) 54%, transparent 80%)`;

  useEffect(() => {
    if (!ambientRevealActive) {
      if (!isPointerInside) {
        rawRadius.set(0);
      }
      return;
    }

    const container = heroRef.current;
    if (!container) return;

    const getRadius = () => (window.innerWidth < 768 ? 165 : 260);

    if (prefersReducedMotion) {
      const rect = container.getBoundingClientRect();
      rawX.set(rect.width * 0.2);
      rawY.set(rect.height * 0.45);
      rawRadius.set(getRadius());
      return;
    }

    let frameId = 0;
    const startTime = performance.now();

    const animateSweep = (now: number) => {
      const rect = container.getBoundingClientRect();
      const elapsed = (now - startTime) / 1000;
      const xRatio = 0.5 + Math.sin(elapsed * 0.65) * 0.36;
      const yRatio = 0.4 + Math.sin(elapsed * 1.3) * 0.14;

      rawX.set(rect.width * xRatio);
      rawY.set(rect.height * yRatio);
      rawRadius.set(getRadius());

      frameId = requestAnimationFrame(animateSweep);
    };

    frameId = requestAnimationFrame(animateSweep);
    return () => cancelAnimationFrame(frameId);
  }, [ambientRevealActive, isPointerInside, prefersReducedMotion, rawRadius, rawX, rawY]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (ambientRevealActive) {
      setAmbientRevealActive(false);
    }
    if (!isPointerInside) {
      setIsPointerInside(true);
    }
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set(e.clientX - rect.left);
    rawY.set(e.clientY - rect.top);
    rawRadius.set(window.innerWidth >= 1024 ? 285 : 225);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('a, button')) return;
    if (e.pointerType === 'mouse') return;

    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    if (ambientRevealActive) setAmbientRevealActive(false);
    setIsPointerInside(true);
    rawX.set(e.clientX - rect.left);
    rawY.set(e.clientY - rect.top);
    rawRadius.set(175);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    setIsPointerInside(false);
    if (!ambientRevealActive) {
      rawRadius.set(0);
    }
  };

  const toggleAmbientReveal = () => {
    setAmbientRevealActive((prev) => {
      const next = !prev;
      if (!next) {
        setIsPointerInside(false);
        rawRadius.set(0);
      }
      return next;
    });
  };

  const scrollToAbout = () => {
    const aboutEl = document.getElementById('about');
    if (aboutEl) {
      aboutEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerLeave={handlePointerLeave}
      aria-label="Hero showcase"
      className="relative isolate flex min-h-[calc(100svh-4rem)] w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#FAF8FF] via-[#F5F0FF] to-white"
    >
      {/* Atmospheric Lavender Studio Halo behind Center Portrait */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-[44%] h-[340px] w-[340px] sm:h-[460px] sm:w-[460px] lg:h-[540px] lg:w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(142,105,242,0.24)_0%,rgba(196,181,253,0.18)_42%,rgba(255,255,255,0)_72%)] blur-2xl" />
        <div className="animate-ambient-slow absolute -top-24 left-[6%] h-72 w-72 rounded-full bg-[#E3D7FD]/45 blur-3xl" />
        <div className="animate-ambient-reverse absolute bottom-6 right-[6%] h-72 w-72 rounded-full bg-[#ECE3FD]/55 blur-3xl" />
      </div>

      {/*
        HIDDEN LEFT & RIGHT PHOTOGRAPHS (Spotlight-Revealed Behind Soft Lavender Veil)
        Positioned higher and generously scaled so the portraits frame both wings behind foreground copy.
      */}
      <motion.div
        aria-hidden="true"
        style={{
          maskImage: revealMaskImage,
          WebkitMaskImage: revealMaskImage,
        }}
        className="pointer-events-none absolute inset-0 z-[4] mx-auto max-w-[1440px]"
      >
        {/* Left hidden cutout photograph */}
        <div className="absolute -left-6 sm:-left-2 lg:left-2 -top-6 sm:-top-8 lg:-top-10 bottom-4 sm:bottom-6 w-[58%] sm:w-[46%] lg:w-[39%] opacity-50 lg:opacity-60">
          <ImageWithFallback
            src={SITE_CONFIG.heroImages.leftRevealPhoto}
            alt={SITE_CONFIG.heroImages.leftRevealAlt}
            loading="eager"
            className="h-full w-full object-contain object-top scale-[1.12] sm:scale-[1.16] lg:scale-[1.2] origin-top"
          />
        </div>

        {/* Right hidden cutout photograph */}
        <div className="absolute -right-6 sm:-right-2 lg:right-2 -top-6 sm:-top-8 lg:-top-10 bottom-4 sm:bottom-6 w-[58%] sm:w-[46%] lg:w-[39%] opacity-50 lg:opacity-60">
          <ImageWithFallback
            src={SITE_CONFIG.heroImages.rightRevealPhoto}
            alt={SITE_CONFIG.heroImages.rightRevealAlt}
            loading="eager"
            className="h-full w-full object-contain object-top scale-[1.12] sm:scale-[1.16] lg:scale-[1.2] origin-top"
          />
        </div>
      </motion.div>

      {/* Optical spotlight beam sheen */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightGlow }}
        className="pointer-events-none absolute inset-0 z-[5]"
      />

      {/* Giant low-opacity lavender RISHANTHI typography layered strictly behind the center cutout */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[46%] lg:top-[44%] z-[6] flex -translate-y-1/2 items-center justify-center overflow-hidden select-none"
      >
        <motion.span
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[clamp(4.4rem,16vw,13.5rem)] font-semibold leading-none tracking-[0.08em] text-[#7D5CE6]/[0.11] whitespace-nowrap"
        >
          {SITE_CONFIG.heroWatermark}
        </motion.span>
      </div>

      {/* ===================================================================
          MAIN 3-COLUMN EDITORIAL STAGE (Left Intro | Center Frameless Cutout | Right About Me)
          =================================================================== */}
      <div className="relative z-20 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-6 pt-10 lg:pt-14 lg:px-8">
        <div className="grid flex-1 grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* LEFT COLUMN: Welcome Headline, Subcopy & Primary Buttons */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 lg:col-span-4 lg:pb-14 text-center lg:text-left"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#6F48E5]">
              {SITE_CONFIG.heroKicker}
            </p>

            <h1 className="mt-3.5 font-display text-[2.65rem] sm:text-5xl lg:text-[3.35rem] font-medium leading-[1.06] tracking-[-0.015em] text-[#1A1625]">
              {SITE_CONFIG.heroHeadline}
            </h1>

            <p className="mx-auto mt-4 max-w-sm text-[14.5px] sm:text-[15px] leading-relaxed text-[#524B68] lg:mx-0">
              A developer passionate about creating beautiful, responsive and meaningful digital experiences.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Link
                to="/project"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#6F48E5] px-5 py-2.5 text-sm font-medium text-white shadow-[0_14px_28px_-10px_rgba(111,72,229,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#5835C4] whitespace-nowrap shrink-0"
              >
                <span>Explore My Work</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>

              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#DFD3FB] bg-white/90 px-5 py-2.5 text-sm font-medium text-[#3E3752] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B396F9] hover:text-[#1A1625] whitespace-nowrap shrink-0"
              >
                Let&apos;s Talk
              </Link>
            </div>
          </motion.div>

          {/* CENTER COLUMN: Frameless Full-Height Cutout Portrait Anchored Cleanly to Bottom */}
          <div className="order-3 lg:order-2 lg:col-span-4 flex items-end justify-center self-end">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[390px] items-end justify-center"
            >
              {/* Soft radiant lavender rim glow directly behind Rishanthi's silhouette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-10 left-1/2 h-[250px] w-[250px] sm:h-[310px] sm:w-[310px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.38)_0%,rgba(221,209,250,0.22)_48%,transparent_74%)] blur-xl"
              />

              <ImageWithFallback
                src={SITE_CONFIG.heroImages.centerPortrait}
                alt={SITE_CONFIG.heroImages.centerPortraitAlt}
                fallbackTitle={SITE_CONFIG.fullName}
                loading="eager"
                className="relative z-10 h-[355px] sm:h-[430px] lg:h-[510px] xl:h-[550px] w-auto object-contain object-bottom drop-shadow-[0_24px_38px_rgba(88,53,196,0.18)]"
              />

              {/* Subtle bottom mist blend so the cutout melts softly into the white page below */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-14 bg-gradient-to-t from-white via-white/40 to-transparent"
              />
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Editorial "About me" Block + Download CV (Matches Reference Layout) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 lg:order-3 lg:col-span-4 lg:pb-14 lg:pl-6 text-center lg:text-left"
          >
            <h2 className="font-display text-3xl sm:text-[2.15rem] font-medium tracking-tight text-[#1A1625]">
              About me
            </h2>

            <p className="mx-auto mt-3 max-w-sm text-[14.5px] sm:text-[15px] leading-relaxed text-[#524B68] lg:mx-0">
              B.Tech IT graduate &amp; UI/UX Designer at Durozen Technologies, skilled in Next.js, Tailwind CSS, Figma, and AI-assisted development.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <a
                href={SITE_CONFIG.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#DDD1FA] bg-white px-5 py-2.5 text-sm font-medium text-[#1A1625] shadow-[0_12px_28px_-14px_rgba(111,72,229,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B396F9] hover:text-[#6F48E5] whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4 text-[#6F48E5]" aria-hidden="true" />
                <span>Download CV</span>
              </a>

              <button
                type="button"
                onClick={toggleAmbientReveal}
                aria-pressed={ambientRevealActive}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  ambientRevealActive
                    ? 'border-[#B396F9] bg-[#F3EEFF] text-[#5835C4]'
                    : 'border-[#EAE0FE] bg-white/75 text-[#645B7A] hover:border-[#C9B5FA] hover:text-[#1A1625]'
                }`}
              >
                <Aperture className="h-3.5 w-3.5 text-[#6F48E5]" aria-hidden="true" />
                <span>{ambientRevealActive ? 'Hide Glow' : 'Reveal Photos'}</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* ===================================================================
            BOTTOM BAR: Quiet Location Credit | Minimal Scroll Indicator | Social Icons
            =================================================================== */}
        <div className="relative z-30 flex items-center justify-between gap-4 border-t border-[#EFE8FE]/80 py-4">
          <p className="text-xs font-medium text-[#6B6282] whitespace-nowrap">
            {SITE_CONFIG.fullName} · {SITE_CONFIG.contact.location}
          </p>

          {/* Minimal Scroll Cue (Center) */}
          <button
            type="button"
            onClick={scrollToAbout}
            aria-label="Scroll to About section"
            className="hidden sm:inline-flex h-10 w-6 items-start justify-center rounded-full border border-[#D4C3FB] bg-white/90 p-1.5 text-[#6F48E5] shadow-sm transition-colors hover:border-[#6F48E5]"
          >
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 10, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="h-2 w-1.5 rounded-full bg-[#6F48E5]"
            />
          </button>

          {/* Clean Social Icons (Right) */}
          <div className="flex items-center gap-2.5">
            <a
              href={SITE_CONFIG.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6DCFE] bg-white text-[#4F4866] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6F48E5] hover:text-[#6F48E5]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={SITE_CONFIG.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6DCFE] bg-white text-[#4F4866] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6F48E5] hover:text-[#6F48E5]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              aria-label="Send email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6DCFE] bg-white text-[#4F4866] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6F48E5] hover:text-[#6F48E5]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={scrollToAbout}
              aria-label="Scroll down"
              className="inline-flex sm:hidden h-9 w-9 items-center justify-center rounded-full border border-[#E6DCFE] bg-white text-[#6F48E5]"
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
