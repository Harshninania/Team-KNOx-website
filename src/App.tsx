import { useState, useEffect, lazy, Suspense } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Stats from './components/sections/Stats';
import Vehicle from './components/sections/Vehicle';
import LoadingScreen from './components/ui/LoadingScreen';
import ScrollProgress from './components/ui/ScrollProgress';

const TheGarage = lazy(() => import('./components/sections/TheGarage'));
const Team = lazy(() => import('./components/sections/Team'));
const Sponsors = lazy(() => import('./components/sections/Sponsors'));
const JoinUs = lazy(() => import('./components/sections/JoinUs'));
const Footer = lazy(() => import('./components/layout/Footer'));

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showLoadingScreen, setShowLoadingScreen] = useState(true);

  useEffect(() => {
    // Wait for DOM readiness + brief intro duration (do not block LCP on offscreen images)
    const minTimer = new Promise((resolve) => setTimeout(resolve, 1000));
    const domReady = new Promise<void>((resolve) => {
      if (document.readyState !== 'loading') {
        resolve();
      } else {
        document.addEventListener('DOMContentLoaded', () => resolve(), { once: true });
      }
    });

    Promise.all([minTimer, domReady]).then(() => {
      setIsLoaded(true);
    });
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-text-primary selection:bg-accent selection:text-background">
      {/* Scroll Position Telemetry Bar */}
      <ScrollProgress />

      {/* Full Screen Loading Overlay */}
      {showLoadingScreen && (
        <LoadingScreen 
          isLoaded={isLoaded} 
          onDismiss={() => setShowLoadingScreen(false)} 
        />
      )}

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
        <Suspense fallback={null}>
          <TheGarage />
          <Team />
          <Sponsors />
          <JoinUs />
        </Suspense>
      </main>

      {/* Global Footer */}
      <Suspense fallback={null}>
        <Footer />
      </Suspense>

      {/* Vercel Web Analytics */}
      <Analytics />
    </div>
  );
}

export default App;
