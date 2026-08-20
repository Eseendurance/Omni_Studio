import React, { useState } from 'react';
import {
  LayoutGrid,
  Play,
  CheckCircle2,
  Loader2,
  Monitor,
  Smartphone,
  Square as SquareIcon,
  RectangleHorizontal,
  Zap,
  Download,
  Trash2,
  Layers,
  Sparkles,
  SlidersHorizontal,
} from 'lucide-react';
import type { AspectRatio, BatchExportJob } from '../types';
import { useToast } from '../context/ToastContext';

interface TemplateItem {
  id: string;
  name: string;
  category: 'Marketing' | 'Tech' | 'Social' | 'Education' | 'Podcast';
  ratios: AspectRatio[];
  desc: string;
  duration: string;
}

const TEMPLATES: TemplateItem[] = [
  { id: 't1', name: 'Product Launch Showcase', category: 'Marketing', ratios: ['16:9', '9:16', '1:1'], desc: 'Cinematic hardware & software announcement with sleek lower thirds', duration: '0:30' },
  { id: 't2', name: 'GitHub Tech Walkthrough', category: 'Tech', ratios: ['16:9', '9:16'], desc: 'Code repository breakdown with architecture matrix visualizer', duration: '0:45' },
  { id: 't3', name: 'Viral Factoids Short', category: 'Social', ratios: ['9:16', '1:1', '4:5'], desc: 'High-energy kinetic typography over dynamic isometric game runner', duration: '0:25' },
  { id: 't4', name: 'Podcast Audiogram Pulse', category: 'Podcast', ratios: ['16:9', '1:1'], desc: 'Oscillating audio waveform visualizer with host speaker labels', duration: '0:60' },
  { id: 't5', name: 'Executive News Digest', category: 'Education', ratios: ['16:9', '9:16'], desc: 'Weekly AI trends report with charts and telemetry graphs', duration: '0:35' },
  { id: 't6', name: 'E-Commerce Flash Drop', category: 'Marketing', ratios: ['9:16', '1:1', '4:5'], desc: 'Dynamic price-tag badges with countdown discount ticker', duration: '0:20' },
  { id: 't7', name: 'Interactive How-To Guide', category: 'Education', ratios: ['16:9', '9:16'], desc: 'Numbered step-by-step tutorial with callout highlights', duration: '0:40' },
  { id: 't8', name: 'Developer Release Notes', category: 'Tech', ratios: ['16:9', '1:1'], desc: 'Changelog showcase with commit badges and speed benchmarking', duration: '0:30' },
];

const RATIO_ICONS: Record<AspectRatio, React.ElementType> = {
  '16:9': Monitor,
  '9:16': Smartphone,
  '1:1': SquareIcon,
  '4:5': RectangleHorizontal,
};

