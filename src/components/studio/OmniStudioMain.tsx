import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import WarmNavigationHeader from './WarmNavigationHeader';
import UrlScraperStep from './UrlScraperStep';
import PresenterVoiceStep from './PresenterVoiceStep';
import StoryboardPreviewStep from './StoryboardPreviewStep';
import TemplateGalleryView from './TemplateGalleryView';
import DashboardHistoryView from './DashboardHistoryView';
import BrandKitExtractionView from './BrandKitExtractionView';
import CuratedGalleryView from './CuratedGalleryView';
import ExportSuccessModal from './ExportSuccessModal';
import PaystackCheckoutModal from '../PaystackCheckoutModal';
import { useStudioStore } from '../../store/studioStore';
import { ShieldCheck, Heart, Sparkles, Globe, Video } from 'lucide-react';

export default function OmniStudioMain() {
  const { currentTab, wizardStep } = useStudioStore();
  const [credits, setCredits] = useState(150);
  const [showPaystack, setShowPaystack] = useState(false);

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-slate-900 flex flex-col justify-between selection:bg-coral-100 selection:text-coral-800">
      <div>
        {/* Warm Header Navigation */}
        <WarmNavigationHeader
          credits={credits}
          onOpenPaystack={() => setShowPaystack(true)}
        />

        {/* Main Content Area */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <AnimatePresence mode="wait">
            {currentTab === 'studio' && (
              <motion.div
                key={`studio-step-${wizardStep}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                {wizardStep === 1 && <UrlScraperStep />}
                {wizardStep === 2 && <PresenterVoiceStep />}
                {wizardStep === 3 && <StoryboardPreviewStep />}
              </motion.div>
            )}

            {currentTab === 'templates' && (
              <motion.div
                key="tab-templates"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <TemplateGalleryView />
              </motion.div>
            )}

            {currentTab === 'brand-kit' && (
              <motion.div
                key="tab-brand-kit"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <BrandKitExtractionView />
              </motion.div>
            )}

            {currentTab === 'history' && (
              <motion.div
                key="tab-history"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <DashboardHistoryView />
              </motion.div>
            )}

            {currentTab === 'gallery' && (
              <motion.div
                key="tab-gallery"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <CuratedGalleryView />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Warm Human Footer */}
      <footer className="mt-16 border-t border-slate-200/80 bg-white/60 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-coral-100 flex items-center justify-center text-coral-600 font-bold text-[10px]">
              O
            </div>
            <span className="font-semibold text-slate-700">Omni Studio</span>
            <span>— Warm, Human-Centered URL-to-Video AI Engine</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="flex items-center gap-1 text-emerald-700">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>C2PA Cryptographically Verified</span>
            </span>
            <span>•</span>
            <span>Next-Gen Cloud Canvas</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <ExportSuccessModal />

      <PaystackCheckoutModal
        isOpen={showPaystack}
        onClose={() => setShowPaystack(false)}
        onCreditsAdded={(amt) => setCredits((c) => c + amt)}
      />
    </div>
  );
}
