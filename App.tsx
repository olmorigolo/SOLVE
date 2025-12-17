
import React, { useState } from 'react';
import { Header } from './components/Header';
import { Manifesto } from './components/Manifesto';
import { RecipeGallery } from './components/RecipeGallery';
import { RecipeMaker } from './components/RecipeMaker';
import { AppView, Recipe } from './types';
import { SOLVE_PRINCIPLES, RECIPES as INITIAL_RECIPES } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('HOME');
  const [recipes, setRecipes] = useState<Recipe[]>(INITIAL_RECIPES);

  const handleAddRecipe = (newRecipe: Recipe) => {
    setRecipes(prev => [newRecipe, ...prev]);
    setView('RECIPES');
  };

  const renderContent = () => {
    switch (view) {
      case 'MANIFESTO':
        return <Manifesto />;
      case 'RECIPES':
        return <RecipeGallery recipes={recipes} />;
      case 'ASSISTANT':
        return <RecipeMaker onSave={handleAddRecipe} />;
      case 'HOME':
      default:
        return (
          <div className="flex flex-col justify-center min-h-[70vh] py-12 space-y-24">
            <div className="max-w-3xl space-y-10">
              <h2 className="text-7xl md:text-8xl font-serif italic text-gray-900 leading-tight">
                Refining the act of sustenance.
              </h2>
              <p className="text-2xl md:text-3xl font-light text-gray-600 leading-relaxed max-w-2xl">
                The food we choose is a declaration. Discover a structured path toward a more conscious and elegant relationship with the soil.
              </p>
              <div className="h-px w-32 bg-gray-200"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl">
              <div 
                onClick={() => setView('MANIFESTO')}
                className="group cursor-pointer space-y-4"
              >
                <div className="overflow-hidden bg-[#fdff00]/10 p-12 transition-colors group-hover:bg-[#fdff00]/20">
                  <h3 className="text-4xl font-serif italic">The Manifesto</h3>
                </div>
                <p className="font-sans text-xs uppercase tracking-[0.2em] font-medium text-gray-500">Architecture of the mind</p>
              </div>
              <div 
                onClick={() => setView('RECIPES')}
                className="group cursor-pointer space-y-4"
              >
                <div className="overflow-hidden bg-gray-900 p-12 transition-colors group-hover:bg-black">
                  <h3 className="text-4xl font-serif italic text-white">The Cookbook</h3>
                </div>
                <p className="font-sans text-xs uppercase tracking-[0.2em] font-medium text-gray-500">Execution of the craft</p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen selection:bg-[#fdff00] selection:text-black">
      {/* Sidebar Acronym Reveal */}
      <aside className="fixed left-0 top-0 bottom-0 z-40 bg-white border-r border-gray-100 sidebar-reveal-width flex flex-col justify-center overflow-hidden">
        <div className="flex flex-col w-full">
          {SOLVE_PRINCIPLES.map((p) => (
            <div 
              key={p.letter}
              className={`group flex items-center h-[20vh] transition-all cursor-default border-b border-gray-50 last:border-b-0 ${p.letter === 'E' ? 'bg-gray-900 text-white' : 'hover:bg-gray-50'}`}
            >
              <span className="text-4xl font-serif italic w-[80px] text-center shrink-0">
                {p.letter}
              </span>
              <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0 pr-10">
                <span className="text-3xl font-sans font-light uppercase tracking-widest whitespace-nowrap">
                  {p.word.substring(1)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 ml-[80px] flex flex-col">
        <Header currentView={view} setView={setView} />
        
        <main className="container mx-auto max-w-6xl px-8 md:px-16 py-12">
          {renderContent()}
        </main>
      </div>

      {/* Minimal Status Bar */}
      <div className="fixed bottom-6 right-8 z-50 pointer-events-none">
        <div className="font-serif italic text-xs text-gray-400">
          SOLVE / The New Standard
        </div>
      </div>
    </div>
  );
};

export default App;
