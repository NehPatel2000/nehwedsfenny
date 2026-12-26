import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { GaneshIcon } from './GaneshIcon';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FBF7ED]/95 backdrop-blur-md shadow-sm border-b border-[#92916F]/30 py-3'
          : 'bg-[#FBF7ED]/80 backdrop-blur-sm border-b border-[#493A36]/10 py-4 text-[#493A36]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand / Couple Name */}
        <a href="#main" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-full bg-[#A52A3A] text-[#92916F] border border-[#92916F]/50 flex items-center justify-center shadow-sm group-hover:bg-[#871F30] transition-colors">
            <GaneshIcon className="w-5 h-5 text-[#92916F]" />
          </div>
          <div>
            <span className="font-serif-display text-xl sm:text-2xl font-bold tracking-tight text-[#493A36] block leading-tight">
              Neh <span className="text-[#A52A3A] italic font-normal">&</span> Fenny
            </span>
          </div>
        </a>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center justify-end gap-5">
          <a
            href="#schedule"
            className="inline-flex items-center py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#493A36]/80 transition-colors hover:text-[#A52A3A]"
          >
            Schedule
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="sm:hidden p-2 rounded-lg text-[#493A36] hover:bg-[#493A36]/5"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#FBF7ED] border-b border-[#92916F]/30 px-5 pt-4 pb-6 space-y-3 shadow-xl">
          <a
            href="#schedule"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#493A36] border-b border-[#493A36]/10"
          >
            Schedule (Day 1 & 2)
          </a>
        </div>
      )}
    </header>
  );
};
