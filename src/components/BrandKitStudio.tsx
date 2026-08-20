import React, { useState, useRef, useEffect } from 'react';
import {
  Palette,
  Droplets,
  Type,
  Eye,
  Save,
  RotateCcw,
  Sparkles,
  Upload,
  Download,
  Image as ImageIcon,
  Check,
} from 'lucide-react';
import type { BrandKit, WatermarkPosition } from '../types';
import { useToast } from '../context/ToastContext';

const WATERMARK_POSITIONS: { id: WatermarkPosition; label: string; row: string; col: string }[] = [
  { id: 'top-left', label: '↖ Top Left', row: 'top', col: 'left' },
  { id: 'top-right', label: '↗ Top Right', row: 'top', col: 'right' },
  { id: 'center', label: '● Center', row: 'center', col: 'center' },
  { id: 'bottom-left', label: '↙ Bottom Left', row: 'bottom', col: 'left' },
  { id: 'bottom-right', label: '↘ Bottom Right', row: 'bottom', col: 'right' },
];

const PRESET_PALETTES = [
  { name: 'Cyberpunk Neon', primary: '#06b6d4', secondary: '#ec4899', accent: '#f59e0b', heading: 'Poppins', body: 'Inter' },
  { name: 'Midnight Pro', primary: '#38bdf8', secondary: '#818cf8', accent: '#34d399', heading: 'Inter', body: 'Roboto' },
  { name: 'Emerald Luxury', primary: '#10b981', secondary: '#059669', accent: '#fbbf24', heading: 'Montserrat', body: 'Lato' },
  { name: 'Sunset Horizon', primary: '#f97316', secondary: '#e11d48', accent: '#fbbf24', heading: 'Oswald', body: 'Open Sans' },
  { name: 'Monochrome Noir', primary: '#94a3b8', secondary: '#64748b', accent: '#38bdf8', heading: 'Playfair Display', body: 'Inter' },
];

const FONT_OPTIONS = [
  'Inter', 'Poppins', 'Montserrat', 'Roboto', 'Open Sans',
  'Playfair Display', 'Oswald', 'Raleway', 'Lato', 'Nunito',
];

const DEFAULT_KIT: BrandKit = {
  id: 'kit-1',
  name: 'Default Brand Kit',
  primaryColor: '#06b6d4',
  secondaryColor: '#6366f1',
  accentColor: '#f59e0b',
  fontHeading: 'Inter',
  fontBody: 'Open Sans',
  watermarkPosition: 'bottom-right',
  watermarkOpacity: 0.7,
  logoUrl: '',
};

