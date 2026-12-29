import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Stats from './components/sections/Stats';
import Vehicle from './components/sections/Vehicle';
import ScrollProgress from './components/ui/ScrollProgress';

const TheGarage = lazy(() => import('./components/sections/TheGarage'));
const Team = lazy(() => import('./components/sections/Team'));
const Alumni = lazy(() => import('./components/sections/Alumni'));
const AlumniPage = lazy(() => import('./pages/AlumniPage'));
const Sponsors = lazy(() => import('./components/sections/Sponsors'));
const JoinUs = lazy(() => import('./components/sections/JoinUs'));
const Footer = lazy(() => import('./components/layout/Footer'));

interface DeferredSectionProps {
  id?: string;
  minHeight?: string;
  children: ReactNode;
}

function DeferredSection({ id, minHeight = '400px', children }: DeferredSectionProps) {
  const [shouldRender, setShouldRender] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shouldRender) return;

    const activate = () => setShouldRender(true);

    // Mount immediately if user navigates directly to a hash link
    if (window.location.hash) {
      activate();
      return;
    }

    const onHashChange = () => activate();
    window.addEventListener('hashchange', onHashChange, { passive: true });

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      activate();
      return () => window.removeEventListener('hashchange', onHashChange);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          activate();
          observer.disconnect();
        }
      },
      { rootMargin: '500px 0px' }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', onHashChange);
    };
  }, [shouldRender]);

  if (shouldRender) {
    return <Suspense fallback={null}>{children}</Suspense>;
  }

  return <div ref={containerRef} id={id} style={{ minHeight }} aria-hidden="true" />;
}

function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    const scrollToTarget = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    };
    const timer = setTimeout(scrollToTarget, 80);
    return () => clearTimeout(timer);
  }, [hash]);

  return (
    <main>
      <Hero />
      <About />
      <Stats />
      <Vehicle />
      <DeferredSection id="garage" minHeight="600px">
        <TheGarage />
      </DeferredSection>
      <DeferredSection id="team" minHeight="700px">
        <Team />
      </DeferredSection>
      <DeferredSection id="alumni" minHeight="320px">
        <Alumni />
      </DeferredSection>
      <DeferredSection id="sponsors" minHeight="400px">
        <Sponsors />
      </DeferredSection>
      <DeferredSection id="recruit" minHeight="500px">
        <JoinUs />
      </DeferredSection>
    </main>
  );
}

function App() {
  const location = useLocation();

  useEffect(() => {
    const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
    if (typeof gtag === 'function') {
      gtag('event', 'page_view', {
        page_path: location.pathname + location.search,
      });
    }
  }, [location.pathname, location.search]);

  return (
    <div className="relative min-h-screen bg-background text-text-primary selection:bg-accent selection:text-background">
      {/* Scroll Position Telemetry Bar */}
      <ScrollProgress />

      {/* Gritty grain overlay */}
      <div className="grain-overlay" />

      {/* Sticky navigation header */}
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/alumni"
          element={
            <Suspense fallback={<div className="min-h-screen bg-[#0d0d0f]" />}>
              <AlumniPage />
            </Suspense>
          }
        />
      </Routes>

      {/* Global Footer */}
      <DeferredSection minHeight="300px">
        <Footer />
      </DeferredSection>

      {/* Vercel Web Analytics */}
      <Analytics />
    </div>
  );
}

export default App;
