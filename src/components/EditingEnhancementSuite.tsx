import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Wand2,
  Sparkles,
  MonitorUp,
  AudioLines,
  Type,
  Layers,
  Sun,
  Contrast,
  Droplets,
  Sliders,
  CheckCircle2,
  Maximize2,
  RotateCcw,
  Zap,
} from 'lucide-react';
import type { EditingSettings, SubtitlePreset, LUTOverlay } from '../types';
import { useToast } from '../context/ToastContext';

const SUBTITLE_PRESETS: { id: SubtitlePreset; color: string; desc: string }[] = [
  { id: 'Kinetic Yellow Pop', color: 'text-amber-400 bg-amber-500/10 border-amber-500/30', desc: 'Bouncing bold yellow with glow' },
  { id: 'Neon Glow', color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30', desc: 'Glowing electric neon cyan' },
  { id: 'Cyberpunk', color: 'text-pink-400 bg-pink-500/10 border-pink-500/30', desc: 'Glitch magenta & purple' },
  { id: 'Minimal White', color: 'text-slate-200 bg-slate-500/10 border-slate-500/30', desc: 'Clean modern sans-serif' },
  { id: 'Bold Outline', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30', desc: 'Thick shadow outline pop' },
];

const LUT_OVERLAYS: { id: LUTOverlay; label: string; tint: string; r: number; g: number; b: number }[] = [
  { id: 'None', label: 'Original Passthrough', tint: 'from-transparent to-transparent', r: 1, g: 1, b: 1 },
  { id: 'Cinematic Teal', label: 'Teal & Orange', tint: 'from-teal-900/50 to-orange-900/50', r: 0.9, g: 1.1, b: 1.2 },
  { id: 'Warm Sunset', label: 'Golden Hour', tint: 'from-amber-900/50 to-rose-900/50', r: 1.2, g: 1.0, b: 0.8 },
  { id: 'Cool Blue', label: 'Sci-Fi Cyber Blue', tint: 'from-blue-900/50 to-cyan-900/50', r: 0.8, g: 1.0, b: 1.3 },
  { id: 'Vintage Film', label: '1970s Kodak Analog', tint: 'from-amber-950/40 to-stone-900/50', r: 1.1, g: 1.05, b: 0.9 },
];

const DEFAULT_SETTINGS: EditingSettings = {
  upscale4K: true,
  noiseRemoval: true,
  subtitlePreset: 'Kinetic Yellow Pop',
  lutOverlay: 'Cinematic Teal',
  brightness: 105,
  contrast: 110,
  saturation: 115,
};

export default function EditingEnhancementSuite() {
  const { addToast } = useToast();
  const [settings, setSettings] = useState<EditingSettings>(DEFAULT_SETTINGS);
  const [splitPosition, setSplitPosition] = useState(50); // 0 to 100%
  const [eqBass, setEqBass] = useState(4); // dB
  const [eqMid, setEqMid] = useState(1);
  const [eqTreble, setEqTreble] = useState(3);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDraggingRef = useRef(false);

  const update = <K extends keyof EditingSettings>(key: K, value: EditingSettings[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleApply = () => {
    addToast('success', 'Master enhancement pipeline applied to timeline & batch export queue');
  };

  const handleReset = () => {
    setSettings(DEFAULT_SETTINGS);
    addToast('info', 'Enhancement parameters reset to studio defaults');
  };

  // Live Canvas Before/After Rendering
  const renderEnhancementCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const splitX = (splitPosition / 100) * w;
    const t = Date.now() / 1000;

    // Clear
    ctx.clearRect(0, 0, w, h);

    // ─── 1. Left Side: "BEFORE" (Unprocessed Raw Footage) ───
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, splitX, h);
    ctx.clip();

    // Raw background
    const rawGrad = ctx.createLinearGradient(0, 0, w, h);
    rawGrad.addColorStop(0, '#1e293b');
    rawGrad.addColorStop(1, '#0f172a');
    ctx.fillStyle = rawGrad;
    ctx.fillRect(0, 0, w, h);

    // Raw motion circle
    const cx = w / 2;
    const cy = h / 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 70, 0, Math.PI * 2);
    ctx.fillStyle = '#334155';
    ctx.fill();

    // Raw label
    ctx.fillStyle = '#64748b';
    ctx.font = 'bold 12px system-ui';
    ctx.textAlign = 'left';
    ctx.fillText('ORIGINAL (RAW 1080p)', 20, 30);
    ctx.restore();

    // ─── 2. Right Side: "AFTER" (Enhanced AI 4K, Color Graded) ───
    ctx.save();
    ctx.beginPath();
    ctx.rect(splitX, 0, w - splitX, h);
    ctx.clip();

    // Enhanced background with active LUT & color adjustments
    const lut = LUT_OVERLAYS.find((l) => l.id === settings.lutOverlay) || LUT_OVERLAYS[0];
    const enhGrad = ctx.createLinearGradient(0, 0, w, h);
    enhGrad.addColorStop(0, '#090d16');
    enhGrad.addColorStop(0.5, '#1e1b4b');
    enhGrad.addColorStop(1, '#060a12');
    ctx.fillStyle = enhGrad;
    ctx.fillRect(0, 0, w, h);

    // AI Sharpening mesh particles
    for (let i = 0; i < 24; i++) {
      const px = ((Math.sin(t * 0.3 + i * 1.5) + 1) / 2) * w;
      const py = ((Math.cos(t * 0.25 + i * 2.2) + 1) / 2) * h;
      ctx.beginPath();
      ctx.arc(px, py, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(6, 182, 212, 0.4)';
      ctx.fill();
    }

    // Enhanced vibrant circle with glow
    ctx.save();
    ctx.shadowColor = '#06b6d4';
    ctx.shadowBlur = settings.upscale4K ? 25 : 10;
    ctx.beginPath();
    ctx.arc(cx, cy, 70, 0, Math.PI * 2);
    ctx.fillStyle = `rgb(${Math.floor(6 * lut.r)}, ${Math.floor(182 * lut.g)}, ${Math.floor(212 * lut.b)})`;
    ctx.fill();
    ctx.restore();

    // Waveform overlay
    ctx.beginPath();
    ctx.strokeStyle = '#a855f7';
    ctx.lineWidth = 2.5;
    for (let x = splitX; x < w; x += 4) {
      const y = h * 0.75 + Math.sin(t * 4 + x * 0.08) * 18;
      if (x === splitX) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Enhanced badge
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 12px system-ui';
    ctx.textAlign = 'right';
    ctx.fillText(`AI ENHANCED (4K HDR • ${settings.lutOverlay})`, w - 20, 30);
    ctx.restore();

    // ─── 3. Split Divider Line & Handle ───
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(splitX, 0);
    ctx.lineTo(splitX, h);
    ctx.stroke();

    // Handle circle
    ctx.fillStyle = '#06b6d4';
    ctx.beginPath();
    ctx.arc(splitX, h / 2, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 10px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('◀ ▶', splitX, h / 2 + 3.5);
  }, [splitPosition, settings]);

  useEffect(() => {
    let animId = requestAnimationFrame(renderEnhancementCanvas);
    const interval = setInterval(() => {
      animId = requestAnimationFrame(renderEnhancementCanvas);
    }, 50);
    return () => {
      cancelAnimationFrame(animId);
      clearInterval(interval);
    };
  }, [renderEnhancementCanvas]);

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDraggingRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pos = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSplitPosition(pos);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Wand2 className="w-6 h-6 text-amber-400" />
            Editing Enhancement Suite
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Real-time split comparison, 4K AI upscaler, bilateral noise reduction, and Hollywood LUT grading
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleReset} className="btn-secondary !py-2 text-xs">
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Defaults
          </button>
          <button onClick={handleApply} className="btn-primary !py-2 text-xs">
            <Sparkles className="w-4 h-4" />
            Apply Master Pipeline
          </button>
        </div>
      </div>

      {/* Interactive Before/After Split Comparison View */}
      <div className="glass-card p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
            <Maximize2 className="w-4 h-4 text-cyan-400" />
            Interactive Before / After Split Screen View
          </h3>
          <span className="text-xs text-slate-500">Drag center slider to inspect enhancement</span>
        </div>

        <div className="relative w-full bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden flex items-center justify-center cursor-ew-resize">
          <canvas
            ref={canvasRef}
            width={800}
            height={340}
            className="w-full h-auto max-h-[360px] object-contain rounded-xl"
            onMouseDown={() => { isDraggingRef.current = true; }}
            onMouseUp={() => { isDraggingRef.current = false; }}
            onMouseLeave={() => { isDraggingRef.current = false; }}
            onMouseMove={handleCanvasMouseMove}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* AI Enhancements & Color Grading */}
        <div className="space-y-4">
          <div className="glass-card p-5 space-y-4">
            <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              AI Neural Transformers
            </h3>

            {/* 4K Upscale */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/40 border border-slate-700/50">
              <div className="flex items-center gap-3">
                <MonitorUp className="w-5 h-5 text-cyan-400" />
                <div>
                  <p className="text-sm font-medium text-slate-200">4K Super Resolution</p>
                  <p className="text-[10px] text-slate-400">High-pass neural detail enhancer</p>
                </div>
              </div>
              <button
                onClick={() => update('upscale4K', !settings.upscale4K)}
                className={`w-12 h-6 rounded-full transition-colors relative ${
                  settings.upscale4K ? 'bg-cyan-500' : 'bg-slate-700'
                }`}
              >
                <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                  settings.upscale4K ? 'left-7' : 'left-1'
                }`} />
              </button>
            </div>

            {/* Noise Removal */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/40 border border-slate-700/50">
              <div className="flex items-center gap-3">
                <AudioLines className="w-5 h-5 text-emerald-400" />
                <div>
                  <p className="text-sm font-medium text-slate-200">Bilateral Noise Gate</p>
                  <p className="text-[10px] text-slate-400">Adaptive background hum filter</p>
                </div>
              </div>
              <button
                onClick={() => update('noiseRemoval', !settings.noiseRemoval)}
                className={`w-12 h-6 rounded-full transition-colors relative ${
                  settings.noiseRemoval ? 'bg-emerald-500' : 'bg-slate-700'
                }`}
              >
                <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                  settings.noiseRemoval ? 'left-7' : 'left-1'
                }`} />
              </button>
            </div>
          </div>

          {/* Color Adjustments */}
          <div className="glass-card p-5 space-y-4">
            <h3 className="text-sm font-semibold text-slate-300">Tone & Color Correction</h3>

            {[
              { key: 'brightness' as const, label: 'Brightness', icon: Sun, color: 'text-amber-400' },
              { key: 'contrast' as const, label: 'Contrast', icon: Contrast, color: 'text-cyan-400' },
              { key: 'saturation' as const, label: 'Vibrance & Saturation', icon: Droplets, color: 'text-purple-400' },
            ].map(({ key, label, icon: Icon, color }) => (
              <div key={key} className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400 flex items-center gap-2">
                    <Icon className={`w-3.5 h-3.5 ${color}`} />
                    {label}
                  </span>
                  <span className="text-xs text-slate-300 font-mono">{settings[key]}%</span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={150}
                  value={settings[key]}
                  onChange={(e) => update(key, Number(e.target.value))}
                  className="slider-track"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Subtitle Presets */}
        <div className="glass-card p-5 space-y-4">
          <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
            <Type className="w-4 h-4 text-amber-400" />
            Subtitle Presets & Styling
          </h3>

          <div className="space-y-2">
            {SUBTITLE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => update('subtitlePreset', preset.id)}
                className={`w-full p-3 rounded-xl border text-left transition-all ${
                  settings.subtitlePreset === preset.id
                    ? preset.color
                    : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700'
                }`}
              >
                <p className="text-sm font-semibold">{preset.id}</p>
                <p className="text-[10px] opacity-80 mt-0.5">{preset.desc}</p>
              </button>
            ))}
          </div>

          {/* Subtitle Preview Card */}
          <div className="relative h-28 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center overflow-hidden">
            <span className="text-[10px] text-slate-600 absolute top-2 left-3">Live Typography Render</span>
            <span className={`text-xl font-extrabold ${
              settings.subtitlePreset === 'Kinetic Yellow Pop' ? 'text-amber-400 drop-shadow-[0_0_12px_rgba(245,158,11,0.8)]' :
              settings.subtitlePreset === 'Neon Glow' ? 'text-cyan-400 drop-shadow-[0_0_14px_rgba(6,182,212,0.9)]' :
              settings.subtitlePreset === 'Cyberpunk' ? 'text-pink-400 italic drop-shadow-[0_0_12px_rgba(236,72,153,0.8)]' :
              settings.subtitlePreset === 'Bold Outline' ? 'text-emerald-400 drop-shadow-[0_2px_4px_rgba(0,0,0,1)]' :
              'text-slate-100'
            }`}>
              VIRAL CONTENT READY
            </span>
          </div>
        </div>

        {/* LUT Overlays & Audio Equalizer */}
        <div className="space-y-4">
          <div className="glass-card p-5 space-y-4">
            <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
              <Layers className="w-4 h-4 text-amber-400" />
              Hollywood LUT Color Overlays
            </h3>

            <div className="space-y-2">
              {LUT_OVERLAYS.map((lut) => (
                <button
                  key={lut.id}
                  onClick={() => update('lutOverlay', lut.id)}
                  className={`w-full p-2.5 rounded-xl border flex items-center justify-between text-left transition-all ${
                    settings.lutOverlay === lut.id
                      ? 'border-amber-500/60 bg-amber-500/10 text-amber-400'
                      : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <span className="text-xs font-medium">{lut.label}</span>
                  {settings.lutOverlay === lut.id && <CheckCircle2 className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          </div>

          {/* Audio 3-Band Studio EQ */}
          <div className="glass-card p-5 space-y-3">
            <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-purple-400" />
              Master 3-Band Equalizer
            </h3>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <span className="text-[10px] text-slate-400 block mb-1">Bass ({eqBass}dB)</span>
                <input
                  type="range"
                  min={-6}
                  max={12}
                  value={eqBass}
                  onChange={(e) => setEqBass(Number(e.target.value))}
                  className="slider-track"
                />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block mb-1">Mid ({eqMid}dB)</span>
                <input
                  type="range"
                  min={-6}
                  max={12}
                  value={eqMid}
                  onChange={(e) => setEqMid(Number(e.target.value))}
                  className="slider-track"
                />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block mb-1">Treble ({eqTreble}dB)</span>
                <input
                  type="range"
                  min={-6}
                  max={12}
                  value={eqTreble}
                  onChange={(e) => setEqTreble(Number(e.target.value))}
                  className="slider-track"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

