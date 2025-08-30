import React from 'react';
import QuoteSection from '../components/QuoteSection.jsx';
import TodoSection from '../components/TodoSection.jsx';

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto py-6 space-y-8">
      {/* Welcome Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">
          Welcome Back, Warrior! <span className="text-indigo-600">🔥</span>
        </h1>
        <p className="text-slate-500 text-lg">
          Ready to conquer your dreams today?
        </p>
      </div>

      {/* Stats Counter */}
      <div className="bg-white border border-slate-200 shadow-sm rounded-xl p-6">
        <div className="grid grid-cols-3 divide-x divide-slate-200">
          <div className="text-center px-2">
            <div className="text-3xl font-bold text-slate-900">6</div>
            <div className="text-slate-500 text-sm">Total Days</div>
          </div>
          <div className="text-center px-2">
            <div className="text-4xl font-bold text-indigo-600">5</div>
            <div className="text-slate-500 text-sm">Day Streak</div>
          </div>
          <div className="text-center px-2">
            <div className="text-3xl font-bold text-amber-500">56</div>
            <div className="text-slate-500 text-sm">Credits</div>
          </div>
        </div>
      </div>
      
      {/* Use the new components */}
      <QuoteSection />
      <TodoSection />
    </div>
  );
}