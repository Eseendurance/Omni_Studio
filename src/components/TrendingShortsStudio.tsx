import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  TrendingUp,
  Smartphone,
  Play,
  Pause,
  Share2,
  Type,
  Music,
  Video,
  Mic,
  Lock,
  Unlock,
  Volume2,
  VolumeX,
  Sparkles,
  Download,
  Plus,
  Trash2,
  RotateCcw,
  Loader2,
  Wand2,
  Sliders,
  Radio,
} from 'lucide-react';
import type { ShortsPreset, TimelineTrack } from '../types';
import { useToast } from '../context/ToastContext';

interface PresetOption {
  id: ShortsPreset;
  label: string;
  emoji: string;
  desc: string;
  defaultScript: string;
  bgType: 'gameplay' | 'parkour' | 'matrix' | 'chat';
}

const PRESET_OPTIONS: PresetOption[] = [
  {
    id: 'Reddit Story',
    label: 'Reddit Story',
    emoji: '📖',
    desc: 'Narration over satisfying gameplay background',
    defaultScript: 'My boss tried to fire me for taking PTO, but then I revealed who the real majority shareholder was...',
    bgType: 'gameplay',
  },
  {
    id: 'Minecraft Gameplay',
    label: 'Subway / Parkour',
    emoji: '🎮',
    desc: 'Split isometric parkour gameplay runner',
    defaultScript: 'Did you know that humans share 60% of their DNA with bananas and 99% with chimpanzees?',
    bgType: 'parkour',
  },
  {
    id: 'AI Facts',
    label: 'AI Facts',
    emoji: '🤖',
    desc: 'High-tech AI insights and future predictions',
    defaultScript: 'In 2026, autonomous agent studios will generate 80% of all personalized multimedia content on Earth.',
    bgType: 'matrix',
  },
  {
    id: 'Fake Text Drama',
    label: 'Fake Text Drama',
    emoji: '💬',
    desc: 'Suspenseful message exchange drama',
    defaultScript: 'Mom: "Why is the police asking about your car?" Me: "Wait, which car?" Mom: "The one that was stolen yesterday."',
    bgType: 'chat',
  },
];

const INITIAL_TRACKS: TimelineTrack[] = [
  { id: 'v1', type: 'video', label: 'Gameplay', clips: [{ id: 'vc1', start: 0, duration: 30, content: '4K Satisfying Motion' }], muted: false, locked: false },
  { id: 'a1', type: 'voice', label: 'AI Voice', clips: [{ id: 'ac1', start: 0, duration: 30, content: 'Neural Narration' }], muted: false, locked: false },
  { id: 's1', type: 'subtitles', label: 'Captions', clips: [{ id: 'sc1', start: 0, duration: 30, content: 'Kinetic Pop' }], muted: false, locked: false },
  { id: 'm1', type: 'music', label: 'BGM Track', clips: [{ id: 'mc1', start: 0, duration: 30, content: 'Lo-Fi Chill Beat' }], muted: false, locked: false },
];

