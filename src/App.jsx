import React, { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { AppRoutes } from './router';
import { SearchModal } from './components/shared/SearchModal';
import { PlanTripModal } from './components/shared/PlanTripModal';
import { AuthModal } from './components/auth/AuthModal';
import { useLenis } from './hooks/useLenis';

function AppContent() {
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [planModalOpen, setPlanModalOpen]     = useState(false);

  // Initialise Lenis smooth scroll globally
  useLenis();

  return (
    <div
      className="min-h-screen flex flex-col font-sans-body selection:bg-amber-500 selection:text-slate-950"
      style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
    >
      {/* ── Skip to main content (WCAG 2.1 §2.4.1) ── */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-amber-500 focus:text-slate-950 focus:font-bold focus:text-sm focus:shadow-lg focus:outline-none"
      >
        Skip to main content
      </a>

      <Navbar
        onOpenSearch={() => setSearchModalOpen(true)}
        onOpenPlanModal={() => setPlanModalOpen(true)}
      />

      <main id="main-content" className="flex-1 outline-none" tabIndex={-1}>
        <AppRoutes />
      </main>

      <Footer />

      {/* Global Modals */}
      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
      />
      <PlanTripModal
        isOpen={planModalOpen}
        onClose={() => setPlanModalOpen(false)}
      />
      <AuthModal />
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </HelmetProvider>
  );
}
