import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { lazy, Suspense } from 'react';
import { LoadingSpinner } from './components/ui/LoadingSpinner';

// Lazy-load all pages for route-level code splitting
const Home = lazy(() => import('./pages/Home').then(m => ({ default: m.Home })));
const PlacesToVisit = lazy(() => import('./pages/PlacesToVisit').then(m => ({ default: m.PlacesToVisit })));
const PlaceDetail = lazy(() => import('./pages/PlaceDetail').then(m => ({ default: m.PlaceDetail })));
const Events = lazy(() => import('./pages/Events').then(m => ({ default: m.Events })));
const EventDetail = lazy(() => import('./pages/EventDetail').then(m => ({ default: m.EventDetail })));
const TravelUpdates = lazy(() => import('./pages/TravelUpdates').then(m => ({ default: m.TravelUpdates })));
const AboutUs = lazy(() => import('./pages/AboutUs').then(m => ({ default: m.AboutUs })));
const NotFound = lazy(() => import('./pages/NotFound').then(m => ({ default: m.NotFound })));

// Page transition variants
const pageVariants = {
  initial: { opacity: 0, y: 16 },
  in:      { opacity: 1, y: 0 },
  out:     { opacity: 0, y: -16 },
};

const pageTransition = {
  type: 'tween',
  ease: 'easeInOut',
  duration: 0.3,
};

function PageWrapper({ children }) {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      {children}
    </motion.div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

const PageFallback = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
    <LoadingSpinner size="lg" />
    <p className="text-emerald-200/60 text-sm font-medium animate-pulse">Loading destination…</p>
  </div>
);

export function AppRoutes() {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />
      <AnimatePresence mode="wait" initial={false}>
        <Suspense fallback={<PageFallback />}>
          <Routes location={location} key={location.pathname}>
            <Route path="/"         element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/places"   element={<PageWrapper><PlacesToVisit /></PageWrapper>} />
            <Route path="/place/:id" element={<PageWrapper><PlaceDetail /></PageWrapper>} />
            <Route path="/events"   element={<PageWrapper><Events /></PageWrapper>} />
            <Route path="/events/:id" element={<PageWrapper><EventDetail /></PageWrapper>} />
            <Route path="/updates"  element={<PageWrapper><TravelUpdates /></PageWrapper>} />
            <Route path="/about"    element={<PageWrapper><AboutUs /></PageWrapper>} />
            <Route path="*"         element={<PageWrapper><NotFound /></PageWrapper>} />
          </Routes>
        </Suspense>
      </AnimatePresence>
    </>
  );
}
