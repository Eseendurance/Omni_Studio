import React from 'react';
import {
  Clock,
  Video,
  Mic2,
  Download,
  Palette,
  CreditCard,
  TrendingUp,
  Sparkles,
} from 'lucide-react';

interface Activity {
  id: string;
  type: 'video' | 'voice' | 'export' | 'brand' | 'payment' | 'short' | 'enhance';
  title: string;
  description: string;
  timestamp: string;
}

const ACTIVITIES: Activity[] = [
  { id: '1', type: 'video', title: 'Video generated', description: 'Website-to-Video: "AI Innovation Trends"', timestamp: '2 minutes ago' },
  { id: '2', type: 'voice', title: 'Voiceover created', description: 'Neural voice "Aria" — Professional emotion', timestamp: '15 minutes ago' },
  { id: '3', type: 'short', title: 'Short exported', description: 'Trending Shorts: "Reddit Story #42" — 9:16', timestamp: '1 hour ago' },
  { id: '4', type: 'enhance', title: 'Enhancements applied', description: '4K upscale + Kinetic Yellow Pop subtitles', timestamp: '2 hours ago' },
  { id: '5', type: 'brand', title: 'Brand kit updated', description: 'Primary color changed to #06b6d4', timestamp: '3 hours ago' },
  { id: '6', type: 'export', title: 'Batch export completed', description: '3 ratios: 16:9, 9:16, 1:1 — Product Launch', timestamp: '5 hours ago' },
  { id: '7', type: 'payment', title: 'Credits purchased', description: '200 credits via Paystack — Professional tier', timestamp: '1 day ago' },
  { id: '8', type: 'video', title: 'Repo video generated', description: 'GitHub: "brief-group/omnimedia-ai"', timestamp: '2 days ago' },
];

const TYPE_CONFIG: Record<Activity['type'], { icon: React.ElementType; color: string; bg: string }> = {
  video: { icon: Video, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
  voice: { icon: Mic2, color: 'text-purple-400', bg: 'bg-purple-500/10' },
  export: { icon: Download, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  brand: { icon: Palette, color: 'text-pink-400', bg: 'bg-pink-500/10' },
  payment: { icon: CreditCard, color: 'text-amber-400', bg: 'bg-amber-500/10' },
  short: { icon: TrendingUp, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
  enhance: { icon: Sparkles, color: 'text-amber-400', bg: 'bg-amber-500/10' },
};

export default function RecentActivityWidget() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
          <Clock className="w-6 h-6 text-slate-400" />
          Recent Activity
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Your latest actions and content generation history
        </p>
      </div>

      {/* Activity Feed */}
      <div className="glass-card divide-y divide-slate-800">
        {ACTIVITIES.map((activity) => {
          const config = TYPE_CONFIG[activity.type];
          const Icon = config.icon;
          return (
            <div key={activity.id} className="flex items-center gap-4 p-4 hover:bg-slate-800/30 transition-colors">
              <div className={`w-10 h-10 rounded-xl ${config.bg} flex items-center justify-center flex-shrink-0`}>
                <Icon className={`w-5 h-5 ${config.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-200">{activity.title}</p>
                <p className="text-xs text-slate-500 truncate">{activity.description}</p>
              </div>
              <span className="text-xs text-slate-600 flex-shrink-0">{activity.timestamp}</span>
            </div>
          );
        })}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Videos Created', value: '24', color: 'text-cyan-400' },
          { label: 'Voiceovers', value: '18', color: 'text-purple-400' },
          { label: 'Shorts Exported', value: '42', color: 'text-emerald-400' },
          { label: 'Credits Used', value: '2,340', color: 'text-amber-400' },
        ].map((stat) => (
          <div key={stat.label} className="glass-card p-4 text-center">
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
