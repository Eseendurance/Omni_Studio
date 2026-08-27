import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Palette,
  Upload,
  Check,
  Sparkles,
  Save,
  Globe,
  Layers,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';
import { useStudioStore } from '../../store/studioStore';
import { useToast } from '../../context/ToastContext';

export default function BrandKitExtractionView() {
  const { brandKit, setBrandKit, scrapedData } = useStudioStore();
  const { addToast } = useToast();

  const [logoInput, setLogoInput] = useState(brandKit.logoUrl);
  const [primaryColor, setPrimaryColor] = useState(brandKit.primaryColor);
  const [secondaryColor, setSecondaryColor] = useState(brandKit.secondaryColor);
  const [accentColor, setAccentColor] = useState(brandKit.accentColor);
  const [fontName, setFontName] = useState(brandKit.fontName);

  const handleSave = () => {
    setBrandKit({
      logoUrl: logoInput,
      primaryColor,
      secondaryColor,
      accentColor,
      fontName,
    });
    addToast('success', 'Brand kit configuration saved successfully!');
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const url = event.target?.result as string;
        setLogoInput(url);
        setBrandKit({ logoUrl: url });
        addToast('success', 'Custom logo uploaded!');
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header Banner */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-coral-50 border border-coral-200/80 text-coral-700 text-xs font-semibold">
          <Palette className="w-3.5 h-3.5 text-coral-500" />
          <span>Brand Identity & Design Tokens</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-heading">
          Brand Kit Manager
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Configure your extracted logo, hex palettes, and typography. These assets are automatically stamped across video scenes and watermarks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left: Brand Kit Settings */}
        <div className="warm-card p-6 sm:p-8 space-y-6 bg-white">
          <h2 className="text-base font-bold text-slate-900 font-heading">
            Brand Assets & Colors
          </h2>

          {/* Logo Section */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
              Brand Logo
            </label>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-cream-100 border border-slate-200 p-2 flex items-center justify-center shadow-sm overflow-hidden">
                <img src={logoInput} alt="Logo" className="w-full h-full object-contain" />
              </div>
              <div className="space-y-2 flex-1">
                <input
                  type="text"
                  value={logoInput}
                  onChange={(e) => setLogoInput(e.target.value)}
                  placeholder="https://example.com/logo.svg"
                  className="input-warm text-xs"
                />
                <label className="btn-warm-secondary text-xs py-1.5 px-3 inline-flex items-center gap-1.5 cursor-pointer">
                  <Upload className="w-3.5 h-3.5 text-slate-500" />
                  <span>Upload Image File</span>
                  <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                </label>
              </div>
            </div>
          </div>

          {/* Color Palettes */}
          <div className="space-y-4 pt-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
              Color Hex Scheme
            </label>

            {/* Primary */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  className="w-8 h-8 rounded-lg cursor-pointer"
                />
                <div>
                  <span className="text-xs font-bold text-slate-900 block">Primary Brand Color</span>
                  <span className="text-[11px] font-mono text-slate-500">{primaryColor}</span>
                </div>
              </div>
              <input
                type="text"
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                className="input-warm text-xs font-mono w-24 py-1 text-center"
              />
            </div>

            {/* Secondary */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={secondaryColor}
                  onChange={(e) => setSecondaryColor(e.target.value)}
                  className="w-8 h-8 rounded-lg cursor-pointer"
                />
                <div>
                  <span className="text-xs font-bold text-slate-900 block">Secondary Accent</span>
                  <span className="text-[11px] font-mono text-slate-500">{secondaryColor}</span>
                </div>
              </div>
              <input
                type="text"
                value={secondaryColor}
                onChange={(e) => setSecondaryColor(e.target.value)}
                className="input-warm text-xs font-mono w-24 py-1 text-center"
              />
            </div>

            {/* Accent */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  className="w-8 h-8 rounded-lg cursor-pointer"
                />
                <div>
                  <span className="text-xs font-bold text-slate-900 block">Highlight / Success</span>
                  <span className="text-[11px] font-mono text-slate-500">{accentColor}</span>
                </div>
              </div>
              <input
                type="text"
                value={accentColor}
                onChange={(e) => setAccentColor(e.target.value)}
                className="input-warm text-xs font-mono w-24 py-1 text-center"
              />
            </div>
          </div>

          {/* Typography */}
          <div className="space-y-2 pt-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
              Typography Font
            </label>
            <select
              value={fontName}
              onChange={(e) => setFontName(e.target.value)}
              className="input-warm text-xs font-medium"
            >
              <option value="Plus Jakarta Sans">Plus Jakarta Sans (Modern Human-Centric)</option>
              <option value="Inter">Inter (Clean Tech & SaaS)</option>
              <option value="Outfit">Outfit (Bold Geometric)</option>
              <option value="JetBrains Mono">JetBrains Mono (Developer Tools)</option>
            </select>
          </div>

          <button
            onClick={handleSave}
            className="btn-coral w-full py-3 text-sm shadow-coral-glow"
          >
            <Save className="w-4 h-4" />
            <span>Save Brand Kit</span>
          </button>
        </div>

        {/* Right: Live Watermark & Card Preview */}
        <div className="warm-card p-6 sm:p-8 space-y-6 bg-slate-900 text-white rounded-3xl">
          <div>
            <span className="badge-coral text-[10px] bg-coral-500/20 text-coral-300 border-coral-500/40">
              LIVE PREVIEW
            </span>
            <h2 className="text-lg font-bold text-white font-heading mt-2">
              Video Frame Stamping Preview
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              How your brand kit is rendered on exported videos
            </p>
          </div>

          {/* Mock Video Screen Card */}
          <div className="relative aspect-video rounded-2xl bg-slate-950 border border-slate-800 p-4 flex flex-col justify-between overflow-hidden shadow-2xl">
            {/* Top Watermark */}
            <div className="flex items-center justify-between z-10">
              <div className="flex items-center gap-2 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-xl shadow-sm">
                <img src={logoInput} alt="Logo" className="w-4 h-4 object-contain" />
                <span className="text-[10px] font-bold text-slate-900">
                  {scrapedData?.brandName || 'BRAND'}
                </span>
              </div>
              <span className="text-[9px] font-mono text-slate-400 bg-black/60 px-2 py-0.5 rounded-full">
                🔒 C2PA Certified
              </span>
            </div>

            {/* Middle Graphic */}
            <div className="text-center space-y-2 z-10">
              <div
                className="w-12 h-1.5 mx-auto rounded-full"
                style={{ backgroundColor: primaryColor }}
              />
              <p
                className="text-base font-extrabold"
                style={{ fontFamily: fontName }}
              >
                High-Converting Explainer Video
              </p>
              <p className="text-[11px] text-slate-300">
                Automated scene orchestrations with authentic neural voice
              </p>
            </div>

            {/* Bottom Subtitle Pill */}
            <div
              className="p-2 rounded-xl text-center z-10 shadow-lg"
              style={{ backgroundColor: secondaryColor }}
            >
              <span
                className="text-xs font-bold"
                style={{ color: primaryColor }}
              >
                "Step into effortless multimedia production with Omni Studio."
              </span>
            </div>

            {/* Ambient Background Glow */}
            <div
              className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full opacity-30 blur-3xl pointer-events-none"
              style={{ backgroundColor: primaryColor }}
            />
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 text-xs text-slate-300 space-y-1">
            <div className="flex items-center gap-2 font-bold text-white">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Cryptographic Provenance Ready</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Every exported video includes Ed25519 digital signatures and C2PA metadata binding this brand kit to the final render.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
