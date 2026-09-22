import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Container from '../ui/Container';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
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
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md border-neutral-800/80 py-4 shadow-xl'
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <Container className="flex items-center justify-between">
        {/* Logo / Brand */}
        <a href="#hero" className="flex items-center gap-3 group">
          <img
            src="/images/team_knox_logo.png"
            alt="Team KNOx"
            className="h-10 sm:h-12 w-auto object-contain filter drop-shadow-md group-hover:scale-105 transition-transform"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 lg:gap-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-heading text-sm lg:text-base font-bold text-text-primary hover:text-accent tracking-wider uppercase transition-colors duration-150"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-text-primary hover:text-accent transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Container>

      {/* Mobile Navigation Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-background/98 backdrop-blur-lg border-b border-neutral-800 px-6 py-8 flex flex-col gap-6 absolute top-full left-0 right-0 shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-display text-lg text-text-muted hover:text-accent tracking-widest uppercase transition-colors duration-150"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
