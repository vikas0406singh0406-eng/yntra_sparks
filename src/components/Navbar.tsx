import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import gsap from 'gsap';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  // Mobile menu GSAP animation
  useEffect(() => {
    if (isOpen) {
      gsap.fromTo(
        mobileMenuRef.current,
        { height: 0, opacity: 0 },
        { height: 'auto', opacity: 1, duration: 0.4, ease: 'power3.out' }
      );
    }
  }, [isOpen]);

  // Handle active link underline
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-200/60 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-11 h-11 bg-white rounded-xl shadow-md border border-slate-100 flex items-center justify-center p-1.5 transition-transform duration-300 group-hover:scale-105">
              <img 
                src="/logo.png" 
                alt="Yntra Sparks Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl font-bold tracking-tight text-brand-blue flex items-center gap-1">
                Yntra <span className="text-brand-orange">Sparks</span>
              </span>
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest leading-none">
                Experience Science
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className="relative py-2 text-sm font-semibold text-slate-600 hover:text-brand-orange transition-colors"
              >
                {link.name}
                {isActive(link.path) && (
                  <div className="absolute left-1/2 -translate-x-1/2 bottom-0 h-0.5 w-6 bg-brand-orange rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Action Button */}
          <div className="hidden md:flex items-center gap-4">
            <Link 
              to="/contact" 
              className="bg-brand-orange hover:bg-brand-orange-hover text-white text-xs sm:text-sm font-bold py-3 px-6 rounded-xl shadow-md shadow-brand-orange/15 hover:shadow-brand-orange/25 flex items-center gap-1.5 cursor-pointer"
            >
              Get a Kit
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              ref={triggerRef}
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-brand-orange p-2 rounded-lg"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div 
          ref={mobileMenuRef}
          className="md:hidden bg-white/95 border-b border-slate-100 overflow-hidden shadow-inner"
        >
          <div className="px-4 pt-4 pb-6 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-xl text-base font-bold transition-all ${
                  isActive(link.path) 
                    ? 'bg-brand-orange/5 text-brand-orange' 
                    : 'text-slate-700 hover:bg-slate-50 hover:text-brand-orange'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-3 px-4">
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white text-center block font-bold py-3 px-6 rounded-xl shadow-md shadow-brand-orange/10 cursor-pointer"
              >
                Get a Kit
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
export default Navbar;
