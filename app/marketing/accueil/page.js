"use client";

import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { ShoppingBag, ArrowRight, Check, Star, Menu, X, Globe, Shield, TrendingUp } from 'lucide-react';
import CategoryGrid from '@/components/CategoryGrid';
import MarketplaceHero from '@/components/MarketplaceHero';

// Composant Navbar
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Définition des classes de texte pour éviter la répétition
  // Au début (transparent) : text-white
  // Au scroll (fond blanc) : text-slate-900 (noir doux)
  const textColorClass = isScrolled ? 'text-slate-900' : 'text-white';

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md border-b border-gray-100 py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">

        {/* Logo */}
        <div className={`text-2xl font-serif font-bold tracking-tight z-50 transition-colors duration-300 ${textColorClass}`}>
          COLLECTIVE<span className="text-orange-600">.</span>SAAS
        </div>

        {/* Desktop Menu */}
        {/* Note: J'ai retiré 'text-gray-800' pour utiliser la variable dynamique */}
        <div className={`hidden md:flex space-x-8 text-sm font-medium uppercase tracking-widest transition-colors duration-300 ${textColorClass}`}>
          <Link href="#solutions" className="hover:text-orange-600 transition-colors">Solutions</Link>
          <Link href="#boutiques" className="hover:text-orange-600 transition-colors">Nos Boutiques</Link>
          <Link href="#pricing" className="hover:text-orange-600 transition-colors">Tarifs</Link>
        </div>

        {/* Droite : Login + CTA */}
        <div className="hidden md:flex items-center space-x-4">
          {/* Lien Connexion */}
          <Link href="/login" className={`text-sm font-medium hover:underline transition-colors duration-300 ${textColorClass}`}>
            Connexion
          </Link>

          {/* Bouton CTA : 
              - Non scrollé : Fond Blanc / Texte Noir (pour ressortir sur le fond sombre du Hero)
              - Scrollé : Fond Noir / Texte Blanc (Classique)
          */}
          <button className={`px-6 py-2.5 text-sm font-medium transition-all duration-300 ${isScrolled
              ? 'bg-black text-white hover:bg-gray-800'
              : 'bg-white text-black hover:bg-gray-100'
            }`}>
            Ouvrir ma boutique
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <button className={`md:hidden z-50 transition-colors duration-300 ${textColorClass}`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {/* On force la couleur noire si le menu est OUVERT, sinon on suit le scroll */}
          {mobileMenuOpen
            ? <X size={24} className="text-black" />
            : <Menu size={24} />
          }
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-white z-40 flex flex-col items-center justify-center space-y-8 text-xl font-serif text-slate-900 animate-in fade-in duration-200">
          <Link href="#solutions" onClick={() => setMobileMenuOpen(false)}>Solutions</Link>
          <Link href="#boutiques" onClick={() => setMobileMenuOpen(false)}>Boutiques</Link>
          <Link href="#pricing" onClick={() => setMobileMenuOpen(false)}>Tarifs</Link>
          <button className="bg-orange-600 text-white px-8 py-3 text-lg mt-4 w-64">
            Commencer maintenant
          </button>
        </div>
      )}
    </nav>
  );
};;

// Composant Hero Section
const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 z-10">
          <div className="inline-flex items-center space-x-2 bg-orange-50 text-orange-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 bg-orange-600 rounded-full animate-pulse"></span>
            <span>Nouvelle Platforme 2026</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-serif leading-[1.1]">
            Élevez votre boutique au rang d'<span className="italic text-gray-500">art.</span>
          </h1>

          <p className="text-lg text-gray-600 max-w-md leading-relaxed">
            Rejoignez la première marketplace SaaS dédiée aux curateurs d'exception. Offrez à vos produits la visibilité qu'ils méritent.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-black text-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-gray-800 transition-all">
              Créer ma vitrine
            </button>
            <button className="border border-gray-300 px-8 py-4 text-sm font-bold uppercase tracking-widest hover:border-black transition-all">
              Voir une démo
            </button>
          </div>

          <div className="pt-8 flex items-center space-x-6 text-sm text-gray-500">
            <div className="flex items-center"><Check size={16} className="mr-2 text-green-600" /> Pas de frais cachés</div>
            <div className="flex items-center"><Check size={16} className="mr-2 text-green-600" /> Configuration en 5 min</div>
          </div>
        </div>

        {/* Image Grid Abstract / Fashion Vibe */}
        <div className="relative h-[600px] hidden md:block">
          <div className="absolute top-0 right-0 w-3/4 h-[500px] bg-gray-100 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              alt="Fashion Boutique"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-2/3 h-[300px] bg-white border-8 border-white shadow-2xl overflow-hidden z-20">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Luxury Shop"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Decorative Badge */}
          <div className="absolute top-1/2 left-10 bg-white p-6 shadow-xl max-w-xs z-30 border border-gray-100">
            <div className="flex items-center space-x-2 mb-2">
              <Star size={16} className="text-orange-500 fill-orange-500" />
              <Star size={16} className="text-orange-500 fill-orange-500" />
              <Star size={16} className="text-orange-500 fill-orange-500" />
              <Star size={16} className="text-orange-500 fill-orange-500" />
              <Star size={16} className="text-orange-500 fill-orange-500" />
            </div>
            <p className="font-serif italic text-lg">"Nos ventes ont doublé depuis que nous avons rejoint le collectif."</p>
            <p className="text-xs text-gray-400 mt-2 uppercase tracking-wide">— Maison Parisienne</p>
          </div>
        </div>
      </div>
    </section>
  );
};

