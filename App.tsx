
import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Manifesto } from './components/Manifesto';
import { RecipeGallery } from './components/RecipeGallery';
import { RecipeMaker } from './components/RecipeMaker';
import { RecipeDetail } from './components/RecipeDetail';
import { AppView, Recipe } from './types';
import { SOLVE_PRINCIPLES } from './constants';
import { db } from './db';

const BackgroundForms: React.FC = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 opacity-[0.06]">
    {/* Stylized Carrot Path */}
    <div className="absolute top-[10%] right-[10%] w-[300px] h-[300px] animate-float-slow text-[#ff7b00]">
      <svg viewBox="0 0 200 200" fill="currentColor">
        <path d="M100 20 C 110 20, 130 50, 120 180 C 115 195, 85 195, 80 180 C 70 50, 90 20, 100 20" />
      </svg>
    </div>
    {/* Stylized Leaf Path */}
    <div className="absolute bottom-[15%] left-[5%] w-[400px] h-[400px] animate-float-medium text-[#2d5a27]">
      <svg viewBox="0 0 200 200" fill="currentColor">
        <path d="M40 160 Q 60 40, 160 40 Q 140 160, 40 160" />
        <path d="M40 160 L 160 40" stroke="white" strokeWidth="1" fill="none" />
      </svg>
    </div>
    {/* Stylized Beet Path */}
    <div className="absolute top-[40%] right-[30%] w-[250px] h-[250px] animate-float-slow delay-700 text-[#800080]">
      <svg viewBox="0 0 200 200" fill="currentColor">
        <circle cx="100" cy="110" r="70" />
        <path d="M100 40 Q 110 10, 130 0" stroke="currentColor" strokeWidth="5" fill="none" />
        <path d="M100 40 Q 90 10, 70 0" stroke="currentColor" strokeWidth="5" fill="none" />
      </svg>
    </div>
    {/* Stylized Pod Path */}
    <div className="absolute bottom-[20%] right-[15%] w-[350px] h-[150px] animate-float-medium delay-1000 text-[#a4c639] rotate-[30deg]">
      <svg viewBox="0 0 300 100" fill="currentColor">
        <path d="M10 50 Q 150 0, 290 50 Q 150 100, 10 50" />
        <circle cx="60" cy="50" r="10" fill="white" fillOpacity="0.5" />
        <circle cx="150" cy="50" r="10" fill="white" fillOpacity="0.5" />
        <circle cx="240" cy="50" r="10" fill="white" fillOpacity="0.5" />
      </svg>
    </div>
  </div>
);

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('HOME');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);

  useEffect(() => {
    setRecipes(db.getAll());
  }, []);

  const handleHashChange = useCallback(() => {
    const hash = window.location.hash.replace('#/', '');
    if (hash.startsWith('recipes/')) {
      const id = hash.split('/')[1];
      setSelectedRecipeId(id);
      setView('RECIPE_DETAIL');
    } else if (hash === 'manifesto') {
      setView('MANIFESTO');
    } else if (hash === 'cookbook') {
      setView('RECIPES');
    } else if (hash === 'maker') {
      setView('ASSISTANT');
    } else if (hash === '' || hash === 'home' || hash === '#') {
      setView('HOME');
    }
  }, []);

  useEffect(() => {
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [handleHashChange]);

  const navigate = (newView: AppView, id?: string) => {
    let hash = '#/home';
    if (newView === 'RECIPE_DETAIL' && id) {
      hash = `#/recipes/${id}`;
    } else if (newView === 'MANIFESTO') {
      hash = '#/manifesto';
    } else if (newView === 'RECIPES') {
      hash = '#/cookbook';
    } else if (newView === 'ASSISTANT') {
      hash = '#/maker';
    }

    try {
      window.history.pushState(null, '', hash);
      handleHashChange();
    } catch (e) {
      console.warn('Navigation hash update failed, falling back to state-only navigation.', e);
      if (newView === 'RECIPE_DETAIL' && id) {
        setSelectedRecipeId(id);
      }
      setView(newView);
    }
  };

  const handleAddRecipe = (newRecipe: Recipe) => {
    db.add(newRecipe);
    setRecipes(db.getAll());
    navigate('RECIPES');
  };

  const selectedRecipe = recipes.find(r => r.id === selectedRecipeId);

  const renderContent = () => {
    switch (view) {
      case 'MANIFESTO':
        return <Manifesto />;
      case 'RECIPES':
        return <RecipeGallery recipes={recipes} onSelect={(id) => navigate('RECIPE_DETAIL', id)} />;
      case 'RECIPE_DETAIL':
        return selectedRecipe ? (
          <RecipeDetail recipe={selectedRecipe} onBack={() => navigate('RECIPES')} />
        ) : (
          <div className="py-20 text-center font-serif italic text-2xl">Recipe not found.</div>
        );
      case 'ASSISTANT':
        return <RecipeMaker onSave={handleAddRecipe} />;
      case 'HOME':
      default:
        return (
          <div className="relative flex flex-col justify-center min-h-[70vh] py-12 space-y-24">
            <BackgroundForms />
            <div className="max-w-3xl space-y-10 relative z-10">
              <h2 className="text-7xl md:text-8xl font-serif italic text-gray-900 leading-tight">
                Refining the act of sustenance.
              </h2>
              <p className="text-2xl md:text-3xl font-light text-gray-600 leading-relaxed max-w-2xl">
                The food we choose is a declaration. Discover a structured path toward a more conscious and elegant relationship with the soil.
              </p>
              <div className="h-px w-32 bg-gray-200"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl relative z-10">
              <div 
                onClick={() => navigate('MANIFESTO')}
                className="group cursor-pointer space-y-4"
              >
                <div className="overflow-hidden bg-[#fdff00]/10 p-12 transition-colors group-hover:bg-[#fdff00]/20 backdrop-blur-[2px]">
                  <h3 className="text-4xl font-serif italic">The Manifesto</h3>
                </div>
                <p className="font-sans text-xs uppercase tracking-[0.2em] font-medium text-gray-500">Architecture of the mind</p>
              </div>
              <div 
                onClick={() => navigate('RECIPES')}
                className="group cursor-pointer space-y-4"
              >
                <div className="overflow-hidden bg-gray-900 p-12 transition-colors group-hover:bg-black backdrop-blur-[2px]">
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

      <div className="flex-1 ml-[80px] flex flex-col">
        <Header 
          currentView={view} 
          setView={(v) => navigate(v)} 
          recipeTitle={view === 'RECIPE_DETAIL' ? selectedRecipe?.title : undefined}
        />
        
        <main className="container mx-auto max-w-6xl px-8 md:px-16 py-12">
          {renderContent()}
        </main>
      </div>

      <div className="fixed bottom-6 right-8 z-50 pointer-events-none">
        <div className="font-serif italic text-xs text-gray-400">
          SOLVE / The New Standard
        </div>
      </div>
    </div>
  );
};

export default App;