export default function TemplatesAndBatchHub() {
  const { addToast } = useToast();
  const [selectedTemplate, setSelectedTemplate] = useState<string>('t1');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedRatios, setSelectedRatios] = useState<Set<AspectRatio>>(new Set(['16:9', '9:16']));
  const [resolution, setResolution] = useState<'4K' | '1080p' | '720p'>('1080p');
  const [fps60, setFps60] = useState(true);
  const [jobs, setJobs] = useState<BatchExportJob[]>([
    {
      id: 'job_sample_1',
      title: 'Product Launch — 16:9',
      format: 'WebM / H.264',
      resolution: '1080p @ 60fps',
      progress: 100,
      status: 'completed',
      fileSize: '14.2 MB',
      createdAt: '10 mins ago',
    },
    {
      id: 'job_sample_2',
      title: 'Product Launch — 9:16',
      format: 'WebM / VP9',
      resolution: '1080x1920 @ 60fps',
      progress: 100,
      status: 'completed',
      fileSize: '18.6 MB',
      createdAt: '10 mins ago',
    },
  ]);

  const categories = ['All', 'Marketing', 'Tech', 'Social', 'Education', 'Podcast'];

  const filteredTemplates = selectedCategory === 'All'
    ? TEMPLATES
    : TEMPLATES.filter((t) => t.category === selectedCategory);

  const toggleRatio = (ratio: AspectRatio) => {
    setSelectedRatios((prev) => {
      const next = new Set(prev);
      if (next.has(ratio)) {
        if (next.size > 1) next.delete(ratio);
        else addToast('warning', 'Select at least one export ratio');
      } else {
        next.add(ratio);
      }
      return next;
    });
  };

  const startBatchExport = () => {
    const template = TEMPLATES.find((t) => t.id === selectedTemplate);
    if (!template) {
      addToast('warning', 'Select a template first');
      return;
    }

    const newJobs: BatchExportJob[] = Array.from(selectedRatios).map((ratio, i) => ({
      id: `job_${Date.now()}_${i}`,
      title: `${template.name} — ${ratio}`,
      format: 'WebM / H.264',
      resolution: `${resolution} @ ${fps60 ? '60' : '30'}fps`,
      status: 'processing' as const,
      progress: 0,
      fileSize: `${(Math.random() * 15 + 8).toFixed(1)} MB`,
      createdAt: 'Just now',
    }));

    setJobs((prev) => [...newJobs, ...prev]);

    // Simulate progress per ratio
    newJobs.forEach((job) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 20 + 5;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          setJobs((prev) =>
            prev.map((j) =>
              j.id === job.id ? { ...j, status: 'completed', progress: 100 } : j
            )
          );
          addToast('success', `Completed: ${job.title}`);
        } else {
          setJobs((prev) =>
            prev.map((j) =>
              j.id === job.id ? { ...j, progress: Math.min(progress, 99) } : j
            )
          );
        }
      }, 600 + Math.random() * 400);
    });

    addToast('info', `Batch rendering pipeline initiated for ${selectedRatios.size} formats`);
  };

  const downloadJobFile = (job: BatchExportJob) => {
    const content = `Omnimedia AI Studio Hub\nExported: ${job.title}\nResolution: ${job.resolution}\nFormat: ${job.format}\nTimestamp: ${new Date().toISOString()}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${job.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    addToast('success', `Downloaded payload for ${job.title}`);
  };

  const clearCompletedJobs = () => {
    setJobs((prev) => prev.filter((j) => j.status !== 'completed'));
    addToast('info', 'Completed jobs cleared from queue');
  };

  const activeTemplate = TEMPLATES.find((t) => t.id === selectedTemplate);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <LayoutGrid className="w-6 h-6 text-cyan-400" />
            Templates & Batch Hub
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Simultaneous multi-ratio export matrix (16:9, 9:16, 1:1, 4:5) with pro production templates
          </p>
        </div>
        <div className="flex items-center gap-2">
          {jobs.some((j) => j.status === 'completed') && (
            <button onClick={clearCompletedJobs} className="btn-secondary !py-2 text-xs">
              <Trash2 className="w-3.5 h-3.5" />
              Clear Finished
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Chips */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
              selectedCategory === cat
                ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-400'
                : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Templates Grid */}
        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filteredTemplates.map((tmpl) => (
              <button
                key={tmpl.id}
                onClick={() => {
                  setSelectedTemplate(tmpl.id);
                  setSelectedRatios(new Set(tmpl.ratios));
                }}
                className={`glass-card p-4 text-left transition-all relative ${
                  selectedTemplate === tmpl.id
                    ? 'border-cyan-500/60 bg-cyan-500/10 shadow-md shadow-cyan-500/10 ring-1 ring-cyan-500/30'
                    : 'hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center text-cyan-400">
                      <Play className="w-4 h-4 fill-current" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-200">{tmpl.name}</p>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-cyan-400 border border-slate-700">
                        {tmpl.category}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">{tmpl.duration}</span>
                </div>

                <p className="text-xs text-slate-400 line-clamp-2 mb-3 leading-relaxed">
                  {tmpl.desc}
                </p>

                <div className="flex gap-1.5 flex-wrap pt-2 border-t border-slate-800/80">
                  {tmpl.ratios.map((r) => {
                    const Icon = RATIO_ICONS[r];
                    return (
                      <span key={r} className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/50">
                        <Icon className="w-2.5 h-2.5 text-cyan-400" />
                        {r}
                      </span>
                    );
                  })}
                </div>
              </button>
            ))}
          </div>

          {/* Export Configurations Bar */}
          {activeTemplate && (
            <div className="glass-card p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
                  Batch Export Settings for "{activeTemplate.name}"
                </h3>
              </div>

              {/* Ratios selector */}
              <div>
                <label className="text-xs text-slate-400 mb-2 block font-medium">Select Target Formats:</label>
                <div className="flex flex-wrap gap-2">
                  {(['16:9', '9:16', '1:1', '4:5'] as AspectRatio[]).map((ratio) => {
                    const Icon = RATIO_ICONS[ratio];
                    const isAvailable = activeTemplate.ratios.includes(ratio);
                    const isSelected = selectedRatios.has(ratio);
                    return (
                      <button
                        key={ratio}
                        onClick={() => isAvailable && toggleRatio(ratio)}
                        disabled={!isAvailable}
                        className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold transition-all ${
                          !isAvailable
                            ? 'opacity-30 cursor-not-allowed border-slate-800 bg-slate-950 text-slate-600'
                            : isSelected
                            ? 'border-cyan-500/60 bg-cyan-500/10 text-cyan-400 shadow-sm'
                            : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {ratio}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Resolution & Framerate */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-800">
                <div>
                  <label className="text-xs text-slate-400 mb-1.5 block">Target Resolution</label>
                  <div className="flex gap-2">
                    {(['4K', '1080p', '720p'] as const).map((res) => (
                      <button
                        key={res}
                        onClick={() => setResolution(res)}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-medium flex-1 ${
                          resolution === res
                            ? 'border-cyan-500/60 bg-cyan-500/10 text-cyan-400'
                            : 'border-slate-800 bg-slate-900/60 text-slate-400'
                        }`}
                      >
                        {res}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs text-slate-400 mb-1.5 block">Framerate Optimization</label>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900 border border-slate-800">
                    <span className="text-xs text-slate-300">60 FPS Cinematic Fluidity</span>
                    <button
                      onClick={() => setFps60(!fps60)}
                      className={`w-10 h-5 rounded-full transition-colors relative ${
                        fps60 ? 'bg-cyan-500' : 'bg-slate-700'
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${
                          fps60 ? 'left-5' : 'left-0.5'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>

              <button
                onClick={startBatchExport}
                className="btn-primary w-full justify-center !py-2.5"
              >
                <Zap className="w-4 h-4" />
                Render & Export {selectedRatios.size} Format{selectedRatios.size !== 1 ? 's' : ''} Concurrently
              </button>
            </div>
          )}
        </div>

        {/* Live Export Queue */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              Batch Rendering Queue ({jobs.length})
            </h3>
          </div>

          {jobs.length > 0 ? (
            <div className="space-y-2 max-h-[560px] overflow-y-auto pr-1">
              {jobs.map((job) => (
                <div key={job.id} className="glass-card p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 min-w-0">
                      {job.status === 'completed' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      ) : (
                        <Loader2 className="w-4 h-4 text-cyan-400 animate-spin flex-shrink-0" />
                      )}
                      <span className="text-xs font-semibold text-slate-200 truncate">
                        {job.title}
                      </span>
                    </div>

                    <span className={`text-[10px] font-mono ${
                      job.status === 'completed' ? 'text-emerald-400' : 'text-cyan-400'
                    }`}>
                      {job.status === 'completed' ? 'Completed' : `${Math.round(job.progress)}%`}
                    </span>
                  </div>

                  <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        job.status === 'completed' ? 'bg-emerald-500' : 'bg-cyan-500'
                      }`}
                      style={{ width: `${job.progress}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1">
                    <span>{job.resolution} • {job.fileSize}</span>
                    {job.status === 'completed' && (
                      <button
                        onClick={() => downloadJobFile(job)}
                        className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-medium"
                      >
                        <Download className="w-3 h-3" />
                        Download
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-card p-10 text-center">
              <LayoutGrid className="w-10 h-10 text-slate-700 mx-auto mb-2" />
              <p className="text-xs text-slate-500">Queue is idle. Select template to start multi-ratio rendering.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

