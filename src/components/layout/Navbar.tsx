import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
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
    { name: 'About', href: '/#about' },
    { name: 'Stats', href: '/#stats' },
    { name: 'Vehicle', href: '/#vehicle' },
    { name: 'The Garage', href: '/#garage' },
    { name: 'Team', href: '/#team' },
    { name: 'Alumni', href: '/alumni', isRoute: true },
    { name: 'Sponsors', href: '/#sponsors' },
    { name: 'Join Us', href: '/#recruit' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-black/90 backdrop-blur-md border-neutral-800/80 py-3.5 shadow-2xl'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent border-transparent py-5'
      }`}
    >
      <Container className="flex items-center justify-between">
        {/* Logo / Brand */}
        <Link to="/#hero" className="flex items-center gap-3 group">
          <img
            src="/images/team_knox_logo.png"
            alt="Team KNOx"
            width={1024}
            height={403}
            className="h-10 sm:h-12 w-auto object-contain filter drop-shadow-md group-hover:scale-105 transition-transform"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className="font-heading text-sm lg:text-base font-extrabold text-white hover:text-orange-500 tracking-widest uppercase transition-colors duration-200 drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white hover:text-orange-500 transition-colors p-2 -mr-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </Container>

      {/* Mobile Navigation Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-xl border-b border-neutral-800 px-6 py-8 flex flex-col gap-6 absolute top-full left-0 right-0 shadow-2xl">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className="font-heading text-lg font-bold text-neutral-200 hover:text-orange-500 tracking-widest uppercase transition-colors duration-150"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
