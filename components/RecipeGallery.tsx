
import React, { useState } from 'react';
import { Recipe } from '../types';

interface RecipeGalleryProps {
  recipes: Recipe[];
}

export const RecipeGallery: React.FC<RecipeGalleryProps> = ({ recipes }) => {
  const [selectedSeason, setSelectedSeason] = useState<string>('All');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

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
            onClick={() => setSelectedRecipe(recipe)}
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

      {selectedRecipe && (
        <div className="fixed inset-0 z-[100] bg-white flex items-center justify-center overflow-y-auto">
          <div className="w-full max-w-6xl h-full md:h-auto p-8 md:p-16 flex flex-col md:flex-row gap-16 relative">
            <button 
              onClick={() => setSelectedRecipe(null)}
              className="absolute top-10 right-10 text-gray-400 hover:text-black transition-colors p-4"
            >
              <span className="font-sans text-xs uppercase tracking-widest font-bold">Close</span>
            </button>
            
            <div className="w-full md:w-1/2 aspect-[4/5] md:sticky md:top-20">
              <img src={selectedRecipe.imageUrl} className="w-full h-full object-cover" alt={selectedRecipe.title} />
            </div>
            
            <div className="w-full md:w-1/2 space-y-12">
              <div className="space-y-4">
                <span className="font-sans text-[10px] uppercase tracking-widest text-gray-400 font-bold border-b border-gray-100 pb-2 inline-block">
                  {selectedRecipe.season} Edition
                </span>
                <h2 className="text-6xl font-serif italic text-gray-900 leading-none">{selectedRecipe.title}</h2>
                <p className="text-xl font-serif italic text-gray-600 leading-relaxed">{selectedRecipe.description}</p>
              </div>
              
              <div className="grid grid-cols-1 gap-12">
                <div className="space-y-6">
                  <h5 className="font-sans text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">The Elements</h5>
                  <ul className="space-y-3 font-sans text-sm text-gray-700">
                    {selectedRecipe.ingredients.map((ing, i) => (
                      <li key={i} className="flex items-start gap-4 pb-2 border-b border-gray-50 last:border-0">
                        <span className="text-[10px] pt-1 text-gray-300">●</span>
                        {ing}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="space-y-6">
                  <h5 className="font-sans text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">The Procedure</h5>
                  <ol className="space-y-6 font-serif text-lg italic text-gray-800">
                    {selectedRecipe.instructions.map((step, i) => (
                      <li key={i} className="leading-relaxed">
                        <span className="block font-sans text-[10px] uppercase tracking-widest font-bold text-gray-300 mb-2">Step 0{i+1}</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
