import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  AudioWaveform,
  BookOpenCheck,
  Car,
  Compass,
  Gem,
  Github,
  Globe,
  Home,
  Layers,
  LayoutGrid,
  Package,
  Store,
  UtensilsCrossed,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { ImageWithFallback } from './ImageWithFallback';

type ViewMode = 'stage' | 'grid';
type CategoryFilter = 'All' | 'Website' | 'AI & ML';

const MOTIF_CONFIG: Record<
  NonNullable<ProjectItem['coverMotif']>,
  {
    icon: LucideIcon;
    gradient: string;
    pillars: [string, string, string];
  }
> = {
  plywoods: {
    icon: Store,
    gradient: 'from-[#FAF7FF] via-[#F1EAFF] to-[#E5DAFD]',
    pillars: ['Interior Plywood', 'Laminates', 'Showroom Web'],
  },
  motors: {
    icon: Car,
    gradient: 'from-[#F8F6FF] via-[#EFE9FE] to-[#E2D6FD]',
    pillars: ['UK Dealership', 'Vehicle Catalog', 'Booking UI'],
  },
  traders: {
    icon: Package,
    gradient: 'from-[#FAF8FF] via-[#F2ECFE] to-[#E6DCFE]',
    pillars: ['B2B Supply', 'Product Lines', 'Direct Inquiry'],
  },
  household: {
    icon: Home,
    gradient: 'from-[#FBF9FF] via-[#F4EEFF] to-[#E9DFFE]',
    pillars: ['Home Store', 'Clean Catalog', 'Mobile Shop'],
  },
  jewel: {
    icon: Gem,
    gradient: 'from-[#FCF9FF] via-[#F5EEFF] to-[#EBDFFE]',
    pillars: ['Fine Jewellery', 'Editorial Look', 'Boutique UI'],
  },
  pizza: {
    icon: UtensilsCrossed,
    gradient: 'from-[#FAF7FF] via-[#F3ECFF] to-[#E7DCFD]',
    pillars: ['Menu Flow', 'Live Cart', 'Fast Order'],
  },
  travels: {
    icon: Compass,
    gradient: 'from-[#F8F6FF] via-[#EFE9FE] to-[#E3D7FD]',
    pillars: ['Destinations', 'Tour Packages', 'Trip Inquiry'],
  },
  'gen-ai-mcq': {
    icon: BookOpenCheck,
    gradient: 'from-[#F7F3FF] via-[#EFE7FE] to-[#E1D3FD]',
    pillars: ['RAG Retrieval', 'Adaptive Gen AI', 'Context MCQs'],
  },
  'sign-language': {
    icon: AudioWaveform,
    gradient: 'from-[#F7F3FF] via-[#EFE7FE] to-[#E1D3FD]',
    pillars: ['Text & Audio', 'ML Features', 'Classification'],
  },
};

const DESKTOP_VIEWPORT_WIDTH = 1280;
const DESKTOP_VIEWPORT_HEIGHT = 820;

/**
 * Renders the actual live website front page scaled smoothly to fit the card/stage frame,
 * with a clean lavender monograph fallback underneath while loading or if offline.
 */
