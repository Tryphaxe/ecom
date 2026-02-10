"use client"

import React, { useState } from 'react';
import { Search, Sparkles, ArrowRight } from 'lucide-react';

export default function MarketplaceHero() {
  const [query, setQuery] = useState('');

  // Suggestions de recherche populaires (pour guider l'utilisateur)
  const trendingTags = ["Sacs Vintage", "Rolex Submariner", "Vestes en Cuir", "Gucci 1995"];

  return (
    <div className="relative h-[100vh] w-full overflow-hidden bg-slate-900">
      
      {/* 1. Background Image avec effet Parallaxe léger */}
      {/* On utilise une image sombre et texturée pour faire ressortir le blanc */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop" 
          alt="Luxury Fashion Background" 
          className="w-full h-full object-cover opacity-60 scale-105 animate-[kenburns_20s_infinite_alternate]"
        />
        {/* Gradient Overlay pour la lisibilité */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/80" />
      </div>

      {/* 2. Contenu Central */}
      <div className="relative z-10 flex flex-col justify-center items-center h-full px-4 text-center max-w-5xl mx-auto">
        
        {/* Petit Badge "Nouveautés" */}
        <div className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-xs font-medium tracking-widest text-white uppercase animate-fade-in-down">
          <Sparkles size={14} className="text-yellow-200" />
          <span>Arrivage Quotidien : +500 pièces ajoutées ce matin</span>
        </div>

        {/* Titre Impactant - Style Magazine */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-8 tracking-tight leading-none drop-shadow-lg">
          Trouvez l'<span className="italic font-light text-slate-200">Iconique.</span>
        </h1>

        <p className="text-lg md:text-xl text-slate-300 font-light max-w-2xl mb-12 leading-relaxed">
          Accédez aux garde-robes les plus exclusives d'Europe. 
          Chaque pièce est unique, contrôlée et authentifiée.
        </p>

        {/* 3. Barre de Recherche "Flottante" */}
        <div className="w-full max-w-2xl relative group">
          <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
            <Search className="h-6 w-6 text-slate-400 group-focus-within:text-orange-500 transition-colors" />
          </div>
          
          <input
            type="text"
            className="block w-full pl-16 pr-32 py-5 bg-white rounded-full text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-orange-500/20 text-lg shadow-2xl transition-all duration-300 ease-out"
            placeholder="Rechercher une marque, un modèle, une couleur..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          
          <button className="absolute right-2 top-2 bottom-2 bg-slate-900 text-white hover:bg-orange-600 px-8 rounded-full font-medium transition-colors duration-300 flex items-center">
            Explorer
          </button>
        </div>

        {/* 4. Tags "Tendance" */}
        <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-slate-300 animate-fade-in-up">
          <span className="uppercase tracking-widest text-xs font-bold text-slate-500 pt-1">
            Tendances actuelles :
          </span>
          {trendingTags.map((tag, index) => (
            <button 
              key={index}
              className="hover:text-white hover:underline decoration-orange-500 underline-offset-4 transition-all"
            >
              {tag}
            </button>
          ))}
        </div>

      </div>

      {/* 5. Trust Bar (Bas de page hero) */}
      <div className="absolute bottom-0 w-full border-t border-white/10 bg-black/20 backdrop-blur-md py-6 px-6 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-xs uppercase tracking-widest text-slate-400 font-medium">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]"></span>
            Authentification Physique Incluse
          </div>
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
            Paiement en 3x sans frais
          </div>
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
            Livraison Mondiale Assurée
          </div>
        </div>
      </div>
    </div>
  );
}