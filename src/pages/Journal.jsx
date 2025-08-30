import React, { useState } from 'react';
import { BookOpen, Plus, Calendar, Smile, Trash2, X } from 'lucide-react';
import { format } from 'date-fns';

const moodEmojis = {
  great: "😄",
  good: "🙂",
  neutral: "😐",
  bad: "☹️",
  terrible: "😢"
};

const moodColors = {
  great: "text-green-600 bg-green-100",
  good: "text-blue-600 bg-blue-100",
  neutral: "text-slate-600 bg-slate-100",
  bad: "text-orange-600 bg-orange-100",
  terrible: "text-red-600 bg-red-100"
};

// Placeholder data
const initialJournals = [
  {
    id: 1,
    title: "A Great Day",
    content: "Today was a really productive day. I managed to finish the home page UI and fix all the styling issues. It feels great to see it all come together. I'm looking forward to building out the rest of the application.",
    mood: "great",
    created_date: new Date()
  },
  {
    id: 2,
    title: "Thoughts on Learning",
    content: "Learning to code is a series of solving one problem after another. It can be frustrating when you get stuck, but the feeling of finally figuring it out is unbeatable.",
    mood: "good",
    created_date: new Date(new Date().setDate(new Date().getDate() - 1))
  }
];

export default function Journal() {
  const [journals, setJournals] = useState(initialJournals);
  const [showNewJournal, setShowNewJournal] = useState(false);
  const [selectedJournal, setSelectedJournal] = useState(null);

  return (
    <div className="max-w-4xl mx-auto py-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-1">Journal</h1>
          <p className="text-slate-500">Capture thoughts with a clean, focused flow.</p>
        </div>
        <button
          onClick={() => setShowNewJournal(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Entry
        </button>
      </div>

      {showNewJournal && (
        <div className="bg-white border border-slate-200 shadow-sm rounded-xl p-6 mb-6">
          <form className="space-y-4">
            <h2 className="text-xl font-semibold text-slate-800">New Journal Entry</h2>
            <div>
              <label className="text-sm font-medium text-slate-700">Title</label>
              <input type="text" placeholder="Give your entry a title..." className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">How are you feeling?</label>
              <select className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
                {Object.entries(moodEmojis).map(([mood, emoji]) => (
                  <option key={mood} value={mood}>
                    {emoji} {mood.charAt(0).toUpperCase() + mood.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Content</label>
              <textarea placeholder="Write your thoughts, dreams, experiences..." rows="5" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"></textarea>
            </div>
            <div className="flex gap-2">
              <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">Save Entry</button>
              <button type="button" onClick={() => setShowNewJournal(false)} className="bg-white text-slate-700 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {journals.map((journal) => (
          <div
            key={journal.id}
            onClick={() => setSelectedJournal(journal)}
            className="bg-white border border-slate-200 rounded-xl p-4 cursor-pointer hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-indigo-600" />
                  {journal.title}
                </h3>
                <div className="flex items-center gap-4 text-sm text-slate-500 mt-2">
                  <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{format(journal.created_date, "MMM d, yyyy")}</span>
                  <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full font-medium text-xs ${moodColors[journal.mood]}`}>
                    {moodEmojis[journal.mood]} {journal.mood}
                  </span>
                </div>
              </div>
              <button onClick={(e) => e.stopPropagation()} className="p-2 text-red-500/70 hover:text-red-600 hover:bg-red-100 rounded-full">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-slate-600 mt-3 line-clamp-2">{journal.content}</p>
          </div>
        ))}
      </div>
      
      {/* View Journal Modal */}
      {selectedJournal && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl p-6 relative">
            <button onClick={() => setSelectedJournal(null)} className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100">
              <X className="w-5 h-5 text-slate-500" />
            </button>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">{selectedJournal.title}</h2>
            <p className="text-sm text-slate-500 mb-4">{format(selectedJournal.created_date, "MMMM d, yyyy 'at' h:mm a")}</p>
            <div className="prose max-w-none text-slate-700 whitespace-pre-wrap leading-relaxed">
              {selectedJournal.content}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}