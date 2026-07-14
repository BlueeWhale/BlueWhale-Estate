import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="w-full bg-white/90 backdrop-blur-md border-b border-stone-200 sticky top-0 z-50 px-6 md:px-12 py-4 flex items-center justify-between">
      
      {/* Brand Branding Logo */}
      <Link to="/" className="font-serif text-xl md:text-2xl font-bold tracking-widest text-aureusCharcoal hover:opacity-80 transition whitespace-nowrap">
        BlueWhale Estates
      </Link>

      {/* Center Nav Links */}
      <div className="hidden md:flex items-center space-x-8 text-xs font-semibold tracking-widest text-aureusCharcoal">
        <Link to="/" className="hover:text-aureusGold transition border-b border-transparent hover:border-aureusGold pb-1">
          HOME
        </Link>
        <Link to="/properties" className="hover:text-aureusGold transition border-b border-transparent hover:border-aureusGold pb-1">
          PROPERTIES
        </Link>
        <Link to="/agents" className="hover:text-aureusGold transition border-b border-transparent hover:border-aureusGold pb-1">
          AGENTS
        </Link>
        <Link to="/about" className="hover:text-aureusGold transition border-b border-transparent hover:border-aureusGold pb-1">
          ABOUT
        </Link>
        <Link to="/contact" className="hover:text-aureusGold transition border-b border-transparent hover:border-aureusGold pb-1">
          CONTACT
        </Link>
        <Link to="/login" className="hover:text-aureusGold transition border-b border-transparent hover:border-aureusGold pb-1">
          LOGIN
        </Link>
      </div>

      {/* Right Side Actions - Premium Dark Navy Button */}
      <div className="flex items-center">
        <Link 
          to="/login" 
          className="bg-aureusNavy text-white text-[11px] font-semibold tracking-widest px-6 py-3 uppercase hover:bg-stone-900 transition duration-200 whitespace-nowrap shadow-sm"
        >
          Agent Portal
        </Link>
      </div>

    </nav>
  );
}