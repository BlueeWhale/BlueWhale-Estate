import React, { useState } from 'react';
import { Phone, Mail, Star, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

// Assets Imports
import image1 from '../assets/ceo.jpeg';
import image2 from '../assets/hoa.jpeg';
import image3 from '../assets/gsd.png';
import image4 from '../assets/cdc.jpeg';

export default function Agents() {
  const [activeTab, setActiveTab] = useState('Global Partners');

  const categories = ['Global Partners', 'Investment Specialists', 'Design Consultants'];

  // Sabhi curators ka details unke personal numbers aur emails ke sath
  const curators = [
    { 
      name: "Rishabh Kumar", 
      role: "AI & Tech Specialist", 
      location: "India", 
      exp: "Fresh Perspective", 
      quote: "Innovating the intersection of technology and premium digital spaces.", 
      img: image1,
      phone: "+919625702007",
      whatsapp: "919625702007",
      email: "rishabgoyal345@gmail.com"
    },
    { 
      name: "Aprajeita Pplaha", 
      role: "Global Director", 
      location: "India", 
      exp: "12+ Years Experience", 
      quote: "Specializing in Grade-II listed estates and contemporary penthouses.", 
      img: image2,
      phone: "+919999999999", // Change with real number
      whatsapp: "919999999999", // Change with real number
      email: "aprajeita.p@example.com"
    },
    { 
      name: "Anmol Gautam", 
      role: "Senior Advisor", 
      location: "India", 
      exp: "20+ Years Experience", 
      quote: "Facilitating complex cross-border transactions for elite investors.", 
      img: image3,
      phone: "+918888888888", // Change with real number
      whatsapp: "918888888888", // Change with real number
      email: "anmol.gautam@example.com"
    },
    { 
      name: "MD Rizavi", 
      role: "Portfolio Specialist", 
      location: "India", 
      exp: "10+ Years Experience", 
      quote: "Bridging Eastern heritage with Western investment structures.", 
      img: image4,
      phone: "+917777777777", // Change with real number
      whatsapp: "917777777777", // Change with real number
      email: "md.rizavi@example.com"
    },
    { 
      name: "Alexander Wright", 
      role: "Heritage Partner", 
      location: "Paris", 
      exp: "25+ Years Experience", 
      quote: "Unlocking the historical value of Europe's most significant châteaux.", 
      img: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=500&q=80",
      phone: "+33123456789", 
      whatsapp: "33123456789",
      email: "alexander.w@example.com"
    },
    { 
      name: "Isabella Moretti", 
      role: "Luxury Liaison", 
      location: "Milan", 
      exp: "18+ Years Experience", 
      quote: "Providing a seamless transition for the world's most discerning collectors.", 
      img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80",
      phone: "+39123456789", 
      whatsapp: "39123456789",
      email: "isabella.m@example.com"
    }
  ];

  return (
    <div className="w-full bg-aureusCream space-y-16 pb-24">
      
      {/* PAGE HEADER */}
      <section className="text-center pt-16 px-6 max-w-4xl mx-auto space-y-4">
        <span className="text-[10px] font-semibold tracking-[0.25em] text-aureusGold uppercase block">The Inner Circle</span>
        <h1 className="font-serif text-3xl md:text-5xl text-aureusCharcoal tracking-wide">
          Our Expert Curators
        </h1>
        <p className="text-stone-500 text-xs md:text-sm font-light leading-relaxed max-w-2xl mx-auto">
          Guided by architectural passion and investment foresight, our agents represent the pinnacle of global real estate expertise.
        </p>
      </section>

      {/* CATEGORY FILTER PILLS */}
      <section className="flex justify-center items-center px-6">
        <div className="bg-stone-200/60 p-1 rounded-none flex space-x-1 border border-stone-200">
          {categories.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-[10px] font-semibold tracking-wider uppercase transition duration-200 rounded-none ${
                activeTab === tab 
                  ? 'bg-white text-aureusCharcoal shadow-sm' 
                  : 'text-stone-500 hover:text-aureusCharcoal'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </section>

      {/* CURATORS GRID - Ab saare 6 log hamesha yahan show honge */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {curators.map((agent, idx) => (
          <div key={idx} className="bg-white border border-stone-100 flex flex-col justify-between group hover:shadow-md transition duration-300">
            
            {/* Image Frame Container */}
            <div className="relative aspect-4/5 bg-stone-100 overflow-hidden">
              <img 
                src={agent.img} 
                alt={agent.name} 
                className="w-full h-full object-cover group-hover:scale-101 transition duration-500"
              />
              <span className="absolute bottom-4 left-4 bg-aureusNavy text-white text-[9px] font-bold tracking-widest px-2.5 py-1 uppercase">
                {agent.location}
              </span>
            </div>

            {/* Content Details Block */}
            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-serif text-xl text-aureusCharcoal tracking-wide">{agent.name}</h3>
                    <p className="text-aureusGold text-[10px] font-semibold tracking-wider uppercase">{agent.role}</p>
                  </div>
                  <div className="flex text-aureusGold space-x-0.5">
                    {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
                  </div>
                </div>
                <p className="text-stone-500 text-xs font-light italic leading-relaxed pt-2">
                  "{agent.quote}"
                </p>
              </div>

              {/* Communication Channels Connected Dynamically */}
              <div className="flex items-center justify-between border-t border-stone-100 pt-4 mt-auto">
                <span className="text-[10px] text-stone-400 uppercase font-medium tracking-wide">
                  {agent.exp}
                </span>
                
                <div className="flex space-x-2">
                  {/* Phone Call Link */}
                  <a 
                    href={agent.phone ? `tel:${agent.phone}` : '#'} 
                    className="p-2 border border-stone-200 text-stone-600 hover:text-aureusGold hover:border-aureusGold transition"
                    title={`Call ${agent.name}`}
                  >
                    <Phone size={12} />
                  </a>

                  {/* WhatsApp Link */}
                  <a 
                    href={agent.whatsapp ? `https://wa.me/${agent.whatsapp}` : '#'} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="p-2 border border-stone-200 text-stone-600 hover:text-aureusGold hover:border-aureusGold transition"
                    title={`WhatsApp ${agent.name}`}
                  >
                    <MessageCircle size={12} />
                  </a>

                  {/* Email Link */}
                  <a 
                    href={agent.email ? `mailto:${agent.email}` : '#'} 
                    className="p-2 border border-stone-200 text-stone-600 hover:text-aureusGold hover:border-aureusGold transition"
                    title={`Email ${agent.name}`}
                  >
                    <Mail size={12} />
                  </a>
                </div>
              </div>

            </div>
          </div>
        ))}
      </section>

      {/* PRIVATE CONSULTATION ACCENT BLOCK */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-8">
        <div className="bg-linear-to-r from-aureusNavy via-[#06142c] to-aureusNavy text-white p-8 md:p-12 flex flex-col md:flex-row justify-between items-start md:items-center space-y-6 md:space-y-0 border border-white/5">
          <div className="space-y-2 max-w-xl">
            <h3 className="font-serif text-2xl tracking-wide">Request a Private Consultation</h3>
            <p className="text-stone-400 text-xs font-light leading-relaxed">
              Our agents are available for global travel and virtual sessions to discuss your architectural investment portfolio.
            </p>
          </div>
          <Link 
            to="/contact" 
            className="bg-[#F3E5D8] text-aureusCharcoal text-xs font-semibold tracking-widest uppercase px-6 py-4 hover:bg-white transition whitespace-nowrap"
          >
            Inquire Now
          </Link>
        </div>
      </section>

    </div>
  );
}