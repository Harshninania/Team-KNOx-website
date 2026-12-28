import { lazy, Suspense } from 'react';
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
