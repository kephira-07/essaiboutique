'use client';
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  ShoppingBag, Plane, Ship, X, CheckCircle, ArrowRight, ShoppingCart, 
  Menu, Search, Facebook, Instagram, ArrowLeft, Truck, Send, 
  Loader2, Heart, Bell, Phone, MapPin, User, Mail, ShieldCheck, 
  History, FileText, ChevronDown, ListChecks, Globe, ChevronRight
} from 'lucide-react';

// --- CONFIGURATION ---
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwHUe6mm7jsfEMn5FYqpU9qvJ_18j1r90XWxolwSwOYYCVzf45YPGUTcAfwJBC5836p/exec"; // Collez ici votre URL de déploiement /exec
const WHATSAPP_NUMBER = "+228 79 98 70 00";

const COLORS = {
  deepBlue: '#002D5A',
  gold: '#D0A050',      
  white: '#FFFFFF',
  bg: '#F8F9FA'
};

const CATEGORIES = [
  "Tout", 
  "Électronique", 
  "Instruments de musique", 
  "Machine agricole", 
  "Accessoires", 
  "Fournitures et bureau", 
  "Produits cosmétiques", 
  "Sport et loisir"
];

// Données de secours si la base de données est vide ou inaccessible
const MOCK_PRODUCTS = [
  { 
    id: '1', nom: 'iPhone 15 Pro Max', categorie: 'Électronique', prix_standard: 850000, 
    description: 'Le summum de la technologie mobile. Titane de qualité aérospatiale.', 
    image_url: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?w=1200', 
    type_dispo: 'STOCK',
    caracteristiques: ["Écran Super Retina XDR 6,7\"", "Puce A17 Pro", "Système photo Pro", "USB-C 3"]
  },
  { 
    id: '2', nom: 'Tracteur Kubota M5', categorie: 'Machine agricole', prix_standard: null, 
    description: 'Conçu pour la performance et le confort de l\'agriculteur moderne.', 
    image_url: 'https://images.unsplash.com/photo-1594140723437-1428a6f3a8b4?w=1200', 
    type_dispo: 'COMMANDE', prix_avion: 15500000, prix_bateau: 11000000, 
    delai_avion: '12 jours', delai_bateau: '45 jours',
    caracteristiques: ["Moteur Diesel 110ch", "Transmission 12x12", "Cabine climatisée"]
  }
];

// --- API ---
const api = {
  async post(payload) {
    if (!SCRIPT_URL) return console.warn("Lien API manquant.");
    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify(payload)
      });
      return true;
    } catch (e) { 
      console.error("Erreur API POST:", e);
      return false;
    }
  },
  async getProducts() {
    if (!SCRIPT_URL) return MOCK_PRODUCTS;
    try {
      const response = await fetch(SCRIPT_URL);
      const data = await response.json();
      return data && data.length > 0 ? data : MOCK_PRODUCTS;
    } catch (e) {
      console.warn("Impossible de charger les produits depuis Sheets, utilisation des données de secours.");
      return MOCK_PRODUCTS;
    }
  }
};

