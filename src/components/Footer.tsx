import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { type MouseEvent } from 'react';
import { type BrandProfile } from '../types/brands';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  brand: BrandProfile;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateContact: () => void;
}

export function Footer({ brand, onNavigateHome, onNavigateContact }: FooterProps) {
  const year = new Date().getFullYear();

  const handleSectionLink = (e: MouseEvent<HTMLAnchorElement>, sectionId?: string) => {
    e.preventDefault();
    onNavigateHome(sectionId);
  };

  const handleContactLink = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigateContact();
  };

  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-3">
            <a
              href="/"
              onClick={(e) => handleSectionLink(e)}
              className="inline-flex items-center gap-2.5 font-display text-base font-bold tracking-tight text-slate-950"
            >
              <BrandLogo className="h-7 w-7" />
              <span>{brand.name}</span>
            </a>
            <p className="text-xs text-slate-500">
              <span>{brand.domain}</span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>{brand.footerTagline}</span>
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-slate-600">
              <a
                href={brand.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-slate-950 hover:underline"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0 text-blue-700" aria-hidden="true" />
                <span>{brand.addressShort}</span>
              </a>
              <a
                href={`mailto:${brand.email}`}
                className="inline-flex items-center gap-1.5 hover:text-slate-950 hover:underline"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-blue-700" aria-hidden="true" />
                <span>{brand.email}</span>
              </a>
              <a
                href={brand.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono hover:text-slate-950 hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0 text-blue-700" aria-hidden="true" />
                <span>{brand.whatsappDisplay}</span>
              </a>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-xs text-slate-600 lg:pt-1.5"
          >
            <a
              href="/#solutions"
              onClick={(e) => handleSectionLink(e, 'solutions')}
              className="hover:text-slate-950 hover:underline"
            >
              Solutions
            </a>
            <a
              href="/#software"
              onClick={(e) => handleSectionLink(e, 'software')}
              className="hover:text-slate-950 hover:underline"
            >
              Our Software
            </a>
            <a
              href="/#operations"
              onClick={(e) => handleSectionLink(e, 'operations')}
              className="hover:text-slate-950 hover:underline"
            >
              Operations Preview
            </a>
            <a
              href="/#case-studies"
              onClick={(e) => handleSectionLink(e, 'case-studies')}
              className="hover:text-slate-950 hover:underline"
            >
              Case Studies
            </a>
            <a
              href="/contact"
              onClick={handleContactLink}
              className="font-medium text-blue-700 hover:text-blue-800 hover:underline"
            >
              Contact Us
            </a>
            <span className="text-slate-400">
              © {year} {brand.name}
            </span>
          </nav>
        </div>
      </div>
    </footer>
  );
}
