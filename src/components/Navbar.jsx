'use client';

import { useState, useEffect } from 'react';

/* ============================================
   NAVBAR COMPONENT
   Sticky navigation with transparent-to-white
   scroll effect. Mobile hamburger menu with
   smooth dropdown animation.
   ============================================ */

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Academics', href: '#academics' },
  { name: 'Facilities', href: '#facilities' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Admissions', href: '#admissions' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo & School Name */}
          <a href="#home" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-primary-700 rounded-full flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <span className="text-white font-heading font-bold text-lg md:text-xl">
                D
              </span>
            </div>
            <div className="hidden sm:block">
              <h1
                className={`font-heading font-bold text-sm md:text-base leading-tight transition-colors ${
                  isScrolled ? 'text-primary-700' : 'text-white'
                }`}
              >
                Dolphin International
              </h1>
              <p
                className={`text-xs transition-colors ${
                  isScrolled ? 'text-gray-500' : 'text-white/80'
                }`}
              >
                School, Indore
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 hover:bg-primary-50 ${
                  isScrolled
                    ? 'text-gray-700 hover:text-primary-700'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.name}
              </a>
            ))}
            <a href="#admissions" className="ml-4 btn-accent text-sm !px-5 !py-2.5">
              Admissions Open
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <div
          className={`lg:hidden transition-all duration-300 overflow-hidden ${
            isMobileMenuOpen ? 'max-h-[500px] pb-4' : 'max-h-0'
          }`}
        >
          <div className="bg-white rounded-xl shadow-xl p-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-4 py-2.5 text-gray-700 hover:text-primary-700 hover:bg-primary-50 rounded-lg font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#admissions"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block mt-2 btn-accent text-center text-sm"
            >
              Admissions Open
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
