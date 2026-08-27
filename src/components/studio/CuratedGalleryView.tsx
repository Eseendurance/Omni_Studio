import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Image as ImageIcon,
  Search,
  Download,
  Plus,
  ExternalLink,
  Sparkles,
  Maximize2,
  Check,
  X,
  Filter,
} from 'lucide-react';
import { useStudioStore } from '../../store/studioStore';
import { useToast } from '../../context/ToastContext';
import type { VisualAssetItem } from '../../types';

export default function CuratedGalleryView() {
  const { setCurrentTab, setWizardStep } = useStudioStore();
  const { addToast } = useToast();

  const [assets, setAssets] = useState<VisualAssetItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedLightbox, setSelectedLightbox] = useState<VisualAssetItem | null>(null);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());

  // Load curated visual assets from backend API /api/images/curated
  useEffect(() => {
    fetch('/api/images/curated')
      .then((res) => res.json())
      .then((data) => {
        if (data.assets) setAssets(data.assets);
      })
      .catch(() => {
        // Fallback curated assets
        setAssets([
          {
            id: 'av-elena-render',
            title: 'Elena — Modern Studio Presenter',
            category: 'avatars',
            source: 'unsplash',
            sourceLabel: 'Unsplash Portrait',
            imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&auto=format&fit=crop&q=85',
            thumbUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
            author: 'Aiony Haust',
            aspectRatio: '1:1',
            tags: ['Avatar', 'Presenter', 'Studio'],
            description: 'Photorealistic AI presenter portrait with clean studio lighting.',
          },
          {
            id: 'saas-dashboard-analytics',
            title: 'Enterprise FinTech Analytics Console',
            category: 'saas-ui',
            source: 'pinterest',
            sourceLabel: 'Pinterest Tech Boards',
            imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=85',
            thumbUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&auto=format&fit=crop&q=80',
            author: 'Luke Chesser',
            aspectRatio: '16:9',
            tags: ['SaaS', 'Dashboard', 'Analytics', 'Fintech'],
            description: 'High-converting SaaS UI screenshot for product explainer videos.',
          },
          {
            id: 'shorts-mobile-1',
            title: 'Smart Phone 9:16 Frame Mockup',
            category: 'vertical-shorts',
            source: 'unsplash',
            sourceLabel: 'Unsplash Mobile',
            imageUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&auto=format&fit=crop&q=85',
            thumbUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&auto=format&fit=crop&q=80',
            author: 'Gilles Lambert',
            aspectRatio: '9:16',
            tags: ['Vertical', 'Shorts', 'TikTok', 'Reels'],
            description: '9:16 smartphone bezel layout for TikTok and Reels videos.',
          },
        ]);
      });
  }, []);

  const filteredAssets = assets.filter((item) => {
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesQuery =
      searchQuery === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesQuery;
  });

  const handleUseInStudio = (asset: VisualAssetItem) => {
    setSavedIds((prev) => new Set([...prev, asset.id]));
    addToast('success', `Added "${asset.title}" to Media Bin and Studio!`);
    setCurrentTab('studio');
    setWizardStep(3);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header Banner */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-coral-50 border border-coral-200/80 text-coral-700 text-xs font-semibold">
          <ImageIcon className="w-3.5 h-3.5 text-coral-500" />
          <span>Curated Visuals & Creative Asset Hub</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-heading">
          Visual Inspiration Gallery
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Explore curated studio graphics, presenters, SaaS interfaces, and backgrounds from Unsplash, Pinterest aesthetics, and Google Web graphics.
        </p>
      </div>

      {/* Search & Category Filter Bar */}
      <div className="warm-card p-4 sm:p-6 space-y-4 shadow-warm-sm">
        <div className="flex flex-col sm:flex-row items-center gap-4 justify-between">
          {/* Search Input */}
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by topic, avatar, or style..."
              className="input-warm pl-10 text-xs py-2.5"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
            {[
              { id: 'all', label: 'All Visuals' },
              { id: 'avatars', label: 'Presenters & Avatars' },
              { id: 'saas-ui', label: 'SaaS Interfaces' },
              { id: 'backgrounds', label: 'Backdrops' },
              { id: 'vertical-shorts', label: '9:16 Shorts' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-coral-500 text-white shadow-sm font-bold'
                    : 'bg-cream-200 text-slate-700 hover:bg-cream-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAssets.map((asset) => (
          <motion.div
            key={asset.id}
            whileHover={{ y: -3 }}
            className="warm-card overflow-hidden group flex flex-col justify-between shadow-warm-sm hover:shadow-warm-lg transition-all"
          >
            {/* Image Box */}
            <div className="relative aspect-video w-full bg-slate-100 overflow-hidden">
              <img
                src={asset.thumbUrl || asset.imageUrl}
                alt={asset.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Top Source Badge */}
              <div className="absolute top-3 left-3">
                <span className="badge-slate bg-black/60 text-white text-[10px] border-none capitalize">
                  {asset.sourceLabel || asset.source}
                </span>
              </div>

              {/* Lightbox Quick Button */}
              <button
                onClick={() => setSelectedLightbox(asset)}
                className="absolute top-3 right-3 p-1.5 rounded-xl bg-white/90 text-slate-800 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:bg-white"
                title="View Full Resolution"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Content Details */}
            <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-bold text-slate-900 line-clamp-1 group-hover:text-coral-600 transition-colors">
                  {asset.title}
                </h3>
                <p className="text-[11px] text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                  {asset.description}
                </p>
              </div>

              {/* Action */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] text-slate-400">By {asset.author}</span>
                <button
                  onClick={() => handleUseInStudio(asset)}
                  className="btn-coral text-xs py-1 px-3 shadow-sm"
                >
                  <Plus className="w-3 h-3" />
                  <span>Use in Studio</span>
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedLightbox && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="warm-card max-w-3xl w-full p-4 sm:p-6 bg-white space-y-4 shadow-warm-xl"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">{selectedLightbox.title}</h3>
              <button
                onClick={() => setSelectedLightbox(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden bg-slate-950 max-h-[60vh] flex items-center justify-center">
              <img
                src={selectedLightbox.imageUrl}
                alt={selectedLightbox.title}
                className="w-full h-full object-contain max-h-[60vh]"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-slate-500">
                Source: {selectedLightbox.sourceLabel} • By {selectedLightbox.author}
              </span>
              <button
                onClick={() => {
                  handleUseInStudio(selectedLightbox);
                  setSelectedLightbox(null);
                }}
                className="btn-coral text-xs py-2 px-5 shadow-coral-glow"
              >
                <span>Add to Studio Video</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
