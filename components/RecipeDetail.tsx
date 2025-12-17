
import React from 'react';
import { Recipe } from '../types';

interface RecipeDetailProps {
  recipe: Recipe;
  onBack: () => void;
}

export const RecipeDetail: React.FC<RecipeDetailProps> = ({ recipe, onBack }) => {
  return (
    <div className="animate-in fade-in duration-700 py-4">
      <div className="flex flex-col md:flex-row gap-16 items-start">
        {/* Left Column: Fixed Image on Desktop */}
        <div className="w-full md:w-1/2 md:sticky md:top-32">
          <div className="aspect-[4/5] overflow-hidden bg-gray-50 shadow-sm">
            <img 
              src={recipe.imageUrl} 
              className="w-full h-full object-cover" 
              alt={recipe.title} 
            />
          </div>
          <div className="mt-8 flex gap-4 flex-wrap">
            {recipe.tags.map(tag => (
              <span key={tag} className="font-sans text-[9px] uppercase tracking-[0.2em] px-3 py-1 border border-gray-100 text-gray-400">
                #{tag}
              </span>
            ))}
          </div>
        </div>
        
        {/* Right Column: Scrollable Content */}
        <div className="w-full md:w-1/2 space-y-16">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
               <span className="font-sans text-[10px] uppercase tracking-widest text-gray-400 font-bold border-b border-[#fdff00] border-b-4 pb-1 inline-block">
                {recipe.season} Edition
              </span>
            </div>
            <h1 className="text-6xl md:text-7xl font-serif italic text-gray-900 leading-tight">
              {recipe.title}
            </h1>
            <p className="text-2xl font-serif italic text-gray-600 leading-relaxed max-w-lg">
              {recipe.description}
            </p>
          </div>
          
          <div className="h-px bg-gray-100 w-full"></div>

          <div className="grid grid-cols-1 gap-16">
            <div className="space-y-8">
              <h3 className="font-sans text-[11px] uppercase tracking-[0.3em] font-bold text-gray-900 border-b border-gray-100 pb-4">
                The Elements
              </h3>
              <div className="space-y-10">
                {recipe.ingredients.map((group, i) => (
                  <div key={i} className="space-y-4">
                    {group.category && (
                      <h4 className="font-sans text-[10px] uppercase tracking-widest font-black text-gray-900 italic">
                        {group.category}
                      </h4>
                    )}
                    <ul className="space-y-4 font-sans text-sm text-gray-700">
                      {group.items.map((ing, j) => (
                        <li key={j} className="flex items-start gap-4 pb-3 border-b border-gray-50 last:border-0 group">
                          <span className="text-[10px] pt-1.5 text-[#fdff00] group-hover:text-black transition-colors">●</span>
                          <span className="leading-relaxed">{ing}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="space-y-8">
              <h3 className="font-sans text-[11px] uppercase tracking-[0.3em] font-bold text-gray-900 border-b border-gray-100 pb-4">
                The Procedure
              </h3>
              <ol className="space-y-10">
                {recipe.instructions.map((step, i) => (
                  <li key={i} className="flex gap-8 group">
                    <span className="font-sans text-[10px] uppercase tracking-widest font-bold text-gray-300 group-hover:text-black transition-colors pt-1.5 shrink-0">
                      0{i+1}
                    </span>
                    <p className="font-serif text-xl italic text-gray-800 leading-relaxed">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="pt-20">
            <button 
              onClick={onBack}
              className="font-sans text-[10px] uppercase tracking-[0.3em] font-bold text-gray-900 border-b-2 border-black pb-1 hover:text-gray-500 hover:border-gray-500 transition-all"
            >
              Return to Cookbook
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
