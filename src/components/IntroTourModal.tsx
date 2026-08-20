import React, { useState } from 'react';
import {
  X,
  ChevronRight,
  ChevronLeft,
  Video,
  Mic2,
  Palette,
  BarChart3,
  Sparkles,
} from 'lucide-react';

interface IntroTourModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const STEPS = [
  {
    title: 'Welcome to Omnimedia AI Studio Hub',
    description: 'Your enterprise-grade AI media creation platform powered by Brief Group. Create professional videos, voiceovers, and short-form content in minutes.',
    icon: Sparkles,
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
  },
  {
    title: 'Website-to-Video Studio',
    description: 'Enter any URL or GitHub repository and let Gemini AI generate a complete video script with scenes, avatar poses, and visualizer layouts.',
    icon: Video,
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
  },
  {
    title: 'Voice & Audio Engine',
    description: 'Access 15+ neural TTS voices with emotion controls. Record directly from your microphone with real-time Web Audio API frequency visualization.',
    icon: Mic2,
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
  },
  {
    title: 'Brand Kit & Editing Suite',
    description: 'Define your brand colors, typography, and watermarks. Apply AI upscaling, noise removal, and professional LUT overlays to your content.',
    icon: Palette,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
  },
  {
    title: 'Analytics & Distribution',
    description: 'Track performance across TikTok, Reels, Shorts, and LinkedIn. Monitor views, engagement, and credit usage with real-time dashboards.',
    icon: BarChart3,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
  },
];

export default function IntroTourModal({ isOpen, onClose }: IntroTourModalProps) {
  const [step, setStep] = useState(0);

  if (!isOpen) return null;

  const current = STEPS[step];
  const Icon = current.icon;
  const isLast = step === STEPS.length - 1;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="glass-card w-full max-w-lg mx-4 animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="badge-cyan">Step {step + 1}/{STEPS.length}</span>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-800">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 text-center space-y-6">
          <div className={`w-20 h-20 rounded-2xl ${current.bg} flex items-center justify-center mx-auto`}>
            <Icon className={`w-10 h-10 ${current.color}`} />
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-100 mb-2">{current.title}</h3>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md mx-auto">
              {current.description}
            </p>
          </div>

          {/* Step Indicators */}
          <div className="flex items-center justify-center gap-2">
            {STEPS.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === step ? 'w-8 bg-cyan-500' : i < step ? 'w-4 bg-cyan-500/40' : 'w-4 bg-slate-700'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-5 border-t border-slate-800">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="flex items-center gap-1 text-sm text-slate-400 hover:text-slate-200 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>

          {isLast ? (
            <button onClick={onClose} className="btn-primary">
              Get Started
            </button>
          ) : (
            <button
              onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
              className="btn-primary"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
