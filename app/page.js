'use client';
import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { 
  Smartphone, Armchair, Watch, Shirt, Briefcase, 
  Search, User, ShoppingBag, X, Mail, MessageCircle, 
  Heart, Star, Clock, CheckCircle, LogOut, 
  Zap, Menu, ChevronRight, ArrowRight, Tag,
  Loader2, ShieldCheck, Globe, Package, ExternalLink,
  Flame, Sparkles, ShoppingCart, Trophy, Instagram, Facebook, Twitter, Send, Share2, HelpCircle
} from 'lucide-react';

// --- CONFIGURATION ---
const SUPABASE_URL = ""; 
const SUPABASE_ANON_KEY = "";

// Palette Brutaliste Pop
const THEME = {
  blue: '#1E3A8A',
  orange: '#F97316',
  red: '#EF4444',
  gold: '#FACC15',
  bg: '#FDFCF0' // Crème cassé
};

const ICON_MAP = {
  'Smartphone': Smartphone,
  'Armchair': Armchair,
  'Watch': Watch,
  'Shirt': Shirt,
  'Briefcase': Briefcase
};

const MOCK_CATEGORIES = [
  { id: 1, name: 'Electronique', icon_name: 'Smartphone', color: 'bg-blue-600', rotate: 'rotate-1' },
  { id: 2, name: 'Fourniture', icon_name: 'Armchair', color: 'bg-orange-500', rotate: 'rotate-[-2deg]' },
  { id: 3, name: 'Bijoux', icon_name: 'Watch', color: 'bg-yellow-400', rotate: 'rotate-2' },
  { id: 4, name: 'Vêtement', icon_name: 'Shirt', color: 'bg-red-500', rotate: 'rotate-[-1deg]' },
  { id: 5, name: 'Sac', icon_name: 'Briefcase', color: 'bg-indigo-500', rotate: 'rotate-1' },
];

