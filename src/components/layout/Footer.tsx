import React from 'react';
import { Link } from 'react-router-dom';
import Container from '../ui/Container';
import SocialLinks from '../ui/SocialLinks';
import { CONTACT_INFO } from '../../data/content';

export const Footer: React.FC = () => {
  const quickLinks = [
    { name: 'About', href: '/#about' },
    { name: 'Stats', href: '/#stats' },
    { name: 'Vehicle', href: '/#vehicle' },
    { name: 'The Garage', href: '/#garage' },
    { name: 'Team', href: '/#team' },
    { name: 'Alumni', href: '/alumni' },
    { name: 'Sponsors', href: '/#sponsors' },
    { name: 'Join Us', href: '/#recruit' },
  ];

  return (
    <footer className="bg-[#0c0c0d] border-t border-neutral-800/80 py-16 font-body text-base text-neutral-300">
      <Container className="grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/images/team_knox_logo.png"
              alt="Team KNOx Logo"
              width={1024}
              height={403}
              loading="lazy"
              decoding="async"
              className="h-12 w-auto object-contain filter drop-shadow-md"
            />
          </div>
          <span className="font-heading text-xl font-black text-white tracking-wider">
            Team KNOx
          </span>
          <p className="text-sm leading-relaxed text-neutral-300">
            Official BAJA SAE off-road racing team building high-performance All-Terrain Vehicles.
          </p>
          <p className="text-xs text-neutral-400">
            © 2009-{new Date().getFullYear()} Team KNOx. All rights reserved.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading text-sm font-bold text-white uppercase tracking-widest mb-4">
            Quick Links
          </h4>
          <ul className="grid grid-cols-2 gap-2.5 text-sm">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.href}
                  className="text-neutral-300 hover:text-orange-500 transition-colors duration-200 font-medium inline-block"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-heading text-sm font-bold text-white uppercase tracking-widest mb-4">
            Workshop
          </h4>
          <p className="text-sm leading-relaxed text-neutral-300 mb-2">
            Team KNOx Workshop,<br />
            Roorkee, Uttarakhand - 247667
          </p>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="text-sm text-orange-500 hover:text-orange-400 font-semibold transition-colors duration-200 hover:underline inline-block"
          >
            {CONTACT_INFO.email}
          </a>
        </div>

        {/* Socials */}
        <div>
          <h4 className="font-heading text-sm font-bold text-white uppercase tracking-widest mb-4">
            Follow Us
          </h4>
          <SocialLinks />
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
