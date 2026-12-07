import { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Stats from './components/sections/Stats';
import Vehicle from './components/sections/Vehicle';
import TheGarage from './components/sections/TheGarage';
import Team from './components/sections/Team';
import Sponsors from './components/sections/Sponsors';
import JoinUs from './components/sections/JoinUs';
import LoadingScreen from './components/ui/LoadingScreen';
import ScrollProgress from './components/ui/ScrollProgress';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showLoadingScreen, setShowLoadingScreen] = useState(true);

  useEffect(() => {
    // Minimum load duration promise (2.0s)
    const minTimer = new Promise((resolve) => setTimeout(resolve, 2000));

    // Page asset loading event check
    const pageLoad = new Promise<void>((resolve) => {
      if (document.readyState === 'complete') {
        resolve();
      } else {
        const handleLoad = () => resolve();
        window.addEventListener('load', handleLoad);
        return () => window.removeEventListener('load', handleLoad);
      }
    });

    // Run both checks; wait for the longer one to finish
    Promise.all([minTimer, pageLoad]).then(() => {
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
        <TheGarage />
        <Team />
        <Sponsors />
        <JoinUs />
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Vercel Web Analytics */}
      <Analytics />
    </div>
  );
}

export default App;
