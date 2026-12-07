import React from 'react';
import { CONTACT_INFO } from '../../data/content';

interface SocialLinksProps {
  className?: string;
}

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const LinkedInIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

export const SocialLinks: React.FC<SocialLinksProps> = ({ className = '' }) => {
  const links = [
    {
      name: 'Instagram',
      href: CONTACT_INFO.socials.instagram,
      icon: InstagramIcon,
    },
    {
      name: 'LinkedIn',
      href: CONTACT_INFO.socials.linkedin,
      icon: LinkedInIcon,
    },
  ];

  return (
    <div className={`flex flex-wrap gap-2.5 ${className}`}>
      {links.map(({ name, href, icon: Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Team KNOx ${name}`}
          title={name}
          className="inline-flex items-center gap-2 bg-neutral-900/90 hover:bg-orange-600 border border-neutral-700/80 hover:border-orange-500 text-neutral-200 hover:text-white px-3.5 py-2 transition-all duration-200 font-heading text-xs font-bold tracking-wider uppercase rounded-lg shadow-sm hover:scale-105 active:scale-95"
        >
          <Icon className="w-4 h-4 shrink-0" />
          <span>{name}</span>
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;
