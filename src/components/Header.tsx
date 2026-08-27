import React from 'react';
import {
  Sun,
  Moon,
  Coins,
  User,
  Bell,
  Download,
  Menu,
  Sparkles,
  Globe,
} from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  toggleTheme: () => void;
  credits: number;
  onOpenPaystack: () => void;
  onToggleSidebar: () => void;
  onNavigateLanding?: () => void;
}

export default function Header({
  darkMode,
  toggleTheme,
  credits,
  onOpenPaystack,
  onToggleSidebar,
  onNavigateLanding,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 h-16 border-b border-slate-800 bg-slate-950/90 backdrop-blur-xl">
      <div className="flex items-center justify-between h-full px-4 lg:px-6">
        {/* Left: Mobile menu + Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <Menu className="w-5 h-5 text-slate-400" />
          </button>
          <div
            className="flex items-center gap-2.5 cursor-pointer group"
            onClick={onNavigateLanding}
            title="Return to Landing Showcase"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center shadow-md shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <Download className="w-4 h-4 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-sm font-bold text-slate-100 leading-tight flex items-center gap-1.5">
                <span>Omnimedia AI Studio</span>
                <span className="badge-cyan text-[9px] px-1.5 py-0">v2.0</span>
              </h1>
              <p className="text-[10px] text-slate-500 leading-tight">
                Enterprise Creative Suite
              </p>
            </div>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Landing Portal Link */}
          {onNavigateLanding && (
            <button
              onClick={onNavigateLanding}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20 transition-all text-xs font-semibold"
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span>Landing Showcase</span>
            </button>
          )}

          {/* Credits */}
          <button
            onClick={onOpenPaystack}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/20 transition-all"
          >
            <Coins className="w-4 h-4 text-amber-400" />
            <span className="text-sm font-semibold text-amber-400">{credits}</span>
            <span className="text-xs text-amber-500/60 hidden sm:inline">credits</span>
          </button>

          {/* Notifications */}
          <button className="relative p-2 rounded-lg hover:bg-slate-800 transition-colors">
            <Bell className="w-5 h-5 text-slate-400" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-cyan-500 rounded-full" />
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-slate-800 transition-colors"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-amber-400" />
            ) : (
              <Moon className="w-5 h-5 text-slate-400" />
            )}
          </button>

          {/* Profile */}
          <button className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-slate-800 transition-colors">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}

