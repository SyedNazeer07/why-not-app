import React, { useState } from 'react';
import { Heart, Activity, Target, TrendingUp, Smile, Calendar, Plus } from 'lucide-react';
import { format } from 'date-fns';

// --- EXPANDED DATA ---

const wellnessTip = "Practice self-compassion - talk to yourself like you would a good friend.";

const initialGratitudeEntries = [
  { id: 1, content: "The warm weather today and the nice walk I took.", mood_before: 6, mood_after: 8, created_date: new Date() },
  { id: 2, content: "A productive call with my team about our project.", mood_before: 7, mood_after: 7, created_date: new Date(new Date().setDate(new Date().getDate() - 2)) }
];

const exercises = [
  { name: "4-7-8 Breathing", category: "Breathing", instructions: "Inhale for 4 counts, hold your breath for 7, and exhale completely for 8. Repeat 4 times." },
  { name: "5-4-3-2-1 Grounding", category: "Grounding", instructions: "Name 5 things you can see, 4 things you can feel, 3 things you can hear, 2 things you can smell, and 1 thing you can taste." },
  { name: "Mindful Observation", category: "Mindfulness", instructions: "Pick an object nearby. Observe it for one minute as if you're seeing it for the first time. Notice its color, texture, shape, and weight." },
  { name: "Box Breathing", category: "Breathing", instructions: "Inhale for 4 counts, hold for 4, exhale for 4, and hold for 4. Repeat for one minute." },
  { name: "Success Visualization", category: "Visualization", instructions: "Close your eyes. Picture yourself successfully completing a goal. Imagine the feeling of accomplishment. Hold this image for one minute." },
  { name: "Shoulder & Neck Stretch", category: "Stretching", instructions: "Slowly roll your shoulders up and back 5 times. Then, gently tilt your head from side to side, holding each for 15 seconds." }
];

const affirmations = [
  "I am capable of overcoming any challenge.", "I am worthy of love and respect.", "I choose to focus on what I can control.", "I am resilient and strong.",
  "I trust the process of my life.", "I have the power to create positive change.", "I am grateful for this moment.", "I believe in my ability to grow and learn.",
  "I release all that no longer serves me.", "My potential is limitless.", "I am the architect of my own destiny.", "I attract positive energy and opportunities.",
  "I am confident in my decisions.", "Every day, I am getting better and better.", "I am calm, centered, and at peace.", "I embrace the journey and its lessons.",
  "My mind is filled with brilliant ideas.", "I am surrounded by supportive and loving people.", "I forgive myself and others.", "I am worthy of achieving my dreams.",
  "I am in charge of my own happiness.", "I am strong enough to handle whatever comes my way.", "My efforts are being noticed and rewarded.", "I am a magnet for success.",
  "I choose to see the good in every situation.", "I am proud of the person I am becoming.", "My possibilities are endless.", "I am at peace with my past.",
  "I am creating a life I love.", "My body is healthy; my mind is brilliant; my soul is tranquil.", "I am open to receiving abundance.", "I navigate challenges with ease and grace.",
  "I am a source of positive energy.", "My confidence is soaring.", "I am deserving of all the good things that come my way.", "I am letting go of fear and doubt.",
  "I am focused and determined.", "My creativity is flowing.", "I am making a difference in the world.", "I am grateful for my unique talents.",
  "I trust my intuition.", "I am becoming the best version of myself.", "I am a beacon of light and positivity.", "My heart is open to love.",
  "I am financially abundant.", "I celebrate my progress, no matter how small.", "I am a powerful creator.", "I am living my life with purpose and passion.",
  "I let go of the need for approval.", "I am in control of my thoughts and emotions.", "I choose courage over comfort.", "My future is bright and full of promise.",
  "I am a problem-solver.", "I attract respectful and healthy relationships.", "I am worthy of rest and relaxation.", "My positive thoughts create positive results.",
  "I am a lifelong learner.", "I stand tall and confident.", "I am in harmony with the universe.", "I am building a foundation for a successful future.",
  "I am resilient in the face of setbacks.", "My voice is important and deserves to be heard.", "I am grateful for the abundance in my life.", "I am a leader and an inspiration to others.",
  "I am letting go of limiting beliefs.", "I am worthy of unconditional love.", "I am achieving my goals one step at a time.", "My energy is contagious.",
  "I am living an authentic life.", "I am a vessel of peace and love.", "I am patient with myself and my journey.", "I am attracting my soul tribe.",
  "I am a success in all areas of my life.", "I am a gift to the world.", "My work is meaningful and fulfilling.", "I am aligned with my higher purpose.",
  "I am strong in mind, body, and spirit.", "I am a master of my own life.", "I am a magnet for miracles.", "I am always in the right place at the right time.",
  "I am a champion.", "My life is a beautiful adventure.", "I am overflowing with joy and gratitude.", "I am making my dreams a reality.",
  "I am a force for good in the world.", "I am worthy of a life filled with joy.", "I am a powerful, loving, and capable person.", "I am open to new experiences.",
  "I am a clear and confident communicator.", "I am living in the present moment.", "I am a reflection of divine love.", "I am a success story in the making.",
  "I am a winner.", "My life is unfolding perfectly.", "I am a beacon of hope and inspiration.", "I am worthy of all the blessings in my life."
];

