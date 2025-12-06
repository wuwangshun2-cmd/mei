import React, { useState } from 'react';
import { Wand2, Volume2, VolumeX, Pause, Play, Sparkles } from 'lucide-react';
import { FONTS, COLORS } from '../constants';
import { generateLuxuryGreeting } from '../services/geminiService';

interface UIProps {
  isPlaying: boolean;
  togglePlay: () => void;
}

export const UI: React.FC<UIProps> = ({ isPlaying, togglePlay }) => {
  const [greeting, setGreeting] = useState<string>("Experience the Art of Celebration.");
  const [loading, setLoading] = useState(false);
  const [userName, setUserName] = useState("");

  const handleGenerateWish = async () => {
    if (loading) return;
    setLoading(true);
    const newGreeting = await generateLuxuryGreeting(userName || "Connoisseur");
    setGreeting(newGreeting);
    setLoading(false);
  };

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6 z-10">
      {/* Header */}
      <header className="flex justify-between items-start pointer-events-auto">
        <div className="bg-black/20 backdrop-blur-md p-6 rounded-sm border border-[#D4AF37]/30">
            <h1 style={{ fontFamily: FONTS.TITLE }} className="text-4xl text-[#D4AF37] tracking-widest uppercase mb-2">
                Arix
            </h1>
            <h2 style={{ fontFamily: FONTS.BODY }} className="text-white/80 text-sm tracking-[0.2em] uppercase">
                Signature Collection
            </h2>
        </div>
        
        <button 
          onClick={togglePlay}
          className="bg-black/20 backdrop-blur-md w-12 h-12 flex items-center justify-center rounded-full border border-white/10 hover:bg-[#D4AF37]/20 transition-all text-[#D4AF37]"
        >
          {isPlaying ? <Pause size={20} /> : <Play size={20} />}
        </button>
      </header>

      {/* Center Greeting */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl text-center pointer-events-none">
        <p 
            style={{ fontFamily: FONTS.BODY }} 
            className={`text-2xl md:text-4xl text-[#FFFDD0] leading-relaxed drop-shadow-[0_0_15px_rgba(212,175,55,0.5)] transition-opacity duration-1000 ${loading ? 'opacity-50 blur-sm' : 'opacity-100'}`}
        >
            "{greeting}"
        </p>
      </div>

      {/* Footer Controls */}
      <footer className="pointer-events-auto flex flex-col md:flex-row items-end md:items-center justify-between gap-4">
        
        {/* Generator Panel */}
        <div className="bg-black/40 backdrop-blur-xl p-1 rounded-full border border-[#D4AF37]/20 flex items-center">
            <input 
                type="text" 
                placeholder="Enter Name..."
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="bg-transparent border-none outline-none text-[#D4AF37] px-4 py-2 font-serif placeholder-[#D4AF37]/40 w-40"
            />
            <button 
                onClick={handleGenerateWish}
                disabled={loading}
                className="bg-[#D4AF37] hover:bg-[#F4CF57] text-[#022D16] rounded-full px-6 py-2 font-serif uppercase tracking-wider text-xs font-bold transition-colors flex items-center gap-2"
            >
                {loading ? 'Crafting...' : <><Sparkles size={14} /> Wish</>}
            </button>
        </div>

        <div className="text-[#D4AF37]/40 text-xs font-serif tracking-widest">
            © 2024 ARIX INTERACTIVE • GENAI POWERED
        </div>
      </footer>
    </div>
  );
};