// --- COMPOSANT NUDGE ---
const Nudge = () => {
  const [visible, setVisible] = useState(false);
  const [pseudo, setPseudo] = useState('');
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const isDismissed = localStorage.getItem('afri_nudge_dismissed');
    if (!isDismissed) {
      const timer = setTimeout(() => setVisible(true), 20000); // 20 secondes
      return () => clearTimeout(timer);
    }
  }, []);

  const close = () => {
    localStorage.setItem('afri_nudge_dismissed', 'true');
    setVisible(false);
  };

  const submit = async () => {
    if (!pseudo || !email) return;
    setSent(true);
    const success = await api.post({ type: 'PROSPECT', pseudo, email });
    setTimeout(close, 3000);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 left-6 md:left-auto md:max-w-sm z-[600] animate-fade-in font-sans">
      <div className="bg-white rounded-[2.5rem] shadow-2xl border-4 border-[#D0A050] p-8 relative overflow-hidden">
        <button onClick={close} className="absolute top-4 right-4 text-gray-400 hover:text-black transition-colors"><X size={20}/></button>
        {!sent ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-orange-100 p-3 rounded-2xl text-[#D0A050]"><Bell size={24} className="animate-pulse"/></div>
              <h4 className="font-black text-[#002D5A] text-xl google-sans-header">Coucou !</h4>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed font-sans">Laisse-nous ton petit nom et ton mail pour ne rien rater des pépites !</p>
            <input type="text" placeholder="Ton pseudo" className="w-full bg-gray-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-[#D0A050]" value={pseudo} onChange={e => setPseudo(e.target.value)} />
            <input type="email" placeholder="Ton email" className="w-full bg-gray-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-[#D0A050]" value={email} onChange={e => setEmail(e.target.value)} />
            <button onClick={submit} className="w-full bg-[#D0A050] text-[#002D5A] py-4 rounded-2xl font-black text-sm shadow-lg active:scale-95 transition-all">C'EST PARTI !</button>
          </div>
        ) : (
          <div className="py-6 text-center animate-fade-in font-sans">
            <CheckCircle size={50} className="text-green-500 mx-auto mb-4" />
            <h4 className="font-black text-[#002D5A]">À très bientôt {pseudo} !</h4>
          </div>
        )}
      </div>
    </div>
  );
};

// --- PAGES ---

