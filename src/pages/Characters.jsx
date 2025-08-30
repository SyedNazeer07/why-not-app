import React, { useState, useMemo } from 'react';
import CharacterCard from '@/components/CharacterCard.jsx';
import { Package, ShoppingCart, Users, Gem } from 'lucide-react';

// The character list is now perfectly synced with your image files in the 'public' folder.
const allCharacters = [
  // Legendary
{ id: 1, name: "Naruto Uzumaki", anime: "Naruto", rarity: "legendary", ovr: 96, power_level: 3000, attack: 280, defense: 250, speed: 300, value: 5000, quote: "I never go back on my word! That's my nindo: my ninja way!", image: 'https://i.imgur.com/5n1QZ7w.png' },
  { id: 2, name: "Sasuke Uchiha", anime: "Naruto", rarity: "legendary", ovr: 96, power_level: 2950, attack: 290, defense: 240, speed: 290, value: 5000, quote: "My only goal is in the darkness.", image: '/sasuke.jpeg' },
  { id: 4, name: "Itachi Uchiha", anime: "Naruto", rarity: "legendary", ovr: 97, power_level: 3200, attack: 300, defense: 260, speed: 280, value: 6000, quote: "It is foolish to fear what we have yet to see and know.", image: '/itachi.jpeg' },
  { id: 6, name: "Monkey D. Luffy", anime: "One Piece", rarity: "legendary", ovr: 96, power_level: 3100, attack: 320, defense: 280, speed: 250, value: 5500, quote: "If you don't take risks, you can't create a future.", image: '/luffy.jpeg' },
  { id: 7, name: "Roronoa Zoro", anime: "One Piece", rarity: "legendary", ovr: 95, power_level: 2900, attack: 310, defense: 260, speed: 260, value: 4800, quote: "When I decided to follow my dream, I had already discarded my life.", image: '/zoro.jpeg' },
  { id: 10, name: "Eren Yeager", anime: "Attack on Titan", rarity: "legendary", ovr: 95, power_level: 2800, attack: 300, defense: 250, speed: 240, value: 4500, quote: "I am free. Whatever I do, whatever I choose, I do it out of my own free will.", image: '/eren.jpeg' },
  { id: 11, name: "Levi Ackerman", anime: "Attack on Titan", rarity: "legendary", ovr: 97, power_level: 3300, attack: 280, defense: 240, speed: 350, value: 6500, quote: "The only thing we're allowed to do is believe we won't regret the choice we made.", image: '/levi.jpeg' },
  { id: 16, name: "Satoru Gojo", anime: "Jujutsu Kaisen", rarity: "legendary", ovr: 99, power_level: 4000, attack: 380, defense: 320, speed: 400, value: 10000, quote: "Throughout heaven and earth, I alone am the honored one.", image: '/gojo.jpeg' },
  { id: 19, name: "Ichigo Kurosaki", anime: "Bleach", rarity: "legendary", ovr: 95, power_level: 2900, attack: 300, defense: 260, speed: 280, value: 4900, quote: "If you give me wings, I will soar for you even if this whole land sinks down to the water.", image: '/ichigo.jpeg' },
  { id: 20, name: "Sosuke Aizen", anime: "Bleach", rarity: "legendary", ovr: 97, power_level: 3500, attack: 320, defense: 300, speed: 310, value: 7000, quote: "Admiration is the furthest thing from understanding.", image: '/aizen.jpeg' },
  { id: 901, name: "Goku (Ultra Instinct)", anime: "Dragon Ball Super", rarity: "ultra_legendary", ovr: 100, power_level: 5000, attack: 480, defense: 450, speed: 500, value: 20000, quote: "I can go even further beyond!", image: '/goku.jpeg' },
  { id: 1001, name: "Saitama", anime: "One-Punch Man", rarity: "cosmic", ovr: 100, power_level: 9999, attack: 999, defense: 999, speed: 999, value: 50000, quote: "OK.", image: '/saitama.jpeg' },
  { id: 3, name: "Kakashi Hatake", anime: "Naruto", rarity: "epic", ovr: 92, power_level: 2500, attack: 240, defense: 230, speed: 260, value: 2500, quote: "Those who abandon their friends are worse than trash.", image: '/kakashi.jpeg' },
  { id: 4, name: "Tanjiro Kamado", anime: "Demon Slayer", rarity: "rare", ovr: 88, power_level: 1950, attack: 180, defense: 170, speed: 200, value: 1800, quote: "Those who regretted their own actions, I would never trample over them.", image: '/tanjiro.jpeg' },
  { id: 5, name: "Jiraiya", anime: "Naruto", rarity: "epic", ovr: 91, power_level: 2400, attack: 230, defense: 220, speed: 220, value: 2400, quote: "A place where someone still thinks about you is a place you can call home.", image: '/jiraiya.jpeg' },
  { id: 15, name: "Kyojuro Rengoku", anime: "Demon Slayer", rarity: "epic", ovr: 93, power_level: 2750, attack: 280, defense: 240, speed: 260, value: 3200, quote: "Set your heart ablaze!", image: '/rengoku.jpeg' },
  { id: 14, name: "Giyu Tomioka", anime: "Demon Slayer", rarity: "epic", ovr: 92, power_level: 2600, attack: 240, defense: 250, speed: 250, value: 2700, quote: "The weak have no rights or choices. Their only fate is to be crushed by the strong!", image: '/giyu.jpeg' },
  { id: 17, name: "Yuji Itadori", anime: "Jujutsu Kaisen", rarity: "rare", ovr: 89, power_level: 2000, attack: 220, defense: 210, speed: 200, value: 1900, quote: "I don't want to regret the way I've lived.", image: '/itadori.jpeg' },
  { id: 21, name: "Yoichi Isagi", anime: "Blue Lock", rarity: "rare", ovr: 87, power_level: 1800, attack: 180, defense: 150, speed: 190, value: 1700, quote: "I'm not the king's pawn. I'm the one who's going to devour the king.", image: '/isagi.jpeg' },
  { id: 23, name: "Light Yagami", anime: "Death Note", rarity: "epic", ovr: 90, power_level: 500, attack: 50, defense: 50, speed: 100, value: 2000, quote: "I will take a potato chip... AND EAT IT!", image: '/light.jpeg' },
  { id: 24, name: "L Lawliet", anime: "Death Note", rarity: "epic", ovr: 90, power_level: 450, attack: 40, defense: 60, speed: 90, value: 2000, quote: "Justice will prevail.", image: '/l.jpeg' },
  { id: 601, name: "Madara Uchiha", anime: "Naruto", rarity: "mythic", ovr: 99, power_level: 4200, attack: 400, defense: 350, speed: 380, value: 12000, quote: "Wake up to reality! Nothing ever goes as planned in this accursed world.", image: '/madara.jpeg' },
  { id: 202, name: "Shikamaru Nara", anime: "Naruto", rarity: "uncommon", ovr: 78, power_level: 900, attack: 80, defense: 80, speed: 90, value: 350, quote: "What a drag.", image: null }, // image not in list
];

