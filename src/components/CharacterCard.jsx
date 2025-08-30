import React from 'react';
import { Star, Sword, Shield, Zap, ShoppingCart } from 'lucide-react';

const rarityStyles = {
  common: { glow: "shadow-slate-300", border: "border-slate-300", text: "text-slate-600" },
  uncommon: { glow: "shadow-green-400", border: "border-green-300", text: "text-green-600" },
  rare: { glow: "shadow-blue-400", border: "border-blue-300", text: "text-blue-600" },
  epic: { glow: "shadow-purple-500", border: "border-purple-300", text: "text-purple-600" },
  legendary: { glow: "shadow-orange-500", border: "border-orange-300", text: "text-orange-600" },
  mythic: { glow: "shadow-pink-500", border: "border-pink-300", text: "text-pink-600" },
  ultra_rare: { glow: "shadow-cyan-400", border: "border-cyan-300", text: "text-cyan-600" },
  ultra_epic: { glow: "shadow-violet-500", border: "border-violet-300", text: "text-violet-600" },
  ultra_legendary: { glow: "shadow-amber-400", border: "border-amber-300", text: "text-amber-600" },
  cosmic: { glow: "shadow-rose-500", border: "border-rose-300", text: "text-rose-500" },
};

export default function CharacterCard({ character, variant = 'collection' }) {
  const styles = rarityStyles[character.rarity] || rarityStyles.common;
  
  return (
    <div className={`bg-slate-800 border ${styles.border} rounded-xl shadow-lg hover:shadow-2xl hover:shadow-indigo-500/30 hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col`}>
      {/* Image Background Section */}
      <div className="relative h-48 w-full">
        {character.image ? (
          <img src={character.image} alt={character.name} className="h-full w-full object-cover object-center" />
        ) : (
          <div className="h-full w-full bg-slate-100 flex items-center justify-center">
             <h4 className="text-2xl font-bold text-center p-2 text-transparent bg-clip-text bg-gradient-to-r from-slate-600 to-slate-800">
              {character.name}
            </h4>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-4">
          <h3 className="text-2xl font-bold text-white tracking-wide">{character.name}</h3>
          <p className="text-sm text-slate-300">{character.anime}</p>
        </div>
        <div className="absolute top-2 right-2 bg-slate-900/80 text-white rounded-full px-3 py-1 text-xs font-bold flex items-center gap-1 z-10">
          <Star className="w-3 h-3 text-yellow-300" />
          {character.ovr} OVR
        </div>
      </div>
      
      {/* Stats Section */}
      <div className="p-4 bg-white flex flex-col flex-grow">
        <div className="text-xs text-slate-500 mb-3 italic text-center h-8 flex items-center justify-center">"{character.quote}"</div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-600 mt-auto">
          <span className="flex items-center gap-2"><Star className="w-4 h-4 text-yellow-500" /> Power: <strong>{character.power_level}</strong></span>
          <span className="flex items-center gap-2"><Sword className="w-4 h-4 text-red-500" /> Attack: <strong>{character.attack}</strong></span>
          <span className="flex items-center gap-2"><Shield className="w-4 h-4 text-blue-500" /> Defense: <strong>{character.defense}</strong></span>
          <span className="flex items-center gap-2"><Zap className="w-4 h-4 text-green-500" /> Speed: <strong>{character.speed}</strong></span>
        </div>
        
        {variant === 'store' && (
          <div className="mt-4">
            <button className="w-full bg-emerald-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-emerald-600 flex items-center justify-center gap-2">
              <ShoppingCart className="w-4 h-4" /> Buy for 💰{character.value}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}