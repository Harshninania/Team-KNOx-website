import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  className = '',
  align = 'center',
}) => {
  const alignmentClass = align === 'left' ? 'text-left' : 'text-center';
  const flexClass = align === 'left' ? 'items-start' : 'items-center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col ${flexClass} mb-12 ${alignmentClass} ${className}`}
    >
      <h2 className="text-4xl md:text-6xl font-display font-black text-white uppercase relative leading-tight tracking-tight drop-shadow-lg">
        {title}
      </h2>
      {/* Off-road stylized tread divider with scroll expansion */}
      <motion.div
        initial={{ scaleX: 0.4, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex items-center gap-1.5 mt-3 origin-center"
      >
        <span className="w-6 h-1 bg-orange-500 rounded-full"></span>
        <span className="w-2.5 h-1 bg-white rounded-full"></span>
        <span className="w-1.5 h-1 bg-orange-500 rounded-full"></span>
        <span className="w-2.5 h-1 bg-white rounded-full"></span>
        <span className="w-6 h-1 bg-orange-500 rounded-full"></span>
      </motion.div>
    </motion.div>
  );
};

export default SectionHeading;
