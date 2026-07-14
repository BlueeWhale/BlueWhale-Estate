import React, { useState, useEffect } from 'react';
import image1 from '../assets/ceo.jpeg';
import image2 from '../assets/hoa.jpeg';
import image3 from '../assets/gsd.png';
import image4 from '../assets/cdc.jpeg';
import { Link } from 'react-router-dom';
import { Search, ChevronLeft, ChevronRight, Award, Shield } from 'lucide-react';

export default function About() {
  const backgroundImages = [
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750',
    'https://images.unsplash.com/photo-1613490493576-7fde63acd811',
    'https://images.unsplash.com/photo-1613977257363-707ba9348227',
    'https://images.unsplash.com/photo-1513694203232-719a280e022f',
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb',
    'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b'
  ];

  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  // Next image par jaane ka function
  const handleNext = () => {
    setCurrentImgIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
  };

  // Previous image par jaane ka function
  const handlePrev = () => {
    setCurrentImgIndex((prevIndex) => 
      prevIndex === 0 ? backgroundImages.length - 1 : prevIndex - 1
    );
  };

  // Automatic slide change logic
  useEffect(() => {
    const interval = setInterval(handleNext, 5000); // Har 5 second mein change
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-aureusCream space-y-24 pb-24">
      
      {/* HEADER BANNER SECTION WITH INVISIBLE CLICK CHEVRONS */}
      <section className="relative text-white py-24 px-6 text-center border-b border-stone-200 overflow-hidden min-h-100 flex items-center justify-center.">
        
        {/* Dynamic Image Layer */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-in-out scale-105"
          style={{ backgroundImage: `url('${backgroundImages[currentImgIndex]}')` }}
        ></div>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/45 pointer-events-none"></div>

        {/* ================= INVISIBLE CLICKABLE ZONES ================= */}
        {/* Left Invisible Zone (Click karne par pichli photo aayegi) */}
        <button 
          onClick={handlePrev} 
          className="absolute left-0 top-0 bottom-0 w-1/4 z-20 cursor-w-resize bg-transparent focus:outline-none"
          title="Previous Image"
          aria-label="Previous Image"
        />

        {/* Right Invisible Zone (Click karne par agli photo aayegi) */}
        <button 
          onClick={handleNext} 
          className="absolute right-0 top-0 bottom-0 w-1/4 z-20 cursor-e-resize bg-transparent focus:outline-none"
          title="Next Image"
          aria-label="Next Image"
        />
        {/* ============================================================= */}

        {/* Content Container (z-30 diya taaki text and buttons par click kaam kare, layout kharab na ho) */}
        <div className="relative z-30 max-w-3xl mx-auto space-y-4 pointer-events-auto">
          <h1 className="font-serif text-4xl md:text-5xl font-light tracking-wide leading-tight select-none">
            Defining Architectural Distinction
          </h1>
          <p className="text-stone-200 text-xs md:text-sm font-light max-w-xl mx-auto leading-relaxed tracking-wide select-none">
            Where legacy meets modern investment. We curate the world's most exceptional properties for those who demand the extraordinary.
          </p>
        </div>
      </section>

      {/* EDITORIAL STORY ROW */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 space-y-6">
          <span className="text-[10px] font-semibold tracking-widest text-aureusGold uppercase block">Our Heritage</span>
          <h2 className="font-serif text-3xl text-aureusCharcoal tracking-wide leading-tight">
            A Legacy of Curated Excellence
          </h2>
          <p className="text-stone-500 text-xs font-light leading-relaxed">
            Founded in London, Aureus Estate emerged from a simple blueprint: to bridge the gap between high-end architectural art and sound asset investment. What began as a boutique firm has expanded into a global authority on luxury living.
          </p>
          <p className="text-stone-500 text-xs font-light leading-relaxed">
            We don’t just sell properties; we facilitate the acquisition of architectural masterpieces. Our history is built on the trust of individuals who see property not just as an asset, but as a reflection of their distinct identity.
          </p>
        </div>

        {/* Dynamic Offset Visual Overlap */}
        <div className="lg:col-span-7 relative pt-8 lg:pt-0">
          <div className="aspect-4/3 w-full bg-stone-100">
            <img 
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80" 
              alt="Luxury minimal interior" 
              className="w-full h-full object-cover shadow-sm"
            />
          </div>
          {/* Floating Text Accent Box */}
          <div className="absolute bottom-6 -left-6 bg-white p-6 border-l-2 border-aureusGold shadow-md max-w-sm hidden sm:block">
            <p className="font-serif text-xs italic text-aureusCharcoal leading-relaxed">
              "Architecture is a visual art, and the buildings speak for themselves."
            </p>
          </div>
        </div>
      </section>

      {/* MISSION & VISION TWIN DISPLAY CANVAS */}
      <section className="bg-aureusNavy text-white py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 divide-y md:divide-y-0 md:divide-x divide-white/10">
          
          {/* Our Mission */}
          <div className="space-y-4 pt-6 md:pt-0">
            <span className="text-[10px] font-semibold tracking-widest text-black uppercase block">01 / Purpose</span>
            <h3 className="font-serif text-2xl tracking-wide text-black">Our Mission</h3>
            <p className="text-stone-400 text-xs font-light leading-relaxed max-w-md">
              To provide an unparalleled brokerage experience by sourcing architectural rarities that offer both aesthetic fulfillment and enduring financial value for the global elite.
            </p>
          </div>

          {/* Our Vision */}
          <div className="space-y-4 pt-8 md:pt-0 md:pl-12">
            <span className="text-[10px] font-semibold tracking-widest text-black uppercase block">02 / Future</span>
            <h3 className="font-serif text-2xl tracking-wide text-black">Our Vision</h3>
            <p className="text-stone-400 text-xs font-light leading-relaxed max-w-md">
              To be the definitive global benchmark for architectural distinction in real estate, fostering a world where every residence is a curated masterpiece.
            </p>
          </div>

        </div>
      </section>

      {/* METRIC CORNER NUMBERS */}
      <section className="max-w-5xl mx-auto px-6 grid grid-cols-3 gap-4 text-center">
        <div className="space-y-1">
          <span className="block font-serif text-3xl md:text-4xl text-aureusCharcoal font-light">$4.8B+</span>
          <span className="block text-[9px] uppercase tracking-widest text-stone-400 font-medium">Cumulative Sales</span>
        </div>
        <div className="space-y-1">
          <span className="block font-serif text-3xl md:text-4xl text-aureusCharcoal font-light">25+</span>
          <span className="block text-[9px] uppercase tracking-widest text-stone-400 font-medium">Countries Served</span>
        </div>
        <div className="space-y-1">
          <span className="block font-serif text-3xl md:text-4xl text-aureusCharcoal font-light">300+</span>
          <span className="block text-[9px] uppercase tracking-widest text-stone-400 font-medium">Exclusive Listings</span>
        </div>
      </section>

      {/* FOUNDING LEADERSHIP SECTION */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 space-y-12 pt-12">
        <div className="text-center space-y-2">
          <span className="text-[10px] font-semibold tracking-widest text-aureusGold uppercase block">Leadership</span>
          <h2 className="font-serif text-2xl md:text-3xl text-aureusCharcoal">The Minds Behind BlueWhale</h2>
        </div>

        {/* 4-COLUMN TEAM GRID */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* 1. CEO Card */}
          <div className="space-y-3 group text-center lg:text-left">
            <div className="aspect-3/4 bg-stone-100 overflow-hidden shadow-sm border border-stone-200/60">
              <img 
                src={image1} 
                alt="Rishabh Kumar - Chief Executive Officer" 
                className="w-full h-full object-cover object-top filter grayscale hover:grayscale-0 transition duration-500 ease-in-out cursor-pointer"
              />
            </div>
            <div className="space-y-0.5">
              <h4 className="font-serif text-lg text-aureusCharcoal">Rishabh Kumar</h4>
              <p className="text-stone-400 text-[10px] uppercase tracking-wider font-medium">Chief Executive Officer</p>
            </div>
          </div>

          {/* 2. Aprajeita Pplaha */}
          <div className="space-y-3 group text-center lg:text-left">
            <div className="aspect-3/4 bg-stone-100 overflow-hidden">
              <img src={image2} alt="Aprajeita Pplaha" className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition duration-500" />
            </div>
            <div className="space-y-0.5">
              <h4 className="font-serif text-lg text-aureusCharcoal">Aprajeita Pplaha</h4>
              <p className="text-stone-400 text-[10px] uppercase tracking-wider font-medium">Head of Acquisitions</p>
            </div>
          </div>

          {/* 3. Anmol Gautam */}
          <div className="space-y-3 group text-center lg:text-left">
            <div className="aspect-3/4 bg-stone-100 overflow-hidden">
              <img src={image3} alt="Anmol Gautam" className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition duration-500" />
            </div>
            <div className="space-y-0.5">
              <h4 className="font-serif text-lg text-aureusCharcoal">Anmol Gautam</h4>
              <p className="text-stone-400 text-[10px] uppercase tracking-wider font-medium">Global Strategy Director</p>
            </div>
          </div>

          {/* 4. MD Rizavi */}
          <div className="space-y-3 group text-center lg:text-left">
            <div className="aspect-3/4 bg-stone-100 overflow-hidden">
              <img src={image4} alt="MD Rizavi" className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition duration-500" />
            </div>
            <div className="space-y-0.5">
              <h4 className="font-serif text-lg text-aureusCharcoal">MD Rizavi</h4>
              <p className="text-stone-400 text-[10px] uppercase tracking-wider font-medium">Chief Design Consultant</p>
            </div>
          </div>

        </div>
      </section>

      {/* LOWER CALL TO ACTION BRACE */}
      <section className="max-w-4xl mx-auto px-6 text-center space-y-6 pt-12">
        <h3 className="font-serif text-2xl text-aureusCharcoal font-normal">Begin Your Legacy</h3>
        <p className="text-stone-500 text-xs font-light max-w-md mx-auto leading-relaxed">
          Our advisors are ready to guide you through a world of architectural distinction. Let us find your next architectural masterpiece.
        </p>
        <div className="flex justify-center space-x-4 pt-2">
          <button className="bg-aureusNavy text-white text-[10px] font-semibold tracking-widest uppercase px-6 py-3.5 hover:bg-stone-900 transition">
            Consult An Expert
          </button>
          <button className="border border-stone-300 bg-transparent text-aureusCharcoal text-[10px] font-semibold tracking-widest uppercase px-6 py-3.5 hover:bg-stone-50 transition">
            View Portfolio
          </button>
        </div>
      </section>

    </div>
  );
}