const MOCK_PRODUCTS = [
  { id: 1, category_id: 1, name: 'Phone Z-Boom', price: 950, discount: 25, status: 'stock', stock_qty: 3, image_url: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800', description: 'Une bête de course technologique qui va faire exploser tes records.', specs: {"Vitesse": "Lumière", "Écran": "Cristal", "Réseau": "6G Ready"} },
  { id: 2, category_id: 3, name: 'Bague Solaire', price: 1800, status: 'commande', stock_qty: 1, image_url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800', description: 'Brille plus fort que ton futur avec cette pièce unique certifiée.', specs: {"Or": "24K", "Taille": "Sur mesure"} },
  { id: 3, category_id: 5, name: 'Sac Explorer', price: 420, discount: 10, status: 'stock', stock_qty: 5, image_url: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?w=800', description: 'L’aventure n’attend pas. Emporte tout avec style.', specs: {"Matière": "Cuir Tech", "Volume": "40L"} },
];

export default function App() {
  const [supabase, setSupabase] = useState(null);
  const [view, setView] = useState('home'); 
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [categories, setCategories] = useState(MOCK_CATEGORIES);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null); 
  const [loading, setLoading] = useState(true);
  const [wishlist, setWishlist] = useState([]);

  // Init Supabase dynamique
  useEffect(() => {
    const script = document.createElement('script');
    script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
    script.async = true;
    script.onload = () => {
      if (window.supabase && SUPABASE_URL) {
        const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        setSupabase(client);
      } else { setLoading(false); }
    };
    document.body.appendChild(script);
    return () => { if (document.body.contains(script)) document.body.removeChild(script); };
  }, []);

  useEffect(() => {
    if (!supabase) return;
    const fetchAll = async () => {
      setLoading(true);
      const { data: cats } = await supabase.from('categories').select('*');
      const { data: prods } = await supabase.from('products').select('*');
      if (cats) setCategories(cats);
      if (prods) setProducts(prods);
      setLoading(false);
    };
    fetchAll();
  }, [supabase]);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchCat = activeCategory === 'all' || p.category_id?.toString() === activeCategory;
      const matchSearch = p.name?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [products, activeCategory, searchQuery]);

  const toggleWishlist = (id) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const handleContact = (type, prod) => {
    if (!user) { setView('profile'); return; }
    const msg = `Salut BOOM ! Je veux absolument le ${prod.name} (${prod.price}€). On fait comment ?`;
    if (type === 'wa') window.open(`https://wa.me/22890000000?text=${encodeURIComponent(msg)}`);
    else window.open(`mailto:hello@boomshop.com?subject=COMMANDE&body=${encodeURIComponent(msg)}`);
  };

  if (loading && !supabase && SUPABASE_URL !== "") return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-[#1E3A8A] text-white">
      <div className="bg-white p-8 border-8 border-black shadow-[15px_15px_0px_#F97316] rotate-3 mb-8">
        <Loader2 className="w-16 h-16 animate-spin text-[#1E3A8A]" />
      </div>
      <h2 className="text-4xl font-black italic tracking-tighter uppercase animate-pulse">Chargement BOOM...</h2>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FDFCF0] text-[#1E3A8A] font-sans selection:bg-[#FACC15] antialiased overflow-x-hidden">
      
      {/* NAVBAR BRUTALISTE */}
      <nav className="fixed top-6 left-6 right-6 z-50 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-4 pointer-events-auto">
          <button 
            onClick={() => setIsMenuOpen(true)} 
            className="p-4 bg-[#F97316] border-4 border-[#1E3A8A] text-white rounded-2xl shadow-[6px_6px_0px_#1E3A8A] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
          >
            <Menu size={24} />
          </button>
          <div 
            className="flex items-center gap-3 bg-white border-4 border-[#1E3A8A] px-6 py-3 rounded-2xl shadow-[6px_6px_0px_#1E3A8A] cursor-pointer hover:rotate-[-2deg] transition-transform"
            onClick={() => {setView('home'); setSelectedProduct(null);}}
          >
            <Zap size={28} fill="#FACC15" strokeWidth={3} className="animate-bounce" />
            <span className="text-3xl font-black tracking-tighter uppercase italic">BOOM.</span>
          </div>
        </div>

        <div className="flex items-center gap-4 pointer-events-auto">
          <button 
            onClick={() => setView('profile')} 
            className={`p-4 border-4 border-[#1E3A8A] rounded-2xl shadow-[6px_6px_0px_#1E3A8A] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all ${user ? 'bg-[#4ADE80]' : 'bg-white'}`}
          >
            <User size={24} />
          </button>
          <button className="p-4 bg-[#EF4444] border-4 border-[#1E3A8A] text-white rounded-2xl shadow-[6px_6px_0px_#1E3A8A] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all relative">
            <ShoppingBag size={24} />
            {wishlist.length > 0 && (
              <span className="absolute -top-3 -right-3 bg-[#FACC15] text-[#1E3A8A] border-4 border-[#1E3A8A] w-8 h-8 rounded-full font-black flex items-center justify-center animate-bounce">
                {wishlist.length}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* SIDEBAR BENTO */}
      <div className={`fixed inset-0 z-[100] transition-all duration-500 ${isMenuOpen ? 'visible' : 'invisible'}`}>
        <div className="absolute inset-0 bg-[#1E3A8A]/40 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)} />
        <div className={`absolute top-0 left-0 h-full w-full max-w-xs bg-white border-r-[10px] border-[#1E3A8A] p-10 transform transition-transform duration-500 flex flex-col ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="flex justify-between items-center mb-12">
            <span className="text-4xl font-black uppercase italic tracking-tighter">RAYONS<span className="text-[#F97316]">!</span></span>
            <X size={40} className="cursor-pointer hover:rotate-90 transition-transform text-[#EF4444]" onClick={() => setIsMenuOpen(false)} />
          </div>
          <div className="space-y-4 flex-1 overflow-y-auto no-scrollbar">
            <button 
              onClick={() => {setActiveCategory('all'); setView('shop'); setIsMenuOpen(false); setSelectedProduct(null);}}
              className={`w-full text-left p-6 border-4 border-[#1E3A8A] rounded-3xl font-black uppercase shadow-[6px_6px_0px_#1E3A8A] transition-all ${activeCategory === 'all' ? 'bg-[#FACC15]' : 'bg-white hover:bg-slate-50'}`}
            >
              🚀 Tout Voir
            </button>
            {categories.map(c => (
              <button 
                key={c.id} 
                onClick={() => {setActiveCategory(c.id.toString()); setView('shop'); setIsMenuOpen(false); setSelectedProduct(null);}}
                className={`w-full text-left p-6 border-4 border-[#1E3A8A] rounded-3xl font-black uppercase shadow-[6px_6px_0px_#1E3A8A] transition-all ${activeCategory === c.id.toString() ? 'bg-orange-500 text-white' : 'bg-white hover:bg-slate-50'}`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main className="pt-40 pb-20 px-6 max-w-7xl mx-auto">
        
        {view === 'home' && (
          <div className="animate-in fade-in duration-700">
            {/* HERO NÉO-BENTO */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
              <div className="lg:col-span-8 bg-[#1E3A8A] border-8 border-black p-12 md:p-20 text-white rounded-[4rem] shadow-[20px_20px_0px_#F97316] relative overflow-hidden rotate-1">
                <div className="relative z-10">
                  <div className="bg-[#FACC15] text-black border-4 border-black px-6 py-2 w-fit font-black uppercase italic rounded-xl mb-8 -rotate-2">
                    ARRIVAGE DIRECT ⚡️
                  </div>
                  <h1 className="text-6xl md:text-[8rem] font-black leading-[0.8] mb-12 tracking-tighter uppercase italic">
                    PAS DE BLA<br/>BLA. QUE DU <br/><span className="text-[#FACC15]">LOURD.</span>
                  </h1>
                  <button onClick={() => setView('shop')} className="bg-[#EF4444] text-white border-4 border-black px-12 py-6 rounded-3xl text-xl font-black uppercase shadow-[8px_8px_0px_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center gap-4 group">
                    <span>EXPLORER LE SHOP</span> <ArrowRight size={32} />
                  </button>
                </div>
                <Zap className="absolute -bottom-10 -right-10 text-white/5 w-80 h-80 rotate-12" />
              </div>
              
              <div className="lg:col-span-4 bg-[#FACC15] border-8 border-black p-10 rounded-[4rem] shadow-[15px_15px_0px_#1E3A8A] flex flex-col justify-center text-center -rotate-1">
                 <Trophy size={80} className="mx-auto mb-6 text-[#1E3A8A] animate-bounce" />
                 <h2 className="text-4xl font-black uppercase italic mb-4 leading-none">ÉLU SHOP DE L'ANNÉE</h2>
                 <p className="font-bold text-lg">Qualité Elite certifiée par nos experts.</p>
              </div>
            </section>

            {/* CATEGORIES BENTO */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-24">
              {categories.map((c, idx) => {
                const IconComp = ICON_MAP[c.icon_name] || Zap;
                return (
                  <button 
                    key={c.id} 
                    onClick={() => {setActiveCategory(c.id.toString()); setView('shop');}}
                    className={`group p-10 border-4 border-[#1E3A8A] rounded-[3rem] shadow-[8px_8px_0px_#1E3A8A] transition-all bg-white ${idx % 2 === 0 ? 'rotate-2' : '-rotate-2'}`}
                  >
                    <div className="flex flex-col items-center gap-6">
                      <div className={`w-20 h-20 rounded-3xl bg-slate-50 border-4 border-[#1E3A8A] flex items-center justify-center text-[#1E3A8A] group-hover:bg-[#FACC15] transition-colors shadow-inner`}>
                        <IconComp size={32} strokeWidth={2.5} />
                      </div>
                      <span className="font-black text-xs uppercase tracking-widest text-center">{c.name}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {view === 'shop' && (
          <div className="animate-in slide-in-from-bottom-5">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-12">
              <div className="bg-white border-8 border-[#1E3A8A] p-10 rounded-[4rem] shadow-[15px_15px_0px_#F97316] -rotate-1">
                <h2 className="text-6xl md:text-8xl font-black uppercase italic tracking-tighter leading-none">
                  {activeCategory === 'all' ? 'LE SHOP' : categories.find(c => c.id.toString() === activeCategory)?.name}
                </h2>
              </div>
              
              <div className="flex flex-wrap gap-4 bg-white p-4 border-4 border-[#1E3A8A] rounded-[2.5rem] shadow-[8px_8px_0px_#1E3A8A]">
                <button onClick={() => setActiveCategory('all')} className={`px-10 py-4 rounded-3xl text-xs font-black uppercase tracking-widest transition-all ${activeCategory === 'all' ? 'bg-[#1E3A8A] text-white' : 'hover:bg-slate-50'}`}>Tout</button>
                {categories.map(c => (
                  <button key={c.id} onClick={() => setActiveCategory(c.id.toString())} className={`px-10 py-4 rounded-3xl text-xs font-black uppercase tracking-widest transition-all ${activeCategory === c.id.toString() ? 'bg-[#F97316] text-white shadow-lg' : 'hover:bg-slate-50'}`}>{c.name}</button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-16">
              {filteredProducts.map((p, idx) => (
                <div 
                  key={p.id} 
                  className={`group cursor-pointer border-4 border-[#1E3A8A] p-6 rounded-[3.5rem] shadow-[12px_12px_0px_#1E3A8A] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none bg-white ${idx % 2 === 0 ? 'rotate-1' : '-rotate-1'}`}
                  onClick={() => { setSelectedProduct(p); setView('product'); window.scrollTo(0,0); }}
                >
                  <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-slate-100 border-4 border-[#1E3A8A] mb-8 relative">
                    <img src={p.image_url} className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-1000" alt={p.name} />
                    <div className="absolute top-6 left-6 flex flex-col gap-3">
                      {p.status === 'commande' && (
                        <div className="bg-[#F97316] text-white px-5 py-2 border-2 border-[#1E3A8A] rounded-full text-[10px] font-black uppercase tracking-widest shadow-[4px_4px_0px_#1E3A8A] rotate-[-5deg]">COMMANDE 🚚</div>
                      )}
                      {p.discount && (
                        <div className="bg-[#EF4444] text-white px-5 py-2 border-2 border-[#1E3A8A] rounded-full text-[10px] font-black uppercase tracking-widest shadow-[4px_4px_0px_#1E3A8A] rotate-[5deg] animate-pulse">OFFRE -{p.discount}%</div>
                      )}
                    </div>
                    {/* Live Stock Indicator */}
                    <div className="absolute bottom-6 left-6 bg-white border-4 border-[#1E3A8A] px-4 py-2 rounded-2xl shadow-lg flex items-center gap-2">
                       <div className="w-2 h-2 bg-red-600 rounded-full animate-ping" />
                       <span className="text-[10px] font-black uppercase">Plus que {p.stock_qty} !</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-start">
                    <div className="max-w-[70%]">
                      <h3 className="font-black text-3xl mb-2 tracking-tighter uppercase italic line-clamp-1">{p.name}</h3>
                      <span className="text-4xl font-black tracking-tighter">{p.discount ? Math.round(p.price * (1 - p.discount/100)) : p.price}€</span>
                    </div>
                    <button 
                      onClick={(e) => { e.stopPropagation(); toggleWishlist(p.id); }}
                      className={`p-4 border-4 border-[#1E3A8A] rounded-2xl transition-all shadow-[4px_4px_0px_#1E3A8A] active:shadow-none active:translate-x-1 ${wishlist.includes(p.id) ? 'bg-[#EF4444] text-white shadow-none translate-x-1 translate-y-1' : 'bg-white text-slate-300'}`}
                    >
                      <Heart size={28} fill={wishlist.includes(p.id) ? "currentColor" : "none"} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === 'product' && selectedProduct && (
          <div className="animate-in fade-in duration-700">
            <button 
              onClick={() => setView('shop')} 
              className="mb-12 flex items-center gap-4 bg-white border-4 border-[#1E3A8A] px-8 py-4 rounded-full font-black uppercase text-sm shadow-[6px_6px_0px_#1E3A8A] hover:translate-x-1 hover:shadow-none transition-all group"
            >
              <ArrowRight className="rotate-180 w-6 h-6 group-hover:-translate-x-4 transition-transform" /> <span>RETOUR AUX PÉPITES</span>
            </button>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start bg-white border-[10px] border-[#1E3A8A] p-12 md:p-24 rounded-[6rem] shadow-[25px_25px_0px_#FACC15] relative overflow-hidden">
              <Zap className="absolute top-[-50px] right-[-50px] text-[#1E3A8A]/5 w-80 h-80 rotate-12" />
              
              {/* IMAGE XL STYLE ALIBABA */}
              <div className="lg:col-span-7 space-y-12">
                <div className="aspect-square rounded-[4rem] overflow-hidden bg-slate-50 border-[10px] border-[#1E3A8A] shadow-[15px_15px_0px_#F97316] relative group rotate-1">
                  <img src={selectedProduct.image_url} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={selectedProduct.name} />
                  {selectedProduct.discount && (
                    <div className="absolute top-12 right-12 bg-[#EF4444] text-white font-black py-10 px-14 border-8 border-[#1E3A8A] rounded-full shadow-2xl rotate-12 animate-bounce text-6xl italic tracking-tighter">
                      -{selectedProduct.discount}%
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-4 gap-8">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="aspect-square rounded-[2rem] bg-white border-4 border-[#1E3A8A] overflow-hidden hover:rotate-3 transition-all cursor-pointer shadow-[6px_6px_0px_#1E3A8A]">
                      <img src={selectedProduct.image_url} className="w-full h-full object-cover opacity-60 hover:opacity-100 rotate-6" alt="Zoom" />
                    </div>
                  ))}
                </div>
              </div>

              {/* INFOS PRODUIT STYLE ALIBABA XXL */}
              <div className="lg:col-span-5 flex flex-col h-full pt-10">
                <div className="mb-16">
                  <div className="flex items-center gap-4 text-[#F97316] font-black uppercase text-sm mb-12 bg-orange-100 border-4 border-[#1E3A8A] px-6 py-3 rounded-2xl w-fit -rotate-2">
                    <ShieldCheck size={28} /> <span>CERTIFIÉ ÉLITE BOOM</span>
                  </div>
                  <h1 className="text-7xl md:text-[9rem] font-black text-[#1E3A8A] mb-12 leading-[0.75] tracking-tighter uppercase italic break-words">{selectedProduct.name}</h1>
                  
                  <div className="bg-[#1E3A8A] text-white p-12 rounded-[4rem] shadow-[12px_12px_0px_#FACC15] mb-16 flex items-center justify-between rotate-1">
                    <span className="text-8xl md:text-[10rem] font-black tracking-tighter leading-none text-[#FACC15]">
                      {selectedProduct.discount ? Math.round(selectedProduct.price * (1 - selectedProduct.discount/100)) : selectedProduct.price}€
                    </span>
                    <button onClick={() => shareOnWhatsApp(selectedProduct)} className="p-6 bg-white/10 rounded-full hover:bg-white/20 transition-all">
                      <Share2 size={48} className="text-[#FACC15]" />
                    </button>
                  </div>
                  
                  <p className="text-slate-700 text-4xl font-black uppercase italic mb-16 leading-tight">"{selectedProduct.description || "Un article d'exception sourcé exclusivement pour la communauté."}"</p>
                </div>

                {/* Specs Bento Style */}
                <div className="space-y-6 mb-20 bg-slate-50 p-12 rounded-[4rem] border-8 border-[#1E3A8A] shadow-inner relative">
                  <div className="absolute top-[-30px] left-12 bg-[#FACC15] border-4 border-[#1E3A8A] px-8 py-3 rounded-2xl font-black text-sm uppercase italic shadow-lg -rotate-2">FICHE TECHNIQUE</div>
                  <div className="grid grid-cols-1 gap-6">
                    {Object.entries(selectedProduct.specs || {"Qualité": "Elite Plus", "Origine": "Import Global", "État": "Vérifié"}).map(([k, v], i) => (
                      <div key={i} className="flex items-center justify-between p-6 bg-white border-4 border-[#1E3A8A] rounded-[2.5rem] shadow-[6px_6px_0px_#1E3A8A] transform hover:rotate-1 transition-transform">
                        <span className="font-black uppercase text-xs tracking-widest text-slate-400">{k}</span>
                        <span className="font-black text-[#1E3A8A] uppercase italic text-2xl tracking-tighter">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-8">
                  <button 
                    onClick={() => handleContact('wa', selectedProduct)}
                    className="bg-[#25D366] text-white py-10 border-8 border-black rounded-[3.5rem] font-black uppercase tracking-widest text-2xl flex items-center justify-center gap-8 shadow-[12px_12px_0px_#000] hover:translate-x-2 hover:translate-y-2 hover:shadow-none transition-all group"
                  >
                    <MessageCircle size={40} className="group-hover:rotate-12 transition-transform" />
                    <span>NÉGOCIER SUR WHATSAPP</span>
                  </button>
                  <button 
                    onClick={() => handleContact('mail', selectedProduct)}
                    className="bg-white text-[#1E3A8A] py-10 border-8 border-[#1E3A8A] rounded-[3.5rem] font-black uppercase tracking-widest text-2xl flex items-center justify-center gap-8 shadow-[12px_12px_0px_#1E3A8A] hover:translate-x-2 hover:translate-y-2 hover:shadow-none transition-all group"
                  >
                    <Mail size={40} className="group-hover:scale-110 transition-transform" />
                    <span>DEVIS PAR EMAIL</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {view === 'profile' && user && (
          <div className="animate-in zoom-in duration-500 max-w-4xl mx-auto">
            <div className="bg-white border-[10px] border-[#1E3A8A] p-12 md:p-32 rounded-[6rem] shadow-[30px_30px_0px_#F97316] relative overflow-hidden">
              <div className="relative z-10 text-center">
                <div className="w-48 h-48 bg-[#FACC15] border-[8px] border-[#1E3A8A] rounded-[3rem] mx-auto flex items-center justify-center text-[#1E3A8A] text-8xl font-black shadow-[15px_15px_0px_#1E3A8A] mb-16 rotate-12">
                  {user.full_name?.[0] || 'U'}
                </div>
                <h2 className="text-7xl md:text-[9rem] font-black uppercase tracking-tighter italic mb-12 leading-none">MON TRÉSOR<span className="text-[#EF4444]">!</span></h2>
                <div className="bg-slate-50 border-8 border-[#1E3A8A] rounded-[3rem] p-12 mb-16 shadow-inner text-left rotate-[-1deg]">
                  <p className="text-5xl font-black uppercase tracking-tighter mb-4">{user.full_name}</p>
                  <p className="text-xl font-bold text-[#1E3A8A]/60 underline mb-10">{user.email}</p>
                  <div className="flex items-center gap-6 text-[#EF4444] font-black uppercase text-xl">
                    <Trophy size={40} fill="currentColor" /> <span>STATUT ELITE GOLD ⭐️</span>
                  </div>
                </div>
                <button onClick={() => setUser(null)} className="px-16 py-8 bg-[#EF4444] text-white border-8 border-black rounded-full font-black uppercase text-xl shadow-[10px_10px_0px_#000] hover:shadow-none hover:translate-x-2 transition-all">DÉCONNEXION</button>
              </div>
              <Sparkles className="absolute -top-20 -left-20 text-[#FACC15]/20 w-96 h-96 animate-spin-slow" />
            </div>
          </div>
        )}

      </main>

      {/* FOOTER RICHE & BRUTALISTE */}
      <footer className="bg-white border-t-[10px] border-[#1E3A8A] pt-40 pb-24 px-10 mt-40 relative overflow-hidden">
        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-32 border-b-8 border-slate-50 pb-32">
            
            {/* Colonne 1 : Marque */}
            <div>
              <div className="flex items-center gap-4 mb-12 bg-[#1E3A8A] text-white p-6 rounded-3xl w-fit shadow-[8px_8px_0px_#FACC15] -rotate-3">
                <Zap size={32} fill="#FACC15" />
                <span className="text-4xl font-black tracking-tighter uppercase italic">BOOM!</span>
              </div>
              <p className="text-slate-600 text-2xl font-black uppercase italic leading-tight mb-12">
                "Le luxe mondial redéfini pour ton confort, sans les chichis."
              </p>
              <div className="flex gap-8">
                {[Facebook, Instagram, Twitter].map((Icon, i) => (
                  <button key={i} className="w-16 h-16 rounded-[1.5rem] bg-white border-4 border-[#1E3A8A] flex items-center justify-center text-[#1E3A8A] hover:bg-[#FACC15] hover:rotate-12 transition-all shadow-[6px_6px_0px_#1E3A8A]">
                    <Icon size={28} />
                  </button>
                ))}
              </div>
            </div>

            {/* Colonne 2 : Navigation */}
            <div>
              <h4 className="font-black text-[#1E3A8A] uppercase tracking-[0.4em] text-lg italic mb-12 border-b-8 border-[#FACC15] w-fit">NAVIGUER</h4>
              <ul className="space-y-6 text-slate-800 font-black text-xl uppercase tracking-tighter italic">
                <li onClick={() => setView('shop')} className="hover:text-[#F97316] cursor-pointer transition-all flex items-center gap-4 group"><ChevronRight size={24} className="group-hover:translate-x-2" /> Catalogue</li>
                <li className="hover:text-[#F97316] cursor-pointer transition-all flex items-center gap-4 group"><ChevronRight size={24} className="group-hover:translate-x-2" /> Nouveautés</li>
                <li className="hover:text-[#F97316] cursor-pointer transition-all flex items-center gap-4 group"><ChevronRight size={24} className="group-hover:translate-x-2" /> Offres VIP</li>
              </ul>
            </div>

            {/* Colonne 3 : Support */}
            <div>
              <h4 className="font-black text-[#1E3A8A] uppercase tracking-[0.4em] text-lg italic mb-12 border-b-8 border-[#F97316] w-fit">BESOIN D'AIDE?</h4>
              <ul className="space-y-6 text-slate-800 font-black text-xl uppercase tracking-tighter italic">
                <li className="flex items-center gap-4 hover:text-[#25D366] cursor-pointer transition-all"><MessageCircle size={24}/> WhatsApp Direct</li>
                <li className="flex items-center gap-4 hover:text-[#1E3A8A] cursor-pointer transition-all"><Mail size={24}/> hello@boom.com</li>
                <li className="flex items-center gap-4 hover:text-slate-900 cursor-pointer transition-all text-sm"><HelpCircle size={24}/> Centre d'aide</li>
              </ul>
            </div>

            {/* Colonne 4 : Newsletter */}
            <div className="bg-[#1E3A8A]/5 p-12 rounded-[4rem] border-8 border-white shadow-[20px_20px_0px_#FACC15] relative overflow-hidden rotate-1">
              <h4 className="font-black text-[#1E3A8A] uppercase tracking-widest text-lg mb-8 italic">NEWSLETTER</h4>
              <p className="text-slate-500 text-lg mb-10 font-bold italic">Nos arrivages secrets...</p>
              <div className="relative">
                <input type="text" placeholder="TON EMAIL..." className="w-full bg-white border-4 border-[#1E3A8A] rounded-[2rem] py-6 px-8 text-lg font-black text-[#1E3A8A] placeholder-slate-300 outline-none focus:border-[#F97316] transition-all uppercase italic" />
                <button className="absolute right-3 top-3 w-14 h-14 bg-[#1E3A8A] text-white rounded-full flex items-center justify-center hover:scale-110 transition-all shadow-xl">
                  <Send size={24} />
                </button>
              </div>
            </div>

          </div>
          
          <div className="pt-10 flex flex-col md:flex-row justify-between items-center text-slate-400 text-sm font-black uppercase tracking-[0.6em]">
            <p>© 2024 VIBRANT BOOM NETWORK • TOGO</p>
            <p className="mt-8 md:mt-0 text-[#1E3A8A] animate-pulse">Designed for Legendz Only 🔥</p>
          </div>
        </div>
      </footer>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes fade-in { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .animate-in { animation: fade-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .shadow-3xl { box-shadow: 0 60px 120px -30px rgba(0,0,0,0.15); }
        .animate-spin-slow { animation: spin 15s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}