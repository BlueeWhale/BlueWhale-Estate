import React, { useState } from 'react';
// 🔥 Import Link from Router
import { Link } from 'react-router-dom'; 
import { Heart, Search, SlidersHorizontal, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';

export default function Properties() {
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [bedrooms, setBedrooms] = useState('');
  const [bathrooms, setBathrooms] = useState('');

  // 📑 Pagination State: Active Page track karne ke liye
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3; // Har page par exact 3 properties dikhenge

  const mockProperties = [
    { id: 1, title: "Bel Air Sanctuary", loc: "Bel Air, Los Angeles", price: 12850000, img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80", beds: 6, baths: 8, sqft: "12,400 SQFT", featured: true },
    { id: 2, title: "Oceanfront Heights", loc: "Oceanfront Heights, Malibu", price: 5250000, img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80", beds: 4, baths: 5, sqft: "4,800 SQFT", featured: false },
    { id: 3, title: "The Penthouse", loc: "The Penthouse, Upper East Side", price: 21400000, img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80", beds: 5, baths: 6, sqft: "8,200 SQFT", featured: true },
    { id: 4, title: "The Obsidian Estate", loc: "Bel Air, Los Angeles", price: 14500000, img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80", beds: 6, baths: 8, sqft: "12,400 SQFT", featured: false },
    { id: 5, title: "Luminary Sands Villa", loc: "Malibu, California", price: 9250000, img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80", beds: 4, baths: 5, sqft: "6,800 SQFT", featured: true },
    { id: 6, title: "Château de Azur", loc: "French Riviera, France", price: 24000000, img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80", beds: 10, baths: 12, sqft: "22,500 SQFT", featured: false },
    { id: 7, title: "The Beverly Crest", loc: "Beverly Hills, California", price: 16500000, img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80", beds: 5, baths: 7, sqft: "9,800 SQFT", featured: false },
    { id: 8, title: "Modernist Concrete Cube", loc: "Seattle, Washington", price: 7800000, img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80", beds: 3, baths: 4, sqft: "5,200 SQFT", featured: false },
    { id: 9, title: "Eco-Luxury Alpine Retreat", loc: "Aspen, Colorado", price: 18500000, img: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80", beds: 5, baths: 6, sqft: "8,900 SQFT", featured: true },
    { id: 10, title: "The Glass Pavilion", loc: "Miami, Florida", price: 11200000, img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80", beds: 4, baths: 4, sqft: "6,100 SQFT", featured: false },
    { id: 11, title: "Highland Stone Manor", loc: "Edinburgh, Scotland", price: 8900000, img: "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=800&q=80", beds: 6, baths: 6, sqft: "7,500 SQFT", featured: false },
    { id: 12, title: "Kyoto Minimalist Oasis", loc: "Kyoto, Japan", price: 13400000, img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80", beds: 3, baths: 3, sqft: "4,200 SQFT", featured: true }
  ];

  const handleResetFilters = () => {
    setSearchQuery(''); setPriceRange(''); setBedrooms(''); setBathrooms(''); setCurrentPage(1);
  };

  const filteredProperties = mockProperties.filter((property) => {
    const matchesSearch = property.title.toLowerCase().includes(searchQuery.toLowerCase()) || property.loc.toLowerCase().includes(searchQuery.toLowerCase());
    let matchesPrice = true;
    if (priceRange === '0-10m') matchesPrice = property.price <= 10000000;
    else if (priceRange === '10m-20m') matchesPrice = property.price > 10000000 && property.price <= 20000000;
    else if (priceRange === '20m+') matchesPrice = property.price > 20000000;
    const matchesBeds = bedrooms ? property.beds >= parseInt(bedrooms) : true;
    const matchesBaths = bathrooms ? property.baths >= parseInt(bathrooms) : true;
    return matchesSearch && matchesPrice && matchesBeds && matchesBaths;
  });

  const totalPages = Math.ceil(filteredProperties.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProperties = filteredProperties.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber); window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full bg-aureusCream min-h-screen px-6 md:px-12 py-12 space-y-12 animate-fade-in block">
      <div className="max-w-7xl mx-auto text-center flex flex-col items-center justify-center space-y-4 pt-8 pb-4">
        <h1 className="font-serif text-3xl md:text-5xl text-aureusCharcoal tracking-wide">Exclusive Collection</h1>
        <div className="w-16 h-px bg-aureusGold opacity-60 my-1"></div>
        <p className="text-stone-500 text-xs md:text-sm font-light max-w-2xl leading-relaxed mx-auto">Discover an anthology of the world's most prestigious architectural marvels.</p>
      </div>

      <div className="max-w-7xl mx-auto bg-white shadow-md border border-stone-100 p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-4 relative flex items-center bg-stone-50 border border-stone-200 px-3 py-3 focus-within:border-aureusGold transition rounded-none">
          <Search size={16} className="text-stone-400 mr-2 shrink-0" />
          <input type="text" placeholder="Search by location..." value={searchQuery} onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }} className="w-full bg-transparent text-xs text-aureusCharcoal focus:outline-none placeholder-stone-400" />
        </div>
        <div className="lg:col-span-2 border border-stone-200 bg-white px-3 py-3 focus-within:border-aureusGold transition rounded-none">
          <select value={priceRange} onChange={(e) => { setPriceRange(e.target.value); setCurrentPage(1); }} className="w-full bg-transparent cursor-pointer uppercase text-[10px] font-medium text-stone-700"><option value="">Price Range</option><option value="0-10m">$0 – $10M</option><option value="10m-20m">$10M – $20M</option><option value="20m+">$20M+</option></select>
        </div>
        <div className="lg:col-span-2 border border-stone-200 bg-white px-3 py-3 focus-within:border-aureusGold transition rounded-none">
          <select value={bedrooms} onChange={(e) => { setBedrooms(e.target.value); setCurrentPage(1); }} className="w-full bg-transparent cursor-pointer uppercase text-[10px] font-medium text-stone-700"><option value="">Bedrooms</option><option value="3">3+</option><option value="5">5+</option><option value="8">8+</option></select>
        </div>
        <div className="lg:col-span-2 border border-stone-200 bg-white px-3 py-3 focus-within:border-aureusGold transition rounded-none">
          <select value={bathrooms} onChange={(e) => { setBathrooms(e.target.value); setCurrentPage(1); }} className="w-full bg-transparent cursor-pointer uppercase text-[10px] font-medium text-stone-700"><option value="">Bathrooms</option><option value="3">3+</option><option value="5">5+</option><option value="8">8+</option></select>
        </div>
        <div className="lg:col-span-2 flex space-x-2 w-full">
          <button onClick={handleResetFilters} title="Reset" className="p-3 border border-stone-200 text-stone-500 hover:bg-stone-50 cursor-pointer transition rounded-none"><RotateCcw size={14} /></button>
          <button className="flex-1 bg-aureusNavy text-white text-[11px] font-semibold tracking-widest uppercase py-3.5 hover:bg-stone-900 shadow-md cursor-pointer transition rounded-none active:scale-[0.98]">
            <SlidersHorizontal size={12} className="text-aureusGold" />
            <span>REFINE</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
        {currentProperties.length > 0 ? (
          currentProperties.map((property) => (
            // 🔥 Corrected: LAP CARD IN <Link> tag to handle routing click and cursor pointer
            <Link 
              key={property.id} 
              to={`/properties/${property.id}`} // dynamic path definition
              className="bg-white border border-stone-100 flex flex-col group hover:shadow-lg transition duration-300 rounded-none cursor-pointer overflow-hidden"
            >
              <div className="relative aspect-4/3 overflow-hidden bg-stone-100">
                <img src={property.img} alt={property.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                {property.featured && (<span className="absolute top-4 left-4 bg-aureusGold text-white text-[9px] font-bold tracking-widest px-2.5 py-1 uppercase shadow-sm">Featured</span>)}
                {/* Save icon handled separately with e.preventDefault to not trigger link click */}
                <button 
                  onClick={(e) => { e.preventDefault(); /* handle save logic */ }}
                  className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full text-aureusCharcoal hover:text-red-500 hover:bg-white transition shadow-sm z-10"
                ><Heart size={14} /></button>
              </div>
              <div className="p-6 grow flex flex-col justify-between space-y-4">
                <div className="space-y-1">
                  <h3 className="font-serif text-2xl text-aureusCharcoal tracking-wide font-normal">${property.price.toLocaleString()}</h3>
                  <p className="text-stone-500 text-xs font-light tracking-wide">{property.title}, {property.loc}</p>
                </div>
                <div className="flex justify-between items-center text-[10px] font-medium tracking-widest text-stone-400 border-t border-stone-100 pt-4 uppercase"><span>{property.beds} BEDS</span><span>{property.baths} BATHS</span><span>{property.sqft}</span></div>
              </div>
            </Link>
          ))
        ) : (
          <div className="col-span-1 md:col-span-3 text-center py-16 bg-white space-y-3"><p className="font-serif text-xl text-stone-600">No matching preference found.</p><button onClick={handleResetFilters} className="text-xs text-aureusGold underline uppercase tracking-widest font-medium">Clear Filters</button></div>
        )}
      </div>

      {totalPages > 1 && (
        <div className="max-w-7xl mx-auto flex justify-center items-center space-x-2 pt-12 animate-fade-in-long">
          <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} className="p-2.5 border border-stone-200 bg-white cursor-pointer transition disabled:opacity-40 disabled:cursor-not-allowed rounded-none"><ChevronLeft size={14} /></button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
            <button key={pageNum} onClick={() => handlePageChange(pageNum)} className={`px-4 py-2 border text-xs font-semibold cursor-pointer transition rounded-none ${currentPage === pageNum ? 'border-aureusNavy bg-aureusNavy text-white' : 'border-stone-200 bg-white text-stone-700 font-normal'}`}>{pageNum < 10 ? `0${pageNum}` : pageNum}</button>
          ))}
          <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} className="p-2.5 border border-stone-200 bg-white cursor-pointer transition disabled:opacity-40 disabled:cursor-not-allowed rounded-none"><ChevronRight size={14} /></button>
        </div>
      )}
    </div>
  );
}