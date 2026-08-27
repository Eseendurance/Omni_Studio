import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  Pause,
  RotateCcw,
  Download,
  Plus,
  Trash2,
  Edit3,
  Check,
  Smartphone,
  Monitor,
  Square as SquareIcon,
  Sparkles,
  Layers,
  ArrowLeft,
  Volume2,
  VolumeX,
  Share2,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';
import { useStudioStore } from '../../store/studioStore';
import { useToast } from '../../context/ToastContext';
import type { AspectRatio, AvatarPose } from '../../types';

export default function StoryboardPreviewStep() {
  const {
    scenes,
    setScenes,
    updateScene,
    addScene,
    removeScene,
    activeSceneIndex,
    setActiveSceneIndex,
    aspectRatio,
    setAspectRatio,
    selectedAvatar,
    selectedVoice,
    scrapedData,
    brandKit,
    setWizardStep,
    startExport,
    isExporting,
    exportProgress,
  } = useStudioStore();

  const { addToast } = useToast();

  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [playbackProgress, setPlaybackProgress] = useState(0);
  const [editingSceneIdx, setEditingSceneIdx] = useState<number | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);
  const playIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentScene = scenes[activeSceneIndex] || scenes[0];

  // Speech synthesis audition for active scene
  const speakCurrentScene = useCallback(() => {
    if ('speechSynthesis' in window && currentScene) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(currentScene.voiceScript);
      utterance.rate = currentScene.rate || 1.05;
      utterance.pitch = currentScene.pitch || 1.0;
      utterance.volume = muted ? 0 : volume;
      window.speechSynthesis.speak(utterance);
    }
  }, [currentScene, muted, volume]);

  // Canvas Video Rendering Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let startTime = Date.now();
    const avatarImg = new Image();
    avatarImg.crossOrigin = 'anonymous';
    avatarImg.src = selectedAvatar.imageUrl;

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      const t = (Date.now() - startTime) / 1000;

      // 1. Warm Soft Background
      ctx.fillStyle = '#FAF8F5';
      ctx.fillRect(0, 0, w, h);

      // Subtle warm gradient overlay
      const bgGrad = ctx.createLinearGradient(0, 0, w, h);
      bgGrad.addColorStop(0, '#FFF5F2');
      bgGrad.addColorStop(0.5, '#FAF8F5');
      bgGrad.addColorStop(1, '#F4EFE6');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // 2. Simulated Website Screen Box
      const screenMargin = w * 0.05;
      const screenW = aspectRatio === '9:16' ? w * 0.9 : w * 0.52;
      const screenH = aspectRatio === '9:16' ? h * 0.45 : h * 0.72;
      const screenX = screenMargin;
      const screenY = (h - screenH) / 2 - (aspectRatio === '9:16' ? h * 0.12 : 0);

      ctx.save();
      ctx.shadowColor = 'rgba(30, 41, 59, 0.08)';
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 8;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.roundRect(screenX, screenY, screenW, screenH, 16);
      ctx.fill();
      ctx.restore();

      // Website Top Chrome Bar
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath();
      ctx.roundRect(screenX, screenY, screenW, 32, [16, 16, 0, 0]);
      ctx.fill();

      // Chrome dots
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.arc(screenX + 16, screenY + 16, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(screenX + 28, screenY + 16, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#10B981';
      ctx.beginPath();
      ctx.arc(screenX + 40, screenY + 16, 4, 0, Math.PI * 2);
      ctx.fill();

      // URL text in chrome
      ctx.fillStyle = '#64748B';
      ctx.font = '10px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(scrapedData?.domain || 'stripe.com', screenX + 56, screenY + 20);

      // Inner Website Simulated Content
      const innerY = screenY + 44;
      ctx.fillStyle = brandKit.primaryColor;
      ctx.fillRect(screenX + 16, innerY, screenW * 0.35, 12);

      ctx.fillStyle = '#94A3B8';
      ctx.fillRect(screenX + 16, innerY + 18, screenW * 0.65, 8);
      ctx.fillRect(screenX + 16, innerY + 30, screenW * 0.45, 8);

      // Dynamic Animated Charts / Cards inside website
      const cardW = (screenW - 44) / 2;
      ctx.fillStyle = '#F1F5F9';
      ctx.beginPath();
      ctx.roundRect(screenX + 16, innerY + 50, cardW, screenH * 0.32, 10);
      ctx.fill();

      ctx.fillStyle = '#F1F5F9';
      ctx.beginPath();
      ctx.roundRect(screenX + 28 + cardW, innerY + 50, cardW, screenH * 0.32, 10);
      ctx.fill();

      // Waveform inside card
      for (let i = 0; i < 6; i++) {
        const barH = 10 + Math.sin(t * 3 + i) * 15;
        ctx.fillStyle = brandKit.primaryColor;
        ctx.fillRect(screenX + 24 + i * 10, innerY + 95 - barH, 6, barH);
      }

      // 3. Avatar Presenter Rendering
      const avatarSize = aspectRatio === '9:16' ? w * 0.42 : Math.min(w * 0.34, h * 0.6);
      const avatarX = aspectRatio === '9:16' ? (w - avatarSize) / 2 : w * 0.62;
      const avatarY = aspectRatio === '9:16' ? h * 0.52 : (h - avatarSize) / 2;

      // Breathing subtle animation
      const breath = Math.sin(t * 2) * 3;

      // Avatar Circular / Rounded Container
      ctx.save();
      ctx.shadowColor = 'rgba(255, 107, 74, 0.25)';
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 6;

      ctx.beginPath();
      ctx.roundRect(avatarX, avatarY + breath, avatarSize, avatarSize, 28);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();

      ctx.clip();
      if (avatarImg.complete && avatarImg.naturalWidth > 0) {
        ctx.drawImage(avatarImg, avatarX, avatarY + breath, avatarSize, avatarSize);
      } else {
        ctx.fillStyle = '#FFD1C5';
        ctx.fillRect(avatarX, avatarY + breath, avatarSize, avatarSize);
      }
      ctx.restore();

      // Avatar Outer Border
      ctx.strokeStyle = '#FF6B4A';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(avatarX, avatarY + breath, avatarSize, avatarSize, 28);
      ctx.stroke();

      // Audio-Reactive Speaking Waveform Ring
      if (isPlaying) {
        ctx.strokeStyle = 'rgba(255, 107, 74, 0.6)';
        ctx.lineWidth = 2;
        const waveScale = 1 + Math.sin(t * 8) * 0.05;
        ctx.beginPath();
        ctx.roundRect(
          avatarX - (avatarSize * (waveScale - 1)) / 2,
          avatarY + breath - (avatarSize * (waveScale - 1)) / 2,
          avatarSize * waveScale,
          avatarSize * waveScale,
          28 * waveScale
        );
        ctx.stroke();
      }

      // Presenter Name Tag
      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.roundRect(avatarX + 8, avatarY + avatarSize - 26 + breath, avatarSize - 16, 20, 8);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 9px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(selectedAvatar.name, avatarX + avatarSize / 2, avatarY + avatarSize - 13 + breath);

      // 4. Kinetic Subtitles Banner
      const subY = h - 54;
      ctx.fillStyle = 'rgba(30, 41, 59, 0.95)';
      ctx.beginPath();
      ctx.roundRect(screenMargin, subY, w - screenMargin * 2, 40, 14);
      ctx.fill();

      ctx.fillStyle = '#FDE047'; // Warm Yellow Highlight
      ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      const scriptSnippet = currentScene?.voiceScript || 'Transform any website into high-converting AI video';
      ctx.fillText(`"${scriptSnippet.substring(0, 68)}..."`, w / 2, subY + 24);

      // 5. C2PA Provenance Watermark
      ctx.fillStyle = 'rgba(30, 41, 59, 0.4)';
      ctx.font = '8px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('🔒 C2PA Verified • Omni Studio v2.0', screenMargin + 8, 20);

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [aspectRatio, selectedAvatar, scrapedData, brandKit, currentScene, isPlaying]);

  // Play / Pause Simulation
  const togglePlay = () => {
    if (!isPlaying) {
      setIsPlaying(true);
      speakCurrentScene();

      playIntervalRef.current = setInterval(() => {
        setPlaybackProgress((prev) => {
          if (prev >= 100) {
            // Next scene
            setActiveSceneIndex((activeSceneIndex + 1) % scenes.length);
            return 0;
          }
          return prev + 2;
        });
      }, 100);
    } else {
      setIsPlaying(false);
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      if (playIntervalRef.current) clearInterval(playIntervalRef.current);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Top Header & Export Action Bar */}
      <div className="warm-card p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-coral-100 flex items-center justify-center text-coral-600">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 font-heading">
              Interactive Storyboard & Video Studio
            </h1>
            <p className="text-xs text-slate-500">
              {scrapedData?.brandName || 'Website'} • {scenes.length} Scenes • {aspectRatio} Composition
            </p>
          </div>
        </div>

        {/* Format Switcher & Export Button */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Aspect Ratio Switcher */}
          <div className="flex items-center gap-1 bg-cream-200 p-1 rounded-xl border border-slate-200">
            {(['16:9', '9:16', '1:1'] as AspectRatio[]).map((r) => (
              <button
                key={r}
                onClick={() => setAspectRatio(r)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  aspectRatio === r
                    ? 'bg-white text-coral-600 shadow-sm font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {r === '16:9' && <Monitor className="w-3.5 h-3.5" />}
                {r === '9:16' && <Smartphone className="w-3.5 h-3.5" />}
                {r === '1:1' && <SquareIcon className="w-3.5 h-3.5" />}
                <span>{r}</span>
              </button>
            ))}
          </div>

          <button
            onClick={startExport}
            disabled={isExporting}
            className="btn-coral px-6 py-2.5 text-sm shadow-coral-glow flex-1 sm:flex-initial"
          >
            {isExporting ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Rendering {exportProgress}%</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Export Video</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* ─── SPLIT-SCREEN LAYOUT ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Panel: Editable Scene Cards (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-coral-500" />
              <span>Storyboard Scenes ({scenes.length})</span>
            </span>

            <button
              onClick={addScene}
              className="btn-warm-soft text-xs py-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Scene</span>
            </button>
          </div>

          {/* Scene Cards Stack */}
          <div className="space-y-3 max-h-[620px] overflow-y-auto pr-1">
            {scenes.map((scene, idx) => {
              const isActive = activeSceneIndex === idx;
              const isEditing = editingSceneIdx === idx;

              return (
                <div
                  key={idx}
                  onClick={() => setActiveSceneIndex(idx)}
                  className={`warm-card p-4 transition-all cursor-pointer space-y-3 ${
                    isActive
                      ? 'border-coral-500 ring-2 ring-coral-500/15 bg-white shadow-warm-md'
                      : 'hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-coral-100 text-coral-700 font-bold text-[10px] flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <h3 className="text-xs font-bold text-slate-900 truncate">
                        {scene.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-1">
                      <span className="text-[10px] font-mono text-slate-400">{scene.duration}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingSceneIdx(isEditing ? null : idx);
                        }}
                        className="p-1 text-slate-400 hover:text-slate-700 rounded"
                        title="Edit Scene"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      {scenes.length > 1 && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeScene(idx);
                          }}
                          className="p-1 text-slate-400 hover:text-red-600 rounded"
                          title="Delete Scene"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Scene Script */}
                  {isEditing ? (
                    <div className="space-y-2 pt-1" onClick={(e) => e.stopPropagation()}>
                      <textarea
                        value={scene.voiceScript}
                        onChange={(e) => updateScene(idx, { voiceScript: e.target.value })}
                        rows={3}
                        className="input-warm text-xs p-2.5"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <select
                          value={scene.avatarPose}
                          onChange={(e) => updateScene(idx, { avatarPose: e.target.value as AvatarPose })}
                          className="input-warm text-[11px] py-1 px-2"
                        >
                          <option value="welcoming">Pose: Welcoming</option>
                          <option value="presenting">Pose: Presenting</option>
                          <option value="explaining">Pose: Explaining</option>
                          <option value="analyzing">Pose: Analyzing</option>
                          <option value="concluding">Pose: Concluding</option>
                        </select>
                        <button
                          onClick={() => setEditingSceneIdx(null)}
                          className="btn-coral text-[11px] py-1"
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {scene.voiceScript}
                    </p>
                  )}

                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-100">
                    <span className="capitalize">Pose: {scene.avatarPose}</span>
                    <span>Track: {selectedVoice}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Panel: Video Player Preview (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <Play className="w-4 h-4 text-coral-500" />
              <span>Real-Time Video Preview</span>
            </span>
            <span className="badge-coral text-[10px]">C2PA SIGNED</span>
          </div>

          {/* Video Player Box */}
          <div className="warm-card p-4 rounded-3xl bg-slate-900 border-slate-800 shadow-warm-xl overflow-hidden flex flex-col items-center">
            {/* Aspect Ratio Canvas */}
            <div
              className={`relative rounded-2xl overflow-hidden bg-slate-950 flex items-center justify-center transition-all ${
                aspectRatio === '16:9'
                  ? 'w-full aspect-video'
                  : aspectRatio === '9:16'
                  ? 'w-[280px] h-[498px]'
                  : 'w-[360px] h-[360px]'
              }`}
            >
              <canvas
                ref={canvasRef}
                width={aspectRatio === '16:9' ? 800 : aspectRatio === '9:16' ? 450 : 600}
                height={aspectRatio === '16:9' ? 450 : aspectRatio === '9:16' ? 800 : 600}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Video Controls Bar */}
            <div className="w-full pt-4 space-y-2 text-slate-300">
              {/* Progress Slider */}
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-coral-500 to-amber-400 transition-all duration-100"
                  style={{ width: `${playbackProgress}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <div className="flex items-center gap-3">
                  <button
                    onClick={togglePlay}
                    className="p-2 rounded-xl bg-coral-500 hover:bg-coral-400 text-white transition-colors"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={() => {
                      setPlaybackProgress(0);
                      speakCurrentScene();
                    }}
                    className="p-1.5 text-slate-400 hover:text-white"
                    title="Rewind Scene"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>

                  <span className="text-[11px] font-mono text-slate-400">
                    Scene {activeSceneIndex + 1} of {scenes.length}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setMuted(!muted)}
                    className="p-1 text-slate-400 hover:text-white"
                  >
                    {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <span className="text-[10px] text-slate-400 font-mono">60 FPS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Step Navigation */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-200">
        <button
          onClick={() => setWizardStep(2)}
          className="btn-warm-secondary text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Presenter & Voice</span>
        </button>

        <button
          onClick={startExport}
          className="btn-coral px-8 py-3 text-sm shadow-coral-glow"
        >
          <Download className="w-4 h-4" />
          <span>Export Final MP4 Video</span>
        </button>
      </div>
    </div>
  );
}
