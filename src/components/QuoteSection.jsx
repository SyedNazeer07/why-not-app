import React, { useState, useEffect } from 'react';
import { RefreshCw } from 'lucide-react';

const motivationalQuotes = [
  // Discipline & Mindset
  { text: "Stay hard!", author: "David Goggins", category: "discipline" },
  { text: "Discipline equals freedom.", author: "Jocko Willink", category: "discipline" },
  { text: "The job isn't finished.", author: "Kobe Bryant", category: "mindset" },
  { text: "Your potential is endless.", author: "Andrew Tate", category: "potential" },
  { text: "The obstacle is the way.", author: "Marcus Aurelius", category: "stoicism" },
  { text: "We suffer more often in imagination than in reality.", author: "Seneca", category: "stoicism" },
  { text: "Do not pray for an easy life, pray for the strength to endure a difficult one.", author: "Bruce Lee", category: "strength" },
  { text: "The best revenge is massive success.", author: "Frank Sinatra", category: "success" },
  { text: "You have power over your mind – not outside events. Realize this, and you will find strength.", author: "Marcus Aurelius", category: "stoicism" },
  { text: "If you are depressed you are living in the past. If you are anxious you are living in the future. If you are at peace you are living in the present.", author: "Lao Tzu", category: "wisdom" },

  // Anime - Naruto
  { text: "Hard work is worthless for those that don't believe in themselves.", author: "Naruto Uzumaki", category: "self-belief" },
  { text: "When a man learns to love, he must bear the risk of hatred.", author: "Obito Uchiha", category: "life" },
  { text: "Those who break the rules are scum, but those who abandon their friends are worse than scum.", author: "Kakashi Hatake", category: "loyalty" },
  { text: "In the ninja world, those who don't follow the rules are trash. But, those who abandon their friends are even worse than trash.", author: "Obito Uchiha", category: "loyalty" },
  { text: "A genius, huh? What does that mean? 'Genius?' So I was not born with a whole lot of natural talent, not gifted like Neji ... but I work hard and I never give up!", author: "Rock Lee", category: "perseverance" },
  { text: "It’s not the face that makes someone a monster, it’s the choices they make with their lives.", author: "Naruto Uzumaki", category: "character" },

  // Anime - One Piece
  { text: "If you don't take risks, you can't create a future.", author: "Monkey D. Luffy", category: "dreams" },
  { text: "Power isn't determined by your size, but the size of your heart and dreams!", author: "Monkey D. Luffy", category: "dreams" },
  { text: "When does a man die? When he is hit by a bullet? No! When he suffers a disease? No! When he eats a soup made out of a poisonous mushroom? No! A man dies when he is forgotten.", author: "Dr. Hiluluk", category: "legacy" },
  { text: "Only those who have suffered long can see the light within the shadows.", author: "Roronoa Zoro", category: "strength" },
  { text: "No matter how hard or impossible it is, never lose sight of your goal.", author: "Monkey D. Luffy", category: "perseverance" },

  // Anime - Dragon Ball
  { text: "It's not about being the best. It's about being better than you were yesterday.", author: "Vegeta", category: "growth" },
  { text: "Power comes in response to a need, not a desire.", author: "Goku", category: "strength" },
  { text: "Push through the pain. Giving up hurts more.", author: "Vegeta", category: "perseverance" },

  // Anime - Attack on Titan
  { text: "If you win, you live. If you lose, you die. If you don't fight, you can't win!", author: "Eren Yeager", category: "action" },
  { text: "The only thing we're allowed to do is to believe that we won't regret the choice we made.", author: "Levi Ackerman", category: "choice" },
  { text: "A person who cannot sacrifice everything, cannot change anything.", author: "Armin Arlert", category: "sacrifice" },

  // Anime - Other
  { text: "To be the best, you have to accept that you're not the best and have the will to strive to be better than anyone you face.", author: "Roronoa Zoro", category: "growth" },
  { text: "The world isn’t perfect. But it’s there for us, doing the best it can. That’s what makes it so damn beautiful.", author: "Roy Mustang", category: "life" },
  { text: "If you can’t do something, then don’t. Focus on what you can.", author: "Shiroe", category: "focus" },
  { text: "People’s lives don’t end when they die. It ends when they lose faith.", author: "Itachi Uchiha", category: "faith" },
  { text: "Do you always want to live in the shadow of others? You have to get stronger, and stand up for yourself.", author: "All Might", category: "strength" },
  { text: "Stand up and walk. Keep moving forward. You've got two good legs. So get up and use them.", author: "Edward Elric", category: "action" },
  { text: "The weak are destined to lie beneath the boots of the strong. If that angers you, overcome your deficits.", author: "Esdeath", category: "strength" },
  { text: "Fear is not evil. It tells you what your weakness is. And once you know your weakness, you can become stronger as well as kinder.", author: "Gildarts Clive", category: "growth" },
  { text: "Whatever you lose, you'll find it again. But what you throw away you'll never get back.", author: "Kenshin Himura", category: "choice" },

  // Success & Innovation
  { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney", category: "action" },
  { text: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs", category: "success" },
  { text: "Your time is limited, so don't waste it living someone else's life.", author: "Steve Jobs", category: "life" },
  { text: "When something is important enough, you do it even if the odds are not in your favor.", author: "Elon Musk", category: "dreams" },
  { text: "I have not failed. I've just found 10,000 ways that won't work.", author: "Thomas A. Edison", category: "perseverance" },
  { text: "Success is a lousy teacher. It seduces smart people into thinking they can't lose.", author: "Bill Gates", category: "humility" },
  { text: "The biggest risk is not taking any risk.", author: "Mark Zuckerberg", category: "risk" },
  
  // Athletes
  { text: "I've missed more than 9000 shots in my career. I've lost almost 300 games. 26 times, I've been trusted to take the game winning shot and missed. I've failed over and over and over again in my life. And that is why I succeed.", author: "Michael Jordan", category: "failure" },
  { text: "The only person who can stop you from reaching your goals is you.", author: "Jackie Joyner-Kersee", category: "self-belief" },
  { text: "Don't count the days, make the days count.", author: "Muhammad Ali", category: "action" },
  { text: "The man who has no imagination has no wings.", author: "Muhammad Ali", category: "dreams" },
  { text: "It's hard to beat a person who never gives up.", author: "Babe Ruth", category: "perseverance" },

  // Classic Motivation
  { text: "The only thing we have to fear is fear itself.", author: "Franklin D. Roosevelt", category: "courage" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt", category: "belief" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill", category: "courage" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt", category: "dreams" },
  { text: "What you get by achieving your goals is not as important as what you become by achieving your goals.", author: "Zig Ziglar", category: "growth" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James", category: "action" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain", category: "action" },
  { text: "Strive not to be a success, but rather to be of value.", author: "Albert Einstein", category: "value" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius", category: "perseverance" },
  { text: "Our greatest glory is not in never falling, but in rising every time we fall.", author: "Confucius", category: "resilience" },
  { text: "Everything you’ve ever wanted is on the other side of fear.", author: "George Addair", category: "courage" },
  { text: "Go confidently in the direction of your dreams! Live the life you’ve imagined.", author: "Henry David Thoreau", category: "dreams" },

  // More Anime Quotes
  { text: "To know sorrow is not terrifying. What is terrifying is to know you can't go back to happiness you could have.", author: "Matsumoto Rangiku", category: "life" },
  { text: "If you wanna make people dream, you've gotta start by believing in that dream yourself!", author: "Seiya Kanie", category: "dreams" },
  { text: "There's no shame in falling down! True shame is to not stand up again!", author: "Shintaro Midorima", category: "resilience" },
  { text: "Giving up is what kills people.", author: "Alucard", category: "perseverance" },
  { text: "Life is not a game of luck. If you wanna win, work hard.", author: "Sora", category: "hard work" },
  { text: "A dropout will beat a genius through hard work.", author: "Rock Lee", category: "hard work" },
  { text: "Don't give up, there's no shame in falling down! True shame is to not stand up again!", author: "Shintaro Midorima", category: "resilience" },
  { text: "I'll leave tomorrow's problems to tomorrow's me.", author: "Saitama", category: "focus" },
  { text: "Throughout heaven and earth, I alone am the honored one.", author: "Satoru Gojo", category: "confidence" },
  { text: "Dying is a part of life. You can't let it control you.", author: "Yuji Itadori", category: "life" },
  { text: "You can't be the strongest if you're not willing to do what it takes.", author: "Sukuna", category: "strength" },
  { text: "The only thing that can change the world is the heart.", author: "Kenshin Himura", category: "change" },
  { text: "Even if I die, I'll die fighting.", author: "Tanjiro Kamado", category: "determination" },
  { text: "Plus Ultra!", author: "All Might", category: "effort" },
  { text: "You can't win a battle if you're not willing to fight.", author: "Izuku Midoriya", category: "action" },
  { text: "Sometimes, the only way to move forward is to leave something behind.", author: "Eren Yeager", category: "growth" },
  { text: "You will never be able to love anybody else until you love yourself.", author: "Lelouch Lamperouge", category: "self-love" },
  { text: "If you can't find a reason to fight, then you shouldn't be fighting.", author: "Akame", category: "purpose" },
  { text: "There are no shortcuts in this world. You have to work for what you want.", author: "Guts", category: "hard work" },
  { text: "The world is cruel, but it's also very beautiful.", author: "Mikasa Ackerman", category: "life" },
  { text: "It's not about whether it's possible or not, I'm doing it because I want to.", author: "Monkey D. Luffy", category: "determination" },
  { text: "Forgetting is like a wound. The wound may heal, but it has already left a scar.", author: "Monkey D. Luffy", category: "life" },
  { text: "When you have a dream, you have to grab it and never let go.", author: "Carol Burnett", category: "dreams" },
  { text: "The only limit to our realization of tomorrow will be our doubts of today.", author: "Franklin D. Roosevelt", category: "belief" },
  { text: "You are never too old to set another goal or to dream a new dream.", author: "C.S. Lewis", category: "dreams" },
  { text: "The future starts today, not tomorrow.", author: "Pope John Paul II", category: "action" },
  { text: "If you look for the light, you can often find it. But if you look for the dark, that is all you will ever see.", author: "Uncle Iroh", category: "perspective" },
  { text: "Pride is not the opposite of shame, but its source. True humility is the only antidote to shame.", author: "Uncle Iroh", category: "humility" },
  { text: "It is important to draw wisdom from many different places.", author: "Uncle Iroh", category: "wisdom" },
];

export default function QuoteSection() {
  const [currentQuote, setCurrentQuote] = useState(motivationalQuotes[0]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    // Set a random quote on initial load
    const randomIndex = Math.floor(Math.random() * motivationalQuotes.length);
    setCurrentQuote(motivationalQuotes[randomIndex]);
  }, []);

  const refreshQuote = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * motivationalQuotes.length);
      setCurrentQuote(motivationalQuotes[randomIndex]);
      setIsRefreshing(false);
    }, 300);
  };

  return (
    <div className="bg-white border border-slate-200 shadow-sm rounded-xl p-6">
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-xl font-bold text-slate-900">Daily Motivation</h2>
        <button
          onClick={refreshQuote}
          className={`p-2 rounded-full text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 ${isRefreshing ? 'animate-spin' : ''}`}
        >
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>
      
      <div className="text-center">
        <blockquote className="text-slate-800 text-lg mb-3 leading-relaxed">
          "{currentQuote.text}"
        </blockquote>
        <div className="flex justify-between items-center mt-4">
          <cite className="text-slate-500 font-medium">— {currentQuote.author}</cite>
          <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-full capitalize">
            {currentQuote.category}
          </span>
        </div>
      </div>
    </div>
  );
}