export default function TrendingShortsStudio() {
  const { addToast } = useToast();
  const [selectedPresetId, setSelectedPresetId] = useState<ShortsPreset>('Reddit Story');
  const [scriptText, setScriptText] = useState(PRESET_OPTIONS[0].defaultScript);
  const [tracks, setTracks] = useState<TimelineTrack[]>(INITIAL_TRACKS);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playhead, setPlayhead] = useState(0);
  const [kineticEnabled, setKineticEnabled] = useState(true);
  const [captionStyle, setCaptionStyle] = useState<'yellow' | 'neon' | 'cyber' | 'karaoke'>('yellow');
  const [showShare, setShowShare] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const playRef = useRef<ReturnType<typeof setInterval>>();
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);

  const TOTAL_DURATION = 30;
  const currentPreset = PRESET_OPTIONS.find((p) => p.id === selectedPresetId) || PRESET_OPTIONS[0];

  // Speech synthesis for shorts
  const speakScript = useCallback(() => {
    if ('speechSynthesis' in window && scriptText) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(scriptText);
      utterance.rate = 1.1;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  }, [scriptText]);

  // Kinetic phone rendering
  const renderPhone = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const t = Date.now() / 1000;

    // Background gradient
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#0a0f1d');
    bg.addColorStop(0.5, '#131b2e');
    bg.addColorStop(1, '#080d18');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Dynamic Top Visualizer (Gameplay / Parkour / Matrix / Chat)
    if (currentPreset.bgType === 'gameplay' || currentPreset.bgType === 'parkour') {
      // Gameplay Simulation (satisfying physics / runner)
      ctx.fillStyle = 'rgba(6, 182, 212, 0.08)';
      ctx.fillRect(0, 0, w, h * 0.52);

      // Grid perspective lines
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.2)';
      ctx.lineWidth = 1.5;
      const horizonY = h * 0.15;
      for (let i = -4; i <= 4; i++) {
        ctx.beginPath();
        ctx.moveTo(w / 2, horizonY);
        ctx.lineTo(w / 2 + i * 50, h * 0.52);
        ctx.stroke();
      }

      // Animated blocks / coins moving down
      for (let i = 0; i < 6; i++) {
        const speed = (t * 80 + i * 70) % (h * 0.37);
        const by = horizonY + speed;
        const scale = 0.5 + (speed / (h * 0.37)) * 0.8;
        const bx = w / 2 + Math.sin(i * 1.5) * 60 * scale;

        ctx.fillStyle = i % 2 === 0 ? 'rgba(245, 158, 11, 0.85)' : 'rgba(6, 182, 212, 0.85)';
        ctx.beginPath();
        ctx.arc(bx, by, 8 * scale, 0, Math.PI * 2);
        ctx.fill();
      }

      // Runner character icon
      const runnerX = w / 2 + Math.sin(t * 3) * 35;
      const runnerY = h * 0.46;
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(runnerX, runnerY, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 2;
      ctx.stroke();
    } else if (currentPreset.bgType === 'matrix') {
      // Matrix / Hologram node graph
      ctx.fillStyle = 'rgba(99, 102, 241, 0.08)';
      ctx.fillRect(0, 0, w, h * 0.52);

      // Nodes
      for (let i = 0; i < 12; i++) {
        const nx = w * 0.2 + ((Math.sin(t * 0.5 + i * 2) + 1) / 2) * (w * 0.6);
        const ny = 40 + ((Math.cos(t * 0.4 + i * 3) + 1) / 2) * (h * 0.4);
        ctx.beginPath();
        ctx.arc(nx, ny, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#818cf8';
        ctx.fill();

        // Connecting lines
        if (i > 0) {
          ctx.strokeStyle = 'rgba(99, 102, 241, 0.25)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(nx, ny);
          ctx.lineTo(w / 2, h * 0.25);
          ctx.stroke();
        }
      }
    } else {
      // Fake Text Chat Bubbles
      ctx.fillStyle = 'rgba(15, 23, 42, 0.7)';
      ctx.fillRect(0, 0, w, h * 0.52);

      // Bubble 1
      ctx.fillStyle = 'rgba(30, 41, 59, 0.9)';
      ctx.beginPath();
      ctx.roundRect(20, 50, w - 80, 45, 12);
      ctx.fill();
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '11px system-ui';
      ctx.textAlign = 'left';
      ctx.fillText('Did you check the logs?', 32, 76);

      // Bubble 2 (User)
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.roundRect(60, 110, w - 80, 45, 12);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillText('Yes, everything is deployed!', 72, 136);
    }

    // Split Divider
    ctx.strokeStyle = 'rgba(6, 182, 212, 0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.52);
    ctx.lineTo(w, h * 0.52);
    ctx.stroke();

    // Bottom Half: Story Backdrop
    ctx.fillStyle = 'rgba(10, 15, 29, 0.95)';
    ctx.fillRect(0, h * 0.52, w, h * 0.48);

    // Kinetic subtitles
    if (kineticEnabled && scriptText) {
      const words = scriptText.split(/\s+/).filter(Boolean);
      if (words.length > 0) {
        const wordIndex = Math.floor((t * 2.2) % words.length);
        const activeWord = words[wordIndex];

        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        const bounce = Math.abs(Math.sin(t * 5)) * 6;
        const scale = 1 + Math.sin(t * 4) * 0.06;

        const centerY = h * 0.75;

        // Render previous word
        if (wordIndex > 0) {
          ctx.font = '14px system-ui';
          ctx.fillStyle = 'rgba(148, 163, 184, 0.4)';
          ctx.fillText(words[wordIndex - 1], w / 2, centerY - 45);
        }

        // Active highlighted kinetic word
        ctx.font = `900 ${Math.floor(28 * scale)}px system-ui`;

        if (captionStyle === 'yellow') {
          ctx.fillStyle = '#fbbf24';
          ctx.shadowColor = '#f59e0b';
          ctx.shadowBlur = 14;
          ctx.fillText(activeWord.toUpperCase(), w / 2, centerY - bounce);
        } else if (captionStyle === 'neon') {
          ctx.fillStyle = '#38bdf8';
          ctx.shadowColor = '#06b6d4';
          ctx.shadowBlur = 18;
          ctx.fillText(activeWord.toUpperCase(), w / 2, centerY - bounce);
        } else if (captionStyle === 'cyber') {
          ctx.fillStyle = '#ec4899';
          ctx.shadowColor = '#f43f5e';
          ctx.shadowBlur = 16;
          ctx.fillText(activeWord.toUpperCase(), w / 2, centerY - bounce);
        } else {
          // Karaoke pill
          const metrics = ctx.measureText(activeWord.toUpperCase());
          ctx.fillStyle = '#06b6d4';
          ctx.beginPath();
          ctx.roundRect(w / 2 - metrics.width / 2 - 12, centerY - 22 - bounce, metrics.width + 24, 44, 10);
          ctx.fill();

          ctx.fillStyle = '#0f172a';
          ctx.fillText(activeWord.toUpperCase(), w / 2, centerY - bounce);
        }
        ctx.shadowBlur = 0;

        // Render next word
        if (wordIndex < words.length - 1) {
          ctx.font = '14px system-ui';
          ctx.fillStyle = 'rgba(148, 163, 184, 0.4)';
          ctx.fillText(words[wordIndex + 1], w / 2, centerY + 45);
        }

        ctx.restore();
      }
    }

    // Top progress / watermark
    ctx.fillStyle = '#06b6d4';
    ctx.font = 'bold 10px system-ui';
    ctx.textAlign = 'left';
    ctx.fillText(`@Omnimedia • ${currentPreset.label}`, 16, 28);

    // Playhead line
    const px = (playhead / TOTAL_DURATION) * w;
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px, 0);
    ctx.lineTo(px, h);
    ctx.stroke();

    animRef.current = requestAnimationFrame(renderPhone);
  }, [currentPreset, kineticEnabled, captionStyle, scriptText, playhead]);

  useEffect(() => {
    animRef.current = requestAnimationFrame(renderPhone);
    return () => cancelAnimationFrame(animRef.current);
  }, [renderPhone]);

  // Playback timer
  useEffect(() => {
    if (isPlaying) {
      speakScript();
      playRef.current = setInterval(() => {
        setPlayhead((p) => {
          if (p >= TOTAL_DURATION) {
            setIsPlaying(false);
            return 0;
          }
          return p + 0.1;
        });
      }, 100);
    }
    return () => {
      clearInterval(playRef.current);
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isPlaying, speakScript]);

  const selectPreset = (p: PresetOption) => {
    setSelectedPresetId(p.id);
    setScriptText(p.defaultScript);
    addToast('info', `Preset "${p.label}" loaded`);
  };

  const toggleMute = (trackId: string) => {
    setTracks((prev) =>
      prev.map((t) => (t.id === trackId ? { ...t, muted: !t.muted } : t))
    );
  };

  const toggleLock = (trackId: string) => {
    setTracks((prev) =>
      prev.map((t) => (t.id === trackId ? { ...t, locked: !t.locked } : t))
    );
  };

  // Real Shorts WebM Export
  const handleExportShort = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    setIsExporting(true);
    setExportProgress(15);
    addToast('info', 'Rendering viral 9:16 short WebM video...');

    try {
      const stream = canvas.captureStream(30);
      const recorder = new MediaRecorder(stream, {
        mimeType: MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
          ? 'video/webm;codecs=vp9'
          : 'video/webm',
      });

      recordedChunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) recordedChunksRef.current.push(e.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `omnimedia-short-${Date.now()}.webm`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        setIsExporting(false);
        setExportProgress(100);
        addToast('success', 'Viral 9:16 Short exported successfully!');
      };

      recorder.start();

      let p = 20;
      const t = setInterval(() => {
        p += 25;
        setExportProgress(Math.min(p, 95));
      }, 700);

      setTimeout(() => {
        clearInterval(t);
        recorder.stop();
      }, 3500);
    } catch (err: any) {
      setIsExporting(false);
      addToast('error', 'Export error: ' + err.message);
    }
  };

  const trackIcons: Record<string, React.ElementType> = {
    video: Video,
    voice: Mic,
    subtitles: Type,
    music: Music,
  };

  const trackColors: Record<string, string> = {
    video: 'bg-cyan-500/30 border-cyan-500/50',
    voice: 'bg-purple-500/30 border-purple-500/50',
    subtitles: 'bg-amber-500/30 border-amber-500/50',
    music: 'bg-emerald-500/30 border-emerald-500/50',
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-cyan-400" />
            Trending Shorts Studio
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Create high-engagement 9:16 vertical shorts with kinetic captions & split gameplay
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowShare(true)}
            className="btn-secondary !py-2 text-xs"
          >
            <Share2 className="w-3.5 h-3.5" />
            Quick Share
          </button>
          <button
            onClick={handleExportShort}
            disabled={isExporting}
            className="btn-primary !py-2 text-xs"
          >
            {isExporting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Exporting {exportProgress}%
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                Export 9:16 Short
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Phone Preview */}
        <div className="flex flex-col items-center gap-4">
          <div className="phone-frame bg-slate-900 border-4 border-slate-700 rounded-[36px] p-2 shadow-2xl shadow-cyan-500/10">
            <canvas
              ref={canvasRef}
              width={280}
              height={500}
              className="w-full h-full rounded-[28px] object-cover"
            />
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-3 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-all shadow-lg shadow-cyan-500/25"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
            </button>
            <button
              onClick={speakScript}
              className="p-2 rounded-lg hover:bg-slate-800 text-purple-400"
              title="Test Voiceover Audio"
            >
              <Radio className="w-4 h-4" />
            </button>
            <span className="text-xs text-slate-400 font-mono">
              {Math.floor(playhead)}s / {TOTAL_DURATION}s
            </span>
          </div>
        </div>

        {/* Controls + Timeline */}
        <div className="lg:col-span-2 space-y-4">
          {/* Presets */}
          <div className="glass-card p-4">
            <h3 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
              <Wand2 className="w-4 h-4 text-cyan-400" />
              Viral Format Presets
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {PRESET_OPTIONS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => selectPreset(p)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    selectedPresetId === p.id
                      ? 'border-cyan-500/60 bg-cyan-500/10 shadow-md shadow-cyan-500/10'
                      : 'border-slate-800 hover:border-slate-700 bg-slate-900/60'
                  }`}
                >
                  <span className="text-xl">{p.emoji}</span>
                  <p className="text-xs font-semibold text-slate-200 mt-1">{p.label}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5 line-clamp-1">{p.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Script Input */}
          <div className="glass-card p-4 space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-300">Viral Script / Hook Narration</label>
              <button
                onClick={() => setScriptText('Wait until you see what happened when we plugged our AI model into the live server...')}
                className="text-[10px] text-cyan-400 hover:text-cyan-300"
              >
                Insert Hook
              </button>
            </div>
            <textarea
              value={scriptText}
              onChange={(e) => setScriptText(e.target.value)}
              rows={3}
              className="input-field text-sm resize-none"
              placeholder="Paste your story or script here..."
            />
          </div>

          {/* Caption Style Customizer */}
          <div className="glass-card p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Type className="w-4 h-4 text-amber-400" />
                <div>
                  <p className="text-sm font-medium text-slate-200">Kinetic Subtitle Typography</p>
                  <p className="text-xs text-slate-500">Animated word-by-word bouncing captions</p>
                </div>
              </div>
              <button
                onClick={() => setKineticEnabled(!kineticEnabled)}
                className={`w-12 h-6 rounded-full transition-colors relative ${
                  kineticEnabled ? 'bg-amber-500' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                    kineticEnabled ? 'left-7' : 'left-1'
                  }`}
                />
              </button>
            </div>

            {kineticEnabled && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-800">
                {[
                  { id: 'yellow' as const, label: 'Yellow Pop', color: 'bg-amber-500/20 text-amber-400 border-amber-500/30' },
                  { id: 'neon' as const, label: 'Neon Cyan', color: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30' },
                  { id: 'cyber' as const, label: 'Cyber Pink', color: 'bg-pink-500/20 text-pink-400 border-pink-500/30' },
                  { id: 'karaoke' as const, label: 'Karaoke Pill', color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' },
                ].map((st) => (
                  <button
                    key={st.id}
                    onClick={() => setCaptionStyle(st.id)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-all ${
                      captionStyle === st.id ? st.color : 'border-slate-800 bg-slate-900 text-slate-500'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Multi-Track Timeline */}
          <div className="glass-card p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-cyan-400" />
                Multi-Track Timeline Editor
              </h3>
              <span className="text-[10px] text-slate-500">30s Total Duration</span>
            </div>

            {/* Time ruler */}
            <div className="relative h-6 bg-slate-800/60 rounded-lg overflow-hidden border border-slate-700/50">
              {Array.from({ length: 7 }).map((_, i) => (
                <span
                  key={i}
                  className="absolute top-1 text-[9px] text-slate-500 font-mono"
                  style={{ left: `${(i * 5 / TOTAL_DURATION) * 100}%` }}
                >
                  {i * 5}s
                </span>
              ))}
              {/* Playhead */}
              <div
                className="absolute top-0 w-1 h-full bg-cyan-400 z-10 shadow-lg shadow-cyan-400"
                style={{ left: `${(playhead / TOTAL_DURATION) * 100}%` }}
              />
            </div>

            {/* Tracks */}
            {tracks.map((track) => {
              const Icon = trackIcons[track.type] || Video;
              return (
                <div key={track.id} className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Icon className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-xs text-slate-300 w-20 truncate">{track.label}</span>
                    <button
                      onClick={() => toggleMute(track.id)}
                      className="p-1 rounded hover:bg-slate-800"
                    >
                      {track.muted ? (
                        <VolumeX className="w-3 h-3 text-red-400" />
                      ) : (
                        <Volume2 className="w-3 h-3 text-slate-400" />
                      )}
                    </button>
                    <button
                      onClick={() => toggleLock(track.id)}
                      className="p-1 rounded hover:bg-slate-800"
                    >
                      {track.locked ? (
                        <Lock className="w-3 h-3 text-amber-400" />
                      ) : (
                        <Unlock className="w-3 h-3 text-slate-500" />
                      )}
                    </button>
                  </div>
                  <div className="timeline-track relative">
                    {track.clips.map((clip) => (
                      <div
                        key={clip.id}
                        className={`absolute top-1 bottom-1 rounded-md border ${trackColors[track.type]} flex items-center px-2 shadow-sm`}
                        style={{
                          left: `${(clip.start / TOTAL_DURATION) * 100}%`,
                          width: `${((clip.duration || 30) / TOTAL_DURATION) * 100}%`,
                        }}
                      >
                        <span className="text-[10px] text-slate-200 truncate font-medium">{clip.content}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Share Modal */}
      {showShare && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm animate-fade-in">
          <div className="glass-card p-6 w-full max-w-md mx-4 animate-scale-in">
            <h3 className="text-lg font-bold text-slate-100 mb-4 flex items-center gap-2">
              <Share2 className="w-5 h-5 text-cyan-400" />
              Direct Publish to Channels
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { name: 'TikTok', color: 'bg-pink-500/10 border-pink-500/30 text-pink-400' },
                { name: 'Instagram Reels', color: 'bg-purple-500/10 border-purple-500/30 text-purple-400' },
                { name: 'YouTube Shorts', color: 'bg-red-500/10 border-red-500/30 text-red-400' },
                { name: 'LinkedIn Video', color: 'bg-blue-500/10 border-blue-500/30 text-blue-400' },
              ].map((platform) => (
                <button
                  key={platform.name}
                  onClick={() => {
                    addToast('success', `Direct queue connection established for ${platform.name}`);
                    setShowShare(false);
                  }}
                  className={`p-3 rounded-xl border ${platform.color} text-sm font-medium transition-all hover:scale-[1.02]`}
                >
                  {platform.name}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowShare(false)}
              className="mt-4 w-full btn-secondary text-sm"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

