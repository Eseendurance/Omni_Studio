import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  History,
  Download,
  Play,
  Share2,
  ExternalLink,
  ShieldCheck,
  Calendar,
  Clock,
  Trash2,
  CheckCircle2,
  Sparkles,
  ArrowUpRight,
  Film,
} from 'lucide-react';
import { useStudioStore, type VideoProjectItem } from '../../store/studioStore';
import { useToast } from '../../context/ToastContext';

export default function DashboardHistoryView() {
  const {
    projectHistory,
    loadProjectFromHistory,
    setCurrentTab,
    setWizardStep,
  } = useStudioStore();

  const { addToast } = useToast();
  const [selectedPreview, setSelectedPreview] = useState<VideoProjectItem | null>(null);

  const handleDownload = (proj: VideoProjectItem) => {
    addToast('success', `Downloading "${proj.title}" as MP4...`);
    const a = document.createElement('a');
    a.href = proj.downloadUrl || 'https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-code-42358-large.mp4';
    a.download = `${proj.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}.mp4`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleShare = (proj: VideoProjectItem) => {
    navigator.clipboard.writeText(`https://omnistudio.ai/v/${proj.id}`);
    addToast('success', 'Public video link copied to clipboard!');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-coral-50 border border-coral-200/80 text-coral-700 text-xs font-semibold">
            <History className="w-3.5 h-3.5 text-coral-500" />
            <span>Dashboard & Project History</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-heading mt-2">
            Recent Video Renders & Projects
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Access your previously generated explainer videos, download MP4 assets, or re-edit in Studio.
          </p>
        </div>

        <button
          onClick={() => {
            setCurrentTab('studio');
            setWizardStep(1);
          }}
          className="btn-coral text-xs py-2.5 px-5 shadow-coral-glow"
        >
          <Sparkles className="w-4 h-4" />
          <span>Create New Video</span>
        </button>
      </div>

      {/* Projects Grid */}
      {projectHistory.length === 0 ? (
        <div className="warm-card p-12 text-center space-y-4">
          <Film className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">No videos rendered yet</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Generate your first URL-to-video project to see your saved exports and media downloads here.
          </p>
          <button
            onClick={() => {
              setCurrentTab('studio');
              setWizardStep(1);
            }}
            className="btn-coral text-xs py-2 px-4 mx-auto shadow-sm"
          >
            Start First Project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectHistory.map((proj) => (
            <motion.div
              key={proj.id}
              whileHover={{ y: -3 }}
              className="warm-card overflow-hidden flex flex-col justify-between group shadow-warm-sm hover:shadow-warm-lg transition-all"
            >
              {/* Thumbnail Header */}
              <div className="relative aspect-video w-full bg-slate-100 overflow-hidden">
                <img
                  src={proj.thumbnailUrl}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />

                {/* Aspect Ratio Badge */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className="badge-coral bg-white/95 text-[10px]">
                    {proj.aspectRatio}
                  </span>
                  <span className="badge-emerald bg-white/95 text-[10px]">
                    Ready
                  </span>
                </div>

                {/* Duration & Play Overlay */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                  <div className="flex items-center gap-2">
                    <img
                      src={proj.avatarImage}
                      alt={proj.avatarName}
                      className="w-6 h-6 rounded-full object-cover border border-white"
                    />
                    <span className="text-[11px] font-medium truncate">{proj.avatarName}</span>
                  </div>
                  <span className="text-[10px] font-mono bg-black/60 px-2 py-0.5 rounded-full">
                    {proj.duration}
                  </span>
                </div>
              </div>

              {/* Card Details */}
              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-slate-900 line-clamp-2 leading-snug group-hover:text-coral-600 transition-colors">
                    {proj.title}
                  </h3>
                  <div className="flex items-center gap-3 text-[11px] text-slate-500">
                    <span className="flex items-center gap-1 truncate font-mono text-[10px]">
                      {proj.url}
                    </span>
                    <span>•</span>
                    <span>{proj.createdAt}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => loadProjectFromHistory(proj)}
                    className="btn-warm-secondary text-xs py-1.5 px-3 flex-1"
                  >
                    <span>Edit in Studio</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
                  </button>

                  <button
                    onClick={() => handleDownload(proj)}
                    className="btn-coral text-xs py-1.5 px-3"
                    title="Download MP4 Video"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleShare(proj)}
                    className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-coral-600 transition-colors"
                    title="Share Video Link"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
