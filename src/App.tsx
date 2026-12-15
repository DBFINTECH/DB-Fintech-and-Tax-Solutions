import { useCallback, useEffect, useState } from 'react';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { ConsultationForm } from './components/ConsultationForm';
import { ContactPage } from './components/ContactPage';
import { CreatedSoftwareSection } from './components/CreatedSoftwareSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OperationsPreview } from './components/OperationsPreview';
import { SolutionsBento } from './components/SolutionsBento';
import { ACTIVE_BRAND } from './types/brands';

type ActivePage = 'home' | 'contact';

function getPageFromPathname(pathname: string): ActivePage {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase();
  return normalized === '/contact' || normalized === '/contact-us' ? 'contact' : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>(() =>
    getPageFromPathname(window.location.pathname),
  );
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'Inventory Management',
    'Invoicing & Billing',
  ]);
  const [presetNote, setPresetNote] = useState('');

  useEffect(() => {
    const handlePopState = () => {
      setActivePage(getPageFromPathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title =
      activePage === 'contact'
        ? `Contact Us — ${ACTIVE_BRAND.name}`
        : `${ACTIVE_BRAND.name} — Business Automation Software, Accounting & Tax Compliance`;
  }, [activePage]);

  const navigateToHome = useCallback((sectionId?: string) => {
    const targetUrl = sectionId ? `/#${sectionId}` : '/';
    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
    }
    setActivePage('home');

    window.setTimeout(() => {
      if (sectionId) {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 40);
  }, []);

  const navigateToContact = useCallback(() => {
    if (window.location.pathname !== '/contact') {
      window.history.pushState(null, '', '/contact');
    }
    setActivePage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const scrollToConsultation = useCallback(() => {
    const targetId = activePage === 'contact' ? 'contact-enquiry-form' : 'consultation';
    const section = document.getElementById(targetId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      const nameInput = document.getElementById('enquiry-full-name');
      if (nameInput instanceof HTMLInputElement) {
        nameInput.focus({ preventScroll: true });
      }
    }, 350);
  }, [activePage]);

  const handleToggleModule = (moduleLabel: string) => {
    setSelectedModules((prev) =>
      prev.includes(moduleLabel)
        ? prev.filter((item) => item !== moduleLabel)
        : [...prev, moduleLabel],
    );
  };

  const handleSelectPresetForEnquiry = (moduleLabel: string, note: string) => {
    setSelectedModules((prev) =>
      prev.includes(moduleLabel) ? prev : [...prev, moduleLabel],
    );
    setPresetNote(note);
    scrollToConsultation();
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900">
      <Navbar
        brand={ACTIVE_BRAND}
        activePage={activePage}
        onNavigateHome={navigateToHome}
        onNavigateContact={navigateToContact}
        onBookClick={scrollToConsultation}
      />

      <main>
        {activePage === 'contact' ? (
          <ContactPage
            brand={ACTIVE_BRAND}
            selectedModules={selectedModules}
            onToggleModule={handleToggleModule}
            presetNote={presetNote}
            onBackToHome={() => navigateToHome()}
          />
        ) : (
          <>
            <HeroSection
              brand={ACTIVE_BRAND}
              onRequestConsultation={scrollToConsultation}
            />

            <SolutionsBento
              brand={ACTIVE_BRAND}
              selectedModules={selectedModules}
              onToggleModule={handleToggleModule}
              onProceedToEnquiry={scrollToConsultation}
            />

            <CreatedSoftwareSection
              brand={ACTIVE_BRAND}
              onEnquireProduct={handleSelectPresetForEnquiry}
            />

            <OperationsPreview
              brand={ACTIVE_BRAND}
              onSelectPresetForEnquiry={handleSelectPresetForEnquiry}
            />

            <CaseStudiesSection brand={ACTIVE_BRAND} />

            <ConsultationForm
              brand={ACTIVE_BRAND}
              selectedModules={selectedModules}
              onToggleModule={handleToggleModule}
              presetNote={presetNote}
              onOpenContactPage={navigateToContact}
            />
          </>
        )}
      </main>

      <Footer
        brand={ACTIVE_BRAND}
        onNavigateHome={navigateToHome}
        onNavigateContact={navigateToContact}
      />
    </div>
  );
}
