import React from 'react';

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
    <div className={`flex flex-col ${flexClass} mb-12 ${alignmentClass} ${className}`}>
      <h2 className="text-4xl md:text-6xl font-display font-black text-white uppercase relative leading-tight tracking-tight drop-shadow-lg">
        {title}
      </h2>
      {/* Off-road stylized tread divider */}
      <div className="flex items-center gap-1.5 mt-3">
        <span className="w-6 h-1 bg-red-600"></span>
        <span className="w-2.5 h-1 bg-white"></span>
        <span className="w-1.5 h-1 bg-red-600"></span>
        <span className="w-2.5 h-1 bg-white"></span>
        <span className="w-6 h-1 bg-red-600"></span>
      </div>
    </div>
  );
};

export default SectionHeading;
