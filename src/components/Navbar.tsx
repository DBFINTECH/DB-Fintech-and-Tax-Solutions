import { Menu, X } from 'lucide-react';
import { type MouseEvent, useState } from 'react';
import { type BrandProfile } from '../types/brands';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  brand: BrandProfile;
  activePage: 'home' | 'contact';
  onNavigateHome: (sectionId?: string) => void;
  onNavigateContact: () => void;
  onBookClick: () => void;
}

const SECTION_LINKS = [
  { label: 'Solutions', sectionId: 'solutions', href: '/#solutions' },
  { label: 'Our Software', sectionId: 'software', href: '/#software' },
  { label: 'Operations', sectionId: 'operations', href: '/#operations' },
  { label: 'Case Studies', sectionId: 'case-studies', href: '/#case-studies' },
];

export function Navbar({
  brand,
  activePage,
  onNavigateHome,
  onNavigateContact,
  onBookClick,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSectionClick = (e: MouseEvent<HTMLAnchorElement>, sectionId?: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigateHome(sectionId);
  };

  const handleContactClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigateContact();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-[#FAF9F6]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => handleSectionClick(e)}
          className={`inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 ${brand.accentFocusOutline}`}
        >
          <BrandLogo className="h-8 w-8" />
          <span>{brand.name}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {SECTION_LINKS.map((link) => (
            <a
              key={link.sectionId}
              href={link.href}
              onClick={(e) => handleSectionClick(e, link.sectionId)}
              className={`whitespace-nowrap shrink-0 py-1 text-slate-600 transition-colors duration-150 hover:text-slate-950 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 ${brand.accentFocusOutline}`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="/contact"
            onClick={handleContactClick}
            aria-current={activePage === 'contact' ? 'page' : undefined}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 ${brand.accentFocusOutline} ${
              activePage === 'contact'
                ? `${brand.accentText} font-semibold underline underline-offset-4`
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            Contact Us
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onBookClick();
            }}
            className={`hidden sm:inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${brand.accentButton} ${brand.accentFocusOutline}`}
          >
            Book Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {SECTION_LINKS.map((link) => (
              <a
                key={link.sectionId}
                href={link.href}
                onClick={(e) => handleSectionClick(e, link.sectionId)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/contact"
              onClick={handleContactClick}
              aria-current={activePage === 'contact' ? 'page' : undefined}
              className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                activePage === 'contact'
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
              }`}
            >
              Contact Us
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className={`mt-2 w-full rounded-lg px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer ${brand.accentButton}`}
            >
              Book Consultation
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