// Composant Feature (Inspiré des "Trust factors" de Vestiaire)
const Features = () => {
  const features = [
    {
      icon: <Globe size={32} />,
      title: "Audience Mondiale",
      desc: "Touchez 15 millions de passionnés de mode dans 80 pays instantanément."
    },
    {
      icon: <Shield size={32} />,
      title: "Confiance & Sécurité",
      desc: "Paiements garantis et protection contre la fraude pour chaque transaction."
    },
    {
      icon: <TrendingUp size={32} />,
      title: "Marketing Puissant",
      desc: "Vos produits mis en avant dans nos éditoriaux et newsletters curatées."
    }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((f, i) => (
            <div key={i} className="group p-8 bg-white border border-gray-100 hover:border-gray-300 transition-colors duration-300">
              <div className="mb-6 text-gray-800 group-hover:text-orange-600 transition-colors">
                {f.icon}
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">{f.title}</h3>
              <p className="text-gray-500 leading-relaxed font-light">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Composant "En Vogue" (Showcase de boutiques fictives)
const Showcase = () => {
  const shops = [
    { name: "Atelier Doré", loc: "Paris, France", img: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=600&q=80" },
    { name: "Nordic Minimal", loc: "Copenhague, DK", img: "https://images.pexels.com/photos/34751757/pexels-photo-34751757.jpeg" },
    { name: "Vintage Soul", loc: "Milan, Italie", img: "https://images.pexels.com/photos/21728899/pexels-photo-21728899.jpeg" },
    { name: "Urban Edge", loc: "Berlin, Allemagne", img: "https://images.unsplash.com/photo-1520006403909-838d6b92c22e?auto=format&fit=crop&w=600&q=80" }
  ];

  return (
    <section id="boutiques" className="py-24 px-6 border-b border-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif mb-2">Boutiques à la Une</h2>
            <p className="text-gray-500">Découvrez les curateurs qui rejoignent le mouvement.</p>
          </div>
          <a href="#" className="hidden md:flex items-center text-sm font-bold uppercase tracking-widest hover:text-orange-600 transition">
            Voir tout <ArrowRight size={16} className="ml-2" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {shops.map((shop, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative overflow-hidden mb-4 bg-gray-100 aspect-[3/4]">
                <img
                  src={shop.img}
                  alt={shop.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 text-xs font-bold uppercase tracking-wide opacity-0 group-hover:opacity-100 transition-opacity">
                  Visiter
                </div>
              </div>
              <h3 className="text-lg font-serif">{shop.name}</h3>
              <p className="text-sm text-gray-400 mt-1 flex items-center">
                {shop.loc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <button className="border border-black px-8 py-3 text-sm font-bold uppercase tracking-widest">Voir tout</button>
        </div>
      </div>
    </section>
  );
};

// Composant Call to Action (Style éditorial)
const CTA = () => {
  return (
    <section className="py-32 px-6 bg-black text-white text-center">
      <div className="max-w-3xl mx-auto space-y-8">
        <h2 className="text-4xl md:text-6xl font-serif italic">
          "La mode n'attend pas."
        </h2>
        <p className="text-gray-400 text-lg font-light leading-relaxed">
          Ne laissez pas votre boutique être une simple adresse locale.
          Devenez une destination mondiale dès aujourd'hui.
        </p>
        <button className="bg-white text-black px-10 py-4 text-sm font-bold uppercase tracking-widest hover:bg-orange-50 transition-colors mt-8">
          Rejoindre le collectif
        </button>
        <p className="text-xs text-gray-500 mt-6">Essai gratuit de 14 jours. Aucune carte requise.</p>
      </div>
    </section>
  );
};

// Footer Simple
const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="space-y-4">
          <div className="text-xl font-serif font-bold">COLLECTIVE.</div>
          <p className="text-sm text-gray-500 leading-relaxed">
            La plateforme premium pour les boutiques qui redéfinissent le commerce de détail.
          </p>
        </div>

        {[
          { title: "Découvrir", links: ["Nouveautés", "Créateurs", "Vintage", "Journal"] },
          { title: "Boutiques", links: ["Ouvrir une boutique", "Tarifs", "Solutions", "Succès Stories"] },
          { title: "Support", links: ["Centre d'aide", "Authentification", "Livraison", "Retours"] }
        ].map((col, i) => (
          <div key={i}>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-6">{col.title}</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              {col.links.map((l, j) => (
                <li key={j}><a href="#" className="hover:text-black transition">{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 pt-8 border-t border-gray-50">
        <p>&copy; 2026 Collective SaaS. Tous droits réservés.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#">Confidentialité</a>
          <a href="#">Conditions</a>
          <a href="#">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

// Page Principale
export default function Home() {
  return (
    <div className="bg-white text-slate-900 font-sans selection:bg-orange-100 selection:text-orange-900">
      <Head>
        <title>Collective SaaS | La plateforme pour boutiques d'exception</title>
        <meta name="description" content="Créez votre boutique en ligne avec notre solution SaaS premium." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />
      <main>
        {/* <Hero /> */}
        <MarketplaceHero />
        <Showcase />
        <CategoryGrid />
        <Showcase />
        <div id="solutions"><Features /></div>
        <CTA />
      </main>
      <Footer />
    </div>
  );
}