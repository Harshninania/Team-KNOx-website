import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Flag, Flame } from 'lucide-react';
import Container from '../ui/Container';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-24 pb-16 bg-surface/30 grid-lines relative overflow-hidden">
      {/* Dynamic Background Red Glow */}
      <motion.div
        animate={{ opacity: [0.2, 0.45, 0.2], scale: [0.95, 1.05, 0.95] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/15 rounded-full blur-[140px] pointer-events-none"
      />

      <Container className="flex flex-col items-center justify-center text-center relative z-10">
        {/* Top Motorsport Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 border border-red-600/40 bg-red-600/10 px-5 py-2 rounded-full uppercase text-red-500 tracking-widest text-xs font-mono font-bold mb-6 backdrop-blur-md shadow-lg shadow-red-600/10 hover:border-red-500 transition-colors cursor-default"
        >
          <Flag className="w-3.5 h-3.5 text-red-500 animate-pulse" />
          <span>BAJA SAE INDIA ALL-TERRAIN VEHICLE TEAM</span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="text-6xl sm:text-7xl md:text-9xl font-black font-heading text-white mb-6 leading-none tracking-tight uppercase drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)]"
        >
          TEAM KNO<span className="text-red-600 inline-block transform hover:rotate-6 transition-transform">x</span>
        </motion.h1>

        {/* Tagline / Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg sm:text-2xl text-neutral-300 max-w-3xl mb-10 font-body leading-relaxed"
        >
          Rugged Engineering. Off-Road Dominance. Building high-performance All-Terrain Vehicles from the ground up.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
        >
          <motion.a
            href="#garage"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-mono font-bold text-sm uppercase tracking-widest rounded-full transition-all shadow-xl shadow-red-600/30 flex items-center gap-2"
          >
            <Flame className="w-4 h-4" />
            <span>EXPLORE GARAGE</span>
          </motion.a>

          <motion.a
            href="#about"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 bg-neutral-900/90 hover:bg-neutral-800 text-white border border-neutral-700 font-mono font-bold text-sm uppercase tracking-widest rounded-full transition-all backdrop-blur-md shadow-lg"
          >
            OUR STORY
          </motion.a>
        </motion.div>

        {/* Bouncing Scroll Prompt */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex flex-col items-center gap-2 text-xs font-mono text-neutral-400 hover:text-red-500 uppercase tracking-widest transition-colors cursor-pointer"
        >
          <span>SCROLL TO EXPLORE</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-5 h-5 text-red-500" />
          </motion.div>
        </motion.a>
      </Container>
    </section>
  );
};

export default Hero;
