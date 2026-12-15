import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/portfolio';

export function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile drawer whenever route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const isLinkActive = (href: string) => {
    if (href === '/') {
      return location.pathname === '/' && !location.hash;
    }
    if (href === '/about#skills') {
      return location.pathname === '/about' && location.hash === '#skills';
    }
    if (href === '/about') {
      return location.pathname === '/about' && location.hash !== '#skills';
    }
    if (href === '/project') {
      return location.pathname === '/project' || location.pathname === '/projects';
    }
    return location.pathname === href;
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/88 backdrop-blur-md border-b border-[#EDE6FD] shadow-[0_6px_24px_-16px_rgba(111,72,229,0.16)]'
          : 'bg-[#FAF8FF]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          className="font-display text-[1.65rem] font-semibold tracking-tight text-[#1A1625] transition-colors hover:text-[#6F48E5] whitespace-nowrap shrink-0"
        >
          {SITE_CONFIG.brandName}
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <Link
                key={link.href}
                to={link.href}
                aria-current={active ? 'page' : undefined}
                className={`group relative py-1 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-[#6F48E5]'
                    : 'text-[#564F6B] hover:text-[#1A1625]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#6F48E5] transition-transform duration-200 origin-left ${
                    active
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden md:inline-flex items-center justify-center rounded-full bg-[#6F48E5] px-5 py-2 text-sm font-medium text-white shadow-[0_8px_20px_-8px_rgba(111,72,229,0.55)] transition-all duration-200 hover:bg-[#5835C4] hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0"
          >
            Let&apos;s Talk
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-full border border-[#E6DCFE] bg-white text-[#1A1625] transition-colors hover:border-[#B396F9] hover:text-[#6F48E5]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-b border-[#E6DCFE] bg-white/95 backdrop-blur-lg px-6 pb-6 pt-3 shadow-[0_18px_40px_-20px_rgba(111,72,229,0.22)]"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const active = isLinkActive(link.href);
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-3 text-[15px] font-medium transition-colors ${
                      active
                        ? 'bg-[#F3EEFF] text-[#6F48E5]'
                        : 'text-[#3E3752] hover:bg-[#FAF8FF] hover:text-[#1A1625]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {active && (
                      <span className="text-xs font-medium text-[#6F48E5]">Current</span>
                    )}
                  </Link>
                );
              })}

              <div className="mt-3 pt-3 border-t border-[#F0E9FE]">
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#6F48E5] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#5835C4]"
                >
                  Let&apos;s Talk
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
