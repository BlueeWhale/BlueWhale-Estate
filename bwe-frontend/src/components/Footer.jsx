import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Share2, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-aureusNavy text-white px-8 md:px-16 pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        
        {/* Brand/About Segment */}
        <div className="md:col-span-2 space-y-4">
          <h2 className="font-serif text-2xl font-bold tracking-widest text-black">
            BlueWhale ESTATE
          </h2>
          <p className="text-stone-400 text-xs font-light leading-relaxed max-w-sm">
            Crafting the future of luxury real estate through architectural excellence and unparalleled market intelligence. Our commitment to distinction is absolute.
          </p>
          <p className="text-stone-500 text-[11px] pt-4">
            © 2026 BlueWhale ESTATE. All rights reserved. MADED BY BLUEWHALE COMPANY.
          </p>
        </div>

        {/* Corporate Directories Navigation */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold tracking-widest uppercase text-stone-300">
            Corporate
          </h4>
          <ul className="space-y-2 text-xs font-light text-stone-400">
            <li><Link to="/about" className="hover:text-aureusGold transition">Investment Guide</Link></li>
            <li><Link to="/properties" className="hover:text-aureusGold transition">Sitemap</Link></li>
            <li><Link to="/contact" className="hover:text-aureusGold transition">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Legal Links & Socials */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold tracking-widest uppercase text-stone-300">
            Legal
          </h4>
          <ul className="space-y-2 text-xs font-light text-stone-400 mb-6">
            <li><Link to="/contact" className="hover:text-aureusGold transition">Terms of Service</Link></li>
            <li><Link to="/contact" className="hover:text-aureusGold transition">Cookie Policy</Link></li>
          </ul>
          
          {/* Actionable Social/Contact Row */}
          <div className="flex items-center space-x-4 text-stone-400 pt-2">
            <a href="#" className="hover:text-white transition" aria-label="Website"><Globe size={16} /></a>
            <a href="whatsapp://send?text=Check out this amazing property!" className="hover:text-white transition" aria-label="Share"><Share2 size={16} /></a>
            <a href="mailto:rishabgoyal345@gmail.com" className="hover:text-white transition" aria-label="Email"><Mail size={16} /></a>
          </div>
        </div>

      </div>
    </footer>
  );
}