const AboutPage = ({ onBack, sectionId }) => {
  useEffect(() => {
    if (sectionId) {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [sectionId]);

  return (
    <div className="min-h-screen bg-white animate-fade-in pb-20">
      <div className="sticky top-0 bg-white/95 backdrop-blur-md z-50 px-6 py-4 border-b flex items-center gap-4">
        <button onClick={onBack} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"><ArrowLeft size={20}/></button>
        <h2 className="text-xl font-black text-[#002D5A] google-sans-header">À Propos</h2>
      </div>
      <div className="max-w-4xl mx-auto px-6 mt-12 space-y-24 font-sans">
        <section id="processus" className="space-y-6 scroll-mt-24">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-100 text-[#D0A050] rounded-2xl flex items-center justify-center"><Globe size={24}/></div>
            <h2 className="text-3xl font-black text-[#002D5A] google-sans-header">Processus Importation</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100 space-y-3">
              <span className="text-3xl font-black text-[#D0A050]">01</span>
              <p className="text-gray-600">Sourcing direct auprès des usines internationales.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100 space-y-3">
              <span className="text-3xl font-black text-[#D0A050]">02</span>
              <p className="text-gray-600">Transport au choix : Avion (rapide) ou Bateau (économique).</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100 space-y-3">
              <span className="text-3xl font-black text-[#D0A050]">03</span>
              <p className="text-gray-600">Dédouanement et livraison locale assurée.</p>
            </div>
          </div>
        </section>

        <section id="suivi" className="space-y-6 scroll-mt-24">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-100 text-[#D0A050] rounded-2xl flex items-center justify-center"><History size={24}/></div>
            <h2 className="text-3xl font-black text-[#002D5A] google-sans-header">Suivi de Commande</h2>
          </div>
          <div className="bg-[#002D5A] p-10 rounded-[3rem] text-white">
             <p className="text-lg opacity-80 mb-8">Consultez le statut de votre expédition avec votre code de suivi.</p>
             <button className="bg-[#D0A050] text-[#002D5A] px-8 py-4 rounded-2xl font-black active:scale-95">SUIVRE COLIS</button>
          </div>
        </section>

        <section id="legal" className="space-y-6 scroll-mt-24">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-100 text-[#D0A050] rounded-2xl flex items-center justify-center"><ShieldCheck size={24}/></div>
            <h2 className="text-3xl font-black text-[#002D5A] google-sans-header">Mentions Légales</h2>
          </div>
          <div className="prose text-gray-500 space-y-4">
             <p>Afri-Tech Global Import SARL. RCCM ABJ-2024-B-XXXX.</p>
             <p>Tous les équipements électroniques bénéficient d'une garantie SAV locale de 12 mois.</p>
          </div>
        </section>
      </div>
    </div>
  );
};

const ProductDetail = ({ product, onBack, onAddToCart }) => {
  const [mode, setMode] = useState('AVION');
  const isOrder = product.type_dispo === 'COMMANDE';
  const price = isOrder ? (mode === 'AVION' ? product.prix_avion : product.prix_bateau) : product.prix_standard;
  const delay = isOrder ? (mode === 'AVION' ? product.delai_avion : product.delai_bateau) : 'Stock Local';

  return (
    <div className="min-h-screen bg-white animate-fade-in pb-20">
      <div className="sticky top-0 bg-white/95 backdrop-blur-md z-50 px-6 py-4 border-b flex items-center justify-between">
        <button onClick={onBack} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"><ArrowLeft size={20}/></button>
        <span className="font-bold text-[#002D5A] google-sans-header uppercase tracking-widest text-[10px]">Fiche Produit</span>
        <div className="w-10" />
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="rounded-[3rem] overflow-hidden bg-gray-100 shadow-xl aspect-square border border-gray-100">
            <img src={product.image_url} alt={product.nom} className="w-full h-full object-cover" />
          </div>

          <div className="space-y-8">
            <div>
              <span className="text-[#D0A050] text-xs font-black uppercase tracking-[0.3em] google-sans-header">{product.categorie}</span>
              <h1 className="text-4xl font-black text-[#002D5A] google-sans-header leading-tight mt-2">{product.nom}</h1>
              <p className="text-gray-500 text-lg mt-6 font-sans">{product.description}</p>
            </div>

            <div className="space-y-4 font-sans">
              <h3 className="font-black text-[#002D5A] text-xs uppercase tracking-widest flex items-center gap-2 google-sans-header">
                <ListChecks size={18} className="text-[#D0A050]"/> Caractéristiques
              </h3>
              <ul className="grid grid-cols-1 gap-3">
                {product.caracteristiques?.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-600 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gray-100 p-8 rounded-[3rem] space-y-6">
              {isOrder ? (
                <div className="grid grid-cols-2 gap-4 font-sans">
                  <button onClick={() => setMode('AVION')} className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-1 ${mode === 'AVION' ? 'border-[#D0A050] bg-white shadow-md' : 'border-transparent opacity-50'}`}>
                    <Plane size={24} className={mode === 'AVION' ? 'text-[#D0A050]' : 'text-gray-400'} />
                    <span className="text-[10px] font-black uppercase">Avion</span>
                    <span className="text-[10px] font-bold text-[#D0A050]">{product.delai_avion}</span>
                  </button>
                  <button onClick={() => setMode('BATEAU')} className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-1 ${mode === 'BATEAU' ? 'border-[#D0A050] bg-white shadow-md' : 'border-transparent opacity-50'}`}>
                    <Ship size={24} className={mode === 'BATEAU' ? 'text-[#D0A050]' : 'text-gray-400'} />
                    <span className="text-[10px] font-black uppercase">Bateau</span>
                    <span className="text-[10px] font-bold text-[#D0A050]">{product.delai_bateau}</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2 text-green-600 font-black py-4 bg-green-50 rounded-3xl text-xs uppercase tracking-widest font-sans">
                  <CheckCircle size={18}/> STOCK ABIDJAN
                </div>
              )}

              <div className="pt-6 border-t border-gray-200 flex justify-between items-end">
                <div>
                   <span className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Prix Rendu</span>
                   <p className="text-4xl font-black text-[#002D5A] mt-1 google-sans-header">{price?.toLocaleString()} <span className="text-sm font-sans">FCFA</span></p>
                </div>
                <div className="text-right pb-1">
                   <p className="text-[10px] text-gray-400 font-bold uppercase">{delay}</p>
                </div>
              </div>
            </div>

            <button onClick={() => onAddToCart(product, isOrder ? mode : 'STOCK', price)} className="w-full bg-[#002D5A] text-white py-6 rounded-[2.5rem] font-black flex items-center justify-center gap-3 shadow-xl active:scale-95 transition-all text-lg border-b-4 border-black/20">
              <ShoppingBag size={24} /> AJOUTER AU PANIER
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const CheckoutForm = ({ cart, onBack, total }) => {
  const [form, setForm] = useState({ nom: '', tel: '', adresse: '', email: '' });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await api.post({
      type: 'COMMANDE',
      nom_client: form.nom,
      telephone: form.tel,
      adresse: form.adresse,
      email_client: form.email,
      panier_details: cart.map(i => `${i.nom} (${i.mode}) x${i.quantity}`).join(', '),
      mode_livraison: 'Site Web',
      total_prix: total
    });
    setLoading(false);
    setDone(true);
  };

  const handleWhatsApp = async () => {
    const text = `*NOUVELLE COMMANDE*%0A-----------------%0A${cart.map(i => `• ${i.nom} (${i.mode}) x${i.quantity}`).join('%0A')}%0A-----------------%0A*TOTAL : ${total.toLocaleString()} FCFA*%0AClient : ${form.nom || 'Client Web'}`;
    api.post({ type: 'COMMANDE', ...form, mode_livraison: 'WhatsApp Intent', total_prix: total });
    window.location.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  };

  if (done) return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center animate-fade-in bg-white font-sans">
      <CheckCircle size={100} className="text-green-500 mb-8" />
      <h2 className="text-3xl font-black text-[#002D5A] google-sans-header mb-4">Commande Confirmée !</h2>
      <button onClick={onBack} className="bg-[#002D5A] text-white px-12 py-5 rounded-[2rem] font-black shadow-xl mt-8">RETOUR BOUTIQUE</button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 animate-fade-in pb-20">
      <div className="bg-white border-b px-6 py-4 flex items-center gap-4 sticky top-0 z-50">
        <button onClick={onBack} className="p-2 bg-gray-100 rounded-full"><ArrowLeft size={20}/></button>
        <h2 className="text-xl font-black text-[#002D5A] google-sans-header">Caisse</h2>
      </div>
      <div className="max-w-4xl mx-auto px-4 md:px-6 mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10 font-sans">
        <div className="bg-white p-10 rounded-[3.5rem] shadow-xl border border-gray-100">
           <h3 className="text-xl font-black text-[#002D5A] google-sans-header mb-8">Informations</h3>
           <form onSubmit={handleSubmit} className="space-y-4">
              <input required type="text" placeholder="Nom complet" className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-[#D0A050]" onChange={e => setForm({...form, nom: e.target.value})} />
              <input required type="tel" placeholder="Téléphone WhatsApp" className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-[#D0A050]" onChange={e => setForm({...form, tel: e.target.value})} />
              <input required type="text" placeholder="Adresse" className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-[#D0A050]" onChange={e => setForm({...form, adresse: e.target.value})} />
              <input required type="email" placeholder="Email" className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-[#D0A050]" onChange={e => setForm({...form, email: e.target.value})} />
              <div className="pt-8 space-y-4">
                 <button type="submit" disabled={loading} className="w-full bg-[#002D5A] text-white py-5 rounded-[2rem] font-black flex items-center justify-center gap-3">
                   {loading ? <Loader2 className="animate-spin"/> : <Send size={20}/>} PAYER SUR LE SITE
                 </button>
                 <button type="button" onClick={handleWhatsApp} className="w-full bg-[#25D366] text-white py-5 rounded-[2rem] font-black flex items-center justify-center gap-3 shadow-lg active:scale-95 transition-all">
                    <Phone size={20}/> WHATSAPP
                 </button>
              </div>
           </form>
        </div>
        <div className="bg-[#002D5A] text-white p-10 rounded-[3.5rem] shadow-2xl h-fit sticky top-24">
           <h3 className="text-[#D0A050] font-black text-xs uppercase tracking-[0.3em] mb-10 google-sans-header">Panier</h3>
           <div className="space-y-6 max-h-[300px] overflow-y-auto no-scrollbar">
              {cart.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center border-b border-white/10 pb-6 last:border-0">
                  <div className="flex flex-col">
                    <span className="font-bold text-sm truncate max-w-[150px]">{item.nom}</span>
                    <span className="text-[10px] text-gray-400 font-black mt-1 uppercase">{item.mode} x{item.quantity}</span>
                  </div>
                  <span className="font-black">{(item.finalPrice * item.quantity).toLocaleString()} F</span>
                </div>
              ))}
           </div>
           <div className="pt-8 mt-6 border-t-4 border-[#D0A050] flex justify-between items-end">
              <span className="text-xs font-bold opacity-50 uppercase tracking-widest">TOTAL</span>
              <span className="text-3xl font-black text-[#D0A050] google-sans-header">{total.toLocaleString()} FCFA</span>
           </div>
        </div>
      </div>
    </div>
  );
};

const Footer = ({ setView, setCat, setAnchor }) => {
  const linksAbout = [
    { label: 'Processus Importation', anchor: 'processus' },
    { label: 'Suivi de Commande', anchor: 'suivi' },
    { label: 'Mentions Légales', anchor: 'legal' },
  ];

  return (
    <footer className="bg-[#002D5A] text-white pt-24 pb-12 px-6 rounded-t-[4rem] md:rounded-t-[6rem] font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="space-y-8 md:col-span-1">
          <h2 className="text-3xl font-black tracking-tighter google-sans-header">AFRI-TECH</h2>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs font-sans">Spécialiste de l'importation directe USA, Europe et Asie pour l'Afrique.</p>
          <div className="flex gap-4">
             <div className="p-4 bg-white/5 rounded-[1.5rem] hover:bg-[#D0A050] transition-all cursor-pointer"><Facebook size={20}/></div>
             <div className="p-4 bg-white/5 rounded-[1.5rem] hover:bg-[#D0A050] transition-all cursor-pointer"><Instagram size={20}/></div>
          </div>
        </div>
        <div className="space-y-8">
          <h4 className="text-[#D0A050] font-black uppercase text-[10px] tracking-[0.4em] google-sans-header">Rayons</h4>
          <ul className="space-y-5 text-sm font-bold opacity-80">
            {CATEGORIES.slice(1, 6).map(c => (
              <li key={c} className="cursor-pointer hover:text-[#D0A050] transition-colors flex items-center gap-3" onClick={() => {setCat(c); setView('home'); window.scrollTo(0,0);}}><ChevronRight size={14} className="text-[#D0A050]"/> {c}</li>
            ))}
          </ul>
        </div>
        <div className="space-y-8">
          <h4 className="text-[#D0A050] font-black uppercase text-[10px] tracking-[0.4em] google-sans-header">Savoir-faire</h4>
          <ul className="space-y-5 text-sm font-bold opacity-80">
            {linksAbout.map(l => (
              <li key={l.anchor} className="cursor-pointer hover:text-[#D0A050] transition-colors flex items-center gap-3" onClick={() => {setAnchor(l.anchor); setView('about'); window.scrollTo(0,0);}}><ChevronRight size={14} className="text-[#D0A050]"/> {l.label}</li>
            ))}
          </ul>
        </div>
        <div className="space-y-10">
          <h4 className="text-[#D0A050] font-black uppercase text-[10px] tracking-[0.4em] google-sans-header">Siège Social</h4>
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <MapPin size={22} className="text-[#D0A050] shrink-0"/>
              <p className="text-gray-400 text-sm leading-relaxed">Abidjan, Plateau, Immeuble Trade Center<br/>Avenue Nogues</p>
            </div>
            <div className="flex items-center gap-4">
              <Phone size={22} className="text-[#D0A050] shrink-0"/>
              <p className="font-black text-xl tracking-tighter font-sans">+225 07 00 00 00 00</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-28 pt-12 border-t border-white/5 text-center">
         <p className="text-[10px] text-gray-500 uppercase tracking-[0.5em] font-black font-sans">© 2024 AFRI-TECH GROUP . L'EXCELLENCE SANS FRONTIÈRES</p>
      </div>
    </footer>
  );
};

// --- APP ---

function AppContent() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [view, setView] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeCategory, setActiveCategory] = useState("Tout");
  const [search, setSearch] = useState('');
  const [aboutAnchor, setAboutAnchor] = useState(null);

  // CHARGEMENT DES PRODUITS DEPUIS GOOGLE SHEETS
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const fetched = await api.getProducts();
      setProducts(fetched);
      setLoading(false);
    };
    fetchProducts();
  }, []);

  const getBasePrice = (p) => {
    if (p.prix_standard) return Number(p.prix_standard);
    return Math.min(Number(p.prix_avion) || Infinity, Number(p.prix_bateau) || Infinity);
  };

  const filteredProducts = useMemo(() => {
    let result = products.filter(p => (activeCategory === "Tout" || p.categorie === activeCategory) && p.nom.toLowerCase().includes(search.toLowerCase()));
    return result.sort((a, b) => getBasePrice(a) - getBasePrice(b));
  }, [products, activeCategory, search]);

  const addToCart = (product, mode, price) => {
    const existing = cart.find(i => i.id === product.id && i.mode === mode);
    if(existing) {
      setCart(cart.map(i => (i.id === product.id && i.mode === mode) ? {...i, quantity: i.quantity + 1} : i));
    } else {
      setCart([...cart, {...product, mode, finalPrice: price, quantity: 1, cartId: Date.now()}]);
    }
    setIsCartOpen(true);
  };

  const handleNav = (targetView, anchor = null) => {
    setView(targetView);
    setAboutAnchor(anchor);
    setIsMenuOpen(false);
    window.scrollTo(0,0);
  };

  if (view === 'about') return <AboutPage onBack={() => setView('home')} sectionId={aboutAnchor} />;
  if (view === 'checkout') return <CheckoutForm cart={cart} total={cart.reduce((s, i) => s + (i.finalPrice * i.quantity), 0)} onBack={() => setView('home')} />;
  if (view === 'detail') return <ProductDetail product={selectedProduct} onBack={() => setView('home')} onAddToCart={addToCart} />;

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-[#D0A050]/10 overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap');
        body { font-family: 'Plus Jakarta Sans', sans-serif; }
        .google-sans-header { font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; letter-spacing: -0.04em; }
        .google-sans-cat { font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 600; letter-spacing: -0.01em; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-in-left { from { transform: translateX(-100%); } to { transform: translateX(0); } }
        .animate-fade-in { animation: fade-in 0.6s ease-out; }
        .animate-slide-in-left { animation: slide-in-left 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
        .animate-bounce-subtle { animation: bounce-subtle 3s infinite ease-in-out; }
        @keyframes bounce-subtle { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
      `}</style>

      {/* Header Premium */}
      <header className="sticky top-0 z-[600] bg-white/95 backdrop-blur-xl border-b border-gray-100 px-4 md:px-12 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => setIsMenuOpen(true)} className="p-3 lg:hidden text-[#002D5A] hover:bg-gray-100 rounded-full active:scale-90 transition-all"><Menu size={32} strokeWidth={2.5}/></button>
          <div className="flex flex-col cursor-pointer" onClick={() => handleNav('home')}>
            <h1 className="text-xl md:text-3xl font-black text-[#002D5A] tracking-tighter google-sans-header">AFRI-TECH</h1>
            <span style={{ color: COLORS.gold }} className="text-[7px] md:text-[9px] font-black uppercase tracking-[0.5em] block leading-none mt-1 leading-tight">USA Global Direct</span>
          </div>
        </div>

        <div className="hidden lg:flex items-center bg-gray-50 border border-gray-100 rounded-[2rem] px-8 py-3.5 w-[450px] gap-4">
          <Search size={18} className="text-gray-400" />
          <input type="text" placeholder="Rechercher une pépite..." className="bg-transparent border-none text-sm w-full focus:ring-0 font-sans" value={search} onChange={e => setSearch(e.target.value)} />
        </div>

        <button onClick={() => setIsCartOpen(true)} className="relative p-4 bg-[#002D5A] text-white rounded-full shadow-2xl border-4 border-[#D0A050]/10 active:scale-90 transition-all">
          <ShoppingBag size={24} />
          {cart.length > 0 && <span style={{ backgroundColor: COLORS.gold }} className="absolute -top-1 -right-1 text-[#002D5A] text-[10px] font-black w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow-lg">{cart.length}</span>}
        </button>
      </header>

      {/* OVERLAY MENU HAMBURGER MOBILE */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[700] flex">
          <div className="absolute inset-0 bg-[#002D5A]/70 backdrop-blur-md" onClick={() => setIsMenuOpen(false)}></div>
          <div className="relative w-[320px] max-w-[90%] bg-white h-full shadow-2xl animate-slide-in-left flex flex-col p-10 overflow-y-auto no-scrollbar">
            <div className="flex justify-between items-center mb-16">
              <h2 className="text-3xl font-black text-[#002D5A] google-sans-header tracking-tighter">Menu</h2>
              <button onClick={() => setIsMenuOpen(false)} className="p-4 bg-gray-100 rounded-full text-gray-400"><X size={24}/></button>
            </div>
            <nav className="space-y-12">
              <div>
                <h4 className="text-[#D0A050] font-black uppercase text-[10px] tracking-[0.4em] mb-8 opacity-50">Catégories</h4>
                <div className="grid grid-cols-1 gap-6">
                  {CATEGORIES.map(c => (
                    <button key={c} onClick={() => {setActiveCategory(c); handleNav('home');}} className={`text-left font-black text-2xl transition-all ${activeCategory === c ? 'text-[#002D5A]' : 'text-gray-300'}`}>{c}</button>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-[#D0A050] font-black uppercase text-[10px] tracking-[0.4em] mb-8 opacity-50">Expertise</h4>
                <div className="grid grid-cols-1 gap-6">
                  <button onClick={() => handleNav('about', 'processus')} className="text-left font-black text-2xl text-gray-300 hover:text-[#002D5A]">Processus</button>
                  <button onClick={() => handleNav('about', 'suivi')} className="text-left font-black text-2xl text-gray-300 hover:text-[#002D5A]">Suivi Colis</button>
                  <button onClick={() => handleNav('about', 'legal')} className="text-left font-black text-2xl text-gray-300 hover:text-[#002D5A]">Garanties</button>
                </div>
              </div>
            </nav>
          </div>
        </div>
      )}

      {/* Barre de Catégories (Visible partout) */}
      <div className="border-b bg-white sticky top-[81px] z-40 overflow-x-auto no-scrollbar">
        <div className="max-w-7xl mx-auto flex gap-10 px-6 md:px-12 py-6 whitespace-nowrap">
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)} className={`text-sm google-sans-cat transition-all relative pb-2 ${activeCategory === cat ? 'text-[#002D5A]' : 'text-gray-400 hover:text-gray-600'}`}>
              {cat}
              {activeCategory === cat && <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#D0A050] rounded-full"></div>}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <main className="max-w-7xl mx-auto px-4 md:px-12 py-16 min-h-screen">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
               <div className="h-1 w-16 bg-[#D0A050] rounded-full"></div>
               <span className="text-[10px] font-black uppercase text-[#D0A050] tracking-[0.5em] google-sans-header">Catalogue Afri-Tech</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-[#002D5A] tracking-tighter google-sans-header uppercase">{activeCategory}</h2>
          </div>
          <div className="px-6 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-xs font-black text-gray-400 uppercase tracking-widest">Tri par Prix <ChevronDown size={14} className="inline ml-2 text-[#D0A050]"/></div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4 opacity-50">
            <Loader2 size={40} className="animate-spin text-[#002D5A]"/>
            <p className="font-bold uppercase text-[10px] tracking-widest">Chargement des pépites...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16 pb-20">
            {filteredProducts.map(p => (
              <div key={p.id} onClick={() => {setSelectedProduct(p); setView('detail'); window.scrollTo(0,0);}} className="group bg-white rounded-[3.5rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-700 cursor-pointer animate-fade-in">
                <div className="aspect-square bg-gray-50 overflow-hidden relative border-b border-gray-50">
                  <img src={p.image_url} alt={p.nom} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute top-8 left-8">
                    <div className={`px-5 py-2 rounded-2xl text-[10px] font-black text-white shadow-xl ${p.type_dispo === 'STOCK' ? 'bg-green-500' : 'bg-[#E11D48]'}`}>
                        {p.type_dispo === 'STOCK' ? 'STOCK ABIDJAN' : 'USA DIRECT'}
                    </div>
                  </div>
                </div>
                <div className="p-10">
                  <p className="text-[#D0A050] text-[10px] font-black uppercase tracking-[0.4em] mb-4 google-sans-header">{p.categorie}</p>
                  <h3 className="text-2xl font-black text-[#002D5A] truncate mb-8">{p.nom}</h3>
                  <div className="flex justify-between items-center pt-10 border-t border-gray-100">
                    <p className="text-3xl font-black text-[#002D5A] google-sans-header">
                      {p.prix_standard ? `${Number(p.prix_standard).toLocaleString()} F` : `${Number(p.prix_bateau).toLocaleString()} F`}
                    </p>
                    <div className="p-6 bg-gray-50 rounded-[2rem] group-hover:bg-[#D0A050] group-hover:text-[#002D5A] transition-all"><ArrowRight size={28}/></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer setView={setView} setCat={setActiveCategory} setAnchor={setAboutAnchor} />
      <Nudge />

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[1000] flex justify-end">
          <div className="absolute inset-0 bg-[#002D5A]/85 backdrop-blur-md" onClick={() => setIsCartOpen(false)}></div>
          <div className="relative w-full sm:max-w-md bg-white h-full shadow-2xl flex flex-col p-10 md:p-12 animate-slide-in-right overflow-y-auto no-scrollbar font-sans">
             <div className="flex justify-between items-center mb-16">
               <h2 className="text-4xl font-black text-[#002D5A] tracking-tighter google-sans-header">Panier</h2>
               <button onClick={() => setIsCartOpen(false)} className="p-5 bg-gray-100 rounded-full active:scale-90"><X size={24}/></button>
             </div>
             <div className="flex-1 space-y-8">
                {cart.length === 0 ? (
                  <div className="text-center py-32 opacity-10 flex flex-col items-center">
                    <ShoppingCart size={120} strokeWidth={0.5}/>
                    <p className="mt-8 font-black uppercase text-sm tracking-[0.3em] font-sans">Panier Vide</p>
                  </div>
                ) : cart.map((item, idx) => (
                  <div key={item.cartId} className="flex gap-6 items-center bg-gray-50 p-6 rounded-[2.5rem] border border-gray-100 relative group animate-fade-in shadow-sm font-sans">
                    <img src={item.image_url} className="w-20 h-20 rounded-[1.5rem] object-cover shadow-xl" />
                    <div className="flex-1 min-w-0">
                      <p className="font-black text-[#002D5A] truncate">{item.nom}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[10px] bg-white px-2 py-1 rounded-lg border border-gray-200 font-black text-[#D0A050] uppercase">{item.mode}</span>
                        <span className="text-xs font-black text-gray-400">x{item.quantity}</span>
                      </div>
                      <p className="mt-2 font-black text-[#002D5A]">{(item.finalPrice * item.quantity).toLocaleString()} F</p>
                    </div>
                    <button onClick={() => setCart(cart.filter((_,i)=>i!==idx))} className="absolute -top-3 -right-3 bg-white text-red-500 p-3 rounded-full shadow-2xl"><X size={16}/></button>
                  </div>
                ))}
             </div>
             {cart.length > 0 && (
               <div className="pt-12 mt-12 border-t-2 border-gray-100 space-y-10">
                  <div className="flex justify-between items-end">
                    <span className="text-gray-400 font-black uppercase text-[10px] tracking-[0.5em]">TOTAL</span>
                    <span className="text-4xl font-black text-[#002D5A] tracking-tighter google-sans-header">{cart.reduce((s, i) => s + (i.finalPrice * i.quantity), 0).toLocaleString()} F</span>
                  </div>
                  <button onClick={() => {setIsCartOpen(false); setView('checkout'); window.scrollTo(0,0);}} className="w-full bg-[#002D5A] text-white py-7 rounded-[2.5rem] font-black text-xl border-b-8 border-black/20 active:scale-95 transition-all uppercase tracking-widest">Passer à la caisse</button>
               </div>
             )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() { return <AppContent />; }