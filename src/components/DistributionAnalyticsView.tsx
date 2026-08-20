import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  BarChart3,
  Eye,
  Heart,
  Download,
  Coins,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Share2,
  Calendar,
  Layers,
  FileSpreadsheet,
} from 'lucide-react';
import type { AnalyticsData } from '../types';
import { useToast } from '../context/ToastContext';

type TimeRange = '7D' | '30D' | '90D' | '1Y';

const PLATFORM_DATA = [
  { platform: 'YouTube Shorts', views: 124500, share: 44, color: 'from-red-500 to-rose-600', text: 'text-red-400' },
  { platform: 'TikTok', views: 88200, share: 31, color: 'from-pink-500 to-purple-600', text: 'text-pink-400' },
  { platform: 'Instagram Reels', views: 46800, share: 16, color: 'from-purple-500 to-indigo-600', text: 'text-purple-400' },
  { platform: 'LinkedIn Video', views: 25250, share: 9, color: 'from-blue-500 to-cyan-600', text: 'text-blue-400' },
];

export default function DistributionAnalyticsView() {
  const { addToast } = useToast();
  const [timeRange, setTimeRange] = useState<TimeRange>('30D');
  const [animatedViews, setAnimatedViews] = useState(0);
  const [selectedPlatform, setSelectedPlatform] = useState<string>('All');
  const retentionCanvasRef = useRef<HTMLCanvasElement>(null);

  const totalViews = timeRange === '7D' ? 74200 : timeRange === '30D' ? 284750 : timeRange === '90D' ? 842100 : 3250000;
  const numDays = timeRange === '7D' ? 7 : timeRange === '30D' ? 30 : timeRange === '90D' ? 45 : 60;

  const viewsHistory = Array.from({ length: numDays }, (_, i) => ({
    date: new Date(Date.now() - (numDays - 1 - i) * 86400000).toLocaleDateString([], { month: 'short', day: 'numeric' }),
    views: Math.floor((totalViews / numDays) * (0.6 + Math.sin(i * 0.5) * 0.4 + Math.random() * 0.3)),
  }));

  // Animated view counter
  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const startTime = Date.now();
    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedViews(Math.floor(totalViews * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };
    tick();
  }, [totalViews]);

  // Viewer Retention Curve Canvas Rendering
  const renderRetentionCurve = useCallback(() => {
    const canvas = retentionCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    // Background
    ctx.fillStyle = '#0a0f1d';
    ctx.fillRect(0, 0, w, h);

    // Subtle horizontal gridlines
    ctx.strokeStyle = 'rgba(51, 65, 85, 0.4)';
    ctx.lineWidth = 1;
    [100, 75, 50, 25, 0].forEach((pct, idx) => {
      const y = 25 + (idx * (h - 50)) / 4;
      ctx.beginPath();
      ctx.moveTo(40, y);
      ctx.lineTo(w - 20, y);
      ctx.stroke();

      ctx.fillStyle = '#64748b';
      ctx.font = '10px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`${pct}%`, 34, y + 3);
    });

    // Retention curve line
    const points = [
      { sec: 0, pct: 1.0 },
      { sec: 3, pct: 0.88 }, // 3s hook drop
      { sec: 8, pct: 0.76 },
      { sec: 15, pct: 0.68 },
      { sec: 22, pct: 0.62 },
      { sec: 30, pct: 0.55 },
    ];

    const getX = (sec: number) => 40 + (sec / 30) * (w - 70);
    const getY = (pct: number) => 25 + (1 - pct) * (h - 50);

    // Fill gradient below curve
    ctx.beginPath();
    ctx.moveTo(getX(points[0].sec), getY(points[0].pct));
    points.forEach((p) => ctx.lineTo(getX(p.sec), getY(p.pct)));
    ctx.lineTo(getX(30), h - 25);
    ctx.lineTo(getX(0), h - 25);
    ctx.closePath();

    const areaGrad = ctx.createLinearGradient(0, 25, 0, h - 25);
    areaGrad.addColorStop(0, 'rgba(6, 182, 212, 0.35)');
    areaGrad.addColorStop(1, 'rgba(6, 182, 212, 0.0)');
    ctx.fillStyle = areaGrad;
    ctx.fill();

    // Draw line
    ctx.beginPath();
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 3;
    ctx.moveTo(getX(points[0].sec), getY(points[0].pct));
    points.forEach((p) => ctx.lineTo(getX(p.sec), getY(p.pct)));
    ctx.stroke();

    // Draw points & labels
    points.forEach((p) => {
      const px = getX(p.sec);
      const py = getY(p.pct);

      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 10px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(`${p.sec}s`, px, h - 10);
    });

    // Hook retention marker
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 11px system-ui';
    ctx.textAlign = 'left';
    ctx.fillText('88% Hook Retention (0-3s)', getX(3) + 8, getY(0.88) - 10);
  }, []);

  useEffect(() => {
    renderRetentionCurve();
  }, [renderRetentionCurve]);

  const maxViews = Math.max(...viewsHistory.map((d) => d.views));

  const stats = [
    { label: 'Total Multiplatform Views', value: animatedViews.toLocaleString(), icon: Eye, color: 'text-cyan-400', bg: 'bg-cyan-500/10', change: '+22.4%', up: true },
    { label: 'Average Engagement Rate', value: '14.8%', icon: Heart, color: 'text-pink-400', bg: 'bg-pink-500/10', change: '+3.6%', up: true },
    { label: 'Completed Video Exports', value: (timeRange === '7D' ? 34 : 156).toString(), icon: Download, color: 'text-emerald-400', bg: 'bg-emerald-500/10', change: '+18', up: true },
    { label: 'Studio Credits Consumed', value: (timeRange === '7D' ? 520 : 2340).toLocaleString(), icon: Coins, color: 'text-amber-400', bg: 'bg-amber-500/10', change: '-4.2%', up: false },
  ];

  const topPerforming = [
    { title: 'AI Innovation Trends 2026 Walkthrough', views: 84200, platform: 'YouTube Shorts', engagement: '18.4%', shares: 1420 },
    { title: 'Subway Surfers Reddit Story #88', views: 62100, platform: 'TikTok', engagement: '16.2%', shares: 980 },
    { title: 'Autonomous Agent Architecture Demo', views: 49500, platform: 'LinkedIn Video', engagement: '14.1%', shares: 740 },
    { title: 'E-Commerce Flash Sale Drop Teaser', views: 41800, platform: 'Instagram Reels', engagement: '13.5%', shares: 510 },
    { title: 'Tech Stack Comparison Guide', views: 33400, platform: 'YouTube Shorts', engagement: '11.8%', shares: 390 },
  ];

  const handleExportCsv = () => {
    let csv = 'Title,Platform,Views,Engagement,Shares\n';
    topPerforming.forEach((row) => {
      csv += `"${row.title}","${row.platform}",${row.views},"${row.engagement}",${row.shares}\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analytics-report-${timeRange}-${Date.now()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    addToast('success', `Analytics CSV exported for ${timeRange}`);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-emerald-400" />
            Distribution & Audience Analytics
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Real-time multi-platform telemetry across YouTube Shorts, TikTok, Instagram Reels, and LinkedIn
          </p>
        </div>

        {/* Time Range Selector */}
        <div className="flex items-center gap-2">
          <div className="flex bg-slate-900 border border-slate-800 rounded-xl p-1">
            {(['7D', '30D', '90D', '1Y'] as TimeRange[]).map((r) => (
              <button
                key={r}
                onClick={() => setTimeRange(r)}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                  timeRange === r
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <button onClick={handleExportCsv} className="btn-secondary !py-2 text-xs flex items-center gap-1">
            <FileSpreadsheet className="w-3.5 h-3.5" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="glass-card p-4 space-y-2 hover:border-slate-700 transition-all">
              <div className="flex items-center justify-between">
                <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <span className={`text-xs font-semibold flex items-center gap-0.5 ${
                  stat.up ? 'text-emerald-400' : 'text-red-400'
                }`}>
                  {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-extrabold text-slate-100">{stat.value}</p>
              <p className="text-xs text-slate-400">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Main Views Bar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyan-400" />
              Audience Views Velocity ({timeRange})
            </h3>
            <span className="badge-cyan">
              {viewsHistory.reduce((a, b) => a + b.views, 0).toLocaleString()} Total Views
            </span>
          </div>

          {/* Bar Chart */}
          <div className="flex items-end gap-1.5 h-48 pt-4">
            {viewsHistory.map((day, i) => (
              <div
                key={i}
                className="flex-1 group relative flex flex-col justify-end h-full"
              >
                <div
                  className="w-full bg-gradient-to-t from-cyan-600/80 to-cyan-400 rounded-t-md hover:from-cyan-400 hover:to-cyan-300 transition-all cursor-pointer shadow-sm shadow-cyan-500/20"
                  style={{ height: `${Math.max(6, (day.views / maxViews) * 100)}%` }}
                />
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-20 pointer-events-none">
                  <div className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-[10px] whitespace-nowrap shadow-xl">
                    <p className="text-cyan-400 font-bold">{day.views.toLocaleString()} views</p>
                    <p className="text-slate-400">{day.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Platform Share Breakdown */}
        <div className="glass-card p-5 space-y-4">
          <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
            <Share2 className="w-4 h-4 text-purple-400" />
            Platform Distribution
          </h3>

          <div className="space-y-3">
            {PLATFORM_DATA.map((plat) => (
              <div key={plat.platform} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-300">{plat.platform}</span>
                  <span className="font-mono text-slate-400">{plat.views.toLocaleString()} ({plat.share}%)</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${plat.color} rounded-full`}
                    style={{ width: `${plat.share}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Viewer Retention Curve & Top Performing Table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Retention Curve */}
        <div className="glass-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyan-400" />
              Audience Retention Curve (0-30s)
            </h3>
            <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Top 10% Studio Benchmark
            </span>
          </div>

          <div className="bg-slate-950 p-2 rounded-2xl border border-slate-800 overflow-hidden flex items-center justify-center">
            <canvas
              ref={retentionCanvasRef}
              width={500}
              height={180}
              className="w-full h-auto object-contain rounded-xl"
            />
          </div>
        </div>

        {/* Top Performing Content */}
        <div className="glass-card p-5 space-y-3">
          <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-400" />
            Top Performing Video Assets
          </h3>

          <div className="space-y-2.5">
            {topPerforming.map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-800/40 border border-slate-700/40 hover:bg-slate-800/70 transition-colors">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  i === 0 ? 'bg-amber-500/20 text-amber-400' :
                  i === 1 ? 'bg-slate-400/20 text-slate-400' :
                  i === 2 ? 'bg-orange-500/20 text-orange-400' :
                  'bg-slate-800 text-slate-500'
                }`}>
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-slate-200 truncate">{item.title}</p>
                  <p className="text-[10px] text-slate-400">{item.platform} • {item.shares} shares</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-cyan-400 block">
                    {(item.views / 1000).toFixed(1)}K
                  </span>
                  <span className="text-[10px] text-emerald-400">{item.engagement} eng</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

