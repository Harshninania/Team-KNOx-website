import React from 'react';
import Container from '../ui/Container';

export const Footer: React.FC = () => {
  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Stats', href: '#stats' },
    { name: 'Vehicle', href: '#vehicle' },
    { name: 'The Garage', href: '#garage' },
    { name: 'Team', href: '#team' },
    { name: 'Sponsors', href: '#sponsors' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Join Us', href: '#recruit' },
  ];

  return (
    <footer className="bg-surface border-t border-neutral-800/80 py-16 font-body text-base text-text-muted">
      <Container className="grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/images/team_knox_logo.png"
              alt="Team KNOx"
              className="h-12 w-auto object-contain"
            />
          </div>
          <span className="font-heading text-xl font-black text-text-primary tracking-wide">
            Team KNOx
          </span>
          <p className="text-sm leading-relaxed">
            Official BAJA SAE off-road racing team building high-performance All-Terrain Vehicles.
          </p>
          <p className="text-xs text-text-muted/60">
            © 2009-{new Date().getFullYear()} Team KNOx. All rights reserved.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display text-sm font-bold text-text-primary uppercase tracking-widest mb-4">Quick Links</h4>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="hover:text-accent transition-colors">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-display text-sm font-bold text-text-primary uppercase tracking-widest mb-4 font-bold">Workshop</h4>
          <p className="text-sm leading-relaxed mb-2">
            Team KNOx Workshop,<br />
            Roorkee, Uttarakhand - 247667
          </p>
          <p className="text-sm text-accent font-semibold">teamknox@iitr.ac.in</p>
        </div>

        {/* Socials */}
        <div>
          <h4 className="font-display text-sm font-bold text-text-primary uppercase tracking-widest mb-4">Follow Us</h4>
          <div className="flex flex-wrap gap-2">
            <a href="#" className="bg-background hover:bg-accent hover:text-background border border-neutral-800 hover:border-accent px-3.5 py-2 transition-all font-display text-xs font-bold tracking-wider uppercase rounded">
              IG
            </a>
            <a href="#" className="bg-background hover:bg-accent hover:text-background border border-neutral-800 hover:border-accent px-3.5 py-2 transition-all font-display text-xs font-bold tracking-wider uppercase rounded">
              LI
            </a>
            <a href="#" className="bg-background hover:bg-accent hover:text-background border border-neutral-800 hover:border-accent px-3.5 py-2 transition-all font-display text-xs font-bold tracking-wider uppercase rounded">
              YT
            </a>
            <a href="#" className="bg-background hover:bg-accent hover:text-background border border-neutral-800 hover:border-accent px-3.5 py-2 transition-all font-display text-xs font-bold tracking-wider uppercase rounded">
              FB
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
