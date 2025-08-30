import React from 'react';
import { TrendingUp, Target, Calendar, Award } from 'lucide-react';

// --- PLACEHOLDER DATA ---
const userStats = {
  tasks_completed: 32,
  total_credits_earned: 575,
  total_login_days: 6,
  rank: "Chunin"
};

// --- EXPANDED RANK LIST ---
const animeRanks = [
  { name: "Academy Student", minTasks: 0, color: "text-slate-500" },
  { name: "Genin", minTasks: 10, color: "text-emerald-500" },
  { name: "Chunin", minTasks: 25, color: "text-blue-500" },
  { name: "Jonin", minTasks: 50, color: "text-indigo-500" },
  { name: "ANBU", minTasks: 100, color: "text-red-500" },
  { name: "S-Class Ninja", minTasks: 200, color: "text-orange-500" },
  { name: "Kage", minTasks: 350, color: "text-amber-500" },
  { name: "Hokage", minTasks: 500, color: "text-pink-500" },
  { name: "Super Saiyan", minTasks: 750, color: "text-yellow-400" },
  { name: "Hashira", minTasks: 1000, color: "text-cyan-500" },
  { name: "Pirate King", minTasks: 1250, color: "text-red-600" },
  { name: "Sorcerer Supreme", minTasks: 1500, color: "text-purple-600" },
  { name: "God of Destruction", minTasks: 2000, color: "text-fuchsia-500" },
  { name: "Omni-King", minTasks: 3500, color: "text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-rose-400" }
];

const weeklyData = [
  { date: 'Aug 23', tasks: 0 },
  { date: 'Aug 24', tasks: 0 },
  { date: 'Aug 25', tasks: 1 },
  { date: 'Aug 26', tasks: 10 },
  { date: 'Aug 27', tasks: 10 },
  { date: 'Aug 28', tasks: 0 },
  { date: 'Aug 29', tasks: 0 },
];

export default function Progress() {
  const currentRank = animeRanks.slice().reverse().find(r => userStats.tasks_completed >= r.minTasks);
  const nextRank = animeRanks.find(r => userStats.tasks_completed < r.minTasks);
  const progressPercentage = nextRank ? (userStats.tasks_completed / nextRank.minTasks) * 100 : 100;
  const weeklyTasks = weeklyData.reduce((sum, day) => sum + day.tasks, 0);

  return (
    <div className="max-w-4xl mx-auto py-6 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Progress Analytics 📊</h1>
        <p className="text-slate-500">Track your journey to greatness.</p>
      </div>

      {/* Current Rank Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 text-center shadow-sm">
        <span className="text-4xl mb-2 block">🏆</span>
        <h2 className={`text-2xl font-bold ${currentRank.color}`}>{currentRank.name}</h2>
        <p className="text-slate-500 mt-1">{userStats.tasks_completed} tasks completed</p>
        
        {nextRank && (
          <div className="bg-slate-50 rounded-lg p-4 mt-4">
            <p className="text-sm text-slate-500 mb-2">Progress to {nextRank.name}</p>
            <div className="w-full bg-slate-200 rounded-full h-2.5">
              <div
                className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2.5 rounded-full"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <p className="text-xs text-slate-400 mt-2">
              {nextRank.minTasks - userStats.tasks_completed} tasks to next rank
            </p>
          </div>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={TrendingUp} value={5} label="Day Streak" color="text-emerald-500" />
        <StatCard icon={Target} value={weeklyTasks} label="This Week" color="text-blue-500" />
        <StatCard icon={Award} value={userStats.total_credits_earned} label="Total Credits" color="text-amber-500" />
        <StatCard icon={Calendar} value={userStats.total_login_days} label="Total Days" color="text-indigo-500" />
      </div>

      {/* Weekly Activity Chart */}
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">Weekly Activity</h3>
        <div className="flex justify-between items-end h-32 pt-4">
          {weeklyData.map((day, index) => (
            <div key={index} className="flex flex-col items-center flex-1">
              <div
                className="w-8 bg-gradient-to-t from-indigo-200 to-indigo-400 rounded-t-md mb-2"
                style={{ height: `${Math.max(5, (day.tasks / Math.max(...weeklyData.map(d => d.tasks)) || 1) * 100)}%` }}
              />
              <span className="text-xs text-slate-500">{day.date.split(' ')[1]}</span>
              <span className="text-xs text-slate-400">{day.date.split(' ')[0]}</span>
            </div>
          ))}
        </div>
      </div>

       {/* Rank Progression */}
       <div className="bg-white border border-slate-200 rounded-xl p-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">Rank Progression</h3>
        <div className="space-y-3">
          {animeRanks.map(rank => {
            const isPassed = userStats.tasks_completed >= rank.minTasks;
            return (
              <div
                key={rank.name}
                className={`flex justify-between items-center p-3 rounded-lg ${
                  isPassed ? 'bg-emerald-50' : 'bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`text-lg ${isPassed ? 'text-emerald-500' : 'text-slate-400'}`}>
                    {isPassed ? "✅" : "⭕"}
                  </span>
                  <span className={`font-medium ${isPassed ? 'text-emerald-700' : 'text-slate-500'}`}>{rank.name}</span>
                </div>
                <span className="text-slate-500 text-sm">{rank.minTasks} tasks</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Helper component for the stats grid
const StatCard = ({ icon: Icon, value, label, color }) => (
  <div className="bg-white border border-slate-200 rounded-xl p-4 text-center shadow-sm">
    <Icon className={`w-8 h-8 ${color} mx-auto mb-2`} />
    <div className="text-2xl font-bold text-slate-900">{value}</div>
    <div className="text-sm text-slate-500">{label}</div>
  </div>
);