import React, { useState } from 'react';
import { Phone, Mail, ArrowRight } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    assetType: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // API backend endpoint logic hooks up here in Phase 4
    console.log("Submitting Inquiry payload:", formData);
  };

  return (
    <div className="w-full min-h-[calc(100vh-80px)] bg-linear-to-tr from-[#e3f2fd] via-[#f7f5f0] to-[#e0f7fa] py-16 px-6 md:px-12 flex items-center">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start w-full">
        
        {/* LEFT COLUMN: DIRECTORIES & SOCIAL DIALOGUE */}
        <div className="lg:col-span-5 space-y-12">
          
          {/* Main Title Banner Block */}
          <div className="space-y-4">
            <h1 className="font-serif text-4xl md:text-5xl text-aureusCharcoal tracking-wide leading-tight">
              Let's Discuss Your <br /> Next Investment
            </h1>
            <div className="w-16 h-0.5 bg-aureusGold"></div>
          </div>

          {/* Global Office Addresses Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
            <div className="space-y-2">
              <span className="block text-[10px] font-semibold tracking-widest text-stone-400 uppercase">Global Offices</span>
              <h3 className="font-serif text-lg text-aureusCharcoal">London</h3>
              <p className="text-stone-500 text-xs font-light leading-relaxed">
                15 Savile Row, Mayfair<br />
                London W1S 3PJ, United Kingdom
              </p>
            </div>

            <div className="space-y-2">
              <span className="block text-[10px] font-semibold tracking-widest text-stone-400 uppercase">Global Offices</span>
              <h3 className="font-serif text-lg text-aureusCharcoal">New York</h3>
              <p className="text-stone-500 text-xs font-light leading-relaxed">
                730 Fifth Avenue, 18th Floor<br />
                New York, NY 10019, USA
              </p>
            </div>
          </div>

          {/* Direct Channels Intermediaries */}
          <div className="space-y-4 pt-2">
            <span className="block text-[10px] font-semibold tracking-widest text-stone-400 uppercase">Direct Channels</span>
            <div className="space-y-3">
              <a href="tel:+442079460123" className="flex items-center space-x-3 text-xs font-medium text-aureusCharcoal hover:text-aureusGold transition">
                <Phone size={14} className="text-aureusGold" />
                <span>+91 96257 02007</span>
              </a>
              <a href="mailto:invest@aureusestate.com" className="flex items-center space-x-3 text-xs font-medium text-aureusCharcoal hover:text-aureusGold transition">
                <Mail size={14} className="text-aureusGold" />
                <span>invest@aureusestate.com</span>
              </a>
            </div>
          </div>

          {/* Social Dialogue Anchor Row */}
          <div className="space-y-3 pt-2">
            <span className="block text-[10px] font-semibold tracking-widest text-stone-400 uppercase">Social Dialogue</span>
            <div className="flex space-x-4 items-center text-stone-600">
              {/* Inline SVG for LinkedIn - Zero Dependency Error */}
              <a href="#" className="hover:text-aureusGold transition" aria-label="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a href="#" className="hover:text-aureusGold transition text-xs font-semibold tracking-wider" aria-label="Instagram">IG</a>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: FLOATING WHITE FORM CONTAINER */}
        <div className="lg:col-span-7 bg-white shadow-xl border border-stone-100 p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-8">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {/* Full Name Input Box */}
              <div className="space-y-1">
                <label className="block text-[10px] font-semibold uppercase tracking-widest text-stone-400">Full Name</label>
                <input 
                  type="text" 
                  name="fullName"
                  placeholder="Arthur P. Morgan" 
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent border-b border-stone-200 py-2 text-xs text-aureusCharcoal focus:outline-none focus:border-aureusGold font-light placeholder-stone-300 transition"
                />
              </div>

              {/* Email Address Input Box */}
              <div className="space-y-1">
                <label className="block text-[10px] font-semibold uppercase tracking-widest text-stone-400">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  placeholder="a.morgan@finance.com" 
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent border-b border-stone-200 py-2 text-xs text-aureusCharcoal focus:outline-none focus:border-aureusGold font-light placeholder-stone-300 transition"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {/* Phone Number Input Box */}
              <div className="space-y-1">
                <label className="block text-[10px] font-semibold uppercase tracking-widest text-stone-400">Phone Number</label>
                <input 
                  type="tel" 
                  name="phone"
                  placeholder="+1 (212) 555-0198" 
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-stone-200 py-2 text-xs text-aureusCharcoal focus:outline-none focus:border-aureusGold font-light placeholder-stone-300 transition"
                />
              </div>

              {/* Property Select Input Option Box */}
              <div className="space-y-1">
                <label className="block text-[10px] font-semibold uppercase tracking-widest text-stone-400">Property of Interest</label>
                <select 
                  name="assetType"
                  value={formData.assetType}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent border-b border-stone-200 py-2.5 text-xs text-aureusCharcoal focus:outline-none focus:border-aureusGold font-light transition cursor-pointer"
                >
                  <option value="" disabled>Select an Asset Type</option>
                  <option value="contemporary-villa">Contemporary Villa</option>
                  <option value="penthouse-suite">Penthouse Suite</option>
                  <option value="historic-estate">Historic Estate</option>
                </select>
              </div>
            </div>

            {/* Message Area Panel Input Box */}
            <div className="space-y-1">
              <label className="block text-[10px] font-semibold uppercase tracking-widest text-stone-400">Message</label>
              <textarea 
                name="message"
                rows="4"
                placeholder="How may our advisors assist with your architectural distinction?" 
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full bg-transparent border-b border-stone-200 py-2 text-xs text-aureusCharcoal focus:outline-none focus:border-aureusGold font-light placeholder-stone-300 resize-none transition"
              ></textarea>
            </div>

            {/* Form Action Submit Action Link Button CTA */}
            <div className="space-y-4 pt-4">
              <button 
                type="submit" 
                className="w-full bg-aureusNavy text-white text-xs font-semibold tracking-widest uppercase py-4 flex items-center justify-center space-x-2 hover:bg-stone-900 transition shadow-sm"
              >
                <span>Send Inquiry</span>
                <ArrowRight size={14} />
              </button>
              
              <p className="text-[10px] font-light text-center text-stone-400 leading-relaxed">
                Your information is handled with the highest level of confidentiality. Our Privacy Policy applies.
              </p>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
}