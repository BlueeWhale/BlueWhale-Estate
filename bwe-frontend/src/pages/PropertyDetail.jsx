import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Bed, Bath, Maximize, MapPin, Shield, Star, Compass, X, Calendar, Clock } from 'lucide-react';

export default function PropertyDetail() {
  const { id } = useParams();
  const [activeImage, setActiveImage] = useState(0);
  
  // States for Booking Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isBooked, setIsBooked] = useState(false);

  // 1. Mock data array
  const mockProperties = [
    { 
      id: 1, 
      title: "Bel Air Sanctuary", 
      loc: "Bel Air, Los Angeles", 
      price: 12850000, 
      img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80", 
      beds: 6, 
      baths: 8, 
      sqft: "12,400 SQFT", 
      featured: true,
      desc: "An architectural masterpiece nestled in the heart of Bel Air. This sanctuary offers unparalleled panoramic views of the city skyline, complete with a private infinity pool, a state-of-the-art home theater, and bespoke automated luxury systems throughout.",
      interiors: [
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1600566752229-126219f44541?auto=format&fit=crop&w=800&q=80"
      ]
    },
    { 
      id: 2, 
      title: "Oceanfront Heights", 
      loc: "Oceanfront Heights, Malibu", 
      price: 5250000, 
      img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80", 
      beds: 4, 
      baths: 5, 
      sqft: "4,800 SQFT", 
      featured: false,
      desc: "Perched majestically over the Pacific Coast, this Malibu coastal estate features floor-to-ceiling glass walls, wrap-around sundecks, and private direct access to an exclusive white-sand beach layout.",
      interiors: [
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80"
      ]
    },
    { 
      id: 3, 
      title: "The Penthouse", 
      loc: "The Penthouse, Upper East Side", 
      price: 21400000, 
      img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80", 
      beds: 5, 
      baths: 6, 
      sqft: "8,200 SQFT", 
      featured: true,
      desc: "Soaring high above Manhattan, this legendary penthouse presents multi-generational luxury with direct private elevator entry, imported Italian marble finishing, and an extensive rooftop terrace.",
      interiors: [
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80"
      ]
    }
  ];

  // 2. URL ki ID se single property object filter karein
  const property = mockProperties.find(p => p.id === parseInt(id));

  if (!property) {
    return (
      <div className="min-h-screen bg-aureusCream flex flex-col items-center justify-center space-y-4">
        <h2 className="font-serif text-2xl text-stone-700">Property Not Found</h2>
        <Link to="/properties" className="text-sm text-aureusGold underline uppercase tracking-widest font-medium">
          Back to Collection
        </Link>
      </div>
    );
  }

  const allImages = [property.img, ...(property.interiors || [])];

  // Handle Form Submission Logic
  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mocking API delay for scheduling meeting
    setTimeout(() => {
      setIsSubmitting(false);
      setIsBooked(true);
      
      // Aap yahan direct input data pass kar sakte ho integration ke liye:
      console.log(`Meeting scheduled for ${property.title} on ${bookingDate} at ${bookingTime}`);
    }, 1800);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setIsBooked(false);
    setBookingDate('');
    setBookingTime('');
  };

  return (
    <div className="w-full bg-aureusCream min-h-screen px-6 md:px-12 py-12 relative">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* BACK TO CATALOG NAVIGATION */}
        <Link to="/properties" className="inline-flex items-center space-x-2 text-stone-500 hover:text-aureusCharcoal transition text-xs tracking-widest font-medium uppercase">
          <ArrowLeft size={14} />
          <span>Back to Collection</span>
        </Link>

        {/* MAIN TWO-COLUMN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT SIDE: VIRTUAL INTERIOR GALLERY */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-16/10 overflow-hidden bg-stone-100 border border-stone-100 shadow-md">
              <img 
                src={allImages[activeImage]} 
                alt={`${property.title} View`} 
                className="w-full h-full object-cover transition-all duration-500"
              />
            </div>
            
            {/* INTERIOR IMAGES THUMBNAILS ROW */}
            <div className="grid grid-cols-4 gap-4">
              {allImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(index)}
                  className={`aspect-4/3 overflow-hidden border-2 bg-stone-100 transition cursor-pointer ${
                    activeImage === index ? 'border-aureusGold shadow-sm' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={image} alt="Interior chunk" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE: PREMIUM INFORMATIONAL METABLOCK */}
          <div className="lg:col-span-5 space-y-8 bg-white p-8 border border-stone-100 shadow-sm flex flex-col justify-between">
            <div className="space-y-6">
              <div className="space-y-2 border-b border-stone-100 pb-4">
                <span className="text-[10px] font-bold tracking-widest text-aureusGold uppercase bg-stone-50 px-2.5 py-1">
                  Private Listing
                </span>
                <h1 className="font-serif text-3xl md:text-4xl text-aureusCharcoal tracking-wide pt-2">
                  {property.title}
                </h1>
                <p className="text-stone-500 text-xs font-light flex items-center">
                  <MapPin size={12} className="mr-1 text-stone-400" /> {property.loc}
                </p>
              </div>

              {/* Price Tag */}
              <div className="space-y-1">
                <p className="text-xs text-stone-400 uppercase tracking-widest font-medium">Value Assessment</p>
                <h2 className="font-serif text-3xl text-aureusCharcoal">
                  ${property.price.toLocaleString()}
                </h2>
              </div>

              {/* Core Metric Specification Badges */}
              <div className="grid grid-cols-3 gap-2 py-4 border-t border-b border-stone-100 text-center">
                <div className="p-3 bg-stone-50 flex flex-col items-center justify-center">
                  <Bed size={16} className="text-stone-500 mb-1" />
                  <span className="text-[10px] text-stone-400 block uppercase">Beds</span>
                  <span className="text-xs font-semibold text-stone-700">{property.beds}</span>
                </div>
                <div className="p-3 bg-stone-50 flex flex-col items-center justify-center">
                  <Bath size={16} className="text-stone-500 mb-1" />
                  <span className="text-[10px] text-stone-400 block uppercase">Baths</span>
                  <span className="text-xs font-semibold text-stone-700">{property.baths}</span>
                </div>
                <div className="p-3 bg-stone-50 flex flex-col items-center justify-center">
                  <Maximize size={16} className="text-stone-500 mb-1" />
                  <span className="text-[10px] text-stone-400 block uppercase">Area</span>
                  <span className="text-xs font-semibold text-stone-700">{property.sqft.split(' ')[0]}</span>
                </div>
              </div>

              {/* Detailed Narrative Paragraph */}
              <div className="space-y-2">
                <h4 className="text-[11px] font-bold tracking-widest text-stone-700 uppercase">Architectural Narrative</h4>
                <p className="text-stone-500 text-xs font-light leading-relaxed">
                  {property.desc}
                </p>
              </div>
            </div>

            {/* ACTION BUTTON FOR TOUR SCHEDULE */}
            <button 
              onClick={() => setIsModalOpen(true)}
              className="w-full bg-aureusNavy text-white text-xs font-semibold tracking-widest uppercase py-4 hover:bg-stone-900 transition shadow-md cursor-pointer active:scale-[0.99]"
            >
              Request Private Showing
            </button>
          </div>
        </div>
      </div>

      {/* LUXURY POPUP MODAL FOR SCHEDULING */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-opacity">
          <div className="bg-white max-w-md w-full p-8 border border-stone-100 shadow-2xl relative rounded-sm space-y-6 animate-in fade-in zoom-in-95 duration-200">
            
            {/* Close Icon Button */}
            <button 
              onClick={closeModal} 
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-700 transition"
            >
              <X size={18} />
            </button>

            {!isBooked ? (
              <>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold tracking-widest text-aureusGold uppercase">Private Invitation</span>
                  <h3 className="font-serif text-2xl text-aureusCharcoal">Schedule Showing</h3>
                  <p className="text-xs text-stone-400 font-light">Experience luxury personal touring for <strong className="text-stone-600 font-medium">{property.title}</strong>.</p>
                </div>

                <form onSubmit={handleBookingSubmit} className="space-y-4 pt-2">
                  {/* Date Input field */}
                  <div className="space-y-1 relative">
                    <label className="text-[10px] text-stone-500 font-semibold uppercase tracking-wider block">Select Date</label>
                    <div className="relative">
                      <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
                      <input 
                        type="date" 
                        required
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-200 text-xs py-3 pl-10 pr-4 text-stone-700 focus:outline-none focus:border-aureusGold uppercase tracking-wider" 
                      />
                    </div>
                  </div>

                  {/* Time Input field */}
                  <div className="space-y-1 relative">
                    <label className="text-[10px] text-stone-500 font-semibold uppercase tracking-wider block">Preferred Time</label>
                    <div className="relative">
                      <Clock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
                      <input 
                        type="time" 
                        required
                        value={bookingTime}
                        onChange={(e) => setBookingTime(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-200 text-xs py-3 pl-10 pr-4 text-stone-700 focus:outline-none focus:border-aureusGold" 
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-aureusGold text-white text-xs font-semibold tracking-widest uppercase py-4 hover:bg-stone-900 transition shadow-md disabled:bg-stone-300 disabled:cursor-not-allowed pt-4"
                  >
                    {isSubmitting ? "Securing Slot..." : "Confirm Reservation"}
                  </button>
                </form>
              </>
            ) : (
              /* SUCCESS STATE DISPLAY */
              <div className="text-center py-6 space-y-4">
                <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center mx-auto">
                  <Shield size={24} className="text-emerald-600" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl text-aureusCharcoal">Showing Reserved</h3>
                  <p className="text-xs text-stone-500 font-light leading-relaxed">
                    Your request has been successfully dispatched. A private concierge will contact you shortly to confirm your itinerary for <strong className="font-medium text-stone-700">{bookingDate}</strong> at <strong className="font-medium text-stone-700">{bookingTime}</strong>.
                  </p>
                </div>
                <button 
                  onClick={closeModal}
                  className="mt-4 text-xs font-bold text-aureusGold tracking-widest uppercase underline hover:text-stone-900 transition"
                >
                  Close Window
                </button>
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
}