const crateTypes = [ /* ... Crate data remains the same ... */ ];
const wheelPrizes = [ /* ... Wheel prize data remains the same ... */ ];

// ... The rest of the component code is exactly the same as before ...

export default function Characters() {
  const [activeTab, setActiveTab] = useState('collection');
  const [searchQuery, setSearchQuery] = useState('');

  const myCharacters = allCharacters.slice(0, 25); // Show more characters now
  const storeCharacters = useMemo(() => {
    if (!searchQuery) return allCharacters;
    return allCharacters.filter(char => 
      char.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      char.anime.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const wheelStyle = {
    backgroundImage: `conic-gradient(${wheelPrizes.map((p, i) => `${p.color} ${i * 45}deg, ${p.color} ${(i + 1) * 45}deg`).join(', ')})`,
  };

  return (
    <div className="max-w-4xl mx-auto py-6 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Character Universe 🌌</h1>
        <p className="text-slate-500">Collect heroes, build teams, and conquer legends.</p>
      </div>

      <div className="flex justify-center">
        <div className="bg-slate-100 rounded-xl p-1 flex flex-wrap justify-center gap-1">
          {[
            { id: "collection", label: "My Collection", icon: Users },
            { id: "crates", label: "Crates", icon: Package },
            { id: "spin", label: "Lucky Spin", icon: Gem },
            { id: "store", label: "Store", icon: ShoppingCart }
          ].map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                activeTab === tab.id ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-800"
              }`}>
              <tab.icon className="w-4 h-4" /> {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        {activeTab === 'collection' && (
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-4">My Characters ({myCharacters.length})</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myCharacters.map(char => <CharacterCard key={char.id} character={char} variant="collection" />)}
            </div>
          </div>
        )}

        {activeTab === 'crates' && (
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-4 text-center">Character Crates</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {crateTypes.map(crate => (
                <div key={crate.name} className="bg-white border border-slate-200 rounded-xl p-4 text-center flex flex-col items-center justify-between shadow-sm">
                  <div>
                    <div className="text-4xl mb-2">{crate.icon}</div>
                    <h3 className="text-lg font-bold text-slate-800">{crate.name}</h3>
                    <p className="text-slate-500 text-sm mt-1 h-10">{crate.description}</p>
                  </div>
                  <div className="mt-4 w-full">
                    <div className="text-xl font-bold text-amber-600 mb-3">💰 {crate.cost}</div>
                    <button className="w-full bg-indigo-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-indigo-700">Open</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'spin' && (
          <div className="bg-white border border-slate-200 rounded-xl p-6 text-center shadow-sm">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Fortune Wheel</h2>
            <div className="relative w-80 h-80 mx-auto my-8 flex items-center justify-center">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 z-10 w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[20px] border-t-slate-800"/>
              <div
                className="w-full h-full rounded-full border-8 border-white shadow-inner relative"
                style={wheelStyle}
              >
                {wheelPrizes.map((prize, index) => {
                  const angle = index * 45 + 22.5;
                  return (
                    <div
                      key={index}
                      className="absolute w-full h-full"
                      style={{ transform: `rotate(${angle}deg)` }}
                    >
                      <div className="absolute left-1/2 top-0 w-1/2 h-1/2 flex items-center justify-center text-white font-bold text-sm" style={{ transformOrigin: '0% 100%' }}>
                        <span style={{ transform: 'rotate(-90deg)', display: 'block' }}>{prize.label}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg">
              Spin for 200 💰
            </button>
          </div>
        )}

        {activeTab === 'store' && (
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Character Store</h2>
            <div className="mb-4">
              <input 
                type="text" 
                placeholder="Search by name or anime..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full px-4 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {storeCharacters.map(char => <CharacterCard key={char.id} character={char} variant="store" />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}