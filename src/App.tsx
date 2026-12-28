import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Stats from './components/sections/Stats';
import Vehicle from './components/sections/Vehicle';
import ScrollProgress from './components/ui/ScrollProgress';

const TheGarage = lazy(() => import('./components/sections/TheGarage'));
const Team = lazy(() => import('./components/sections/Team'));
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

function App() {
  return (
    <div className="relative min-h-screen bg-background text-text-primary selection:bg-accent selection:text-background">
      {/* Scroll Position Telemetry Bar */}
      <ScrollProgress />

      {/* Gritty grain overlay */}
      <div className="grain-overlay" />

      {/* Sticky navigation header */}
      <Navbar />

      {/* Main single-page content sections */}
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
        <DeferredSection id="sponsors" minHeight="400px">
          <Sponsors />
        </DeferredSection>
        <DeferredSection id="recruit" minHeight="500px">
          <JoinUs />
        </DeferredSection>
      </main>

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
