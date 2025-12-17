
import React from 'react';
import { AppView } from '../types';

interface HeaderProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  recipeTitle?: string;
}

export const Header: React.FC<HeaderProps> = ({ currentView, setView, recipeTitle }) => {
  const getBreadcrumbLabel = () => {
    if (currentView === 'ASSISTANT') return 'MAKER';
    if (currentView === 'RECIPE_DETAIL' || currentView === 'RECIPES') return 'COOKBOOK';
    return currentView;
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-8 py-6 flex items-center justify-between">
      <div className="font-sans text-[10px] uppercase tracking-[0.3em] font-semibold text-gray-500 flex items-center gap-4">
        <span 
          className="cursor-pointer hover:text-black transition-colors" 
          onClick={() => setView('HOME')}
        >
          SOLVE
        </span>
        <span className="text-gray-200">/</span>
        <span 
          className={`cursor-pointer hover:text-black transition-colors ${!recipeTitle ? 'text-black' : ''}`}
          onClick={() => setView(currentView === 'RECIPE_DETAIL' ? 'RECIPES' : currentView)}
        >
          {getBreadcrumbLabel()}
        </span>
        {recipeTitle && (
          <>
            <span className="text-gray-200">/</span>
            <span className="text-black font-serif italic normal-case tracking-normal text-sm">{recipeTitle}</span>
          </>
        )}
      </div>
      
      <nav className="flex gap-10 font-sans text-[10px] uppercase tracking-[0.2em] font-bold">
        {[
          { id: 'MANIFESTO', label: 'Manifesto' },
          { id: 'RECIPES', label: 'Cookbook' },
          { id: 'ASSISTANT', label: 'Entry Maker' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id as AppView)}
            className={`transition-all hover:text-black ${
              (currentView === item.id || (item.id === 'RECIPES' && currentView === 'RECIPE_DETAIL')) 
                ? 'text-black border-b border-black' 
                : 'text-gray-400'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
};
