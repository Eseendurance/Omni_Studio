import React from 'react';
import {
  Video,
  Sparkles,
  LayoutGrid,
  History,
  Palette,
  Image as ImageIcon,
  CreditCard,
  Plus,
  Zap,
} from 'lucide-react';
import { useStudioStore } from '../../store/studioStore';

interface WarmNavigationHeaderProps {
  credits: number;
  onOpenPaystack: () => void;
}

export default function WarmNavigationHeader({
  credits,
  onOpenPaystack,
}: WarmNavigationHeaderProps) {
  const {
    wizardStep,
    setWizardStep,
    currentTab,
    setCurrentTab,
  } = useStudioStore();

  return (
    <header className="sticky top-0 z-40 bg-[#FDFBF7]/90 backdrop-blur-md border-b border-slate-200/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand Logo & Title */}
          <div className="flex items-center gap-3">
            <div
              onClick={() => {
                setCurrentTab('studio');
                setWizardStep(1);
              }}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-coral-500 to-amber-400 p-0.5 shadow-coral-glow flex items-center justify-center group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-[#FDFBF7] rounded-[14px] flex items-center justify-center">
                  <Video className="w-5 h-5 text-coral-600" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-lg font-extrabold text-slate-900 tracking-tight font-heading">
                    Omni Studio
                  </span>
                  <span className="badge-coral text-[9px] px-1.5 py-0">v2.0</span>
                </div>
                <p className="text-[10px] font-semibold text-slate-500 hidden sm:block">
                  URL-to-Video AI Engine
                </p>
              </div>
            </div>
          </div>

          {/* Center: Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-cream-200/80 p-1.5 rounded-2xl border border-slate-200/80">
            {[
              { id: 'studio', label: 'URL to Video', icon: Video },
              { id: 'templates', label: 'Templates', icon: LayoutGrid },
              { id: 'brand-kit', label: 'Brand Kit', icon: Palette },
              { id: 'history', label: 'Projects & History', icon: History },
              { id: 'gallery', label: 'Curated Hub', icon: ImageIcon },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = currentTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setCurrentTab(tab.id as any)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                    isActive
                      ? 'bg-white text-coral-600 shadow-warm-sm border border-slate-200/70'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-coral-500' : 'text-slate-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Credits & New Video CTA */}
          <div className="flex items-center gap-3">
            {/* Paystack Credits Badge */}
            <button
              onClick={onOpenPaystack}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-warm-sm text-xs font-semibold text-slate-700 hover:border-coral-300 transition-colors"
              title="Add Credits via Paystack"
            >
              <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
              <span>{credits}</span>
              <span className="text-[10px] text-slate-400 font-normal">Credits</span>
            </button>

            {/* Quick Create CTA */}
            <button
              onClick={() => {
                setCurrentTab('studio');
                setWizardStep(1);
              }}
              className="btn-coral text-xs py-2 px-4 shadow-coral-glow"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">New Video</span>
            </button>
          </div>
        </div>

        {/* Wizard Step Progress Bar (Only visible when on Studio tab) */}
        {currentTab === 'studio' && (
          <div className="py-3 border-t border-slate-200/60 flex items-center justify-center gap-2 sm:gap-6 text-xs">
            {[
              { num: 1, label: '1. Website Input & Scrape' },
              { num: 2, label: '2. Presenter & Voice' },
              { num: 3, label: '3. Storyboard & Preview' },
            ].map((st) => {
              const isCurrent = wizardStep === st.num;
              const isDone = wizardStep > st.num;
              return (
                <button
                  key={st.num}
                  onClick={() => setWizardStep(st.num as any)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-xl font-semibold transition-all ${
                    isCurrent
                      ? 'bg-coral-50 text-coral-700 border border-coral-300 shadow-sm'
                      : isDone
                      ? 'text-emerald-700 hover:bg-emerald-50'
                      : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      isCurrent
                        ? 'bg-coral-500 text-white'
                        : isDone
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {st.num}
                  </span>
                  <span className="hidden sm:inline">{st.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
}
