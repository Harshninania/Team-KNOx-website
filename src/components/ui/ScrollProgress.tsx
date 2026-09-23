import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] h-1.5 bg-black/30 pointer-events-none">
      <motion.div
        className="h-full bg-gradient-to-r from-orange-600 via-amber-500 to-orange-400 origin-left shadow-[0_0_12px_rgba(255,85,0,0.8)]"
        style={{ scaleX }}
      />
    </div>
  );
};

export default ScrollProgress;
