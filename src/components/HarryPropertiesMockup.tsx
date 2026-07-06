import React, { useState } from 'react';
import { 
  Home, 
  Search, 
  Filter, 
  MapPin, 
  Bed, 
  Bath, 
  Car, 
  Smartphone, 
  Laptop, 
  Send, 
  CheckCircle, 
  MessageSquare, 
  PhoneCall, 
  X, 
  Menu,
  ChevronRight,
  DollarSign,
  Building,
  ArrowRight,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Property {
  id: string;
  title: string;
  price: string;
  type: 'sale' | 'rent';
  location: string;
  beds: number;
  baths: number;
  parking: number;
  image: string;
  description: string;
}

const SAMPLE_PROPERTIES: Property[] = [
  {
    id: 'hp1',
    title: 'Luxury 5-Bed Sandton Estate',
    price: 'R 4,850,000',
    type: 'sale',
    location: 'Morningside, Sandton',
    beds: 5,
    baths: 4.5,
    parking: 3,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=400',
    description: 'A breathtaking architectural masterpiece featuring a gourmet chef kitchen, infinity pool, and integrated smart home systems.'
  },
  {
    id: 'hp2',
    title: 'Modern Midrand Apartment',
    price: 'R 12,500 / pm',
    type: 'rent',
    location: 'Waterfall City, Midrand',
    beds: 2,
    baths: 2,
    parking: 2,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=400',
    description: 'Sleek, executive lifestyle apartment with state-of-the-art finishes, central lagoon access, and top-tier security.'
  },
  {
    id: 'hp3',
    title: 'Exquisite Kempton Park House',
    price: 'R 2,950,000',
    type: 'sale',
    location: 'Glen Marais, Kempton Park',
    beds: 4,
    baths: 3,
    parking: 2,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=400',
    description: 'Perfect family home situated in an exclusive secure estate. Features a spacious pet-friendly garden, lapa, and solar backup power.'
  },
  {
    id: 'hp4',
    title: 'Chic Atlantic Seaboard Loft',
    price: 'R 19,500 / pm',
    type: 'rent',
    location: 'Green Point, Cape Town',
    beds: 1,
    baths: 1,
    parking: 1,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=400',
    description: 'Impeccably finished industrial-style loft with direct mountain and sea vistas, secure access, and fiber connection.'
  }
];

export default function HarryPropertiesMockup() {
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [filter, setFilter] = useState<'all' | 'sale' | 'rent'>('all');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [isInquirySent, setIsInquirySent] = useState(false);
  const [isSending, setIsSending] = useState(false);

  // Filter listings based on chosen type and search text
  const filteredProperties = SAMPLE_PROPERTIES.filter(p => {
    const matchesFilter = filter === 'all' || p.type === filter;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleSendInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryEmail) return;
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setIsInquirySent(true);
      setTimeout(() => {
        setIsInquirySent(false);
        setSelectedProperty(null);
        setInquiryName('');
        setInquiryEmail('');
      }, 2500);
    }, 1200);
  };

  return (
    <div className="w-full flex flex-col items-center bg-transparent select-none">
      {/* Device View Controller */}
      <div className="flex gap-1 bg-[#0F172A]/90 backdrop-blur p-1 rounded-full border border-white/10 shadow-lg mb-4 z-20">
        <button
          onClick={() => setDevice('desktop')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${
            device === 'desktop' 
              ? 'bg-[#EAB308] text-slate-950 shadow-md' 
              : 'text-slate-300 hover:text-white hover:bg-white/5'
          }`}
        >
          <Laptop className="h-3.5 w-3.5" />
          Desktop View
        </button>
        <button
          onClick={() => setDevice('mobile')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${
            device === 'mobile' 
              ? 'bg-[#EAB308] text-slate-950 shadow-md' 
              : 'text-slate-300 hover:text-white hover:bg-white/5'
          }`}
        >
          <Smartphone className="h-3.5 w-3.5" />
          Mobile View
        </button>
      </div>

      {/* DEVICE FRAME CONTEXT */}
      <div className="relative w-full flex items-center justify-center">
        
        {/* DESKTOP BROWSER FRAME */}
        {device === 'desktop' && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-[580px] h-[380px] bg-[#0F172A] rounded-xl border border-slate-800 shadow-2xl flex flex-col overflow-hidden text-slate-100"
          >
            {/* Browser Tab Header */}
            <div className="flex items-center justify-between px-3 py-2 bg-slate-900 border-b border-slate-800">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 bg-red-500 rounded-full" />
                <div className="w-2.5 h-2.5 bg-yellow-500 rounded-full" />
                <div className="w-2.5 h-2.5 bg-green-500 rounded-full" />
                <div className="ml-2 bg-slate-850 px-3 py-0.5 rounded text-[9px] font-mono text-slate-400 border border-slate-800 flex items-center gap-1">
                  <span className="w-1 h-1 bg-green-500 rounded-full animate-pulse" />
                  harryproperties.co.za
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[8px] font-mono text-slate-500">Local Time: 12:00</span>
              </div>
            </div>

            {/* Simulated Desktop Site Content */}
            <div className="flex-1 overflow-y-auto no-scrollbar bg-slate-950 text-slate-100 flex flex-col relative">
              
              {/* Navbar */}
              <nav className="sticky top-0 bg-[#0B251E]/95 backdrop-blur-md px-4 py-2 flex justify-between items-center border-b border-[#0F3F34] z-10">
                <div className="flex items-center gap-2">
                  <svg viewBox="0 0 100 60" className="w-8 h-5 flex-shrink-0">
                    {/* Green leaf background */}
                    <path d="M50 5 C75 15, 75 45, 50 55 C25 45, 25 15, 50 5 Z" fill="#22C55E" opacity="0.8" />
                    {/* Red Roof */}
                    <polygon points="10,38 50,12 90,38" fill="#EF4444" stroke="#000" strokeWidth="1.5" />
                    {/* Yellow Window Area */}
                    <rect x="42" y="34" width="16" height="16" fill="#FACC15" />
                    <line x1="50" y1="34" x2="50" y2="50" stroke="#000" strokeWidth="1" />
                    <line x1="42" y1="42" x2="58" y2="42" stroke="#000" strokeWidth="1" />
                  </svg>
                  <span className="text-[9px] font-extrabold tracking-widest text-[#22C55E] uppercase">
                    TLOTLEGO <span className="text-white">HARRY PROPERTIES</span>
                  </span>
                </div>
                <div className="flex items-center gap-3 text-[8.5px] font-bold uppercase text-slate-300">
                  <span className="text-[#22C55E] cursor-pointer">Home</span>
                  <span className="hover:text-white cursor-pointer">About</span>
                  <span className="hover:text-[#22C55E] cursor-pointer">Properties</span>
                  <span className="hover:text-white cursor-pointer">Services</span>
                  <span className="hover:text-white cursor-pointer">Contact Us</span>
                </div>
              </nav>

              {/* Hero Header Banner */}
              <div className="relative py-7 px-4 bg-gradient-to-b from-slate-900 to-[#0A221C] border-b border-[#0F3F34] overflow-hidden flex flex-col items-center text-center">
                <div className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none mix-blend-overlay" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600')" }} />
                
                <h1 className="text-sm sm:text-base font-serif tracking-normal text-white max-w-[400px]">
                  Welcome to Tlotlego Harry Properties
                </h1>
                <p className="text-[9px] text-slate-300 mt-1 max-w-[320px] font-light">
                  Your journey to finding a place to call home starts here.
                </p>

                {/* Main Teal/Green Search Panel */}
                <div className="mt-4 w-full max-w-[360px] bg-[#093D35]/95 backdrop-blur p-3 rounded border border-[#0F5F52] shadow-xl text-center flex flex-col items-center">
                  <h3 className="text-white text-[10.5px] font-bold tracking-tight mb-2">Find Your Perfect Home</h3>
                  
                  <div className="w-full flex gap-1">
                    <div className="flex-1 flex items-center gap-1.5 bg-white px-2 py-1 rounded">
                      <Search className="h-3 w-3 text-[#093D35]" />
                      <input 
                        type="text" 
                        placeholder="City, town or suburb..." 
                        className="bg-transparent text-[8.5px] text-slate-800 placeholder-slate-400 outline-none w-full font-medium"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                    <button className="bg-[#FF4A52] hover:bg-[#e03d45] text-white text-[8px] font-extrabold uppercase tracking-wider px-3.5 py-1 rounded flex items-center gap-1 transition-all shadow">
                      Search
                    </button>
                  </div>
                  
                  {/* Filter Subtags */}
                  <div className="w-full flex justify-between gap-1.5 mt-2 text-[7px] text-slate-300 font-medium">
                    <span className="flex items-center gap-0.5 bg-black/20 px-1 py-0.5 rounded cursor-pointer hover:text-white">Price ▾</span>
                    <span className="flex items-center gap-0.5 bg-black/20 px-1 py-0.5 rounded cursor-pointer hover:text-white">Type ▾</span>
                    <span className="flex items-center gap-0.5 bg-black/20 px-1 py-0.5 rounded cursor-pointer hover:text-white">Bedrooms ▾</span>
                    <span className="flex items-center gap-0.5 bg-black/20 px-1 py-0.5 rounded cursor-pointer hover:text-white">Bathrooms ▾</span>
                    <span className="flex items-center gap-0.5 bg-black/20 px-1 py-0.5 rounded cursor-pointer hover:text-white">More filters ▾</span>
                  </div>
                </div>
              </div>

              {/* Listings Controls */}
              <div className="px-4 py-3 flex justify-between items-center bg-slate-950 border-b border-slate-900">
                <h3 className="text-[10px] font-black tracking-wider uppercase text-slate-400">Featured Listings</h3>
                <div className="flex gap-1 bg-slate-900 p-0.5 rounded border border-slate-800">
                  {(['all', 'sale', 'rent'] as const).map(t => (
                    <button
                      key={t}
                      onClick={() => setFilter(t)}
                      className={`text-[8px] font-extrabold uppercase px-2.5 py-0.5 rounded transition-all ${
                        filter === t 
                          ? 'bg-[#EAB308] text-slate-950' 
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {t === 'all' ? 'All' : t === 'sale' ? 'For Sale' : 'To Rent'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid of properties */}
              <div className="flex-1 p-4 grid grid-cols-2 gap-3.5 bg-slate-950">
                {filteredProperties.length === 0 ? (
                  <div className="col-span-2 py-8 text-center text-[10px] text-slate-500 italic">
                    No properties matching your criteria
                  </div>
                ) : (
                  filteredProperties.map(prop => (
                    <div 
                      key={prop.id}
                      className="bg-slate-900/40 border border-slate-850 rounded-lg overflow-hidden group/item flex flex-col hover:border-[#EAB308]/40 transition-all cursor-pointer relative"
                      onClick={() => setSelectedProperty(prop)}
                    >
                      {/* Property Image & Tag */}
                      <div className="relative aspect-[16/10] bg-slate-950 overflow-hidden">
                        <img 
                          src={prop.image} 
                          alt={prop.title} 
                          className="w-full h-full object-cover group-hover/item:scale-105 transition-transform duration-500" 
                          referrerPolicy="no-referrer"
                        />
                        <span className={`absolute top-1.5 left-1.5 text-[7px] font-black uppercase px-2 py-0.5 rounded-full shadow ${
                          prop.type === 'sale' ? 'bg-indigo-600 text-white' : 'bg-[#EAB308] text-slate-950'
                        }`}>
                          {prop.type === 'sale' ? 'For Sale' : 'To Rent'}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="p-2.5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-1">
                            <h4 className="text-[9px] font-bold text-white leading-tight truncate w-full group-hover/item:text-[#EAB308] transition-colors">
                              {prop.title}
                            </h4>
                          </div>
                          <div className="flex items-center gap-1 text-[8px] text-slate-400 mt-0.5">
                            <MapPin className="h-2 w-2 text-[#EAB308]" />
                            <span className="truncate">{prop.location}</span>
                          </div>
                        </div>

                        <div className="mt-2.5 pt-2 border-t border-slate-800/60 flex justify-between items-center">
                          <span className="text-[10px] font-extrabold text-[#EAB308]">
                            {prop.price}
                          </span>
                          
                          {/* Property Badges */}
                          <div className="flex gap-1.5 text-[8px] text-slate-400 font-mono">
                            <span className="flex items-center gap-0.5">
                              <Bed className="h-2 w-2" />
                              {prop.beds}
                            </span>
                            <span className="flex items-center gap-0.5">
                              <Bath className="h-2 w-2" />
                              {prop.baths}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Inquiry Overlay / Modal Drawer */}
              <AnimatePresence>
                {selectedProperty && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4 z-20"
                  >
                    <motion.div 
                      initial={{ scale: 0.9, y: 10 }}
                      animate={{ scale: 1, y: 0 }}
                      exit={{ scale: 0.9, y: 10 }}
                      className="bg-slate-900 border border-slate-800 rounded-xl p-4 w-full max-w-[340px] shadow-2xl relative text-left"
                    >
                      <button 
                        onClick={() => setSelectedProperty(null)}
                        className="absolute top-3 right-3 p-1 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
                      >
                        <X className="h-3 w-3" />
                      </button>

                      <span className="text-[8px] font-bold text-[#EAB308] uppercase tracking-wider">Inquire Property</span>
                      <h4 className="text-xs font-bold text-white mt-1 mb-2 leading-tight">
                        {selectedProperty.title}
                      </h4>

                      <div className="flex gap-3 bg-slate-950 p-2 rounded-lg border border-slate-850 mb-3.5">
                        <img 
                          src={selectedProperty.image} 
                          alt="" 
                          className="w-16 h-12 object-cover rounded" 
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex flex-col justify-center">
                          <p className="text-[8px] text-slate-400 flex items-center gap-0.5">
                            <MapPin className="h-2 w-2 text-[#EAB308]" />
                            {selectedProperty.location}
                          </p>
                          <p className="text-[10px] font-black text-[#EAB308] mt-1">{selectedProperty.price}</p>
                        </div>
                      </div>

                      {isInquirySent ? (
                        <div className="py-6 flex flex-col items-center text-center justify-center space-y-2">
                          <div className="w-10 h-10 bg-[#EAB308]/10 text-[#EAB308] rounded-full flex items-center justify-center animate-bounce">
                            <CheckCircle className="h-6 w-6" />
                          </div>
                          <h5 className="font-bold text-xs text-white">Message Sent!</h5>
                          <p className="text-[8.5px] text-slate-400 max-w-[200px]">
                            Thank you. Our Tlotlego Harry Properties agent will call or email you shortly.
                          </p>
                        </div>
                      ) : (
                        <form onSubmit={handleSendInquiry} className="space-y-2.5">
                          <div>
                            <label className="block text-[8px] font-bold text-slate-400 uppercase">Your Name</label>
                            <input 
                              type="text" 
                              required
                              placeholder="e.g. Sipho Dlamini"
                              className="w-full bg-slate-950 border border-slate-800 rounded px-2 py-1 text-[9px] text-white outline-none focus:border-[#EAB308]"
                              value={inquiryName}
                              onChange={(e) => setInquiryName(e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="block text-[8px] font-bold text-slate-400 uppercase">Email / Phone</label>
                            <input 
                              type="text" 
                              required
                              placeholder="e.g. sipho@gmail.com"
                              className="w-full bg-slate-950 border border-slate-800 rounded px-2 py-1 text-[9px] text-white outline-none focus:border-[#EAB308]"
                              value={inquiryEmail}
                              onChange={(e) => setInquiryEmail(e.target.value)}
                            />
                          </div>
                          <button 
                            type="submit" 
                            disabled={isSending}
                            className="w-full py-1.5 bg-[#EAB308] text-slate-950 font-black text-[9px] uppercase tracking-wider rounded hover:bg-amber-500 disabled:opacity-50 flex items-center justify-center gap-1"
                          >
                            {isSending ? 'Sending...' : 'Send Inquiry'}
                            <Send className="h-2.5 w-2.5" />
                          </button>
                        </form>
                      )}
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </motion.div>
        )}

        {/* MOBILE SMARTPHONE FRAME */}
        {device === 'mobile' && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative w-full max-w-[280px] h-[440px] bg-[#0F172A] rounded-[32px] border-[6px] border-slate-900 shadow-2xl flex flex-col overflow-hidden text-slate-100"
          >
            {/* Mobile Notch */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-20 h-3 bg-slate-900 rounded-b-lg z-50 flex items-center justify-center">
              <div className="w-8 h-0.5 bg-slate-800 rounded-full mb-0.5" />
            </div>

            {/* Simulated Mobile screen context */}
            <div className="flex-1 flex flex-col pt-3 pb-8 overflow-y-auto no-scrollbar bg-slate-950 relative">
              
              {/* Top Status Bar */}
              <div className="px-4 py-1 flex justify-between items-center text-[8px] text-slate-400 tracking-wider">
                <span>09:41</span>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full inline-block" />
                  <span>5G</span>
                </div>
              </div>

              {/* Navigation */}
              <div className="px-3.5 py-1.5 bg-[#0B251E] border-b border-[#0F3F34] flex justify-between items-center sticky top-0 z-10">
                <div className="flex items-center gap-1.5">
                  <svg viewBox="0 0 100 60" className="w-6 h-4 flex-shrink-0">
                    <path d="M50 5 C75 15, 75 45, 50 55 C25 45, 25 15, 50 5 Z" fill="#22C55E" opacity="0.8" />
                    <polygon points="10,38 50,12 90,38" fill="#EF4444" stroke="#000" strokeWidth="1.5" />
                    <rect x="42" y="34" width="16" height="16" fill="#FACC15" />
                    <line x1="50" y1="34" x2="50" y2="50" stroke="#000" strokeWidth="1" />
                    <line x1="42" y1="42" x2="58" y2="42" stroke="#000" strokeWidth="1" />
                  </svg>
                  <span className="text-[7.5px] font-black tracking-wider text-white">TLOTLEGO HARRY</span>
                </div>
                <button className="p-1 rounded bg-[#093D35] border border-[#0F5F52]">
                  <Menu className="h-3 w-3 text-slate-300" />
                </button>
              </div>

              {/* Mobile Hero search */}
              <div className="px-3.5 py-4 bg-gradient-to-b from-slate-900 to-[#0A221C] text-center flex flex-col items-center">
                <h2 className="text-[10px] font-serif text-white">Welcome to Tlotlego Harry Properties</h2>
                <p className="text-[7px] text-slate-300 mt-0.5 max-w-[200px]">Your journey to finding a place to call home starts here.</p>
                
                {/* Search teal panel */}
                <div className="mt-3 w-full bg-[#093D35] p-2 rounded border border-[#0F5F52] flex flex-col gap-1.5 shadow-md">
                  <span className="text-white text-[8px] font-bold">Find Your Perfect Home</span>
                  <div className="flex gap-1">
                    <div className="flex-1 flex items-center gap-1 bg-white px-1.5 py-0.5 rounded">
                      <Search className="h-2.5 w-2.5 text-[#093D35]" />
                      <input 
                        type="text" 
                        placeholder="Suburb, town or city..." 
                        className="bg-transparent text-[7.5px] text-slate-800 outline-none w-full"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                    <button className="bg-[#FF4A52] text-white text-[7.5px] font-bold px-2 py-0.5 rounded">
                      Search
                    </button>
                  </div>
                </div>
              </div>

              {/* Category selector */}
              <div className="px-3.5 py-2 flex justify-between items-center bg-slate-950 border-y border-slate-900">
                <span className="text-[8px] font-black text-slate-400 uppercase">Featured Properties</span>
                <div className="flex gap-1">
                  {(['all', 'sale', 'rent'] as const).map(t => (
                    <button
                      key={t}
                      onClick={() => setFilter(t)}
                      className={`text-[7px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
                        filter === t ? 'bg-[#EAB308] text-slate-950' : 'text-slate-500 hover:text-white'
                      }`}
                    >
                      {t === 'all' ? 'All' : t === 'sale' ? 'Sale' : 'Rent'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Property Stack */}
              <div className="p-3.5 space-y-3 bg-slate-950 flex-1">
                {filteredProperties.map(p => (
                  <div 
                    key={p.id}
                    className="bg-slate-900 border border-slate-850 rounded-lg overflow-hidden flex flex-col cursor-pointer"
                    onClick={() => setSelectedProperty(p)}
                  >
                    <div className="relative aspect-[21/9] bg-slate-950">
                      <img src={p.image} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <span className={`absolute top-1 right-1 text-[6px] font-black uppercase px-1.5 py-0.5 rounded ${
                        p.type === 'sale' ? 'bg-indigo-600 text-white' : 'bg-[#EAB308] text-slate-950'
                      }`}>
                        {p.type === 'sale' ? 'For Sale' : 'To Rent'}
                      </span>
                    </div>
                    <div className="p-2">
                      <h4 className="text-[8.5px] font-black text-white">{p.title}</h4>
                      <p className="text-[7.5px] text-slate-400 flex items-center gap-0.5 mt-0.5">
                        <MapPin className="h-2 w-2 text-[#EAB308]" />
                        {p.location}
                      </p>
                      
                      <div className="mt-2 flex justify-between items-center pt-1.5 border-t border-slate-850">
                        <span className="text-[9px] font-black text-[#EAB308]">{p.price}</span>
                        <div className="flex gap-1.5 text-[7px] text-slate-400">
                          <span className="flex items-center gap-0.5">
                            <Bed className="h-2 w-2" /> {p.beds}
                          </span>
                          <span className="flex items-center gap-0.5">
                            <Bath className="h-2 w-2" /> {p.baths}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Quick Contact Bar */}
              <div className="p-2 border-t border-slate-900 bg-slate-950/90 backdrop-blur flex gap-1.5 justify-center">
                <button className="flex-1 py-1.5 bg-green-600 rounded text-[8px] font-black uppercase tracking-wider text-white flex items-center justify-center gap-1 hover:bg-green-700 transition-colors">
                  <MessageSquare className="h-3 w-3" />
                  WhatsApp
                </button>
                <button className="flex-1 py-1.5 bg-[#EAB308] rounded text-[8px] font-black uppercase tracking-wider text-slate-950 flex items-center justify-center gap-1 hover:bg-amber-500 transition-colors">
                  <PhoneCall className="h-3 w-3" />
                  Call Agency
                </button>
              </div>

              {/* Inquiry Modal sheet for Mobile */}
              <AnimatePresence>
                {selectedProperty && (
                  <motion.div 
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '100%' }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    className="absolute bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 rounded-t-2xl z-30 p-3.5 text-left"
                  >
                    <div className="flex justify-between items-center mb-2 pb-1.5 border-b border-slate-850">
                      <span className="text-[8px] font-bold text-[#EAB308] uppercase">Quick Inquiry</span>
                      <button 
                        onClick={() => setSelectedProperty(null)}
                        className="p-1 rounded bg-slate-800 text-slate-400 hover:text-white"
                      >
                        <X className="h-2.5 w-2.5" />
                      </button>
                    </div>

                    <h4 className="text-[9.5px] font-black text-white">{selectedProperty.title}</h4>
                    <p className="text-[8px] text-[#EAB308] font-bold mt-0.5">{selectedProperty.price}</p>

                    {isInquirySent ? (
                      <div className="py-4 text-center flex flex-col items-center">
                        <CheckCircle className="h-6 w-6 text-[#EAB308] mb-1.5" />
                        <p className="text-[9px] font-bold text-white">Inquiry Sent!</p>
                        <p className="text-[7.5px] text-slate-400 mt-0.5">Our South African agency team will contact you shortly.</p>
                      </div>
                    ) : (
                      <form onSubmit={handleSendInquiry} className="mt-2 space-y-2">
                        <input 
                          type="text" 
                          required
                          placeholder="Your Name"
                          className="w-full bg-slate-950 border border-slate-800 rounded px-2 py-1 text-[8px] text-white outline-none"
                          value={inquiryName}
                          onChange={(e) => setInquiryName(e.target.value)}
                        />
                        <input 
                          type="text" 
                          required
                          placeholder="Your Mobile/Email"
                          className="w-full bg-slate-950 border border-slate-800 rounded px-2 py-1 text-[8px] text-white outline-none"
                          value={inquiryEmail}
                          onChange={(e) => setInquiryEmail(e.target.value)}
                        />
                        <button 
                          type="submit"
                          disabled={isSending}
                          className="w-full py-1.5 bg-[#EAB308] text-slate-950 font-black text-[8px] uppercase rounded flex items-center justify-center gap-1"
                        >
                          {isSending ? 'Sending...' : 'Send Inquiry'}
                          <Send className="h-2.5 w-2.5" />
                        </button>
                      </form>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

            {/* Simulated home button bar */}
            <div className="absolute bottom-1.5 left-1/2 transform -translate-x-1/2 w-20 h-0.5 bg-slate-900 rounded-full" />
          </motion.div>
        )}
      </div>

      {/* Elegant info footer */}
      <p className="text-[8px] text-slate-400 font-mono tracking-wider mt-2.5 uppercase text-center max-w-[280px]">
        💡 Interactive Demo: Toggle layouts, type queries to filter, or select listings to send a live inquiry!
      </p>
    </div>
  );
}
