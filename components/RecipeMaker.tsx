
import React, { useState } from 'react';
import { generateRecipeData, generateRecipeImage } from '../geminiService';
import { Recipe } from '../types';

interface RecipeMakerProps {
  onSave: (recipe: Recipe) => void;
}

export const RecipeMaker: React.FC<RecipeMakerProps> = ({ onSave }) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [preview, setPreview] = useState<Partial<Recipe> | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    setLoading(true);
    setPreview(null);
    try {
      setLoadingStep('Analyzing components...');
      const data = await generateRecipeData(input);
      
      setLoadingStep('Capturing visual essence...');
      const imageUrl = await generateRecipeImage(data.title, data.description);
      
      setPreview({ ...data, imageUrl: imageUrl || 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800' });
    } catch (err) {
      alert("Synthesis interrupted. Please retry.");
    } finally {
      setLoading(false);
      setLoadingStep('');
    }
  };

  const handleSave = () => {
    if (preview && preview.title) {
      onSave({
        ...preview as Recipe,
        id: Date.now().toString(),
        tags: preview.tags || []
      });
      setPreview(null);
      setInput('');
    }
  };

  return (
    <div className="py-12 max-w-5xl mx-auto space-y-16">
      <div className="space-y-4">
        <h2 className="text-5xl font-serif italic text-gray-900 uppercase">Entry Maker</h2>
        <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold">Refined Synthesis Protocol</p>
      </div>

      {!preview ? (
        <div className="bg-white border border-gray-100 p-12 space-y-8 shadow-sm">
          <form onSubmit={handleGenerate} className="space-y-8">
            <div className="space-y-3">
              <label className="font-sans text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500">Provide Ingredients & Intent</label>
              <textarea 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="List your ingredients and any specific components (e.g., ingredients for sauce, pastry, filling). Describe the dish briefly."
                className="w-full h-40 border border-gray-200 p-6 font-sans text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black placeholder:text-gray-300 resize-none"
                disabled={loading}
              />
            </div>
            
            <button 
              type="submit"
              disabled={loading || !input.trim()}
              className="w-full bg-gray-900 text-white font-sans text-xs uppercase tracking-widest font-bold py-6 hover:bg-black transition-all disabled:opacity-20 flex items-center justify-center gap-4"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
                  {loadingStep}
                </>
              ) : (
                'Generate Recipe & Image'
              )}
            </button>
          </form>
        </div>
      ) : (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="flex flex-col md:flex-row gap-16 bg-white p-12 border border-gray-100 shadow-xl">
            <div className="w-full md:w-1/2 aspect-[4/5] overflow-hidden bg-gray-50">
              <img src={preview.imageUrl} alt={preview.title} className="w-full h-full object-cover" />
            </div>
            <div className="w-full md:w-1/2 space-y-8">
              <div className="space-y-2">
                <span className="font-sans text-[10px] uppercase tracking-widest text-gray-400 font-bold">{preview.season}</span>
                <h3 className="text-5xl font-serif italic text-gray-900 leading-none">{preview.title}</h3>
              </div>
              <p className="text-lg font-serif italic text-gray-600 leading-relaxed border-l-2 border-[#fdff00] pl-6">{preview.description}</p>
              
              <div className="space-y-6">
                <h5 className="font-sans text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">Elements</h5>
                <div className="space-y-4">
                  {preview.ingredients?.map((group, i) => (
                    <div key={i} className="space-y-2">
                      {group.category && group.category !== 'Main' && (
                        <h6 className="font-sans text-[9px] uppercase tracking-widest font-black text-gray-900">{group.category}</h6>
                      )}
                      <ul className="space-y-1 font-sans text-sm text-gray-700">
                        {group.items.map((ing, j) => (
                          <li key={j} className="flex items-center gap-3">
                            <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                            {ing}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-6">
            <button 
              onClick={handleSave}
              className="flex-1 bg-black text-white font-sans text-xs uppercase tracking-widest font-bold py-6 hover:bg-gray-800 transition-all"
            >
              Commit to Catalogue
            </button>
            <button 
              onClick={() => setPreview(null)}
              className="px-12 border border-gray-200 font-sans text-xs uppercase tracking-widest font-bold hover:bg-gray-50 transition-all"
            >
              Reject
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
