import React from 'react';
import { motion } from 'framer-motion';
import BrandText from './BrandText';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: 'left' | 'center';
  theme?: 'dark' | 'light';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  className = '',
  align = 'center',
  theme = 'dark',
}) => {
  const alignmentClass = align === 'left' ? 'text-left' : 'text-center';
  const flexClass = align === 'left' ? 'items-start' : 'items-center';
  const titleColorClass =
    theme === 'light'
      ? 'text-neutral-950 drop-shadow-sm'
      : 'text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]';
  const dotColorClass = theme === 'light' ? 'bg-neutral-900' : 'bg-white';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col ${flexClass} mb-12 ${alignmentClass} ${className}`}
    >
      <h2 className={`text-4xl md:text-6xl font-display font-black uppercase relative leading-tight tracking-tight ${titleColorClass}`}>
        <BrandText text={title} />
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
        <span className={`w-2.5 h-1 ${dotColorClass} rounded-full`}></span>
        <span className="w-1.5 h-1 bg-orange-500 rounded-full"></span>
        <span className={`w-2.5 h-1 ${dotColorClass} rounded-full`}></span>
        <span className="w-6 h-1 bg-orange-500 rounded-full"></span>
      </motion.div>
    </motion.div>
  );
};

export default SectionHeading;
