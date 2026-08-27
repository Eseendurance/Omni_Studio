import React from 'react';
import {
  Video,
  TrendingUp,
  Mic2,
  FolderOpen,
  Palette,
  Wand2,
  LayoutGrid,
  BarChart3,
  Settings,
  ShieldCheck,
  MessageSquare,
  Clock,
  X,
  Globe,
  Sparkles,
} from 'lucide-react';
import type { ViewId } from '../types';
import { clsx } from 'clsx';

interface NavbarProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
  isOpen: boolean;
  onClose: () => void;
  onNavigateLanding?: () => void;
}

const NAV_ITEMS: { id: ViewId; label: string; icon: React.ElementType; accent: string }[] = [
  { id: 'website-video', label: 'Website to Video', icon: Video, accent: 'text-cyan-400' },
  { id: 'trending-shorts', label: 'Trending Shorts', icon: TrendingUp, accent: 'text-cyan-400' },
  { id: 'voice-audio', label: 'Voice & Audio', icon: Mic2, accent: 'text-purple-400' },
  { id: 'media-bin', label: 'Media Bin', icon: FolderOpen, accent: 'text-slate-400' },
  { id: 'brand-kit', label: 'Brand Kit', icon: Palette, accent: 'text-emerald-400' },
  { id: 'editing-suite', label: 'Editing Suite', icon: Wand2, accent: 'text-amber-400' },
  { id: 'templates-batch', label: 'Templates & Batch', icon: LayoutGrid, accent: 'text-cyan-400' },
  { id: 'analytics', label: 'Analytics', icon: BarChart3, accent: 'text-emerald-400' },
  { id: 'ai-chatbot', label: 'AI Chatbot', icon: MessageSquare, accent: 'text-purple-400' },
  { id: 'recent-activity', label: 'Recent Activity', icon: Clock, accent: 'text-slate-400' },
  { id: 'trust-safety', label: 'Trust & Safety', icon: ShieldCheck, accent: 'text-emerald-400' },
  { id: 'settings', label: 'Settings', icon: Settings, accent: 'text-slate-400' },
];

export default function Navbar({
  activeView,
  onNavigate,
  isOpen,
  onClose,
  onNavigateLanding,
}: NavbarProps) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={clsx(
          'fixed top-16 left-0 z-40 h-[calc(100vh-4rem)] w-64 bg-slate-900 border-r border-slate-800 transition-transform duration-300 lg:translate-x-0 overflow-y-auto flex flex-col justify-between',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div>
          {/* Close button mobile */}
          <div className="flex items-center justify-between p-4 lg:hidden">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Navigation
            </span>
            <button onClick={onClose} className="p-1 rounded hover:bg-slate-800">
              <X className="w-4 h-4 text-slate-400" />
            </button>
          </div>

          {/* Quick Landing Page link banner */}
          {onNavigateLanding && (
            <div className="px-3 pt-3 pb-1">
              <button
                onClick={() => {
                  onNavigateLanding();
                  onClose();
                }}
                className="w-full flex items-center justify-between p-2.5 rounded-xl bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold hover:border-cyan-400 transition-all group"
              >
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-cyan-400 group-hover:rotate-45 transition-transform" />
                  <span>Landing Showcase</span>
                </div>
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              </button>
            </div>
          )}

          {/* Nav Items */}
          <nav className="px-3 py-2 space-y-0.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    onClose();
                  }}
                  className={clsx(
                    'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  )}
                >
                  <Icon className={clsx('w-4.5 h-4.5 flex-shrink-0', isActive ? 'text-cyan-400' : item.accent)} />
                  <span className="truncate">{item.label}</span>
                  {isActive && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Info */}
        <div className="p-3 border-t border-slate-800/60 bg-slate-900/60">
          <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
            <p className="text-xs font-semibold text-slate-300">
              Omnimedia AI Studio Hub
            </p>
            <p className="text-[10px] text-slate-500 mt-0.5">
              v2.0 Enterprise Engine — Brief Group
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}

