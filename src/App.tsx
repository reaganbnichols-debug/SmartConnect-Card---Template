import React, { useState, useEffect } from 'react';
import { BusinessCard } from './components/BusinessCard';
import { QuickActions } from './components/QuickActions';
import { ServicesSection } from './components/ServicesSection';
import { CompanySection } from './components/CompanySection';
import { Footer } from './components/Footer';
import { ShareModal } from './components/ShareModal';
import { InstallModal } from './components/InstallModal';
import { BookingModal } from './components/BookingModal';
import { RexusLogo } from './components/RexusLogo';

export default function App() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isInstallOpen, setIsInstallOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  // Check user motion preferences on load
  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      setReduceMotion(mediaQuery.matches);
    }
  }, []);

  const handleFlipToggle = () => {
    setIsFlipped((prev) => !prev);
  };

  const handleShowServices = () => {
    setIsFlipped(true);
  };

  const scrollToServicesSection = () => {
    const element = document.getElementById('services-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f5f7] text-slate-800 antialiased font-sans selection:bg-[#002c6c] selection:text-white flex flex-col items-center px-2 sm:px-4 py-2 sm:py-4">
      {/* Main Page Heading & Logo */}
      <header className="w-full max-w-[1100px] flex items-center justify-center sm:justify-start py-0 mb-2 border-b border-slate-200/80 leading-none">
        <RexusLogo size="lg" variant="icon" lightMode />
      </header>

      {/* 1. Digital Business Card Section */}
      <section className="w-full flex justify-center pt-2 sm:pt-4">
        <BusinessCard
          isFlipped={isFlipped}
          onFlipToggle={handleFlipToggle}
          reduceMotion={reduceMotion}
        />
      </section>

      {/* 2. Quick Action Buttons */}
      <QuickActions
        onShowServices={handleShowServices}
        onOpenShare={() => setIsShareOpen(true)}
        onOpenBooking={() => setIsBookingOpen(true)}
        onScrollToServices={scrollToServicesSection}
      />

      {/* 3. AI & Digital Services Section */}
      <ServicesSection />

      {/* 4. Company & Principal Architect Overview */}
      <CompanySection />

      {/* 5. Minimal Footer */}
      <Footer
        onOpenShare={() => setIsShareOpen(true)}
        onOpenInstall={() => setIsInstallOpen(true)}
      />

      {/* Modals */}
      <ShareModal isOpen={isShareOpen} onClose={() => setIsShareOpen(false)} />
      <InstallModal isOpen={isInstallOpen} onClose={() => setIsInstallOpen(false)} />
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
}

