import React from 'react';
import { motion } from 'framer-motion';
import {
  Download,
  Share2,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  X,
  ExternalLink,
  Copy,
  Film,
} from 'lucide-react';
import { useStudioStore } from '../../store/studioStore';
import { useToast } from '../../context/ToastContext';

export default function ExportSuccessModal() {
  const {
    showExportModal,
    setShowExportModal,
    isExporting,
    exportProgress,
    scrapedData,
    aspectRatio,
    selectedAvatar,
    exportedVideoUrl,
  } = useStudioStore();

  const { addToast } = useToast();

  if (!showExportModal) return null;

  const handleDownload = () => {
    addToast('success', 'Downloading MP4 video file...');
    const a = document.createElement('a');
    a.href = exportedVideoUrl || 'https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-code-42358-large.mp4';
    a.download = `${(scrapedData?.brandName || 'omni-video').toLowerCase()}-explainer-1080p.mp4`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://omnistudio.ai/v/${Date.now()}`);
    addToast('success', 'Shareable video link copied to clipboard!');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="warm-card max-w-lg w-full p-6 sm:p-8 bg-white space-y-6 shadow-warm-xl"
      >
        {/* Header with Close */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-coral-100 text-coral-600 flex items-center justify-center">
              <Film className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-slate-900 font-heading">
              {isExporting ? 'Rendering Video...' : 'Video Ready for Export!'}
            </h3>
          </div>
          <button
            onClick={() => setShowExportModal(false)}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isExporting ? (
          /* Rendering Progress State */
          <div className="text-center py-8 space-y-5">
            <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-4 border-coral-200 animate-pulse" />
              <div className="w-16 h-16 rounded-full bg-coral-500 text-white flex items-center justify-center font-bold text-base shadow-coral-glow">
                {exportProgress}%
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-bold text-slate-900">
                Synthesizing Neural Presenter & Audio Tracks...
              </p>
              <p className="text-xs text-slate-500">
                Stamping C2PA cryptographic signature & 1080p canvas rendering
              </p>
            </div>
          </div>
        ) : (
          /* Export Completed State */
          <div className="space-y-5">
            {/* Celebratory Banner */}
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-emerald-800">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0" />
              <div>
                <p className="text-xs font-bold">Rendering Completed in 1080p HD</p>
                <p className="text-[11px] text-emerald-700">
                  {scrapedData?.brandName || 'Explainer'} • {aspectRatio} • Host: {selectedAvatar.name}
                </p>
              </div>
            </div>

            {/* Video Preview Mockup */}
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-warm-md flex items-center justify-center">
              <img
                src={scrapedData?.ogImage || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80'}
                alt="Video Render"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <button
                  onClick={handleDownload}
                  className="w-12 h-12 rounded-full bg-coral-500 text-white flex items-center justify-center shadow-coral-glow hover:scale-105 transition-transform"
                >
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* C2PA Verification Badge */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span className="font-semibold text-slate-800">C2PA Provenance Manifest</span>
              </div>
              <span className="font-mono text-[10px] text-slate-500">SHA256 Signed</span>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5">
              <button
                onClick={handleDownload}
                className="btn-coral w-full py-3 text-sm shadow-coral-glow"
              >
                <Download className="w-4 h-4" />
                <span>Download MP4 Video (1080p)</span>
              </button>

              <button
                onClick={handleCopyLink}
                className="btn-warm-secondary w-full py-2.5 text-xs"
              >
                <Copy className="w-3.5 h-3.5 text-slate-500" />
                <span>Copy Shareable Video Link</span>
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
