
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { getSolveGuruResponse } from '../geminiService';

export const GuruChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', content: "SYSTEM ONLINE. THE GURU IS LISTENING. ASK OF THE SOIL." }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    const response = await getSolveGuruResponse(userMsg);
    setMessages(prev => [...prev, { role: 'model', content: response || "VOID." }]);
    setLoading(false);
  };

  return (
    <div className="py-8">
      <div className="mb-12 border-b-4 border-black pb-8">
        <h2 className="text-6xl font-serif-bold italic text-black">THE ORACLE</h2>
        <p className="font-mono text-sm font-black uppercase mt-2">PHILOSOPHICAL PROTOCOL 01</p>
      </div>

      <div className="border-4 border-black bg-white brutalist-shadow h-[600px] flex flex-col overflow-hidden">
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-8 bg-gray-50 scroll-smooth">
          {messages.map((m, i) => (
            <div key={i} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div className={`max-w-[80%] p-5 font-mono text-xs border-4 border-black ${m.role === 'user' ? 'bg-black text-white rotate-1' : 'bg-[#fdff00] text-black -rotate-1'}`}>
                <div className="font-black mb-2 opacity-50 uppercase tracking-widest">{m.role === 'user' ? '// SEEKER' : '// GURU'}</div>
                <div className="font-bold uppercase leading-relaxed">{m.content}</div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-4 bg-white border-4 border-black p-3 w-fit animate-pulse">
              <div className="w-4 h-4 bg-black"></div>
              <span className="font-mono text-xs font-black">CONTEMPLATING...</span>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="p-6 border-t-4 border-black bg-white">
          <div className="flex gap-4">
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="ENTER QUERY..."
              className="flex-1 border-4 border-black p-4 font-mono font-bold focus:outline-none focus:bg-[#fdff00] uppercase text-sm"
              disabled={loading}
            />
            <button 
              type="submit"
              disabled={loading}
              className="bg-black text-white font-mono font-black px-8 py-4 uppercase border-4 border-black hover:bg-[#fdff00] hover:text-black transition-all disabled:opacity-50"
            >
              VOICE
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
