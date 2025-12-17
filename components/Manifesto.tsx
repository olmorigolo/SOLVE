
import React from 'react';
import { SOLVE_PRINCIPLES } from '../constants';

export const Manifesto: React.FC = () => {
  return (
    <div className="space-y-24 py-12 max-w-4xl mx-auto">
      <div className="space-y-8 border-b border-gray-100 pb-16">
        <h2 className="text-7xl font-serif italic text-gray-900">The Axiom</h2>
        <p className="text-3xl font-light text-gray-600 leading-relaxed">
          "We eat not to survive, but to assert our relationship with the planet. To consume is to vote for the world we wish to inhabit."
        </p>
      </div>

      <div className="space-y-20">
        {SOLVE_PRINCIPLES.map((p) => (
          <div 
            key={p.letter}
            className="flex flex-col md:flex-row items-start gap-12 group"
          >
            <div className="text-8xl font-serif italic text-gray-200 group-hover:text-black transition-colors leading-none shrink-0 w-24">
              {p.letter}
            </div>
            <div className="space-y-6 pt-4">
              <h3 className="text-sm font-sans font-bold uppercase tracking-[0.3em] text-gray-400">{p.word}</h3>
              <p className="text-2xl font-serif italic leading-relaxed text-gray-700">
                {p.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gray-50 p-16 space-y-6">
        <h3 className="text-sm font-sans font-bold uppercase tracking-[0.2em] text-gray-400">Status</h3>
        <p className="text-xl font-serif italic text-gray-600 leading-relaxed">
          This framework is intended as a living architecture. It evolves with the seasons, the climate, and our collective consciousness.
        </p>
      </div>
    </div>
  );
};
