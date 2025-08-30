import React from "react";
import { Link, useLocation, Outlet } from "react-router-dom";
import { Home, BookOpen, Heart, TrendingUp, Users } from "lucide-react";

// Note: We are not fetching user data in this simplified rebuild yet.
// That will come later once the UI is complete.

const navigationItems = [
  { title: "Home", url: "/", icon: Home },
  { title: "Journal", url: "/journal", icon: BookOpen },
  { title: "Mental Health", url: "/mental-health", icon: Heart },
  { title: "Progress", url: "/progress", icon: TrendingUp },
  { title: "Characters", url: "/characters", icon: Users }
];

export default function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden font-sans">
      {/* This component will use standard TailwindCSS, no special styles needed yet */}

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-slate-200 p-4 sticky top-0 z-50">
        <div className="flex justify-between items-center max-w-6xl mx-auto">
          <div className="flex items-center gap-3">
            <span className="text-indigo-600 text-xl">🔥</span>
            <h1 className="text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-emerald-500">
              WHY NOT
            </h1>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-full">
              <span className="text-amber-500 text-lg">💰</span>
              <span className="font-semibold text-slate-800">0</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-full">
              <span className="text-orange-500 text-lg">🏆</span>
              <span className="font-semibold text-slate-800">Student</span>
            </div>
          </div>
        </div>
      </header>

      {/* Content will be rendered here */}
      <main className="pb-24 px-4 w-full">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-slate-200 p-2 z-50">
        <div className="flex justify-around max-w-4xl mx-auto">
          {navigationItems.map((item) => (
            <Link
              to={item.url}
              key={item.title}
              className={`flex flex-col items-center justify-center gap-1 w-20 h-12 rounded-lg transition-all duration-200 ${
                location.pathname === item.url
                  ? "text-indigo-600 bg-indigo-50"
                  : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-xs font-medium">{item.title}</span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}