import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const categories = [
  {
    id: 1,
    name: "Sacs Iconiques",
    count: "420+ pièces",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop",
    slug: "sacs"
  },
  {
    id: 2,
    name: "Prêt-à-porter",
    count: "1.2k pièces",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
    slug: "pret-a-porter"
  },
  {
    id: 3,
    name: "Souliers",
    count: "350+ paires",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop",
    slug: "souliers"
  },
  {
    id: 4,
    name: "Joaillerie & Montres",
    count: "180+ pièces",
    image: "https://images.pexels.com/photos/25283500/pexels-photo-25283500.jpeg",
    slug: "joaillerie"
  },
  {
    id: 5,
    name: "Vintage Homme",
    count: "210+ pièces",
    image: "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?q=80&w=800&auto=format&fit=crop",
    slug: "homme"
  },
  {
    id: 6,
    name: "Accessoires",
    count: "500+ pièces",
    image: "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?q=80&w=800&auto=format&fit=crop",
    slug: "accessoires"
  }
];

export default function CategoryGrid() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        
        {/* En-tête de section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-5xl font-serif text-slate-900 mb-3">
              Collections
            </h2>
            <p className="text-slate-500 font-light max-w-md">
              Explorez nos sélections curatées par les meilleures boutiques indépendantes d'Europe.
            </p>
          </div>
          <Link 
            href="/categories" 
            className="group flex items-center text-sm font-bold uppercase tracking-widest hover:text-orange-600 transition-colors"
          >
            Tout voir 
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Grille des catégories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <Link 
              key={cat.id} 
              href={`/recherche/${cat.slug}`}
              className="group block relative overflow-hidden"
            >
              {/* Conteneur Image avec Ratio Vertical (Aspect Ratio) */}
              <div className="relative aspect-[3/4] overflow-hidden bg-slate-100">
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                
                {/* Overlay sombre en dégradé pour la lisibilité du texte */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                
                {/* Contenu Texte */}
                <div className="absolute bottom-0 left-0 w-full p-8 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="block text-xs font-medium text-orange-200 uppercase tracking-widest mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    Découvrir
                  </span>
                  <h3 className="text-2xl font-serif text-white italic mb-1">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-slate-300 font-light">
                    {cat.count}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}