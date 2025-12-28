'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { 
  ShoppingBag, 
  Plane, 
  Ship, 
  X, 
  CheckCircle, 
  User, 
  Mail, 
  MapPin, 
  Phone,
  ArrowRight,
  Info,
  ChevronRight,
  ShoppingCart,
  Menu,
  Search,
  Facebook,
  Instagram,
  Twitter,
  ArrowLeft,
  Truck,
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  History,
  FileText,
  Globe,
  Bell,
  AlertTriangle
} from 'lucide-react';

// Configuration des couleurs - L'Or est maintenant plus dominant que le Rouge
const COLORS = {
  deepBlue: '#002D5A', 
  lightBlue: '#004080',
  gold: '#D0A050',      // Dominante
  accentRed: '#E11D48', // Subtile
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

const MOCK_PRODUCTS = [
  {
    id: '1',
    nom: 'iPhone 15 Pro Max',
    categorie: 'Électronique',
    prix_standard: 850000,
    description: 'Le dernier né de chez Apple avec puce A17 Pro. Un appareil photo révolutionnaire et un design en titane ultra-résistant.',
    image_url: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?w=800',
    type_dispo: 'STOCK',
    caracteristiques: ["Écran Super Retina XDR 6.7\"", "Puce A17 Pro", "Système photo Pro 48 Mpx", "USB-C haute vitesse"]
  },
  {
    id: '2',
    nom: 'Tracteur Kubota M5',
    categorie: 'Machine agricole',
    prix_standard: null,
    description: 'Puissance et fiabilité pour vos travaux agricoles. Moteur diesel haute performance.',
    image_url: 'https://images.unsplash.com/photo-1594140723437-1428a6f3a8b4?w=800',
    type_dispo: 'COMMANDE',
    prix_avion: 15000000,
    prix_bateau: 11000000,
    delai_avion: '15 jours',
    delai_bateau: '45 jours',
    caracteristiques: ["Moteur 4 cylindres", "Transmission 12x12", "Prise de force hydraulique", "Cabine climatisée"]
  },
  {
    id: '3',
    nom: 'Clavier Yamaha PSR-S',
    categorie: 'Instruments de musique',
    prix_standard: 450000,
    description: 'Un clavier arrangeur professionnel avec des sonorités authentiques du monde entier.',
    image_url: 'https://images.unsplash.com/photo-1552422535-c45813c61732?w=800',
    type_dispo: 'STOCK',
    caracteristiques: ["61 touches dynamiques", "850 sonorités", "Entrée micro/guitare", "Enregistrement USB"]
  }
];

// --- COMPOSANTS DE STRUCTURE ---

/**
 * ErrorBoundary - Capture les erreurs de rendu pour éviter l'écran blanc
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary a capturé une erreur:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-50 text-center">
          <div className="bg-white p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] shadow-xl border border-red-50 max-w-md w-full">
            <AlertTriangle size={64} className="text-red-500 mx-auto mb-6" />
            <h1 className="text-xl md:text-2xl font-black text-[#002D5A] mb-4">Oups ! Quelque chose a mal tourné.</h1>
            <p className="text-gray-500 mb-8 text-sm md:text-base">Nous rencontrons une difficulté technique. Veuillez rafraîchir la page.</p>
            <button 
              onClick={() => window.location.reload()}
              className="w-full bg-[#002D5A] text-white py-4 rounded-2xl font-black hover:bg-opacity-90 transition-all text-sm"
            >
              RAFRAÎCHIR LA PAGE
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

/**
 * Nudge - Petit rappel/captation de lead flottant
 */
const Nudge = ({ onRegister }) => {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:right-auto md:bottom-6 md:left-6 z-[300] md:max-w-[320px] animate-slide-in-left">
      <div className="bg-white rounded-[1.5rem] md:rounded-[2rem] shadow-2xl border border-gray-100 p-5 md:p-6 relative overflow-hidden">
        <button 
          onClick={() => setVisible(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X size={18} />
        </button>

        {!submitted ? (
          <div className="space-y-4">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-50 rounded-xl md:rounded-2xl flex items-center justify-center text-[#D0A050]">
              <Bell className="size-6 md:size-7 animate-bounce-subtle" />
            </div>
            <div>
              <h4 className="font-black text-[#002D5A] text-base md:text-lg leading-tight">Ventes Privées AFRI-TECH</h4>
              <p className="text-xs md:text-sm text-gray-500 mt-1">Recevez nos derniers arrivages des USA & Europe avant tout le monde.</p>
            </div>
            <div className="flex flex-col gap-2">
              <input 
                type="email" 
                placeholder="Votre email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#D0A050]"
              />
              <button 
                onClick={() => {
                  if(email) {
                    setSubmitted(true);
                    onRegister?.({ email, date: new Date() });
                  }
                }}
                className="w-full bg-[#D0A050] text-[#002D5A] py-3 rounded-xl font-black text-sm transition-all active:scale-95"
              >
                M'INSCRIRE
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center text-center py-4 animate-fade-in">
            <CheckCircle size={40} className="text-green-500 mb-3" />
            <h4 className="font-black text-[#002D5A] text-sm md:text-base">C'est noté !</h4>
            <p className="text-[10px] md:text-xs text-gray-500 mt-2">Bienvenue dans la communauté premium AFRI-TECH.</p>
          </div>
        )}
      </div>
    </div>
  );
};

const WhatsAppIcon = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.94 3.659 1.437 5.634 1.437h.005c6.558 0 11.897-5.335 11.9-11.894a11.83 11.83 0 00-3.415-8.414" />
  </svg>
);

const AboutPage = ({ onBack, sectionId = "" }) => {
  useEffect(() => {
    if (sectionId) {
      const element = document.getElementById(sectionId);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  }, [sectionId]);

  return (
    <div className="min-h-screen bg-white animate-fade-in pb-10 md:pb-20">
      <div className="sticky top-0 bg-white/95 backdrop-blur-md z-10 px-4 md:px-6 py-4 md:py-6 border-b border-gray-100 flex items-center gap-3 md:gap-4">
        <button onClick={onBack} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"><ArrowLeft size={18} className="md:size-20"/></button>
        <h2 className="text-lg md:text-xl font-black text-[#002D5A] google-sans-header">À Propos d'AFRI-TECH</h2>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-6 mt-8 md:mt-12 space-y-16 md:space-y-24">
        {/* Header Section */}
        <section className="text-center space-y-4 md:space-y-6">
          <div className="flex justify-center mb-4 md:mb-6">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-[#002D5A] rounded-2xl md:rounded-3xl flex items-center justify-center text-[#D0A050] shadow-2xl">
              <Globe className="size-10 md:size-12" />
            </div>
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-[#002D5A] tracking-tighter leading-tight">Votre pont technologique mondial</h1>
          <p className="text-base md:text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto">
            AFRI-TECH révolutionne l'importation en Afrique en combinant sourcing premium, logistique transparente et service client d'excellence.
          </p>
        </section>

        {/* 1. Processus Importation */}
        <section id="processus" className="space-y-6 md:space-y-8 scroll-mt-24 md:scroll-mt-32">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-50 rounded-xl md:rounded-2xl flex items-center justify-center text-[#D0A050]">
              <Plane className="size-5 md:size-6" />
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-[#002D5A]">Processus d'Importation</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
            <div className="bg-gray-50 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-gray-100">
              <h4 className="font-bold text-base md:text-lg mb-2 md:mb-4 text-[#D0A050]">1. Sélection Rigoureuse</h4>
              <p className="text-sm md:text-base text-gray-600">Nous travaillons en direct avec les usines et distributeurs agréés aux USA, Europe et Asie pour garantir l'authenticité.</p>
            </div>
            <div className="bg-gray-50 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-gray-100">
              <h4 className="font-bold text-base md:text-lg mb-2 md:mb-4 text-[#D0A050]">2. Logistique Hybride</h4>
              <p className="text-sm md:text-base text-gray-600">Le client choisit son mode de transport. L'avion pour l'urgence (7-15j) ou le bateau pour l'économie (30-45j).</p>
            </div>
            <div className="bg-gray-50 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-gray-100 md:col-span-2">
              <h4 className="font-bold text-base md:text-lg mb-2 md:mb-4 text-[#D0A050]">3. Formalités Douanières</h4>
              <p className="text-sm md:text-base text-gray-600">Tous nos prix incluent les frais de dédouanement. Pas de mauvaises surprises à l'arrivée : vous payez le prix affiché.</p>
            </div>
          </div>
        </section>

        {/* Suivi de Commande */}
        <section id="suivi" className="space-y-6 md:space-y-8 scroll-mt-24 md:scroll-mt-32">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-50 rounded-xl md:rounded-2xl flex items-center justify-center text-[#D0A050]">
              <History className="size-5 md:size-6" />
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-[#002D5A]">Suivi de Commande</h2>
          </div>
          <div className="bg-[#002D5A] p-6 md:p-10 rounded-[1.5rem] md:rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-48 md:w-64 h-48 md:h-64 bg-white/5 rounded-full -mr-24 -mt-24 md:-mr-32 md:-mt-32" />
             <div className="relative z-10 space-y-6">
                <p className="text-base md:text-lg text-blue-100">Transparence totale sur votre colis. Recevez des notifications à chaque étape clé : Départ, Transit Douane, Prêt pour retrait.</p>
                <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                   <button className="bg-[#D0A050] text-[#002D5A] px-6 md:px-8 py-3.5 md:py-4 rounded-xl md:rounded-2xl font-black flex items-center justify-center gap-2 transition-all hover:scale-105 text-sm md:text-base">
                     SUIVRE MON COLIS <ArrowRight size={18} className="md:size-20"/>
                   </button>
                   <button className="bg-white/10 px-6 md:px-8 py-3.5 md:py-4 rounded-xl md:rounded-2xl font-bold flex items-center justify-center gap-2 border border-white/10 text-sm md:text-base">
                     <WhatsAppIcon className="size-5 md:size-6"/> LOGISTIQUE WHATSAPP
                   </button>
                </div>
             </div>
          </div>
        </section>

        {/* Mentions Légales */}
        <section id="legal" className="space-y-6 md:space-y-8 scroll-mt-24 md:scroll-mt-32 border-t border-gray-100 pt-12 md:pt-16">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-50 rounded-xl md:rounded-2xl flex items-center justify-center text-[#D0A050]">
              <ShieldCheck className="size-5 md:size-6" />
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-[#002D5A]">Mentions Légales</h2>
          </div>
          <div className="space-y-6 text-sm md:text-base text-gray-600">
            <div>
              <h4 className="font-bold text-[#002D5A] mb-2 uppercase text-xs tracking-widest">Garantie Qualité</h4>
              <p>Chaque produit est inspecté avant expédition. Les équipements bénéficient d'une garantie SAV locale de 12 mois.</p>
            </div>
            <div>
              <h4 className="font-bold text-[#002D5A] mb-2 uppercase text-xs tracking-widest">Retours</h4>
              <p>Échange standard ou remboursement sous 7 jours en cas de non-conformité.</p>
            </div>
            <p className="text-[10px] pt-4 italic">AFRI-TECH GLOBAL SARL - RCCM ABJ-2024-B-XXXX.</p>
          </div>
        </section>
      </div>
    </div>
  );
};

const ProductDetail = ({ product, onBack, onAddToCart }) => {
  const [option, setOption] = useState('AVION');
  const isOrder = product.type_dispo === 'COMMANDE';
  const finalPrice = isOrder ? (option === 'AVION' ? product.prix_avion : product.prix_bateau) : product.prix_standard;

  return (
    <div className="min-h-screen bg-white animate-fade-in pb-10">
      <div className="sticky top-0 bg-white/95 backdrop-blur-md z-10 px-4 md:px-6 py-3 md:py-4 flex items-center justify-between border-b border-gray-100">
        <button onClick={onBack} className="p-2 bg-gray-100 rounded-full"><ArrowLeft size={18} className="md:size-20"/></button>
        <span className="font-bold text-sm md:text-base text-[#002D5A]">Fiche Produit</span>
        <div className="w-10" /> 
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-6 py-6 md:py-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        <div className="rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden bg-gray-50 border border-gray-100 shadow-xl relative">
          <img src={product.image_url} alt={product.nom} className="w-full aspect-square object-cover" />
          <div style={{ backgroundColor: COLORS.gold }} className="absolute bottom-4 left-4 md:bottom-6 md:left-6 text-[#002D5A] px-3 md:px-4 py-1.5 md:py-2 rounded-lg md:rounded-xl text-[8px] md:text-[10px] font-black shadow-lg uppercase tracking-widest">
            PRODUIT CERTIFIÉ
          </div>
        </div>

        <div className="space-y-6 md:space-y-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span style={{ color: COLORS.gold }} className="text-[10px] font-black uppercase tracking-[0.2em]">{product.categorie}</span>
              <span className="h-[2px] w-6 md:w-8 bg-[#D0A050]"></span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-[#002D5A] leading-tight">{product.nom}</h1>
          </div>

          <p className="text-sm md:text-lg text-gray-500 leading-relaxed">{product.description}</p>

          <div style={{ backgroundColor: COLORS.deepBlue }} className="p-6 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] space-y-6 shadow-2xl">
            <h3 style={{ color: COLORS.gold }} className="font-bold uppercase tracking-widest text-[10px] md:text-xs flex items-center gap-2">
              <Truck size={14} className="md:size-16"/> Options Logistiques
            </h3>
            
            {isOrder ? (
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                <button 
                  onClick={() => setOption('AVION')} 
                  className={`p-3 md:p-4 rounded-xl md:rounded-2xl border-2 transition-all flex flex-col items-center gap-1.5 md:gap-2 ${option === 'AVION' ? 'border-[#D0A050] bg-[#004080]' : 'border-white/10 bg-white/5'}`}
                >
                  <Plane className={`${option === 'AVION' ? 'text-white' : 'text-gray-400'} size-5 md:size-6`} />
                  <span className={`text-[10px] md:text-xs font-bold ${option === 'AVION' ? 'text-white' : 'text-gray-400'}`}>AVION</span>
                  <span className="text-[8px] md:text-[10px] text-gray-500">{product.delai_avion}</span>
                </button>
                <button 
                  onClick={() => setOption('BATEAU')} 
                  className={`p-3 md:p-4 rounded-xl md:rounded-2xl border-2 transition-all flex flex-col items-center gap-1.5 md:gap-2 ${option === 'BATEAU' ? 'border-[#D0A050] bg-[#004080]' : 'border-white/10 bg-white/5'}`}
                >
                  <Ship className={`${option === 'BATEAU' ? 'text-white' : 'text-gray-400'} size-5 md:size-6`} />
                  <span className={`text-[10px] md:text-xs font-bold ${option === 'BATEAU' ? 'text-white' : 'text-gray-400'}`}>BATEAU</span>
                  <span className="text-[8px] md:text-[10px] text-gray-500">{product.delai_bateau}</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 md:gap-3 text-green-400 font-bold bg-white/5 p-4 rounded-xl md:rounded-2xl border border-white/10 text-xs md:text-sm">
                <CheckCircle size={18} className="md:size-20" />
                <span>Disponible Immédiatement</span>
              </div>
            )}

            <div className="pt-4 md:pt-6 border-t border-white/10">
              <span className="text-gray-400 text-[10px] md:text-xs uppercase font-bold tracking-widest">Coût Total</span>
              <p style={{ color: COLORS.gold }} className="text-3xl md:text-4xl font-black mt-1">
                {finalPrice?.toLocaleString()} <span className="text-xs md:text-sm">FCFA</span>
              </p>
            </div>
          </div>

          <button 
            onClick={() => onAddToCart(product, isOrder ? option : 'STOCK')}
            style={{ backgroundColor: COLORS.gold }}
            className="w-full text-[#002D5A] font-black py-5 md:py-6 rounded-xl md:rounded-2xl flex items-center justify-center gap-2 md:gap-3 shadow-xl shadow-orange-100 transition-all active:scale-95 hover:brightness-105 text-sm md:text-base"
          >
            <ShoppingBag size={20} className="md:size-22" /> AJOUTER AU PANIER
          </button>
        </div>
      </div>
    </div>
  );
};

const Footer = ({ onInfoClick }) => (
  <footer style={{ backgroundColor: COLORS.deepBlue }} className="text-white px-6 py-12 md:py-16 mt-12 md:mt-20 rounded-t-[2rem] md:rounded-t-[3rem] border-t border-white/5">
    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 md:gap-12">
      <div className="space-y-4 md:space-y-6">
        <h2 className="text-2xl md:text-3xl font-black tracking-tighter">AFRI-TECH</h2>
        <p className="text-gray-400 text-xs md:text-sm leading-relaxed max-w-xs">Solution d'importation premium. Produits authentiques garantis et livrés chez vous.</p>
        <div className="flex gap-4">
          <div className="p-2 bg-white/5 rounded-full hover:bg-[#D0A050] hover:text-[#002D5A] cursor-pointer transition-all"><Facebook size={18}/></div>
          <div className="p-2 bg-white/5 rounded-full hover:bg-[#D0A050] hover:text-[#002D5A] cursor-pointer transition-all"><Instagram size={18}/></div>
        </div>
      </div>
      <div>
        <h4 style={{ color: COLORS.gold }} className="font-bold mb-4 md:mb-6 uppercase text-[10px] md:text-xs tracking-widest">Informations</h4>
        <ul className="space-y-2 md:space-y-3 text-xs md:text-sm text-gray-400">
          <li onClick={() => onInfoClick('suivi')} className="hover:text-white transition-colors cursor-pointer flex items-center gap-2 md:gap-3"><History size={16}/> Suivi de Commande</li>
          <li onClick={() => onInfoClick('processus')} className="hover:text-white transition-colors cursor-pointer flex items-center gap-2 md:gap-3"><Plane size={16}/> Processus Importation</li>
          <li onClick={() => onInfoClick('legal')} className="hover:text-white transition-colors cursor-pointer flex items-center gap-2 md:gap-3"><ShieldCheck size={16}/> Mentions Légales & SAV</li>
          <li onClick={() => onInfoClick('')} className="hover:text-white transition-colors cursor-pointer flex items-center gap-2 md:gap-3"><User size={16}/> À Propos de nous</li>
        </ul>
      </div>
      <div className="hidden sm:block">
        <h4 style={{ color: COLORS.gold }} className="font-bold mb-4 md:mb-6 uppercase text-[10px] md:text-xs tracking-widest">Catalogues</h4>
        <ul className="space-y-2 md:space-y-3 text-xs md:text-sm text-gray-400">
          <li className="hover:text-white transition-colors cursor-pointer">Machine agricole</li>
          <li className="hover:text-white transition-colors cursor-pointer">Électronique de pointe</li>
          <li className="hover:text-white transition-colors cursor-pointer">Instruments de musique</li>
        </ul>
      </div>
    </div>
    <div className="mt-12 md:mt-16 pt-8 border-t border-white/5 text-center text-[8px] md:text-[10px] text-gray-500 tracking-[0.3em] md:tracking-[0.4em] uppercase">
      © 2024 AFRI-TECH GROUP . L'EXCELLENCE SANS FRONTIÈRES
    </div>
  </footer>
);

// --- APP PRINCIPALE ---

function AppContent() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Tout");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [aboutView, setAboutView] = useState(null); // { sectionId: string }
  const [search, setSearch] = useState('');
  const [priceSort, setPriceSort] = useState('none');

  const handleAddToCart = (product, mode) => {
    let finalPrice = product.prix_standard;
    if (mode === 'AVION') finalPrice = product.prix_avion;
    if (mode === 'BATEAU') finalPrice = product.prix_bateau;
    setCart([...cart, { ...product, mode, finalPrice, cartId: Date.now() }]);
    setIsCartOpen(true);
  };

  const processedProducts = useMemo(() => {
    let result = MOCK_PRODUCTS.filter(p => {
      const matchCat = activeCategory === "Tout" || p.categorie === activeCategory;
      const matchSearch = p.nom.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
    if (priceSort !== 'none') {
      result.sort((a, b) => {
        const pA = a.prix_standard || a.prix_bateau;
        const pB = b.prix_standard || b.prix_bateau;
        return priceSort === 'asc' ? pA - pB : pB - pA;
      });
    }
    return result;
  }, [activeCategory, search, priceSort]);

  if (aboutView !== null) return <AboutPage sectionId={aboutView} onBack={() => setAboutView(null)} />;
  if (selectedProduct) return <ProductDetail product={selectedProduct} onBack={() => setSelectedProduct(null)} onAddToCart={handleAddToCart} />;

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-orange-100">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Product+Sans:wght@400;700&display=swap');
        
        .google-sans-cat {
          font-family: 'Product Sans', 'Google Sans', sans-serif;
          font-weight: 700;
          letter-spacing: -0.02em;
        }

        .google-sans-header {
           font-family: 'Product Sans', sans-serif;
           font-weight: 700;
        }

        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes slide-in { from { transform: translateX(100%); } to { transform: translateX(0); } }
        @keyframes slide-in-left { from { transform: translateX(-100%); } to { transform: translateX(0); } }
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes bounce-subtle { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        .animate-slide-in { animation: slide-in 0.5s cubic-bezier(0.16, 1, 0.3, 1); }
        .animate-slide-in-left { animation: slide-in-left 0.5s cubic-bezier(0.16, 1, 0.3, 1); }
        .animate-fade-in { animation: fade-in 0.6s ease-out; }
        .animate-bounce-subtle { animation: bounce-subtle 4s infinite ease-in-out; }
      `}</style>

      {/* Header Premium */}
      <header className="bg-white/95 backdrop-blur-xl sticky top-0 z-50 px-4 md:px-6 py-3 md:py-4 flex items-center justify-between border-b border-gray-50 shadow-sm">
        <div className="flex items-center gap-3 md:gap-6">
          <button onClick={() => setIsMenuOpen(true)} className="p-2.5 md:p-3 bg-gray-50 rounded-full hover:bg-gray-100 transition-colors"><Menu className="w-[20px] h-[20px] md:w-[22px] md:h-[22px]" /></button>
          
          <div className="flex flex-col cursor-pointer" onClick={() => setActiveCategory("Tout")}>
             <div className="flex items-center gap-1.5 md:gap-2">
                <div style={{ backgroundColor: COLORS.deepBlue }} className="w-6 h-6 md:w-8 md:h-8 rounded md:rounded-lg flex items-center justify-center text-[#D0A050] font-black italic shadow-md text-xs md:text-sm">A</div>
                <h1 className="text-base md:text-xl font-black tracking-tighter text-[#002D5A] google-sans-header">AFRI-TECH</h1>
             </div>
            <span style={{ color: COLORS.gold }} className="text-[7px] md:text-[9px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mt-0.5 ml-8 md:ml-10">L'Excellence Importée</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2 md:gap-4">
          <button onClick={() => setIsCartOpen(true)} style={{ backgroundColor: COLORS.deepBlue }} className="relative p-2.5 md:p-3 text-white rounded-full shadow-lg transition-all active:scale-95">
            <ShoppingBag className="w-[18px] h-[18px] md:w-[20px] md:h-[20px]" />
            {cart.length > 0 && <span style={{ backgroundColor: COLORS.gold }} className="absolute -top-1 -right-1 text-[#002D5A] text-[9px] md:text-[10px] font-black w-4 h-4 md:w-5 md:h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm">{cart.length}</span>}
          </button>
        </div>
      </header>

      {/* Barre de Catégories Horizontale */}
      <div className="bg-white border-b border-gray-50 px-4 md:px-6 sticky top-[57px] md:top-[73px] z-40">
        <div className="max-w-7xl mx-auto relative">
          <div className="flex gap-6 md:gap-10 overflow-x-auto no-scrollbar py-4 md:py-6 scroll-smooth">
            {CATEGORIES.map(cat => (
              <button 
                key={cat} 
                onClick={() => setActiveCategory(cat)}
                className={`relative whitespace-nowrap text-xs md:text-sm google-sans-cat transition-all ${activeCategory === cat ? 'text-[#002D5A]' : 'text-gray-400 hover:text-[#D0A050]'}`}
              >
                {cat}
                {activeCategory === cat && <div style={{ backgroundColor: COLORS.gold }} className="absolute -bottom-2 left-0 right-0 h-1 md:h-1.5 rounded-full" />}
              </button>
            ))}
            <div className="min-w-[20px]" />
          </div>
          <div className="absolute top-0 right-0 h-full w-12 md:w-16 bg-gradient-to-l from-white to-transparent pointer-events-none flex items-center justify-end">
            <ChevronRight className="text-gray-200 w-[12px] h-[12px] md:w-[14px] md:h-[14px]" />
          </div>
        </div>
      </div>

      {/* Main View */}
      <main className="px-4 md:px-6 pt-8 md:pt-12 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-8 mb-8 md:mb-12">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
              <div style={{ backgroundColor: COLORS.gold }} className="h-[2px] w-8 md:w-12" />
              <span style={{ color: COLORS.gold }} className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em]">Arrivages Directs</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-[#002D5A] leading-tight google-sans-header">{activeCategory}</h2>
          </div>

          <div className="flex items-center gap-2 p-1 bg-gray-50 rounded-xl md:rounded-2xl border border-gray-100 self-start lg:self-auto overflow-x-auto no-scrollbar max-w-full">
            <button 
              onClick={() => setPriceSort(priceSort === 'asc' ? 'none' : 'asc')}
              className={`whitespace-nowrap flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-lg md:rounded-xl text-[8px] md:text-[10px] font-black transition-all ${priceSort === 'asc' ? 'bg-[#002D5A] text-white shadow-lg' : 'text-gray-400'}`}
            >
              <TrendingUp className="w-[12px] h-[12px] md:w-[14px] md:h-[14px]" /> PRIX CROISSANT
            </button>
            <button 
              onClick={() => setPriceSort(priceSort === 'desc' ? 'none' : 'desc')}
              className={`whitespace-nowrap flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-lg md:rounded-xl text-[8px] md:text-[10px] font-black transition-all ${priceSort === 'desc' ? 'bg-[#002D5A] text-white shadow-lg' : 'text-gray-400'}`}
            >
              <TrendingDown className="w-[12px] h-[12px] md:w-[14px] md:h-[14px]" /> PRIX DÉCROISSANT
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 pb-12 md:pb-20">
          {processedProducts.map(product => (
            <div 
              key={product.id} 
              onClick={() => setSelectedProduct(product)}
              className="group bg-white rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer"
            >
              <div className="relative aspect-square bg-gray-50 overflow-hidden">
                <img src={product.image_url} alt={product.nom} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute top-4 left-4 md:top-6 md:left-6">
                  <span style={{ backgroundColor: product.type_dispo === 'STOCK' ? '#10B981' : COLORS.accentRed }} className="px-3 md:px-4 py-1.5 md:py-2 rounded-full text-[8px] md:text-[9px] font-black text-white uppercase tracking-widest shadow-lg">
                    {product.type_dispo === 'STOCK' ? '• DISPONIBLE' : '• COMMANDE'}
                  </span>
                </div>
              </div>
              <div className="p-6 md:p-8">
                <p style={{ color: COLORS.gold }} className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] mb-1.5 md:mb-2">{product.categorie}</p>
                <h3 className="text-lg md:text-xl font-bold text-[#002D5A] group-hover:text-[#D0A050] transition-colors google-sans-header">{product.nom}</h3>
                <div className="flex justify-between items-center mt-4 md:mt-6 pt-4 md:pt-6 border-t border-gray-50">
                   <p className="text-xl md:text-2xl font-black text-[#002D5A]">
                     {product.type_dispo === 'STOCK' ? `${product.prix_standard.toLocaleString()} FCFA` : `Dès ${product.prix_bateau.toLocaleString()} FCFA`}
                   </p>
                   <div style={{ backgroundColor: COLORS.gold }} className="p-3 md:p-4 text-[#002D5A] rounded-xl md:rounded-2xl lg:transform lg:translate-x-2 lg:opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all shadow-lg shadow-orange-100">
                     <ArrowRight className="w-[18px] h-[18px] md:w-[20px] md:h-[20px]" />
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer onInfoClick={(section) => setAboutView(section)} />

      {/* Cart Overlay */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-[#002D5A]/80 z-[200] flex justify-end backdrop-blur-sm animate-fade-in">
          <div className="w-full sm:max-w-md bg-white h-full shadow-2xl animate-slide-in flex flex-col">
             <div className="p-6 md:p-8 border-b flex justify-between items-center">
               <h2 className="text-xl md:text-2xl font-black text-[#002D5A] google-sans-header">VOTRE PANIER</h2>
               <button onClick={() => setIsCartOpen(false)} className="p-2.5 md:p-3 bg-gray-100 rounded-full"><X className="w-[18px] h-[18px] md:w-[20px] md:h-[20px]" /></button>
             </div>
             <div className="p-6 md:p-8 flex-1 overflow-y-auto space-y-6">
                {cart.length === 0 ? (
                  <div className="text-center py-20 text-gray-300 space-y-4">
                    <ShoppingCart className="mx-auto opacity-10 size-14 md:size-16"/>
                    <p className="uppercase font-black text-[10px] md:text-xs tracking-widest">Le panier est vide</p>
                  </div>
                ) : cart.map((item, i) => (
                  <div key={i} className="flex gap-4 items-center bg-gray-50 p-3 md:p-4 rounded-3xl md:rounded-3xl border border-gray-100">
                    <img src={item.image_url} className="w-14 h-14 md:w-16 md:h-16 rounded-xl md:rounded-2xl object-cover shadow-sm"/>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-xs md:text-sm text-[#002D5A] truncate">{item.nom}</p>
                      <p style={{ color: COLORS.gold }} className="text-[10px] md:text-xs font-black">{item.finalPrice.toLocaleString()} FCFA</p>
                    </div>
                  </div>
                ))}
             </div>
             {cart.length > 0 && (
               <div className="p-6 md:p-8 border-t space-y-6 bg-gray-50/50">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-widest">Total Global</span>
                    <span className="text-xl md:text-2xl font-black text-[#002D5A]">{cart.reduce((s, i) => s + i.finalPrice, 0).toLocaleString()} FCFA</span>
                  </div>
                  <button className="w-full bg-[#25D366] text-white py-4 md:py-5 rounded-xl md:rounded-2xl font-black flex items-center justify-center gap-2 md:gap-3 shadow-xl shadow-green-100 transition-all active:scale-95 text-sm md:text-base">
                    <WhatsAppIcon className="size-5 md:size-6"/> FINALISER SUR WHATSAPP
                  </button>
               </div>
             )}
          </div>
        </div>
      )}

      {/* Menu Hamburger */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-[#002D5A]/60 z-[200] backdrop-blur-sm">
          <div className="w-full max-w-[280px] md:max-w-xs h-full bg-white p-8 md:p-10 animate-slide-in-left flex flex-col">
             <div className="flex justify-between items-center mb-12 md:mb-16">
               <h2 className="font-black text-lg md:text-xl text-[#002D5A]">AFRI-TECH</h2>
               <button onClick={() => setIsMenuOpen(false)} className="p-2 bg-gray-50 rounded-full"><X size={18}/></button>
             </div>
             <nav className="space-y-5 md:space-y-6 flex-1 overflow-y-auto no-scrollbar">
                {CATEGORIES.map(cat => (
                  <button 
                    key={cat} 
                    onClick={() => {setActiveCategory(cat); setIsMenuOpen(false)}}
                    className={`block w-full text-left text-base md:text-lg google-sans-cat transition-all ${activeCategory === cat ? 'text-[#D0A050]' : 'text-gray-300 hover:text-[#002D5A]'}`}
                  >
                    {cat}
                  </button>
                ))}
             </nav>
             <div className="pt-8 md:pt-10 border-t border-gray-100">
               <button onClick={() => {setAboutView(''); setIsMenuOpen(false)}} style={{ color: COLORS.gold }} className="font-black text-xs uppercase tracking-widest flex items-center gap-2">
                 En savoir plus <ChevronRight size={14}/>
               </button>
             </div>
          </div>
        </div>
      )}

      <Nudge onRegister={(d) => console.log('Lead capturé:', d)} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
