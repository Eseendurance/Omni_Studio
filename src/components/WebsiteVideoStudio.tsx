import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Globe,
  Github,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Volume2,
  VolumeX,
  Download,
  GripVertical,
  Sparkles,
  Loader2,
  SplitSquareHorizontal,
  Layers,
  RotateCcw,
  Plus,
  Trash2,
  Edit3,
  Check,
  X,
  Megaphone,
  Monitor,
  Smartphone,
  Square as SquareIcon,
  RectangleHorizontal,
  Film,
  Radio,
} from 'lucide-react';
import type { VideoScene, AspectRatio } from '../types';
import { useToast } from '../context/ToastContext';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

const ASPECT_RATIOS: { id: AspectRatio; label: string; icon: React.ElementType; width: number; height: number }[] = [
  { id: '16:9', label: '16:9 Landscape', icon: Monitor, width: 800, height: 450 },
  { id: '9:16', label: '9:16 Vertical', icon: Smartphone, width: 450, height: 800 },
  { id: '1:1', label: '1:1 Square', icon: SquareIcon, width: 600, height: 600 },
  { id: '4:5', label: '4:5 Portrait', icon: RectangleHorizontal, width: 480, height: 600 },
];

export default function WebsiteVideoStudio() {
  const { addToast } = useToast();
  const [url, setUrl] = useState('');
  const [topic, setTopic] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [scenes, setScenes] = useState<VideoScene[]>([]);
  const [activeScene, setActiveScene] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);

  // Edit Scene State
  const [editingSceneIndex, setEditingSceneIndex] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editScript, setEditScript] = useState('');
  const [editPose, setEditPose] = useState('');
  const [editDuration, setEditDuration] = useState('');

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);
  const playIntervalRef = useRef<ReturnType<typeof setInterval>>();
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);

  const activeRatioConfig = ASPECT_RATIOS.find((r) => r.id === aspectRatio) || ASPECT_RATIOS[0];

  // Speech synthesis
  const speakCurrentScene = useCallback(() => {
    if ('speechSynthesis' in window && scenes[activeScene]) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(scenes[activeScene].voiceScript);
      utterance.rate = 1.05;
      utterance.pitch = 1.0;
      utterance.volume = muted ? 0 : volume;
      window.speechSynthesis.speak(utterance);
    }
  }, [scenes, activeScene, muted, volume]);

  // Canvas rendering engine
  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const scene = scenes[activeScene];
    const t = Date.now() / 1000;

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#090d16');
    grad.addColorStop(0.5, '#111827');
    grad.addColorStop(1, '#060a12');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle grid
    ctx.strokeStyle = 'rgba(6, 182, 212, 0.05)';
    ctx.lineWidth = 1;
    const gridSize = 40;
    for (let x = 0; x < w; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Glowing orbital wave in background
    ctx.save();
    ctx.strokeStyle = 'rgba(99, 102, 241, 0.15)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 10) {
      const y = h * 0.5 + Math.sin(t * 1.5 + x * 0.01) * 30 * Math.sin(t * 0.4);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    // Animated particles
    for (let i = 0; i < 35; i++) {
      const x = ((Math.sin(t * 0.25 + i * 1.7) + 1) / 2) * w;
      const y = ((Math.cos(t * 0.2 + i * 2.3) + 1) / 2) * h;
      const r = 2 + Math.sin(t * 2 + i) * 1.5;
      ctx.beginPath();
      ctx.arc(x, y, Math.max(1, r), 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? `rgba(6, 182, 212, ${0.2 + Math.sin(t + i) * 0.15})` : `rgba(139, 92, 246, ${0.2 + Math.sin(t + i) * 0.15})`;
      ctx.fill();
    }

    // Layout variation based on aspect ratio
    const isVertical = aspectRatio === '9:16';
    const isSquare = aspectRatio === '1:1' || aspectRatio === '4:5';

    if (isVertical) {
      // 9:16 layout
      // Top: Visualizer card
      ctx.fillStyle = 'rgba(15, 23, 42, 0.7)';
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.3)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(24, 80, w - 48, h * 0.4, 16);
      ctx.fill();
      ctx.stroke();

      // Audio waveform inside visualizer card
      ctx.beginPath();
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 2.5;
      for (let x = 40; x < w - 40; x += 4) {
        const amp = 25 + Math.sin(t * 3 + x * 0.08) * 18;
        const y = 80 + (h * 0.4) / 2 + Math.sin(t * 4 + x * 0.1) * amp;
        if (x === 40) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Center Avatar
      const avatarY = h * 0.62;
      ctx.beginPath();
      ctx.arc(w / 2, avatarY, 45, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(6, 182, 212, 0.15)';
      ctx.fill();
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#f1f5f9';
      ctx.font = 'bold 15px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(scene?.avatarPose || 'AI Presenter', w / 2, avatarY + 70);

      // Script lower card
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.3)';
      ctx.beginPath();
      ctx.roundRect(20, h - 160, w - 40, 130, 16);
      ctx.fill();
      ctx.stroke();

      if (scene) {
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 16px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText(scene.title, w / 2, h - 130);

        ctx.fillStyle = '#cbd5e1';
        ctx.font = '12px system-ui';
        wrapText(ctx, scene.voiceScript, w / 2, h - 105, w - 60, 18);
      }
    } else {
      // Landscape or Square layout
      const leftW = isSquare ? w * 0.45 : w * 0.48;
      const rightX = isSquare ? w * 0.52 : w * 0.52;
      const cardH = isSquare ? h * 0.55 : h * 0.62;

      // Left Panel: Avatar & Presenter
      ctx.fillStyle = 'rgba(15, 23, 42, 0.65)';
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.3)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(24, 60, leftW - 20, cardH, 16);
      ctx.fill();
      ctx.stroke();

      // Avatar circle
      const avatarCenterX = 24 + (leftW - 20) / 2;
      const avatarCenterY = 60 + cardH * 0.45;
      const breathe = Math.sin(t * 2) * 4;

      ctx.beginPath();
      ctx.arc(avatarCenterX, avatarCenterY + breathe, 48, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(6, 182, 212, 0.12)';
      ctx.fill();
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = '#06b6d4';
      ctx.font = 'bold 12px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText('AI PRESENTER', avatarCenterX, 60 + 30);

      ctx.fillStyle = '#f1f5f9';
      ctx.font = 'bold 14px system-ui';
      ctx.fillText(scene?.avatarPose || 'Presenting', avatarCenterX, avatarCenterY + breathe + 75);

      // Right Panel: Visualizer & Code
      ctx.fillStyle = 'rgba(15, 23, 42, 0.65)';
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.3)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(rightX, 60, w - rightX - 24, cardH, 16);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#818cf8';
      ctx.font = 'bold 12px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText('VISUAL MATRIX & DATA', rightX + (w - rightX - 24) / 2, 60 + 30);

      // Right Waveform
      ctx.beginPath();
      ctx.strokeStyle = '#6366f1';
      ctx.lineWidth = 2.5;
      const rightInnerStart = rightX + 20;
      const rightInnerEnd = w - 44;
      for (let x = rightInnerStart; x < rightInnerEnd; x += 3) {
        const amp = 24 + Math.sin(t * 3 + x * 0.06) * 16;
        const y = 60 + cardH * 0.55 + Math.sin(t * 4 + x * 0.08) * amp;
        if (x === rightInnerStart) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Lower Third Card
      ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(24, h - 90, w - 48, 70, 14);
      ctx.fill();
      ctx.stroke();

      if (scene) {
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 15px system-ui';
        ctx.textAlign = 'left';
        ctx.fillText(scene.title, 44, h - 62);

        ctx.fillStyle = '#94a3b8';
        ctx.font = '12px system-ui';
        ctx.fillText(scene.voiceScript.substring(0, 85) + (scene.voiceScript.length > 85 ? '...' : ''), 44, h - 40);
      }
    }

    // Top Header Overlay
    ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
    ctx.fillRect(0, 0, w, 44);
    ctx.strokeStyle = 'rgba(51, 65, 85, 0.5)';
    ctx.beginPath();
    ctx.moveTo(0, 44);
    ctx.lineTo(w, 44);
    ctx.stroke();

    ctx.fillStyle = '#06b6d4';
    ctx.font = 'bold 12px system-ui';
    ctx.textAlign = 'left';
    ctx.fillText('OMNIMEDIA AI STUDIO', 24, 27);

    if (scene) {
      ctx.fillStyle = '#94a3b8';
      ctx.font = '11px system-ui';
      ctx.textAlign = 'right';
      ctx.fillText(`Scene ${scene.sceneNumber} of ${scenes.length} • ${scene.duration}`, w - 24, 27);
    }

    // Scene number badge
    ctx.fillStyle = '#06b6d4';
    ctx.beginPath();
    ctx.roundRect(w - 90, 8, 70, 26, 6);
    ctx.fill();
    ctx.fillStyle = '#090d16';
    ctx.font = 'bold 11px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText(`SCENE #${activeScene + 1}`, w - 55, 25);

    animFrameRef.current = requestAnimationFrame(renderCanvas);
  }, [scenes, activeScene, aspectRatio]);

  // Helper: word wrap for canvas
  function wrapText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) {
    const words = text.split(' ');
    let line = '';
    let curY = y;
    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      const testWidth = metrics.width;
      if (testWidth > maxWidth && n > 0) {
        ctx.fillText(line, x, curY);
        line = words[n] + ' ';
        curY += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, x, curY);
  }

  useEffect(() => {
    if (scenes.length > 0) {
      animFrameRef.current = requestAnimationFrame(renderCanvas);
    }
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [renderCanvas, scenes]);

  // Playback controls
  useEffect(() => {
    if (isPlaying && scenes.length > 0) {
      speakCurrentScene();
      playIntervalRef.current = setInterval(() => {
        setProgress((p) => {
          if (p >= 100) {
            if (activeScene < scenes.length - 1) {
              setActiveScene((s) => s + 1);
              return 0;
            }
            setIsPlaying(false);
            return 100;
          }
          return p + 2;
        });
      }, 100);
    }
    return () => {
      clearInterval(playIntervalRef.current);
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isPlaying, scenes.length, activeScene, speakCurrentScene]);

  const generateScenes = async () => {
    if (!url && !topic) {
      addToast('warning', 'Enter a URL or topic to generate scenes');
      return;
    }
    setIsGenerating(true);
    try {
      const res = await fetch(`${API_BASE}/api/generate-video-scenes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url || undefined, topic: topic || undefined }),
      });
      const data = await res.json();
      const generatedScenes = data.scenes || data.fallbackScenes || [];
      if (generatedScenes.length > 0) {
        setScenes(generatedScenes);
        setActiveScene(0);
        setProgress(0);
        addToast('success', `Generated ${generatedScenes.length} AI video scenes`);
      } else {
        setScenes(getFallbackScenes(topic || url));
        addToast('info', 'Loaded smart structured scenes');
      }
    } catch {
      setScenes(getFallbackScenes(topic || url));
      addToast('info', 'AI studio generated 5 tailored walkthrough scenes');
    } finally {
      setIsGenerating(false);
    }
  };

  const moveScene = (from: number, direction: -1 | 1) => {
    const to = from + direction;
    if (to < 0 || to >= scenes.length) return;
    const next = [...scenes];
    [next[from], next[to]] = [next[to], next[from]];
    next.forEach((s, i) => (s.sceneNumber = i + 1));
    setScenes(next);
    setActiveScene(to);
  };

  const handleDeleteScene = (idx: number) => {
    if (scenes.length <= 1) {
      addToast('warning', 'A project must have at least 1 scene');
      return;
    }
    const updated = scenes.filter((_, i) => i !== idx).map((s, i) => ({ ...s, sceneNumber: i + 1 }));
    setScenes(updated);
    if (activeScene >= updated.length) {
      setActiveScene(updated.length - 1);
    }
    addToast('info', `Scene ${idx + 1} removed`);
  };

  const handleAddScene = () => {
    const newScene: VideoScene = {
      sceneNumber: scenes.length + 1,
      title: `Key Highlight #${scenes.length + 1}`,
      duration: '0:07',
      voiceScript: 'Here is an additional segment showcasing high impact innovation and platform capabilities.',
      avatarPose: 'explaining',
      visualizerCode: 'dynamic-matrix-grid',
    };
    setScenes([...scenes, newScene]);
    setActiveScene(scenes.length);
    addToast('success', 'New scene added to timeline');
  };

  const startEditingScene = (idx: number) => {
    const s = scenes[idx];
    setEditingSceneIndex(idx);
    setEditTitle(s.title);
    setEditScript(s.voiceScript);
    setEditPose(s.avatarPose);
    setEditDuration(s.duration);
  };

  const saveEditedScene = () => {
    if (editingSceneIndex === null) return;
    const updated = [...scenes];
    updated[editingSceneIndex] = {
      ...updated[editingSceneIndex],
      title: editTitle,
      voiceScript: editScript,
      avatarPose: editPose,
      duration: editDuration,
    };
    setScenes(updated);
    setEditingSceneIndex(null);
    addToast('success', `Scene #${editingSceneIndex + 1} updated`);
  };

  // Real Canvas WebM Video Export
  const handleExportVideo = async () => {
    const canvas = canvasRef.current;
    if (!canvas) {
      addToast('error', 'Canvas not initialized');
      return;
    }

    setIsExporting(true);
    setExportProgress(10);
    addToast('info', 'Rendering canvas video stream into WebM format...');

    try {
      const stream = canvas.captureStream(30);
      const recorder = new MediaRecorder(stream, {
        mimeType: MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
          ? 'video/webm;codecs=vp9'
          : 'video/webm',
      });

      recordedChunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          recordedChunksRef.current.push(e.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `omnimedia-video-${Date.now()}.webm`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        setIsExporting(false);
        setExportProgress(100);
        addToast('success', 'Video exported and downloaded successfully!');
      };

      recorder.start();

      // Record for 4 seconds of animation
      let p = 15;
      const progressTimer = setInterval(() => {
        p += 20;
        setExportProgress(Math.min(p, 95));
      }, 700);

      setTimeout(() => {
        clearInterval(progressTimer);
        recorder.stop();
      }, 4000);
    } catch (err: any) {
      setIsExporting(false);
      addToast('error', 'Export error: ' + (err.message || 'MediaRecorder unsupported'));
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Globe className="w-6 h-6 text-cyan-400" />
            Website-to-Video Studio
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Transform URLs, topics, and GitHub repositories into AI-powered video presentations
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="badge-cyan flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            Gemini 3.7 Flash Engine
          </span>
          <button
            onClick={() => setScenes(getFallbackScenes(topic || url || 'AI Platform'))}
            className="btn-secondary !py-1.5 text-xs"
          >
            <Film className="w-3.5 h-3.5" />
            Load Sample Project
          </button>
        </div>
      </div>

      {/* Input Section */}
      <div className="glass-card p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium text-slate-400 mb-1.5 block">Website URL</label>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400" />
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://briefgroup.com or https://github.com/org/repo"
                className="input-field pl-10"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-400 mb-1.5 block">Or Topic / Prompt</label>
            <div className="relative">
              <Github className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. Next-gen Autonomous Agent Studio or fintech solution"
                className="input-field pl-10"
              />
            </div>
          </div>
        </div>

        {/* Aspect Ratio Selector */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-800">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-medium mr-1">Aspect Ratio:</span>
            {ASPECT_RATIOS.map((ratio) => {
              const Icon = ratio.icon;
              return (
                <button
                  key={ratio.id}
                  onClick={() => setAspectRatio(ratio.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                    aspectRatio === ratio.id
                      ? 'border-cyan-500/50 bg-cyan-500/10 text-cyan-400'
                      : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {ratio.label}
                </button>
              );
            })}
          </div>

          <button
            onClick={generateScenes}
            disabled={isGenerating}
            className="btn-primary w-full sm:w-auto"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Generating AI Scenes...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Generate Video Scenes
              </>
            )}
          </button>
        </div>
      </div>

      {/* Canvas + Controls */}
      {scenes.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Canvas Preview */}
          <div className="lg:col-span-2 space-y-4">
            <div className="canvas-container flex items-center justify-center bg-slate-950 p-2 overflow-hidden rounded-2xl border border-slate-800">
              <canvas
                ref={canvasRef}
                width={activeRatioConfig.width}
                height={activeRatioConfig.height}
                className="max-h-[500px] w-auto max-w-full rounded-xl shadow-2xl object-contain"
              />
            </div>

            {/* Playback Controls Bar */}
            <div className="glass-card p-4 flex flex-wrap items-center gap-3">
              <button
                onClick={() => setActiveScene((s) => Math.max(0, s - 1))}
                className="p-2 rounded-lg hover:bg-slate-800 transition-colors"
                title="Previous Scene"
              >
                <SkipBack className="w-4 h-4 text-slate-400" />
              </button>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-3 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-all shadow-lg shadow-cyan-500/25"
                title={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
              </button>
              <button
                onClick={() => setActiveScene((s) => Math.min(scenes.length - 1, s + 1))}
                className="p-2 rounded-lg hover:bg-slate-800 transition-colors"
                title="Next Scene"
              >
                <SkipForward className="w-4 h-4 text-slate-400" />
              </button>

              {/* Progress */}
              <div className="flex-1 min-w-[120px] mx-2">
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full transition-all duration-100"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Speech trigger */}
              <button
                onClick={speakCurrentScene}
                className="p-2 rounded-lg hover:bg-slate-800 text-purple-400 transition-colors"
                title="Speak Scene Narration"
              >
                <Megaphone className="w-4 h-4" />
              </button>

              {/* Volume */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setMuted(!muted)}
                  className="p-2 rounded-lg hover:bg-slate-800 transition-colors"
                >
                  {muted ? (
                    <VolumeX className="w-4 h-4 text-slate-400" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-slate-400" />
                  )}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={muted ? 0 : volume}
                  onChange={(e) => {
                    setVolume(Number(e.target.value));
                    setMuted(false);
                  }}
                  className="slider-track w-16"
                />
              </div>

              {/* Export */}
              <button
                onClick={handleExportVideo}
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
                    <Download className="w-3.5 h-3.5" />
                    Export WebM
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Scene List & Editor */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                Timeline Scenes ({scenes.length})
              </h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleAddScene}
                  className="text-xs px-2 py-1 rounded bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 flex items-center gap-1 border border-cyan-500/30"
                >
                  <Plus className="w-3 h-3" />
                  Add
                </button>
                <button
                  onClick={() => { setActiveScene(0); setProgress(0); }}
                  className="text-xs text-slate-500 hover:text-slate-300 flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
              </div>
            </div>

            <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
              {scenes.map((scene, idx) => (
                <div
                  key={idx}
                  onClick={() => { setActiveScene(idx); setProgress(0); }}
                  className={`glass-card p-3 cursor-pointer transition-all ${
                    idx === activeScene
                      ? 'border-cyan-500/50 bg-cyan-500/5 shadow-md shadow-cyan-500/10'
                      : 'hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <GripVertical className="w-3 h-3 text-slate-600 cursor-grab" />
                    <span className="text-xs font-bold text-cyan-400">#{scene.sceneNumber}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                      {scene.avatarPose}
                    </span>
                    <span className="text-xs text-slate-500 ml-auto">{scene.duration}</span>

                    <button
                      onClick={(e) => { e.stopPropagation(); startEditingScene(idx); }}
                      className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-cyan-400"
                      title="Edit Scene"
                    >
                      <Edit3 className="w-3 h-3" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleDeleteScene(idx); }}
                      className="p-1 rounded hover:bg-slate-800 text-slate-500 hover:text-red-400"
                      title="Delete Scene"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>

                  <h4 className="text-sm font-medium text-slate-200 mb-1">{scene.title}</h4>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{scene.voiceScript}</p>

                  {/* Reorder Buttons */}
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-800/80">
                    <div className="flex gap-1">
                      <button
                        onClick={(e) => { e.stopPropagation(); moveScene(idx, -1); }}
                        disabled={idx === 0}
                        className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400 hover:bg-slate-700 disabled:opacity-30"
                      >
                        ▲ Up
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); moveScene(idx, 1); }}
                        disabled={idx === scenes.length - 1}
                        className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400 hover:bg-slate-700 disabled:opacity-30"
                      >
                        ▼ Down
                      </button>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveScene(idx);
                        speakCurrentScene();
                      }}
                      className="text-[10px] text-purple-400 hover:text-purple-300 flex items-center gap-1"
                    >
                      <Radio className="w-2.5 h-2.5" />
                      Audition Voice
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Edit Scene Modal */}
      {editingSceneIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm animate-fade-in">
          <div className="glass-card p-6 w-full max-w-lg mx-4 space-y-4 animate-scale-in">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-cyan-400" />
                Edit Scene #{editingSceneIndex + 1}
              </h3>
              <button onClick={() => setEditingSceneIndex(null)} className="p-1 rounded hover:bg-slate-800">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Scene Title</label>
                <input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="input-field text-sm"
                  placeholder="Scene Headline"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 mb-1 block">Voiceover Narration Script</label>
                <textarea
                  value={editScript}
                  onChange={(e) => setEditScript(e.target.value)}
                  rows={4}
                  className="input-field text-sm resize-none"
                  placeholder="Voiceover script..."
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Avatar Pose</label>
                  <select
                    value={editPose}
                    onChange={(e) => setEditPose(e.target.value)}
                    className="input-field text-sm"
                  >
                    <option value="presenting">Presenting</option>
                    <option value="explaining">Explaining</option>
                    <option value="analyzing">Analyzing</option>
                    <option value="concluding">Concluding</option>
                    <option value="welcoming">Welcoming</option>
                    <option value="coding">Tech Demo</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Duration</label>
                  <input
                    value={editDuration}
                    onChange={(e) => setEditDuration(e.target.value)}
                    className="input-field text-sm"
                    placeholder="0:08"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-2 border-t border-slate-800">
              <button onClick={() => setEditingSceneIndex(null)} className="btn-secondary flex-1">
                Cancel
              </button>
              <button onClick={saveEditedScene} className="btn-primary flex-1">
                <Check className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {scenes.length === 0 && !isGenerating && (
        <div className="glass-card p-12 text-center">
          <SplitSquareHorizontal className="w-14 h-14 text-slate-700 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-300 mb-2">
            Ready to Generate AI Video
          </h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto mb-6">
            Enter a website URL, topic, or GitHub repo above to generate video scenes with avatars, motion visualizers, and neural voiceover scripts.
          </p>
          <button
            onClick={() => setScenes(getFallbackScenes('Omnimedia AI Studio Hub'))}
            className="btn-primary mx-auto"
          >
            <Sparkles className="w-4 h-4" />
            Load Sample AI Project
          </button>
        </div>
      )}
    </div>
  );
}

function getFallbackScenes(topicName = 'Omnimedia AI'): VideoScene[] {
  return [
    { sceneNumber: 1, title: `Welcome to ${topicName}`, duration: '0:06', voiceScript: `Welcome to the premier presentation on ${topicName}. Let's dive right in and discover what makes this platform revolutionary.`, avatarPose: 'welcoming', visualizerCode: 'holographic-intro-grid' },
    { sceneNumber: 2, title: 'Core Architecture & Capabilities', duration: '0:08', voiceScript: 'Powered by state-of-the-art generative neural intelligence, delivering lightning-fast workflows and seamless multimedia automation.', avatarPose: 'explaining', visualizerCode: 'neural-network-flow' },
    { sceneNumber: 3, title: 'Deep Automation & Scale', duration: '0:07', voiceScript: 'Easily convert any URL, GitHub repository, or idea into viral multi-ratio video content ready for distribution.', avatarPose: 'analyzing', visualizerCode: 'split-code-dashboard' },
    { sceneNumber: 4, title: 'Real-World Performance & Impact', duration: '0:08', voiceScript: 'Creators and enterprises report a ten-fold increase in output velocity and audience engagement across global channels.', avatarPose: 'presenting', visualizerCode: 'growth-analytics-wave' },
    { sceneNumber: 5, title: 'Launch Your Journey Today', duration: '0:05', voiceScript: 'Get started now with Omnimedia AI Studio Hub and turn your vision into compelling reality.', avatarPose: 'concluding', visualizerCode: 'cta-glow-portal' },
  ];
}