export default function MentalHealth() {
  const [activeTab, setActiveTab] = useState('gratitude');
  const [gratitudeEntries, setGratitudeEntries] = useState(initialGratitudeEntries);
  const [showNewEntry, setShowNewEntry] = useState(false);
  const [currentExercise, setCurrentExercise] = useState(0);
  const [currentAffirmation, setCurrentAffirmation] = useState(0);

  const getMoodEmoji = (rating) => {
    if (rating >= 8) return "😄";
    if (rating >= 6) return "🙂";
    if (rating >= 4) return "😐";
    return "☹️";
  };
  
  return (
    <div className="max-w-4xl mx-auto py-6 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Mental Wellness Hub 🧠✨</h1>
        <p className="text-slate-500">Nurture your mind, practice gratitude, and boost your well-being.</p>
      </div>

      <div className="bg-indigo-50 border border-indigo-200 text-center rounded-xl p-6">
        <h2 className="text-xl font-bold text-indigo-800 mb-2">💡 Today's Wellness Tip</h2>
        <p className="text-indigo-700 text-lg">{wellnessTip}</p>
      </div>

      <div className="flex justify-center">
        <div className="bg-slate-100 rounded-xl p-1 flex gap-1">
          {[
            { id: "gratitude", label: "Gratitude", icon: Heart },
            { id: "exercises", label: "Exercises", icon: Activity },
            { id: "affirmations", label: "Affirmations", icon: Target }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-white text-indigo-600 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        {activeTab === 'gratitude' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-slate-800">Gratitude Journal</h2>
                <button 
                    onClick={() => setShowNewEntry(true)}
                    className="flex items-center gap-2 bg-emerald-500 text-white px-4 py-2 rounded-lg hover:bg-emerald-600 transition-colors"
                >
                    <Plus className="w-4 h-4" />
                    New Entry
                </button>
            </div>
            {showNewEntry && (
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                    <form className="space-y-3">
                        <textarea placeholder="What are you grateful for today?" rows="3" className="block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"></textarea>
                        <div className="flex justify-end gap-2">
                           <button type="button" onClick={() => setShowNewEntry(false)} className="bg-white text-slate-700 px-3 py-1.5 border border-slate-300 rounded-lg hover:bg-slate-50 text-sm">Cancel</button>
                           <button type="submit" className="bg-emerald-500 text-white px-3 py-1.5 rounded-lg hover:bg-emerald-600 text-sm">Save Entry</button>
                        </div>
                    </form>
                </div>
            )}
            {gratitudeEntries.map(entry => (
              <div key={entry.id} className="bg-white border border-slate-200 rounded-xl p-4">
                <p className="text-slate-700 leading-relaxed">{entry.content}</p>
                <div className="flex justify-between items-center mt-3 text-sm text-slate-500">
                  <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {format(entry.created_date, "MMM d, yyyy")}</span>
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1"><Smile className="w-4 h-4" /> Mood: {getMoodEmoji(entry.mood_before)} → {getMoodEmoji(entry.mood_after)}</span>
                    {entry.mood_after > entry.mood_before && <TrendingUp className="w-4 h-4 text-emerald-500" />}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'exercises' && (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-6">
            <h3 className="text-2xl font-bold text-slate-800">🧘‍♂️ Mental Workout</h3>
             <div>
              <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-full capitalize">{exercises[currentExercise].category}</span>
              <h4 className="text-xl text-indigo-600 mt-2 mb-2">{exercises[currentExercise].name}</h4>
              <p className="text-slate-600 text-lg">{exercises[currentExercise].instructions}</p>
            </div>
            <div className="w-24 h-24 mx-auto rounded-full border-4 border-indigo-500 flex items-center justify-center">
              <Activity className="w-12 h-12 text-indigo-500" />
            </div>
            <button onClick={() => setCurrentExercise((prev) => (prev + 1) % exercises.length)} className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">Next Exercise</button>
          </div>
        )}

        {activeTab === 'affirmations' && (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-6">
            <h3 className="text-2xl font-bold text-slate-800">✨ Daily Affirmation</h3>
            <blockquote className="text-2xl text-slate-700 leading-relaxed font-medium min-h-24 flex items-center justify-center">
              "{affirmations[currentAffirmation]}"
            </blockquote>
            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
              <Target className="w-8 h-8 text-white" />
            </div>
            <button onClick={() => setCurrentAffirmation((prev) => (prev + 1) % affirmations.length)} className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">Next Affirmation</button>
          </div>
        )}
      </div>
    </div>
  );
}