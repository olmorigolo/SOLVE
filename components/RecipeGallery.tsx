
import React, { useState } from 'react';
import { Recipe } from '../types';

interface RecipeGalleryProps {
  recipes: Recipe[];
  onSelect: (id: string) => void;
}

export const RecipeGallery: React.FC<RecipeGalleryProps> = ({ recipes, onSelect }) => {
  const [selectedSeason, setSelectedSeason] = useState<string>('All');

  const filtered = selectedSeason === 'All' 
    ? recipes 
    : recipes.filter(r => r.season === selectedSeason);

  return (
    <div className="space-y-16">
      <div className="flex flex-wrap gap-8 font-sans text-[10px] uppercase tracking-[0.2em] font-bold border-b border-gray-100 pb-6">
        {['All', 'Spring', 'Summer', 'Autumn', 'Winter'].map(s => (
          <button
            key={s}
            onClick={() => setSelectedSeason(s)}
            className={`transition-all ${
              selectedSeason === s ? 'text-black' : 'text-gray-300 hover:text-gray-600'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
        {filtered.map(recipe => (
          <div 
            key={recipe.id}
            onClick={() => onSelect(recipe.id)}
            className="group cursor-pointer space-y-6"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-gray-50">
              <img 
                src={recipe.imageUrl} 
                alt={recipe.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-6 left-6 font-sans text-[10px] uppercase tracking-widest bg-white/90 px-3 py-1 backdrop-blur-sm">
                {recipe.season}
              </div>
            </div>
            <div className="space-y-3">
              <h4 className="text-3xl font-serif italic text-gray-900">
                {recipe.title}
              </h4>
              <p className="text-sm text-gray-500 font-light leading-relaxed line-clamp-2 max-w-md">
                {recipe.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
