import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignIn = (e) => {
    e.preventDefault();
    // API callback logic will wire up here in Phase 4
    console.log("Authenticating:", { email, password });
  };

  return (
    <div className="w-full min-h-[calc(100vh-80px)] grid grid-cols-1 md:grid-cols-2 bg-white">
      
      {/* LEFT COLUMN: HERO IMAGE OVERLAY */}
      <div 
        className="relative hidden md:flex flex-col justify-between p-12 bg-cover bg-center text-white"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80')` 
        }}
      >
        {/* Subtle Dark Gradient Overlay to match image_7e25db.jpg */}
        <div className="absolute inset-0 bg-linear-to-t from-luxuryNavy/90 via-luxuryNavy/40 to-luxuryNavy/70 z-0"></div>

        {/* Top Content */}
        <div className="relative z-10">
          <span className="font-serif text-sm tracking-[0.3em] uppercase text-amber-200/80">
            Aureus
          </span>
        </div>

        {/* Dynamic Center Typography */}
        <div className="relative z-10 max-w-lg my-auto space-y-6">
          <h1 className="font-serif text-4xl lg:text-5xl font-light leading-tight tracking-wide">
            Architectural distinction, <br />
            <span className="text-aureusGold italic font-normal">seamless investment.</span>
          </h1>
          
          <div className="w-12 h-0.5 bg-aureusGold"></div>
          
          <p className="text-stone-300 text-xs md:text-sm font-light italic leading-relaxed">
            "Luxury is not a matter of wealth, but of precision and the courage to pursue excellence in every structural detail."
          </p>
        </div>

        {/* Bottom Metadata */}
        <div className="relative z-10 flex items-center justify-between text-[10px] tracking-widest text-stone-400 uppercase">
          <span>Est. 2024 • Global Listings</span>
        </div>
      </div>

      {/* RIGHT COLUMN: AUTHENTICATION PANEL */}
      <div className="flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-16 bg-white">
        <div className="max-w-md w-full mx-auto space-y-8">
          
          {/* Header Text */}
          <div className="space-y-3">
            <h2 className="font-serif text-3xl md:text-4xl text-aureusCharcoal tracking-wide">
              Welcome Back
            </h2>
            <p className="text-stone-500 text-xs md:text-sm font-light leading-relaxed">
              Please enter your credentials to access your exclusive portfolio and private listings.
            </p>
          </div>

          {/* Form Stack */}
          <form onSubmit={handleSignIn} className="space-y-6 pt-4">
            
            {/* Email Field */}
            <div className="space-y-2">
              <label className="block text-[10px] font-semibold uppercase tracking-widest text-stone-500">
                Email Address
              </label>
              <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="client@aureus.com"
                required
                className="w-full bg-transparent border-b border-stone-300 py-2 text-sm text-aureusCharcoal focus:outline-none focus:border-aureusGold font-light placeholder-stone-300 transition"
              />
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="block text-[10px] font-semibold uppercase tracking-widest text-stone-500">
                  Password
                </label>
                <a href="#" className="text-[10px] font-medium tracking-wide text-aureusGold hover:text-aureusGoldHover transition">
                  Forgot Password?
                </a>
              </div>
              <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full bg-transparent border-b border-stone-300 py-2 text-sm text-aureusCharcoal focus:outline-none focus:border-aureusGold font-light placeholder-stone-300 transition"
              />
            </div>

            {/* Sign In CTA Button */}
            <button 
              type="submit"
              className="w-full bg-aureusNavy text-white text-xs font-semibold tracking-widest uppercase py-4 hover:bg-stone-900 transition shadow-sm mt-4"
            >
              Sign In
            </button>
          </form>

          {/* Social Divider */}
          <div className="relative my-8 flex items-center justify-center">
            <div className="absolute w-full border-t border-stone-200"></div>
            <span className="relative bg-white px-4 text-[10px] tracking-widest uppercase text-stone-400">
              Or Continue With
            </span>
          </div>

          {/* OAuth Buttons row */}
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center space-x-2 border border-stone-200 py-3 rounded-none hover:bg-stone-50 transition text-xs font-medium tracking-wide text-stone-700">
              {/* Google Simplified Icon */}
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12 5.04c1.64 0 3.12.56 4.28 1.67l3.2-3.2C17.52 1.58 14.92 1 12 1 7.35 1 3.4 3.65 1.5 7.5l3.86 3C6.3 7.63 8.92 5.04 12 5.04z"/>
                <path fill="#4285F4" d="M23.5 12.25c0-.82-.07-1.6-.2-2.35H12v4.45h6.45c-.28 1.47-1.12 2.72-2.38 3.57v2.96h3.84c2.25-2.07 3.59-5.13 3.59-8.63z"/>
                <path fill="#FBBC05" d="M5.36 14.5c-.24-.72-.38-1.49-.38-2.3s.14-1.58.38-2.3L1.5 6.9C.54 8.84 0 11.02 0 12.3s.54 3.46 1.5 5.4l3.86-3.2z"/>
                <path fill="#34A853" d="M12 23c3.24 0 5.97-1.07 7.96-2.92l-3.84-2.96c-1.09.73-2.5 1.16-4.12 1.16-3.08 0-5.7-2.59-6.64-5.46L1.5 15.78C3.4 19.65 7.35 23 12 23z"/>
              </svg>
              <span>GOOGLE</span>
            </button>
            
            <button className="flex items-center justify-center space-x-2 border border-stone-200 py-3 rounded-none hover:bg-stone-50 transition text-xs font-medium tracking-wide text-stone-700">
              {/* Apple Simplified Icon */}
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.21.67-2.93 1.49-.62.69-1.16 1.84-1.01 2.96 1.12.09 2.27-.57 2.95-1.39z"/>
              </svg>
              <span>APPLE</span>
            </button>
          </div>

          {/* Registration Prompt Footer */}
          <div className="text-center text-xs font-light text-stone-600 pt-4">
            Don't have an account?{' '}
            <Link to="/contact" className="text-aureusGold font-normal hover:underline block mt-1 sm:inline sm:mt-0">
              Inquire for Membership
            </Link>
          </div>

        </div>
      </div>

    </div>
  );
}