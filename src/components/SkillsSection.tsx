import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Bot,
  Code2,
  Cpu,
  Database,
  Figma,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  Layers,
  LayoutGrid,
  MonitorSmartphone,
  Palette,
  Server,
  Terminal,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { SKILLS, type SkillItem } from '../data/portfolio';

const SKILL_ICON_MAP: Record<string, LucideIcon> = {
  html5: FileCode2,
  css3: Palette,
  javascript: Code2,
  react: Layers,
  nextjs: Globe,
  tailwind: LayoutGrid,
  'responsive-design': MonitorSmartphone,
  figma: Figma,
  java: Cpu,
  mysql: Database,
  postgresql: Server,
  'ai-assisted': Bot,
  git: GitBranch,
  github: Github,
  vscode: Terminal,
};

type FilterCategory = 'All' | SkillItem['category'];

const FILTER_CATEGORIES: FilterCategory[] = [
  'All',
  'Frontend',
  'UI/UX & Styling',
  'Backend & Data',
  'Tools & AI',
];

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');

  const visibleSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden bg-[#FAF8FF] py-14 sm:py-16 lg:py-20 border-y border-[#EFE8FE]"
    >
      {/* Subtle floating ambient lavender atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-ambient-reverse absolute -right-24 top-6 h-56 w-56 rounded-full bg-[#E6DCFE]/55 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        {/* Compact Section Header + Interactive Category Filter */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-sm font-medium text-[#6F48E5] tabular-nums">
              02. Skills &amp; Technologies
            </p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-3xl sm:text-[2.15rem] font-medium leading-[1.15] tracking-[-0.015em] text-[#1A1625]"
            >
              Core toolkit
            </h2>
          </motion.div>

          {/* Interactive Segmented Filter Control */}
          <div
            role="tablist"
            aria-label="Filter skills by discipline"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[#E7DDFC] bg-white/85 p-1 self-start lg:self-end"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              const tabId = `skills-tab-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
              return (
                <button
                  key={category}
                  id={tabId}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="skills-tabpanel"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#6F48E5] text-white shadow-[0_6px_16px_-6px_rgba(111,72,229,0.55)]'
                      : 'text-[#564F6B] hover:bg-[#F3EEFF] hover:text-[#1A1625]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Animated Skills Grid */}
        <div
          id="skills-tabpanel"
          role="tabpanel"
          aria-labelledby={`skills-tab-${selectedCategory.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
          className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          {visibleSkills.map((skill, idx) => {
            const Icon = SKILL_ICON_MAP[skill.id] || Code2;

            return (
              <motion.article
                key={skill.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.03, 0.28),
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                title={skill.summary}
                className="group flex items-center gap-3.5 rounded-xl border border-[#E7DDFC] bg-white px-4 py-3.5 transition-all duration-200 hover:border-[#C3AEFA] hover:shadow-[0_14px_30px_-18px_rgba(111,72,229,0.28)]"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F5F0FF] text-[#6F48E5] transition-colors duration-200 group-hover:bg-[#6F48E5] group-hover:text-white">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold tracking-tight text-[#1A1625]">
                    {skill.name}
                  </h3>
                  <p className="truncate text-xs text-[#7D7496]">
                    {skill.category}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