export default function BrandKitStudio() {
  const { addToast } = useToast();
  const [kit, setKit] = useState<BrandKit>(() => {
    const saved = localStorage.getItem('omnimedia_brand_kit');
    return saved ? JSON.parse(saved) : DEFAULT_KIT;
  });
  const [watermarkText, setWatermarkText] = useState('© Omnimedia AI Studio');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const update = <K extends keyof BrandKit>(key: K, value: BrandKit[K]) => {
    setKit((prev) => ({ ...prev, [key]: value }));
  };

  const applyPreset = (preset: typeof PRESET_PALETTES[0]) => {
    setKit((prev) => ({
      ...prev,
      primaryColor: preset.primary,
      secondaryColor: preset.secondary,
      accentColor: preset.accent,
      fontHeading: preset.heading,
      fontBody: preset.body,
    }));
    addToast('info', `Applied "${preset.name}" brand palette`);
  };

  const handleSave = () => {
    localStorage.setItem('omnimedia_brand_kit', JSON.stringify(kit));
    addToast('success', 'Brand Kit saved to workspace settings');
  };

  const handleReset = () => {
    setKit(DEFAULT_KIT);
    localStorage.removeItem('omnimedia_brand_kit');
    addToast('info', 'Brand Kit reset to defaults');
  };

  // Render live brand mock banner on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#0a0f1d');
    grad.addColorStop(0.5, '#131b2e');
    grad.addColorStop(1, '#060a12');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Diagonal brand color slice
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(w * 0.4, 0);
    ctx.lineTo(w, 0);
    ctx.lineTo(w, h);
    ctx.lineTo(w * 0.65, h);
    ctx.closePath();

    const brandGrad = ctx.createLinearGradient(w * 0.4, 0, w, h);
    brandGrad.addColorStop(0, kit.primaryColor + '33');
    brandGrad.addColorStop(0.5, kit.secondaryColor + '33');
    brandGrad.addColorStop(1, kit.accentColor + '22');
    ctx.fillStyle = brandGrad;
    ctx.fill();
    ctx.restore();

    // Brand headline
    ctx.fillStyle = '#ffffff';
    ctx.font = `bold 24px ${kit.fontHeading || 'system-ui'}`;
    ctx.textAlign = 'left';
    ctx.fillText('Elevate Your Brand Content', 32, 60);

    // Accent line
    ctx.fillStyle = kit.primaryColor;
    ctx.fillRect(32, 75, 60, 4);

    // Body font text
    ctx.fillStyle = '#94a3b8';
    ctx.font = `13px ${kit.fontBody || 'system-ui'}`;
    ctx.fillText('Autonomous AI video creation synchronized with your verified identity.', 32, 105);
    ctx.fillText('Seamless multi-platform exports for TikTok, Reels, Shorts, and LinkedIn.', 32, 128);

    // Palette swatches at bottom left
    const swatches = [kit.primaryColor, kit.secondaryColor, kit.accentColor];
    swatches.forEach((c, idx) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(42 + idx * 30, h - 35, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff44';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });

    // Watermark display
    ctx.save();
    ctx.globalAlpha = kit.watermarkOpacity;
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 12px system-ui';

    let wx = w - 32;
    let wy = h - 32;
    ctx.textAlign = 'right';

    if (kit.watermarkPosition === 'top-left') {
      wx = 32; wy = 32; ctx.textAlign = 'left';
    } else if (kit.watermarkPosition === 'top-right') {
      wx = w - 32; wy = 32; ctx.textAlign = 'right';
    } else if (kit.watermarkPosition === 'center') {
      wx = w / 2; wy = h / 2; ctx.textAlign = 'center';
    } else if (kit.watermarkPosition === 'bottom-left') {
      wx = 32; wy = h - 32; ctx.textAlign = 'left';
    }

    ctx.fillText(watermarkText, wx, wy);
    ctx.restore();
  }, [kit, watermarkText]);

  const handleExportPaletteJson = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(kit, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `brand-kit-${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    addToast('success', 'Brand Kit JSON exported');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Palette className="w-6 h-6 text-emerald-400" />
            Brand Kit Studio
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Define corporate colors, typography pairing, logos, and cryptographic watermark identity
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleReset} className="btn-secondary !py-2 text-xs">
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button onClick={handleExportPaletteJson} className="btn-secondary !py-2 text-xs">
            <Download className="w-3.5 h-3.5" />
            Export JSON
          </button>
          <button onClick={handleSave} className="btn-emerald !py-2 text-xs">
            <Save className="w-3.5 h-3.5" />
            Save Brand Kit
          </button>
        </div>
      </div>

      {/* Preset Palettes Quick Bar */}
      <div className="glass-card p-4 space-y-2">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          Curated Brand Themes
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {PRESET_PALETTES.map((preset) => (
            <button
              key={preset.name}
              onClick={() => applyPreset(preset)}
              className="p-2.5 rounded-xl border border-slate-800 bg-slate-900/60 hover:border-slate-700 text-left transition-all hover:scale-[1.02]"
            >
              <div className="flex gap-1 mb-2">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: preset.primary }} />
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: preset.secondary }} />
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: preset.accent }} />
              </div>
              <p className="text-xs font-semibold text-slate-200">{preset.name}</p>
              <p className="text-[10px] text-slate-500">{preset.heading}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Color Palette */}
        <div className="glass-card p-5 space-y-4">
          <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
            <Droplets className="w-4 h-4 text-emerald-400" />
            Color System
          </h3>

          <div className="space-y-3">
            {[
              { key: 'primaryColor' as const, label: 'Primary Brand' },
              { key: 'secondaryColor' as const, label: 'Secondary Tone' },
              { key: 'accentColor' as const, label: 'Highlight Accent' },
            ].map(({ key, label }) => (
              <div key={key} className="flex items-center gap-3 p-2 rounded-xl bg-slate-800/40 border border-slate-700/50">
                <label className="text-xs text-slate-300 w-28 font-medium">{label}</label>
                <div className="relative">
                  <input
                    type="color"
                    value={kit[key]}
                    onChange={(e) => update(key, e.target.value)}
                    className="w-9 h-9 rounded-lg cursor-pointer border-2 border-slate-700 bg-transparent"
                  />
                </div>
                <input
                  type="text"
                  value={kit[key]}
                  onChange={(e) => update(key, e.target.value)}
                  className="input-field !py-1 text-xs w-28 font-mono"
                />
                <div
                  className="w-12 h-8 rounded-lg border border-slate-700 ml-auto shadow-inner"
                  style={{ backgroundColor: kit[key] }}
                />
              </div>
            ))}
          </div>

          {/* Combined Gradient Banner Preview */}
          <div className="p-4 rounded-xl border border-slate-700 bg-slate-900/60 space-y-2">
            <p className="text-xs text-slate-500">Live Linear Gradient Blend</p>
            <div
              className="h-10 rounded-xl shadow-lg transition-all"
              style={{
                background: `linear-gradient(90deg, ${kit.primaryColor} 0%, ${kit.secondaryColor} 50%, ${kit.accentColor} 100%)`,
              }}
            />
          </div>
        </div>

        {/* Typography */}
        <div className="glass-card p-5 space-y-4">
          <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
            <Type className="w-4 h-4 text-emerald-400" />
            Typography Pairings
          </h3>

          <div className="space-y-3">
            <div>
              <label className="text-xs text-slate-400 mb-1 block font-medium">Headlines & Scene Titles</label>
              <select
                value={kit.fontHeading}
                onChange={(e) => update('fontHeading', e.target.value)}
                className="input-field text-sm"
              >
                {FONT_OPTIONS.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block font-medium">Body Text & Subtitles</label>
              <select
                value={kit.fontBody}
                onChange={(e) => update('fontBody', e.target.value)}
                className="input-field text-sm"
              >
                {FONT_OPTIONS.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Typography Preview */}
          <div className="p-4 rounded-xl border border-slate-700 bg-slate-900/60 space-y-2">
            <p className="text-[10px] text-slate-500 uppercase tracking-wider">Font Rendering</p>
            <h4 style={{ fontFamily: kit.fontHeading }} className="text-lg font-bold text-slate-100">
              Transforming Ideas Into Motion
            </h4>
            <p style={{ fontFamily: kit.fontBody }} className="text-xs text-slate-400 leading-relaxed">
              Every video, short, and voiceover rendered will automatically inherit these typography specifications.
            </p>
          </div>
        </div>

        {/* Live Canvas Mockup */}
        <div className="glass-card p-5 space-y-3 lg:col-span-2">
          <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
            <Eye className="w-4 h-4 text-emerald-400" />
            Live Brand Identity Canvas
          </h3>
          <div className="w-full bg-slate-950 rounded-2xl border border-slate-800 p-2 overflow-hidden flex items-center justify-center">
            <canvas
              ref={canvasRef}
              width={750}
              height={220}
              className="w-full h-auto max-h-[240px] rounded-xl object-contain shadow-2xl"
            />
          </div>
        </div>

        {/* Watermark & Attribution */}
        <div className="glass-card p-5 space-y-4 lg:col-span-2">
          <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-emerald-400" />
            Watermark & Attribution Overlay
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Watermark Text / Brand Tag</label>
                <input
                  type="text"
                  value={watermarkText}
                  onChange={(e) => setWatermarkText(e.target.value)}
                  className="input-field text-sm"
                  placeholder="© Your Brand Name"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Opacity</span>
                  <span>{Math.round(kit.watermarkOpacity * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={kit.watermarkOpacity}
                  onChange={(e) => update('watermarkOpacity', Number(e.target.value))}
                  className="slider-track"
                />
              </div>
            </div>

            {/* Position Matrix Selector */}
            <div>
              <label className="text-xs text-slate-400 mb-2 block">Overlay Anchor Position</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {WATERMARK_POSITIONS.map((pos) => (
                  <button
                    key={pos.id}
                    onClick={() => update('watermarkPosition', pos.id)}
                    className={`p-2 rounded-lg border text-xs font-medium transition-all ${
                      kit.watermarkPosition === pos.id
                        ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow-sm'
                        : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {pos.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

