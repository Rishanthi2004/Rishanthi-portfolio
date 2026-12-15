import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';

const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/project' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#EAE0FE] bg-[#FAF8FF]">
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
          <nav aria-label="Footer navigation" className="flex items-center gap-5">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="transition-colors hover:text-[#6F48E5] whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#4F4866] transition-colors hover:text-[#6F48E5] whitespace-nowrap"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
