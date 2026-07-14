import React from 'react';
import myProfilePic from './../assets/ceo.jpeg';
import { Link } from 'react-router-dom';
import { Search, ChevronLeft, ChevronRight, Award, Shield } from 'lucide-react';

export default function Home() {
  return (
    <div className="w-full bg-aureusCream space-y-24 pb-24">
      
      {/* SECTION 1: HERO DISPLAY & SEARCH DOCK - HEIGHT INCREASED TO 95vh */}
      <section 
        className="relative h-[95vh] w-full bg-cover bg-center flex flex-col justify-center items-center text-white px-6"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80')` 
        }}
      >
        {/* Semi-dark mask overlay */}
        <div className="absolute inset-0 bg-stone-900/50 z-0"></div>

        {/* Hero Content with extra padding bottom to clear the big image space */}
        <div className="relative z-10 text-center max-w-4xl space-y-6 mb-16 animate-fade-in">
          <h1 className="font-serif text-4xl md:text-7xl font-light tracking-wide leading-tight text-white drop-shadow-md">
            Find Your Architectural <br /> Masterpiece
          </h1>
          <p className="text-xs md:text-sm tracking-widest text-stone-200 uppercase font-light">
            Bespoke Residential Assets For Discerning Collectors
          </p>
        </div>

        {/* FLOATING SEARCH CARD UTILITY */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-30 w-full max-w-5xl bg-white shadow-2xl p-6 grid grid-cols-1 md:grid-cols-4 gap-6 items-center border border-stone-100/80">
          
          {/* Location Area */}
          <div className="space-y-1.5 px-2 border-b md:border-b-0 md:border-r border-stone-200 pb-3 md:pb-0">
            <span className="block text-[10px] font-bold uppercase tracking-widest text-stone-400">Location</span>
            <input 
              type="text" 
              placeholder="Bel Air, Los Angeles" 
              className="w-full text-xs text-stone-800 bg-transparent focus:outline-none font-medium placeholder-stone-400" 
            />
          </div>

          {/* Property Type Selector */}
          <div className="space-y-1.5 px-2 border-b md:border-b-0 md:border-r border-stone-200 pb-3 md:pb-0">
            <span className="block text-[10px] font-bold uppercase tracking-widest text-stone-400">Property Type</span>
            <select className="w-full text-xs text-stone-800 bg-white focus:outline-none font-medium cursor-pointer py-0.5">
              <option className="text-stone-800 bg-white">Contemporary Villa</option>
              <option className="text-stone-800 bg-white">Penthouse Suite</option>
              <option className="text-stone-800 bg-white">Historic Estate</option>
            </select>
          </div>

          {/* Budget Range Selector */}
          <div className="space-y-1.5 px-2 border-b md:border-b-0 pb-3 md:pb-0">
            <span className="block text-[10px] font-bold uppercase tracking-widest text-stone-400">Budget Range</span>
            <select className="w-full text-xs text-stone-800 bg-white focus:outline-none font-medium cursor-pointer py-0.5">
              <option className="text-stone-800 bg-white">$5M – $12M</option>
              <option className="text-stone-800 bg-white">$12M – $25M</option>
              <option className="text-stone-800 bg-white">$25M+</option>
            </select>
          </div>

          {/* Premium Search Button */}
          <button className="w-full bg-aureusNavy text-white text-xs font-semibold tracking-widest uppercase py-4 flex items-center justify-center space-x-2 hover:bg-stone-900 transition duration-200 shadow-sm cursor-pointer">
            <Search size={14} />
            <span>SEARCH</span>
          </button>
        </div>
      </section>

      {/* SECTION 2: FEATURED RESIDENCES CATALOG */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-32 space-y-12 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-stone-200 pb-4">
          <div className="space-y-2">
            <span className="text-[10px] font-semibold tracking-widest text-aureusGold uppercase block">Curated Collection</span>
            <h2 className="font-serif text-2xl md:text-3xl text-aureusCharcoal">Featured Residences</h2>
          </div>
          <Link to="/properties" className="text-xs font-medium tracking-widest text-aureusGold hover:underline mt-4 sm:mt-0 uppercase">
            View All Collections →
          </Link>
        </div>

        {/* 3-COLUMN RESPONSIVE PROPERTY GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "The Obsidian Estate", loc: "Bel Air, Los Angeles", price: "$14,500,000", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80", beds: "6 BEDS", baths: "8 BATHS", sqft: "12,400 SQFT" },
            { title: "Luminary Sands Villa", loc: "Malibu, California", price: "$9,250,000", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80", beds: "4 BEDS", baths: "5 BATHS", sqft: "6,800 SQFT" },
            { title: "Château de Azur", loc: "French Riviera, France", price: "$24,000,000", img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80", beds: "10 BEDS", baths: "12 BATHS", sqft: "22,500 SQFT" }
          ].map((item, idx) => (
            <div key={idx} className="bg-white border border-stone-100 group hover:shadow-lg transition duration-300">
              <div className="relative overflow-hidden aspect-4/3">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <span className="absolute top-4 left-4 bg-aureusGold/90 backdrop-blur-sm text-white text-[9px] font-bold tracking-widest px-2 py-1 uppercase">
                  {item.price}
                </span>
              </div>
              <div className="p-6 space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase text-stone-400 tracking-wide">{item.loc}</span>
                  <h3 className="font-serif text-xl text-aureusCharcoal">{item.title}</h3>
                </div>
                <div className="flex justify-between items-center text-[10px] font-medium tracking-wide text-stone-500 border-t border-stone-100 pt-4">
                  <span>{item.beds}</span>
                  <span>{item.baths}</span>
                  <span>{item.sqft}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: ARCHITECTS OF BESPOKE LIVING */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-12">
      <div className="relative aspect-3/4 md:aspect-square w-full max-h-137.5 overflow-hidden">
  <img 
    src={myProfilePic} 
    alt="Executive Representative" 
    className="w-full h-full object-cover object-top shadow-md"
  />
  <div className="absolute bottom-6 left-6 right-6 bg-aureusNavy text-white p-6 backdrop-blur-sm bg-opacity-95 shadow-lg max-w-sm">
    <p className="font-serif text-sm italic font-light leading-relaxed">
      "Excellence is not an act, but a habit."
    </p>
  </div>
</div>

        <div className="space-y-8">
          <div className="space-y-2">
            <span className="text-[10px] font-semibold tracking-widest text-aureusGold uppercase block">Our Philosophy</span>
            <h2 className="font-serif text-3xl md:text-4xl text-aureusCharcoal">Architects of Bespoke Living</h2>
          </div>

          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="p-2 bg-white border border-stone-200 text-aureusGold"><Award size={20} /></div>
              <div>
                <h4 className="text-xs font-semibold tracking-wider text-aureusCharcoal uppercase mb-1">Unrivaled Expertise</h4>
                <p className="text-stone-500 text-xs font-light leading-relaxed">Our advisors possess deep market intelligence and a refined understanding of architectural asset valuation.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="p-2 bg-white border border-stone-200 text-aureusGold"><Shield size={20} /></div>
              <div>
                <h4 className="text-xs font-semibold tracking-wider text-aureusCharcoal uppercase mb-1">Exclusive Portfolio</h4>
                <p className="text-stone-500 text-xs font-light leading-relaxed">Access off-market estates and premium private listings reserved entirely for discerning collectors.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: SINGLE TESTIMONIAL DISPLAY CANVAS */}
      <section className="bg-aureusNavy text-white py-20 px-6 text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto space-y-8 relative z-10">
          <span className="font-serif text-6xl text-aureusGold block opacity-50 select-none">“</span>
          <p className="font-serif text-xl md:text-2xl font-light italic leading-relaxed tracking-wide text-stone-900">
  "BlueWhale Estate redefined what I expected from a luxury real estate partner. Their eye for architectural detail and seamless transaction management process was truly exceptional."
</p>
          <div className="space-y-1">
            <h5 className="text-xs font-semibold tracking-widest uppercase text-aureusGold">HARRISON FORD • WEST BEL AIR ASSET</h5>
          </div>
          <div className="flex justify-center items-center space-x-4 pt-4">
            <button className="p-2 border border-white/20 hover:border-white transition rounded-none text-white cursor-pointer"><ChevronLeft size={16} /></button>
            <button className="p-2 border border-white/20 hover:border-white transition rounded-none text-white cursor-pointer"><ChevronRight size={16} /></button>
          </div>
        </div>
      </section>

    </div>
  );
}