function LiveWebsiteFrontPage({
  project,
  compact = false,
}: {
  project: ProjectItem;
  compact?: boolean;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.32);
  const [loaded, setLoaded] = useState(false);
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setTimedOut(false);
    const timer = window.setTimeout(() => {
      setTimedOut(true);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [project.liveUrl]);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / DESKTOP_VIEWPORT_WIDTH);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const motif = (project.coverMotif && MOTIF_CONFIG[project.coverMotif]) || MOTIF_CONFIG.plywoods;
  const Icon = motif.icon;

  return (
    <div
      ref={wrapperRef}
      className="relative h-full w-full overflow-hidden bg-white transition-transform duration-700 ease-out group-hover:scale-[1.03]"
    >
      {/* Clean fallback surface visible smoothly while the live front page loads */}
      <div
        className={`absolute inset-0 flex flex-col justify-between bg-gradient-to-br ${motif.gradient} p-5 transition-opacity duration-500 ${
          loaded ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D8C8FC] bg-white/90 text-[#6F48E5] shadow-sm">
            <Icon className="h-4 w-4" aria-hidden="true" />
          </div>
          {project.domainLabel && (
            <span className="inline-flex max-w-[68%] items-center gap-1.5 rounded-full border border-[#DFD3FB] bg-white/85 px-2.5 py-1 text-[11px] font-medium text-[#564F6B]">
              <Globe className="h-3 w-3 shrink-0 text-[#6F48E5]" aria-hidden="true" />
              <span className="truncate">{project.domainLabel}</span>
            </span>
          )}
        </div>

        <div className="my-auto py-2">
          <p className="text-xs font-medium text-[#645B7A]">{project.subtitle}</p>
          <p
            className={`mt-1 font-display font-medium leading-tight text-[#1A1625] ${
              compact ? 'text-xl' : 'text-2xl sm:text-3xl'
            }`}
          >
            {project.title}
          </p>
        </div>

        <p className="text-[11px] text-[#7D7496]">
          {timedOut ? 'Interactive site card · Click to open live site' : 'Loading live front page preview…'}
        </p>
      </div>

      {/* Scaled Live Website Front Page Preview */}
      {!timedOut && (
        <iframe
          src={project.liveUrl}
          title={`${project.title} live website front page preview`}
          loading={compact ? 'lazy' : 'eager'}
          scrolling="no"
          tabIndex={-1}
          aria-hidden="true"
          sandbox="allow-scripts allow-same-origin"
          onLoad={() => setLoaded(true)}
          onError={() => setTimedOut(true)}
          style={{
            width: `${DESKTOP_VIEWPORT_WIDTH}px`,
            height: `${DESKTOP_VIEWPORT_HEIGHT}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
          className={`pointer-events-none absolute left-0 top-0 border-0 bg-white transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}

function ProjectVisual({ project, compact = false }: { project: ProjectItem; compact?: boolean }) {
  // 1. Projects with dedicated editorial photographs
  if (project.image) {
    return (
      <ImageWithFallback
        src={project.image}
        alt={project.imageAlt}
        fallbackTitle={project.title}
        loading="eager"
        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.045]"
      />
    );
  }

  // 2. Live website projects without a static photo → render the actual live website front page
  if (project.category === 'Website') {
    return <LiveWebsiteFrontPage project={project} compact={compact} />;
  }

  // 3. AI & ML projects → custom architectural lavender schematic cover
  const motif = (project.coverMotif && MOTIF_CONFIG[project.coverMotif]) || MOTIF_CONFIG['gen-ai-mcq'];
  const Icon = motif.icon;

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br ${motif.gradient} p-5 sm:p-7 transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full border border-[#C7B3FA]/55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -top-4 h-36 w-36 rounded-full border border-[#B79BF8]/45 bg-white/35"
      />

      <div className="relative flex items-center justify-between gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D8C8FC] bg-white/92 text-[#6F48E5] shadow-sm">
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
        </div>

        {project.domainLabel && (
          <div className="inline-flex max-w-[70%] items-center gap-1.5 rounded-full border border-[#DFD3FB] bg-white/85 px-3 py-1 text-[11px] font-medium text-[#564F6B] backdrop-blur-sm">
            <Globe className="h-3 w-3 shrink-0 text-[#6F48E5]" aria-hidden="true" />
            <span className="truncate">{project.domainLabel}</span>
          </div>
        )}
      </div>

      <div className="relative my-auto py-3">
        <p className="text-xs font-medium text-[#645B7A]">{project.subtitle}</p>
        <p
          className={`mt-1.5 font-display font-medium leading-tight text-[#1A1625] ${
            compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl lg:text-4xl'
          }`}
        >
          {project.title}
        </p>

        {!compact && (
          <div className="mt-4 grid max-w-md grid-cols-3 gap-2.5">
            {motif.pillars.map((pillar, idx) => (
              <div
                key={pillar}
                className="rounded-xl border border-white/85 bg-white/75 px-3 py-2 backdrop-blur-sm"
              >
                <p className="text-[10px] font-medium text-[#857C9B] tabular-nums">
                  0{idx + 1}
                </p>
                <p className="mt-0.5 truncate text-xs font-semibold text-[#1A1625]">
                  {pillar}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="relative flex items-center justify-between gap-4 pr-20 text-xs text-[#5E5673]">
        <span className="truncate">{project.technologies.slice(0, 3).join(' · ')}</span>
      </div>
    </div>
  );
}

function InteractivePreviewStage({
  project,
  activeIndex,
  total,
  onPrev,
  onNext,
}: {
  project: ProjectItem;
  activeIndex: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLAnchorElement>(null);
  const [hovered, setHovered] = useState(false);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const lensX = useMotionValue(0);
  const lensY = useMotionValue(0);

  const smoothTiltX = useSpring(tiltX, { stiffness: 180, damping: 24 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 180, damping: 24 });
  const smoothLensX = useSpring(lensX, { stiffness: 260, damping: 28, mass: 0.4 });
  const smoothLensY = useSpring(lensY, { stiffness: 260, damping: 28, mass: 0.4 });

  const sheenBackground = useMotionTemplate`radial-gradient(240px circle at ${smoothLensX}px ${smoothLensY}px, rgba(255, 255, 255, 0.28), rgba(167, 139, 250, 0.1) 45%, transparent 72%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;

    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    lensX.set(relX);
    lensY.set(relY);

    const normX = (relX / rect.width - 0.5) * 2;
    const normY = (relY / rect.height - 0.5) * 2;
    tiltY.set(normX * 4);
    tiltX.set(-normY * 4);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (rect) {
      lensX.set(e.clientX - rect.left);
      lensY.set(e.clientY - rect.top);
    }
    setHovered(true);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    tiltX.set(0);
    tiltY.set(0);
  };

  const progressPercent = ((activeIndex + 1) / total) * 100;
  const showPhotoOverlay = Boolean(project.image) || project.category === 'Website';

  return (
    <div className="flex flex-col gap-5">
      {/* Clicking or touching anywhere on the preview opens the live site in a new tab */}
      <div className="[perspective:1100px]">
        <motion.a
          ref={stageRef}
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title} live website in a new tab`}
          onPointerMove={handlePointerMove}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          style={
            prefersReducedMotion
              ? undefined
              : {
                  rotateX: smoothTiltX,
                  rotateY: smoothTiltY,
                  transformStyle: 'preserve-3d',
                }
          }
          className="group relative block rounded-[28px] border border-[#E3D8FC] bg-gradient-to-br from-white via-[#FAF8FF] to-[#F3EEFF] p-3 shadow-[0_32px_72px_-32px_rgba(111,72,229,0.24)] transition-colors duration-300 hover:border-[#C3AEFA]"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[16px] bg-[#F3EEFF]">
            <AnimatePresence mode="wait">
              <motion.div
                key={project.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 1.03 }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 1, scale: 1 }
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.98 }
                }
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full"
              >
                <ProjectVisual project={project} />
              </motion.div>
            </AnimatePresence>

            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                style={{ background: sheenBackground }}
                animate={{ opacity: hovered ? 1 : 0 }}
                transition={{ duration: 0.2 }}
                className="pointer-events-none absolute inset-0"
              />
            )}

            {showPhotoOverlay && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1A1625]/70 via-[#1A1625]/25 to-transparent" />
            )}

            <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
              {showPhotoOverlay ? (
                <div className="min-w-0">
                  <p className="text-[11px] font-medium tracking-[0.12em] text-white/90 tabular-nums">
                    {project.index} · {project.domainLabel || project.year}
                  </p>
                  <p className="truncate font-display text-xl sm:text-2xl font-medium text-white">
                    {project.title}
                  </p>
                </div>
              ) : (
                <div />
              )}

              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-medium text-[#1A1625] shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5 whitespace-nowrap shrink-0">
                <span>Tap to Open Live</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#6F48E5]" aria-hidden="true" />
              </span>
            </div>

            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                style={{ x: smoothLensX, y: smoothLensY }}
                animate={{
                  opacity: hovered ? 1 : 0,
                  scale: hovered ? 1 : 0.7,
                }}
                transition={{ duration: 0.18 }}
                className="pointer-events-none absolute -left-10 -top-10 hidden lg:flex h-20 w-20 items-center justify-center rounded-full border border-white/60 bg-[#6F48E5]/85 text-white backdrop-blur-md shadow-[0_12px_28px_-6px_rgba(111,72,229,0.55)]"
              >
                <span className="flex items-center gap-0.5 text-[11px] font-semibold tracking-wide">
                  Open
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </motion.div>
            )}
          </div>
        </motion.a>
      </div>

      {/* Stage Pagination + Progress Bar */}
      <div className="flex items-center justify-between gap-5 px-1">
        <div className="flex items-center gap-3 text-xs font-medium text-[#5E5673] tabular-nums">
          <span className="text-[#6F48E5] font-semibold">
            {String(activeIndex + 1).padStart(2, '0')}
          </span>
          <span aria-hidden="true" className="text-[#CFC0FA]">
            /
          </span>
          <span>{String(total).padStart(2, '0')}</span>
        </div>

        <div
          aria-hidden="true"
          className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-[#EFE8FE]"
        >
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full bg-[#6F48E5]"
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous project"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6DCFE] bg-white text-[#3E3752] transition-colors hover:border-[#B396F9] hover:bg-[#FAF8FF] hover:text-[#6F48E5]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next project"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6DCFE] bg-white text-[#3E3752] transition-colors hover:border-[#B396F9] hover:bg-[#FAF8FF] hover:text-[#6F48E5]"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('Website');
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>('stage');

  const filteredProjects =
    categoryFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === categoryFilter);

  useEffect(() => {
    setActiveIndex(0);
  }, [categoryFilter]);

  const safeIndex = Math.min(activeIndex, Math.max(filteredProjects.length - 1, 0));
  const activeProject = filteredProjects[safeIndex] || PROJECTS[0];

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  }, [filteredProjects.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % filteredProjects.length);
  }, [filteredProjects.length]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (viewMode !== 'stage') return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  const websiteCount = PROJECTS.filter((p) => p.category === 'Website').length;
  const aiCount = PROJECTS.filter((p) => p.category === 'AI & ML').length;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Header + Category Filter + Layout Switcher */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="text-sm font-medium text-[#6F48E5] tabular-nums">
              03. Selected Projects
            </p>
            <h2
              id="projects-heading"
              className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] tracking-[-0.015em] text-[#1A1625]"
            >
              Completed live websites &amp; AI builds.
            </h2>
          </motion.div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex items-center gap-1 rounded-xl border border-[#E7DDFC] bg-[#FAF8FF] p-1"
            >
              {(
                [
                  { key: 'Website', label: `Websites (${websiteCount})` },
                  { key: 'AI & ML', label: `AI & ML (${aiCount})` },
                  { key: 'All', label: `All (${PROJECTS.length})` },
                ] as const
              ).map((tab) => {
                const selected = categoryFilter === tab.key;
                const tabId = `projects-tab-${tab.key.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
                return (
                  <button
                    key={tab.key}
                    id={tabId}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="projects-showcase-tabpanel"
                    onClick={() => setCategoryFilter(tab.key)}
                    className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 tabular-nums ${
                      selected
                        ? 'bg-[#6F48E5] text-white shadow-[0_6px_16px_-6px_rgba(111,72,229,0.55)]'
                        : 'text-[#564F6B] hover:bg-white hover:text-[#1A1625]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Layout Switcher (Stage default, Grid optional) */}
            <div
              role="group"
              aria-label="Project showcase layout"
              className="inline-flex items-center gap-1 rounded-xl border border-[#E7DDFC] bg-[#FAF8FF] p-1"
            >
              <button
                type="button"
                aria-pressed={viewMode === 'stage'}
                onClick={() => setViewMode('stage')}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 ${
                  viewMode === 'stage'
                    ? 'bg-white text-[#6F48E5] shadow-sm'
                    : 'text-[#564F6B] hover:text-[#1A1625]'
                }`}
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Stage</span>
              </button>

              <button
                type="button"
                aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 ${
                  viewMode === 'grid'
                    ? 'bg-white text-[#6F48E5] shadow-sm'
                    : 'text-[#564F6B] hover:text-[#1A1625]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Grid</span>
              </button>
            </div>
          </div>
        </div>

        <div
          id="projects-showcase-tabpanel"
          role="tabpanel"
          aria-labelledby={`projects-tab-${categoryFilter.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
        >
        {/* Mode 1: Interactive 3D Stage + Scrollable Editorial Index */}
        {viewMode === 'stage' ? (
          <div
            onKeyDown={handleKeyDown}
            className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10 items-start"
          >
            <div className="lg:col-span-7 lg:sticky lg:top-24">
              <InteractivePreviewStage
                project={activeProject}
                activeIndex={safeIndex}
                total={filteredProjects.length}
                onPrev={handlePrev}
                onNext={handleNext}
              />
            </div>

            <div className="lg:col-span-5 lg:max-h-[540px] lg:overflow-y-auto lg:pr-1 divide-y divide-[#ECE3FD] border-y border-[#ECE3FD]">
              {filteredProjects.map((project, idx) => {
                const isActive = idx === safeIndex;

                return (
                  <div
                    key={project.id}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`relative transition-colors duration-200 ${
                      isActive ? 'bg-[#FAF8FF]/90' : 'hover:bg-[#FAF8FF]/45'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 px-4 py-4">
                      <button
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-expanded={isActive}
                        className="min-w-0 flex-1 text-left"
                      >
                        <div className="flex items-center gap-2 text-xs font-medium tabular-nums">
                          <span
                            className={
                              isActive ? 'text-[#6F48E5] font-semibold' : 'text-[#8E84A6]'
                            }
                          >
                            {project.index}
                          </span>
                          <span aria-hidden="true" className="text-[#CFC0FA]">
                            ·
                          </span>
                          <span className="truncate text-[#645B7A]">
                            {project.subtitle}
                          </span>
                        </div>

                        <h3
                          className={`mt-1 font-display text-[1.35rem] sm:text-[1.5rem] font-medium leading-tight tracking-tight transition-colors ${
                            isActive ? 'text-[#1A1625]' : 'text-[#4F4866]'
                          }`}
                        >
                          {project.title}
                        </h3>
                      </button>

                      {/* Direct one-tap launch link right on the row */}
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} live website in a new tab`}
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                          isActive
                            ? 'border-[#6F48E5] bg-[#6F48E5] text-white'
                            : 'border-[#E6DCFE] bg-white text-[#7C5CE6] hover:border-[#6F48E5] hover:bg-[#6F48E5] hover:text-white'
                        }`}
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          key={`${project.id}-details`}
                          initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-5 pt-0">
                            <p className="text-sm leading-[1.7] text-[#524B68]">
                              {project.description}
                            </p>

                            <p className="mt-3.5 pt-3 border-t border-[#EAE0FE] text-xs font-medium text-[#645B7A] leading-relaxed">
                              {project.technologies.join(' · ')}
                            </p>

                            <div className="mt-4 flex flex-wrap items-center gap-3">
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#6F48E5] px-5 py-2 text-xs font-medium text-white shadow-[0_10px_22px_-10px_rgba(111,72,229,0.55)] transition-colors hover:bg-[#5835C4] whitespace-nowrap shrink-0"
                              >
                                <span>Visit Live Site</span>
                                <ArrowUpRight
                                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                  aria-hidden="true"
                                />
                              </a>

                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#DFD3FB] bg-white px-4 py-2 text-xs font-medium text-[#3E3752] transition-colors hover:border-[#B396F9] hover:text-[#1A1625] whitespace-nowrap shrink-0"
                              >
                                <Github className="h-3.5 w-3.5 text-[#6F48E5]" aria-hidden="true" />
                                <span>GitHub</span>
                              </a>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Mode 2: Tap-to-Open Gallery Grid — Live front pages shown for website projects */
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.42,
                  delay: Math.min(idx * 0.04, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="group flex flex-col justify-between rounded-[24px] border border-[#E7DDFC] bg-white p-3 shadow-[0_18px_44px_-28px_rgba(111,72,229,0.18)] transition-all duration-200 hover:border-[#C3AEFA] hover:shadow-[0_24px_54px_-26px_rgba(111,72,229,0.28)]"
              >
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} live website in a new tab`}
                  className="block"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] border border-[#EFE8FE] bg-[#F3EEFF]">
                    <ProjectVisual project={project} compact />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A1625]/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium text-[#1A1625] shadow-sm opacity-95 transition-transform duration-200 group-hover:-translate-y-0.5">
                      <span>Open</span>
                      <ArrowUpRight className="h-3 w-3 text-[#6F48E5]" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="px-2 pt-4">
                    <p className="text-xs font-medium text-[#7C5CE6] tabular-nums">
                      {project.index} · {project.subtitle}
                    </p>
                    <h3 className="mt-1.5 font-display text-[1.5rem] font-medium leading-snug text-[#1A1625] transition-colors group-hover:text-[#6F48E5]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#524B68]">
                      {project.description}
                    </p>
                    <p className="mt-3.5 pt-3 border-t border-[#F0E9FE] text-xs font-medium text-[#6B6282]">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>
                </a>

                <div className="mt-4 flex items-center gap-2.5 px-2 pb-1.5">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#6F48E5] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#5835C4] whitespace-nowrap"
                  >
                    <span>Visit Website</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#E3D8FC] bg-white px-3.5 py-2 text-xs font-medium text-[#3E3752] transition-colors hover:border-[#B396F9] hover:text-[#1A1625] whitespace-nowrap"
                  >
                    <Github className="h-3.5 w-3.5 text-[#6F48E5]" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        )}
        </div>
      </div>
    </section>
  );
}
