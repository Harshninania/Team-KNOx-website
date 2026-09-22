import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  isLoaded: boolean;
  onDismiss: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ isLoaded, onDismiss }) => {
  const [progress, setProgress] = useState(0);
  const [shouldDismiss, setShouldDismiss] = useState(false);

  // Progress counter from 0 to 100%
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const increment = isLoaded ? Math.floor(Math.random() * 10) + 15 : Math.floor(Math.random() * 5) + 3;
        const next = prev + increment;
        return next > 100 ? 100 : next;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [isLoaded]);

  // Handle complete progress
  useEffect(() => {
    if (progress === 100 && isLoaded) {
      const dismissTimer = setTimeout(() => {
        setShouldDismiss(true);
      }, 350);
      return () => clearTimeout(dismissTimer);
    }
  }, [progress, isLoaded]);

  // Trigger dismiss callback after exit fade
  useEffect(() => {
    if (shouldDismiss) {
      const timer = setTimeout(() => {
        onDismiss();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [shouldDismiss, onDismiss]);

  return (
    <AnimatePresence>
      {!shouldDismiss && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.5, ease: 'easeInOut' }
          }}
          className="fixed inset-0 z-[9999] w-screen h-screen overflow-hidden bg-black flex flex-col justify-between items-center py-8 px-6 select-none"
        >
          {/* FULL-SCREEN EDGE-TO-EDGE MOTORSPORT_BG BACKGROUND */}
          <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
            <img
              src="/images/motorsport_bg.jpg"
              alt="Motorsport Background"
              className="w-full h-full object-cover object-center"
            />
            {/* Dark overlay for contrast */}
            <div className="absolute inset-0 bg-black/60 pointer-events-none" />
          </div>

          {/* TOP BRANDING HEADER */}
          <div className="relative z-10 w-full max-w-6xl flex justify-between items-center">
            <span className="text-sm font-mono text-gray-200 uppercase tracking-[0.25em] font-semibold border-l-2 border-red-600 pl-3">
              BAJA SAE INDIA — TEAM KNOx
            </span>
          </div>

          {/* EXACT CENTER FOREGROUND OFFICIAL TEAM KNOX LOGO */}
          <div className="relative z-10 flex-1 flex flex-col items-center justify-center my-auto">
            <img
              src="/images/team_knox_logo.png"
              alt="Team KNOx Official Logo"
              className="h-36 sm:h-48 md:h-56 w-auto max-w-[85vw] object-contain filter drop-shadow-2xl"
            />
          </div>

          {/* BOTTOM PROGRESS BAR */}
          <div className="relative z-10 w-full max-w-md mx-auto flex flex-col items-center">
            <div className="w-full flex justify-between items-center mb-2 font-mono text-sm text-gray-200 tracking-widest font-medium">
              <span>LOADING...</span>
              <span className="text-red-500 font-bold text-base">{progress}%</span>
            </div>
            <div className="w-full h-2.5 bg-neutral-900/90 rounded-full border border-neutral-700/60 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-red-600 to-orange-500 transition-all duration-100 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
