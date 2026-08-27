import React, { useState, useEffect, useMemo } from 'react';
import {
  Video,
  Sparkles,
  Play,
  Pause,
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe,
  Layers,
  Mic2,
  Palette,
  LayoutGrid,
  TrendingUp,
  CheckCircle2,
  ChevronRight,
  Code2,
  Coins,
  Cpu,
  Monitor,
  Smartphone,
  Flame,
  Radio,
  FileCheck,
  Lock,
  Download,
  Share2,
  ExternalLink,
  ChevronDown,
  Menu,
  X,
  Search,
  Maximize2,
  Copy,
  Plus,
  Sliders,
  Volume2,
  VolumeX,
  Music,
  Check,
  FolderPlus,
  FolderOpen,
  Activity,
  Award,
  BarChart3,
  BookOpen,
  HelpCircle,
  Briefcase,
  ShoppingBag,
  Github,
} from 'lucide-react';
import type { LandingPageViewId, KineticSubtitleStyle, AvatarPose, AspectRatio, VisualAssetItem, VisualSource } from '../types';
import { useMediaBin } from '../context/MediaBinContext';
import { useToast } from '../context/ToastContext';

interface LandingPortalProps {
  activePage: LandingPageViewId;
  onNavigatePage: (page: LandingPageViewId) => void;
  onLaunchStudio: (view?: string) => void;
  onOpenPaystack: () => void;
}

// ─── Presenter Avatars ───
const AVATAR_PRESETS = [
  {
    id: 'sarah',
    name: 'Elena Rostova',
    role: 'Enterprise AI Host',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=85',
    accent: '#06b6d4',
    tag: 'Global Spokesperson',
  },
  {
    id: 'marcus',
    name: 'Marcus Vance',
    role: 'Principal Tech Architect',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=85',
    accent: '#6366f1',
    tag: 'Developer Advocate',
  },
  {
    id: 'amara',
    name: 'Amara Diallo',
    role: 'Product Growth Director',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=85',
    accent: '#10b981',
    tag: 'Conversion Lead',
  },
  {
    id: 'alex',
    name: 'Alex Chen',
    role: 'Creative Evangelist',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=85',
    accent: '#f59e0b',
    tag: 'Storyteller',
  },
];

// ─── Curated Visual Assets (Unsplash, Pinterest, Google Web Graphics) ───
const CURATED_GALLERY_ASSETS: VisualAssetItem[] = [
  // 1. Avatars & Presenters
  {
    id: 'vis-av-1',
    title: 'Elena Rostova — 3D Studio Portrait',
    category: 'avatars',
    source: 'unsplash',
    sourceLabel: 'Unsplash Studio Portrait',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&auto=format&fit=crop&q=85',
    thumbUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=450&auto=format&fit=crop&q=80',
    author: 'Aiony Haust',
    aspectRatio: '1:1',
    tags: ['Avatar', 'Presenter', 'Anchor', 'Enterprise'],
    description: 'High-definition anchor portrait with balanced studio lighting, ideal for 50/50 split explainers.',
  },
  {
    id: 'vis-av-2',
    title: 'Marcus Vance — Tech Executive',
    category: 'avatars',
    source: 'pinterest',
    sourceLabel: 'Pinterest Tech Persona Board',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&auto=format&fit=crop&q=85',
    thumbUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=450&auto=format&fit=crop&q=80',
    author: 'Joseph Gonzalez',
    aspectRatio: '1:1',
    tags: ['Tech Lead', 'Architect', 'Developer', 'Avatar'],
    description: 'Sharp professional executive persona for GitHub walkthroughs and technical tutorials.',
  },
  {
    id: 'vis-av-3',
    title: 'Amara Diallo — Growth Director',
    category: 'avatars',
    source: 'unsplash',
    sourceLabel: 'Unsplash Editorial Portrait',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200&auto=format&fit=crop&q=85',
    thumbUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=450&auto=format&fit=crop&q=80',
    author: 'Christina @ wocintechchat',
    aspectRatio: '1:1',
    tags: ['Marketing', 'Product', 'SaaS', 'Presenter'],
    description: 'Engaging product advocate style tailored for high-converting sales explainers.',
  },
  {
    id: 'vis-av-4',
    title: 'Alex Chen — Creative Evangelist',
    category: 'avatars',
    source: 'google-web',
    sourceLabel: 'Google Web Visual Collection',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1200&auto=format&fit=crop&q=85',
    thumbUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=450&auto=format&fit=crop&q=80',
    author: 'Jurica Koletic',
    aspectRatio: '1:1',
    tags: ['Creative', 'Viral', 'Shorts', 'Presenter'],
    description: 'Modern dynamic storyteller persona for social-first vertical shorts and brand videos.',
  },

  // 2. SaaS & Tech Web Interfaces
  {
    id: 'vis-saas-1',
    title: 'Futuristic Dark Mode Analytics Dashboard',
    category: 'saas-ui',
    source: 'unsplash',
    sourceLabel: 'Unsplash Tech Photography',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=85',
    thumbUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&auto=format&fit=crop&q=80',
    author: 'Luke Chesser',
    aspectRatio: '16:9',
    tags: ['SaaS', 'Dashboard', 'Analytics', 'Telemetry'],
    description: 'Real-time telemetry and data charts interface backdrop for fintech and analytics explainers.',
  },
  {
    id: 'vis-saas-2',
    title: 'Global Edge Cloud Network Console',
    category: 'saas-ui',
    source: 'google-web',
    sourceLabel: 'Google Cloud Platform Visuals',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&auto=format&fit=crop&q=85',
    thumbUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500&auto=format&fit=crop&q=80',
    author: 'NASA Earth Observatory',
    aspectRatio: '16:9',
    tags: ['Cloud', 'Global', 'Network', 'Infrastructure'],
    description: 'Global distributed network map ideal for enterprise architecture walkthroughs and API explainers.',
  },
  {
    id: 'vis-saas-3',
    title: 'TypeScript IDE & Neural Terminal',
    category: 'saas-ui',
    source: 'pinterest',
    sourceLabel: 'Pinterest Developer Aesthetics',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&auto=format&fit=crop&q=85',
    thumbUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&auto=format&fit=crop&q=80',
    author: 'Fotis Fotopoulos',
    aspectRatio: '16:9',
    tags: ['Code', 'IDE', 'TypeScript', 'Terminal'],
    description: 'Crisp syntax-highlighted code editor backdrop for GitHub repo-to-video presentations.',
  },

  // 3. Cyberpunk & Studio Backgrounds
  {
    id: 'vis-bg-1',
    title: 'Cyberpunk Neon Studio Soundstage',
    category: 'backgrounds',
    source: 'pinterest',
    sourceLabel: 'Pinterest Cyberpunk Boards',
    imageUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1200&auto=format&fit=crop&q=85',
    thumbUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=500&auto=format&fit=crop&q=80',
    author: 'Florian Olivo',
    aspectRatio: '16:9',
    tags: ['Cyberpunk', 'Neon', 'Gaming', 'Synthwave'],
    description: 'Vibrant cyan and magenta illumination grid for gaming shorts and viral tech reels.',
  },
  {
    id: 'vis-bg-2',
    title: 'Emerald Luxury Glassmorphism Studio',
    category: 'backgrounds',
    source: 'unsplash',
    sourceLabel: 'Unsplash 3D Architecture',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=85',
    thumbUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=80',
    author: 'Milad Fakurian',
    aspectRatio: '16:9',
    tags: ['Glassmorphism', 'Emerald', 'Luxury', 'Fluid'],
    description: 'Smooth glass refractive wave background for premium agency showcases and brand trailers.',
  },
  {
    id: 'vis-bg-3',
    title: 'Deep Midnight Cyber Data Stream',
    category: 'backgrounds',
    source: 'google-web',
    sourceLabel: 'Google Web Vectors',
    imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&auto=format&fit=crop&q=85',
    thumbUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500&auto=format&fit=crop&q=80',
    author: 'Markus Spiske',
    aspectRatio: '16:9',
    tags: ['Matrix', 'Cyber', 'Security', 'Cryptographic'],
    description: 'Cryptographic data stream background designed for Trust & Safety and C2PA security demos.',
  },

  // 4. Vertical Shorts & Mobile Video
  {
    id: 'vis-shorts-1',
    title: 'Smartphone 9:16 Social Frame Mockup',
    category: 'vertical-shorts',
    source: 'unsplash',
    sourceLabel: 'Unsplash Mobile Showcase',
    imageUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&auto=format&fit=crop&q=85',
    thumbUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&auto=format&fit=crop&q=80',
    author: 'Gilles Lambert',
    aspectRatio: '9:16',
    tags: ['Vertical', 'Shorts', 'TikTok', 'Reels'],
    description: '9:16 vertical smartphone bezel with kinetic subtitle area for TikTok and Instagram Reels.',
  },
  {
    id: 'vis-shorts-2',
    title: 'Viral Video Content Creator Soundstage',
    category: 'vertical-shorts',
    source: 'pinterest',
    sourceLabel: 'Pinterest Creator Spaces',
    imageUrl: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=900&auto=format&fit=crop&q=85',
    thumbUrl: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=400&auto=format&fit=crop&q=80',
    author: 'Sam McGhee',
    aspectRatio: '9:16',
    tags: ['Creator', 'Lighting', 'Studio', 'Viral'],
    description: 'Professional streaming lighting setup for viral vertical narrations and storytelling shorts.',
  },

  // 5. Audio & Soundstage Gear
  {
    id: 'vis-audio-1',
    title: 'Broadcast Studio Neural Microphone',
    category: 'audio-gear',
    source: 'unsplash',
    sourceLabel: 'Unsplash Audio Studio',
    imageUrl: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=1200&auto=format&fit=crop&q=85',
    thumbUrl: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=500&auto=format&fit=crop&q=80',
    author: 'Jonathan Velasquez',
    aspectRatio: '16:9',
    tags: ['Microphone', 'Studio', 'Broadcasting', 'Web Audio'],
    description: 'Studio broadcast microphone representing the Neural Voice and Web Audio FFT visualizer.',
  },
  {
    id: 'vis-audio-2',
    title: 'Master Audio Hardware Equalizer Console',
    category: 'audio-gear',
    source: 'google-web',
    sourceLabel: 'Google Web Audio Assets',
    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&auto=format&fit=crop&q=85',
    thumbUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80',
    author: 'Wes Hicks',
    aspectRatio: '16:9',
    tags: ['Mixer', 'Mastering', 'EQ', 'Soundboard'],
    description: 'Hardware equalizer and fader board showcasing Omni Studio 3-band master audio EQ engine.',
  },
];

export default function LandingPortal({
  activePage,
  onNavigatePage,
  onLaunchStudio,
  onOpenPaystack,
}: LandingPortalProps) {
  const { addAsset } = useMediaBin();
  const { addToast } = useToast();

  // Mobile menu state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Playground state
  const [playgroundPlaying, setPlaygroundPlaying] = useState(false);
  const [playgroundPose, setPlaygroundPose] = useState<AvatarPose>('presenting');
  const [playgroundSubtitleStyle, setPlaygroundSubtitleStyle] = useState<KineticSubtitleStyle>('kinetic-pop');
  const [playgroundAvatar, setPlaygroundAvatar] = useState(AVATAR_PRESETS[0]);
  const [playgroundWordIndex, setPlaygroundWordIndex] = useState(0);

  // Gallery state
  const [galleryCategory, setGalleryCategory] = useState<string>('all');
  const [gallerySource, setGallerySource] = useState<string>('all');
  const [gallerySearch, setGallerySearch] = useState<string>('');
  const [lightboxAsset, setLightboxAsset] = useState<VisualAssetItem | null>(null);

  // FAQ state
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Website preview test state
  const [testUrl, setTestUrl] = useState('https://stripe.com');
  const [testRatio, setTestRatio] = useState<AspectRatio>('16:9');

  const playgroundWords = [
    'Discover',
    'how',
    'Omni',
    'Studio',
    'transforms',
    'any',
    'website',
    'into',
    'an',
    'enterprise',
    'explainer',
    'video',
    'with',
    'neural',
    'avatars',
    'and',
    'kinetic',
    'captions.',
  ];

  // Animate playground words when playing
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (playgroundPlaying) {
      // Audio speech synthesis simulation
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const text = playgroundWords.join(' ');
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.05;
        window.speechSynthesis.speak(utterance);
      }

      timer = setInterval(() => {
        setPlaygroundWordIndex((prev) => (prev + 1) % playgroundWords.length);
      }, 350);
    } else {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    }
    return () => {
      clearInterval(timer);
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, [playgroundPlaying, playgroundWords.length]);

  // Filtered gallery assets
  const filteredGallery = useMemo(() => {
    return CURATED_GALLERY_ASSETS.filter((item) => {
      const matchCat = galleryCategory === 'all' || item.category === galleryCategory;
      const matchSrc = gallerySource === 'all' || item.source === gallerySource;
      const q = gallerySearch.toLowerCase().trim();
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q)) ||
        item.description.toLowerCase().includes(q);
      return matchCat && matchSrc && matchSearch;
    });
  }, [galleryCategory, gallerySource, gallerySearch]);

  const handleSaveToMediaBin = (asset: VisualAssetItem) => {
    addAsset({
      name: `${asset.title.replace(/[^a-zA-Z0-9_-]/g, '_')}.jpg`,
      kind: 'image',
      url: asset.imageUrl,
      size: 1850000,
      folder: 'captures',
      tags: asset.tags,
    });
    addToast('success', `Saved "${asset.title}" to Media Bin`);
  };

  const handleCopyLink = (url: string) => {
    navigator.clipboard.writeText(url);
    addToast('info', 'Asset URL copied to clipboard');
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* ─── Top Navigation Header ─── */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#070b14]/90 backdrop-blur-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => onNavigatePage('home')}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 p-[1.5px] shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Video className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-extrabold tracking-tight text-white font-heading">
                  OMNI STUDIO
                </span>
                <span className="badge-cyan text-[10px] px-2 py-0.2">v2.0 PRO</span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium -mt-0.5">
                Enterprise AI Video & Brand Suite
              </p>
            </div>
          </div>

          {/* Desktop Nav Links (Multiple Clickable Landing Pages) */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800/80 text-xs font-medium">
            <button
              onClick={() => onNavigatePage('home')}
              className={`px-3 py-2 rounded-xl transition-all ${
                activePage === 'home'
                  ? 'bg-cyan-500/15 text-cyan-400 font-semibold shadow-inner'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => onNavigatePage('website-video')}
              className={`px-3 py-2 rounded-xl transition-all ${
                activePage === 'website-video'
                  ? 'bg-cyan-500/15 text-cyan-400 font-semibold shadow-inner'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              Website to Video
            </button>
            <button
              onClick={() => onNavigatePage('trending-shorts')}
              className={`px-3 py-2 rounded-xl transition-all ${
                activePage === 'trending-shorts'
                  ? 'bg-cyan-500/15 text-cyan-400 font-semibold shadow-inner'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              Viral Shorts
            </button>
            <button
              onClick={() => onNavigatePage('voice-audio')}
              className={`px-3 py-2 rounded-xl transition-all ${
                activePage === 'voice-audio'
                  ? 'bg-cyan-500/15 text-cyan-400 font-semibold shadow-inner'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              Neural Audio
            </button>
            <button
              onClick={() => onNavigatePage('gallery')}
              className={`px-3 py-2 rounded-xl transition-all ${
                activePage === 'gallery'
                  ? 'bg-cyan-500/15 text-cyan-400 font-semibold shadow-inner'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              Visual Hub
            </button>
            <button
              onClick={() => onNavigatePage('solutions')}
              className={`px-3 py-2 rounded-xl transition-all ${
                activePage === 'solutions'
                  ? 'bg-cyan-500/15 text-cyan-400 font-semibold shadow-inner'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              Solutions
            </button>
            <button
              onClick={() => onNavigatePage('playground')}
              className={`px-3 py-2 rounded-xl transition-all ${
                activePage === 'playground'
                  ? 'bg-cyan-500/15 text-cyan-400 font-semibold shadow-inner'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              Live Demo
            </button>
            <button
              onClick={() => onNavigatePage('pricing')}
              className={`px-3 py-2 rounded-xl transition-all ${
                activePage === 'pricing'
                  ? 'bg-cyan-500/15 text-cyan-400 font-semibold shadow-inner'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              Pricing
            </button>
            <button
              onClick={() => onNavigatePage('docs')}
              className={`px-3 py-2 rounded-xl transition-all ${
                activePage === 'docs'
                  ? 'bg-cyan-500/15 text-cyan-400 font-semibold shadow-inner'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              API & C2PA
            </button>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onOpenPaystack}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold hover:bg-amber-500/20 transition-all"
            >
              <Coins className="w-4 h-4 text-amber-400" />
              <span>Get Credits</span>
            </button>

            <button
              onClick={() => onLaunchStudio()}
              className="btn-primary py-2 px-3.5 text-xs sm:text-sm"
            >
              <span>Launch Studio</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-slate-800 bg-slate-950/95 backdrop-blur-xl px-4 py-4 space-y-1 animate-fade-in">
            {[
              { id: 'home', label: 'Master Overview' },
              { id: 'website-video', label: 'Website to Video Studio' },
              { id: 'trending-shorts', label: 'Viral Shorts Studio' },
              { id: 'voice-audio', label: 'Neural Voice & Audio' },
              { id: 'gallery', label: 'Curated Visual Hub' },
              { id: 'solutions', label: 'Solutions & Use Cases' },
              { id: 'playground', label: 'Live Interactive Sandbox' },
              { id: 'pricing', label: 'Pricing & Credit Packages' },
              { id: 'docs', label: 'Developer REST API & C2PA' },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  onNavigatePage(link.id as LandingPageViewId);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activePage === link.id
                    ? 'bg-cyan-500/15 text-cyan-400 font-semibold'
                    : 'text-slate-300 hover:bg-slate-900'
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-3 border-t border-slate-800/80 flex gap-2">
              <button
                onClick={() => {
                  onOpenPaystack();
                  setMobileMenuOpen(false);
                }}
                className="flex-1 btn-secondary text-xs"
              >
                <Coins className="w-4 h-4 text-amber-400" />
                <span>Buy Credits</span>
              </button>
              <button
                onClick={() => {
                  onLaunchStudio();
                  setMobileMenuOpen(false);
                }}
                className="flex-1 btn-primary text-xs"
              >
                <span>Open Studio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ═════════════════════════════════════════════════════════════════════════════════
          PAGE 1: HOME / MASTER OVERVIEW
      ═════════════════════════════════════════════════════════════════════════════════ */}
      {activePage === 'home' && (
        <main>
          {/* Hero Section */}
          <section className="relative pt-16 pb-24 lg:pt-24 lg:pb-32 overflow-hidden">
            {/* Ambient Background Glows */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[750px] h-[400px] bg-gradient-to-r from-cyan-500/15 via-blue-600/15 to-purple-600/15 blur-[140px] rounded-full pointer-events-none" />
            <div className="absolute top-10 right-10 w-72 h-72 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-8 shadow-sm">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <span>Autonomous AI Video Engine with Ed25519 C2PA Cryptographic Provenance</span>
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-heading max-w-5xl mx-auto leading-[1.12]">
                Transform Any Website into an{' '}
                <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
                  Enterprise Video
                </span>{' '}
                in Seconds
              </h1>

              <p className="mt-6 text-base sm:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed">
                Add your custom presenter avatar, record live audio or synthesize neural speech, and let Omni Studio compose high-impact website walkthrough videos with dynamic kinetic subtitles, 60fps Web Audio visualizers, and C2PA Content Credentials.
              </p>

              {/* Action Buttons */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <button
                  onClick={() => onLaunchStudio('website-video')}
                  className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold rounded-2xl transition-all shadow-xl shadow-cyan-500/30 hover:shadow-cyan-500/50 flex items-center gap-3 text-sm sm:text-base active:scale-[0.98]"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>Start Website to Video</span>
                </button>

                <button
                  onClick={() => onNavigatePage('gallery')}
                  className="px-6 py-4 bg-slate-900/90 hover:bg-slate-800 text-slate-200 font-semibold rounded-2xl transition-all border border-slate-700/80 hover:border-slate-600 flex items-center gap-2.5 text-sm sm:text-base"
                >
                  <Palette className="w-5 h-5 text-cyan-400" />
                  <span>Explore Visual Hub</span>
                </button>

                <button
                  onClick={() => onNavigatePage('playground')}
                  className="px-6 py-4 bg-slate-800/80 hover:bg-slate-700 text-slate-300 font-medium rounded-2xl transition-all border border-slate-700/50 flex items-center gap-2 text-sm sm:text-base"
                >
                  <Play className="w-4 h-4 text-emerald-400" />
                  <span>Try Interactive Demo</span>
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="mt-16 pt-10 border-t border-slate-800/60 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto">
                <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/60">
                  <div className="text-3xl font-extrabold text-white font-heading">1.4M+</div>
                  <div className="text-xs text-slate-400 mt-1">Autonomous Videos Rendered</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/60">
                  <div className="text-3xl font-extrabold text-cyan-400 font-heading">60 FPS</div>
                  <div className="text-xs text-slate-400 mt-1">HTML5 Canvas Recorder</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/60">
                  <div className="text-3xl font-extrabold text-emerald-400 font-heading">C2PA</div>
                  <div className="text-xs text-slate-400 mt-1">Cryptographic Provenance</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/60">
                  <div className="text-3xl font-extrabold text-purple-400 font-heading">15+</div>
                  <div className="text-xs text-slate-400 mt-1">Neural TTS Voice Profiles</div>
                </div>
              </div>
            </div>
          </section>

          {/* Interactive Feature Bento Grid */}
          <section className="py-20 bg-slate-950/60 border-y border-slate-800/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="badge-cyan mb-3">AUTONOMOUS PRODUCTION MATRIX</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
                  Next-Generation Video Creation Workflows
                </h2>
                <p className="text-slate-400 mt-3 text-sm sm:text-base">
                  Choose from dedicated creation studios designed for SaaS explainer videos, viral vertical shorts, neural audio narration, and batch distribution.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* 1. Website-to-Video */}
                <div className="glass-card p-7 relative overflow-hidden group hover:border-cyan-500/40 transition-all">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-5">
                    <Globe className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">Website to Video with Avatar</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-5">
                    Enter any website URL. Your avatar presents the site in a 50/50 split or Picture-in-Picture mode with live simulated website footage.
                  </p>
                  <button
                    onClick={() => onNavigatePage('website-video')}
                    className="text-xs font-semibold text-cyan-400 flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    <span>Inspect Pipeline</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* 2. Trending Shorts */}
                <div className="glass-card p-7 relative overflow-hidden group hover:border-purple-500/40 transition-all">
                  <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-5">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">4 Viral Background Shorts</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-5">
                    Generate viral 9:16 vertical shorts with Reddit Gameplay, Subway Parkour, Fake Text Drama, and AI Matrix streaming backgrounds.
                  </p>
                  <button
                    onClick={() => onNavigatePage('trending-shorts')}
                    className="text-xs font-semibold text-purple-400 flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    <span>View Shorts Studio</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* 3. Neural Voice & Audio */}
                <div className="glass-card p-7 relative overflow-hidden group hover:border-emerald-500/40 transition-all">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-5">
                    <Mic2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">60fps Live Audio Workspace</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-5">
                    Record live mic voiceovers with real-time frequency spectrum waveforms, or leverage multi-voice neural synthesis with 6 emotion presets.
                  </p>
                  <button
                    onClick={() => onNavigatePage('voice-audio')}
                    className="text-xs font-semibold text-emerald-400 flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    <span>Audition Voices</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* 4. Visual Hub */}
                <div className="glass-card p-7 relative overflow-hidden group hover:border-amber-500/40 transition-all">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-5">
                    <Palette className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">Curated Visual Assets Hub</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-5">
                    Explore curated imagery from Unsplash, Pinterest aesthetic collections, and Google Web Graphics for background layers and brand moodboards.
                  </p>
                  <button
                    onClick={() => onNavigatePage('gallery')}
                    className="text-xs font-semibold text-amber-400 flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    <span>Browse Visual Gallery</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* 5. Batch Export */}
                <div className="glass-card p-7 relative overflow-hidden group hover:border-blue-500/40 transition-all">
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-5">
                    <LayoutGrid className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">Multi-Ratio Batch Queue</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-5">
                    Render landscape 16:9, vertical 9:16, square 1:1, and portrait 4:5 video variants concurrently in 1080p or simulated 4K super-resolution.
                  </p>
                  <button
                    onClick={() => onLaunchStudio('templates-batch')}
                    className="text-xs font-semibold text-blue-400 flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    <span>Launch Batch Hub</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* 6. C2PA & Trust */}
                <div className="glass-card p-7 relative overflow-hidden group hover:border-rose-500/40 transition-all">
                  <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 mb-5">
                    <Lock className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">C2PA Cryptographic Provenance</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-5">
                    Embed tamper-evident Ed25519 cryptographic signatures and author DIDs to guarantee authentic brand safety across all export channels.
                  </p>
                  <button
                    onClick={() => onNavigatePage('docs')}
                    className="text-xs font-semibold text-rose-400 flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    <span>Read C2PA Standard</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ═════════════════════════════════════════════════════════════════════════════════
          PAGE 2: WEBSITE TO VIDEO SHOWCASE
      ═════════════════════════════════════════════════════════════════════════════════ */}
      {activePage === 'website-video' && (
        <main className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="badge-cyan mb-3">AVATAR EXPLAINER ARCHITECTURE</span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading">
              How Website to Video Works
            </h1>
            <p className="text-slate-400 mt-4 text-sm sm:text-base">
              Turn any domain or SaaS landing page into an animated multi-scene walkthrough video with an AI presenter, synchronized website footage, and kinetic subtitles.
            </p>
          </div>

          {/* 5-Step Pipeline */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-16">
            {[
              { num: '01', title: 'URL Ingestion', desc: 'Gemini 2.0 extracts headline, features, and value props.' },
              { num: '02', title: 'Storyboard Sync', desc: 'Auto-arranges into 4 structured narrative scenes with timestamps.' },
              { num: '03', title: 'Avatar & Voice', desc: 'Select AI host, adjust speaking emotion, or record your live mic.' },
              { num: '04', title: 'Website Footage', desc: 'Synchronized simulated screen interactions with audio waveforms.' },
              { num: '05', title: 'Kinetic C2PA', desc: 'Word-synced pop captions and cryptographic tamper-proof stamp.' },
            ].map((step, idx) => (
              <div key={idx} className="glass-card p-5 border-cyan-500/20 relative">
                <div className="text-2xl font-black text-cyan-400/40 mb-2 font-mono">{step.num}</div>
                <h3 className="text-sm font-bold text-white mb-1.5">{step.title}</h3>
                <p className="text-[11px] text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          {/* Interactive Composition Previewer */}
          <div className="glass-card p-6 sm:p-10 rounded-3xl border-slate-700/80 mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-5">
                <span className="badge-emerald">INTERACTIVE COMPOSITING</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading">
                  Multi-Ratio Split Composition
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Toggle between 50/50 Dual Focus, 70/30 Screen Emphasis, or Picture-in-Picture floating avatar bubble.
                </p>

                {/* Aspect ratio selector */}
                <div>
                  <label className="text-xs font-semibold text-slate-400 block mb-2">
                    Test Canvas Aspect Ratio:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {(['16:9', '9:16', '1:1', '4:5'] as AspectRatio[]).map((r) => (
                      <button
                        key={r}
                        onClick={() => setTestRatio(r)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                          testRatio === r
                            ? 'border-cyan-500 bg-cyan-500/20 text-cyan-300'
                            : 'border-slate-800 bg-slate-900 text-slate-400'
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5 pt-2 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    <span>Real-time avatar breathing & audio-reactive speech indicator.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    <span>Per-scene speaking rate and background music volume mixing.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    <span>Instant export to WebM with HTML5 Canvas captureStream.</span>
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    onClick={() => onLaunchStudio('website-video')}
                    className="btn-primary"
                  >
                    <span>Open Website-to-Video Studio</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Visual Simulated Canvas */}
              <div className="w-full">
                <div className="rounded-2xl bg-slate-950 border border-slate-700/80 p-4 shadow-2xl">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3 text-xs text-slate-400">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                      <span className="font-mono text-[11px] ml-1">{testUrl}</span>
                    </div>
                    <span className="badge-cyan text-[10px]">{testRatio} COMPOSITION</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 h-52">
                    {/* Simulated website */}
                    <div className="rounded-xl bg-slate-900 border border-slate-800 p-3 flex flex-col justify-between">
                      <div>
                        <div className="h-3 w-20 bg-cyan-500/40 rounded mb-2" />
                        <div className="h-1.5 w-full bg-slate-800 rounded mb-1" />
                        <div className="h-1.5 w-3/4 bg-slate-800 rounded mb-3" />
                        <div className="grid grid-cols-2 gap-1.5">
                          <div className="h-8 bg-slate-800/80 rounded border border-slate-700/50" />
                          <div className="h-8 bg-slate-800/80 rounded border border-slate-700/50" />
                        </div>
                      </div>
                      <div className="text-[10px] text-cyan-400 font-mono flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                        <span>Live Website Footage Active</span>
                      </div>
                    </div>

                    {/* Avatar presenter */}
                    <div className="rounded-xl bg-slate-900 border border-slate-800 p-3 flex flex-col items-center justify-center relative overflow-hidden">
                      <div className="w-16 h-16 rounded-full border-2 border-cyan-400 overflow-hidden shadow-lg shadow-cyan-500/30 mb-2">
                        <img
                          src={AVATAR_PRESETS[0].imageUrl}
                          alt="Avatar"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="text-xs font-bold text-slate-200">Elena Rostova</span>
                      <span className="text-[10px] text-cyan-400 font-medium">Pose: Presenting</span>
                      
                      {/* Audio wave indicator */}
                      <div className="flex items-center gap-1 mt-2">
                        {[40, 70, 100, 60, 90, 50, 80].map((h, i) => (
                          <div
                            key={i}
                            className="w-1 bg-cyan-400 rounded-full animate-pulse"
                            style={{ height: `${h * 0.16}px` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Subtitle simulation */}
                  <div className="mt-3 p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
                    <span className="text-xs font-bold text-yellow-400 font-sans tracking-wide">
                      "Transform any website into high-converting video in seconds"
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ═════════════════════════════════════════════════════════════════════════════════
          PAGE 3: TRENDING SHORTS & VIRAL STUDIO
      ═════════════════════════════════════════════════════════════════════════════════ */}
      {activePage === 'trending-shorts' && (
        <main className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="badge-purple mb-3">VIRAL 9:16 VERTICAL ENGINE</span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading">
              Trending Shorts & Story Studio
            </h1>
            <p className="text-slate-400 mt-4 text-sm sm:text-base">
              Create high-retention vertical videos for TikTok, YouTube Shorts, and Instagram Reels with 4 viral background modes and kinetic typography.
            </p>
          </div>

          {/* 4 Background Engines Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
            {[
              {
                title: 'Reddit Story Runner',
                emoji: '📖',
                desc: 'Satisfying 3D gameplay runner background paired with suspenseful narration.',
                bgClass: 'border-cyan-500/30',
              },
              {
                title: 'Subway / Parkour',
                emoji: '🎮',
                desc: 'Isometric parkour gameplay footage for facts, riddles, and trivia clips.',
                bgClass: 'border-purple-500/30',
              },
              {
                title: 'AI Facts & Tech Matrix',
                emoji: '🤖',
                desc: 'Cybernetic neon node stream for tech news, futurism, and coding insights.',
                bgClass: 'border-emerald-500/30',
              },
              {
                title: 'Fake Text Message Drama',
                emoji: '💬',
                desc: 'Animated iMessage chat bubbles with sound effects and dramatic pacing.',
                bgClass: 'border-amber-500/30',
              },
            ].map((engine, idx) => (
              <div key={idx} className={`glass-card p-6 border ${engine.bgClass} flex flex-col justify-between`}>
                <div>
                  <span className="text-3xl mb-3 block">{engine.emoji}</span>
                  <h3 className="text-base font-bold text-white mb-2">{engine.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{engine.desc}</p>
                </div>
                <button
                  onClick={() => onLaunchStudio('trending-shorts')}
                  className="mt-6 text-xs font-semibold text-cyan-400 flex items-center gap-1 hover:gap-2 transition-all"
                >
                  <span>Launch in Studio</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Kinetic Typography Showcase */}
          <div className="glass-card p-8 rounded-3xl border-slate-700/80">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="badge-cyan mb-2">KINETIC CAPTION STYLES</span>
              <h2 className="text-2xl font-bold text-white font-heading">
                High-Converting Subtitle Animations
              </h2>
              <p className="text-xs text-slate-400 mt-2">
                Word-by-word highlight synchronization guaranteed to keep audience retention through the critical first 3 seconds.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-xs text-slate-500 block mb-2 font-mono">Yellow Pop (TikTok)</span>
                <span className="bg-yellow-400 text-slate-950 font-black px-2 py-1 rounded text-sm shadow-md">
                  VIRAL HOOK
                </span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-xs text-slate-500 block mb-2 font-mono">Neon Glow (Cyber)</span>
                <span className="text-cyan-300 font-extrabold text-sm drop-shadow-[0_0_8px_rgba(6,182,212,0.9)]">
                  NEURAL DATA
                </span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-xs text-slate-500 block mb-2 font-mono">Cyber Pink Highlight</span>
                <span className="bg-pink-500 text-white font-black px-2 py-1 rounded text-sm">
                  RETENTION LOCK
                </span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-xs text-slate-500 block mb-2 font-mono">Karaoke Pill</span>
                <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-extrabold px-2 py-1 rounded-full text-sm">
                  ENGAGEMENT
                </span>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ═════════════════════════════════════════════════════════════════════════════════
          PAGE 4: NEURAL VOICE & AUDIO STUDIO
      ═════════════════════════════════════════════════════════════════════════════════ */}
      {activePage === 'voice-audio' && (
        <main className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="badge-emerald mb-3">STUDIO-GRADE SOUND ENGINE</span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading">
              Neural Voice & Web Audio Studio
            </h1>
            <p className="text-slate-400 mt-4 text-sm sm:text-base">
              Generate studio-quality voiceovers with 15+ neural voices, 6 emotional modulators, and real-time Web Audio API frequency visualizers.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {/* Left: Neural TTS Features */}
            <div className="glass-card p-8 rounded-3xl border-slate-700/80 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
                  <Mic2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white font-heading">15+ Neural TTS Voices</h3>
                  <p className="text-xs text-slate-400">Multi-dialect and multilingual synthesis</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { name: 'Aria (US Female)', emotion: 'Hype / Energetic' },
                  { name: 'Marcus (US Male)', emotion: 'Authoritative' },
                  { name: 'Amara (UK Female)', emotion: 'Storyteller' },
                  { name: 'Oliver (AU Male)', emotion: 'Conversational' },
                  { name: 'Sade (NG Female)', emotion: 'Dynamic Growth' },
                  { name: 'Kenji (JP Male)', emotion: 'Tech Precision' },
                ].map((v, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <p className="font-semibold text-slate-200">{v.name}</p>
                    <p className="text-[10px] text-cyan-400 mt-0.5">{v.emotion}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => onLaunchStudio('voice-audio')}
                className="btn-primary w-full"
              >
                <span>Open Audio Studio</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right: Web Audio FFT Spectrum Simulator */}
            <div className="glass-card p-8 rounded-3xl border-slate-700/80 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-emerald-400" />
                    <h3 className="text-lg font-bold text-white font-heading">60 FPS Spectrum FFT</h3>
                  </div>
                  <span className="badge-emerald text-[10px]">WEB AUDIO API</span>
                </div>
                <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                  Real-time 64-band frequency visualizer rendered directly onto HTML5 Canvas with studio VU gain meters.
                </p>

                {/* Animated Spectrum Simulator */}
                <div className="h-32 bg-slate-950 rounded-2xl border border-slate-800 p-4 flex items-end justify-between gap-1">
                  {Array.from({ length: 32 }, (_, i) => {
                    const height = 15 + Math.sin(i * 0.4 + Date.now() / 800) * 45 + Math.random() * 30;
                    return (
                      <div
                        key={i}
                        className="flex-1 bg-gradient-to-t from-emerald-500 via-cyan-400 to-blue-500 rounded-t-sm transition-all duration-75"
                        style={{ height: `${Math.min(100, Math.max(10, height))}%` }}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>Sample Rate: 48,000 Hz</span>
                <span>Format: 32-bit Float PCM</span>
                <span className="text-emerald-400 font-semibold">Ready</span>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ═════════════════════════════════════════════════════════════════════════════════
          PAGE 5: CURATED VISUAL ASSET HUB (UNSPLASH, PINTEREST, GOOGLE WEB)
      ═════════════════════════════════════════════════════════════════════════════════ */}
      {activePage === 'gallery' && (
        <main className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="badge-cyan mb-3">CURATED VISUAL ASSETS INSPIRATION</span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading">
              Visual Hub & Asset Library
            </h1>
            <p className="text-slate-400 mt-4 text-sm sm:text-base">
              High-resolution photography, 3D avatars, SaaS interfaces, and background soundstages from **Unsplash**, **Pinterest aesthetics**, and **Google Web graphics**.
            </p>
          </div>

          {/* Filter & Search Bar */}
          <div className="glass-card p-4 rounded-2xl mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Category tabs */}
            <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
              {[
                { id: 'all', label: 'All Visuals' },
                { id: 'avatars', label: '3D Avatars' },
                { id: 'saas-ui', label: 'SaaS Interfaces' },
                { id: 'backgrounds', label: 'Cyberpunk & Studio' },
                { id: 'vertical-shorts', label: 'Vertical Shorts' },
                { id: 'audio-gear', label: 'Audio Gear' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setGalleryCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    galleryCategory === cat.id
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                      : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={gallerySearch}
                onChange={(e) => setGallerySearch(e.target.value)}
                placeholder="Search assets or tags..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          {/* Visual Asset Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {filteredGallery.map((asset) => (
              <div
                key={asset.id}
                className="glass-card rounded-2xl overflow-hidden group hover:border-cyan-500/40 transition-all flex flex-col justify-between"
              >
                {/* Image Container */}
                <div className="relative h-56 overflow-hidden bg-slate-950">
                  <img
                    src={asset.imageUrl}
                    alt={asset.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  {/* Source Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="badge-cyan text-[10px] bg-slate-950/80 backdrop-blur-md">
                      {asset.sourceLabel}
                    </span>
                  </div>
                  {/* Aspect Ratio Badge */}
                  <div className="absolute top-3 right-3">
                    <span className="px-2 py-0.5 rounded-md bg-slate-950/80 backdrop-blur-md text-[10px] font-mono text-slate-300">
                      {asset.aspectRatio}
                    </span>
                  </div>
                  {/* Zoom Lightbox Trigger */}
                  <button
                    onClick={() => setLightboxAsset(asset)}
                    className="absolute bottom-3 right-3 p-2 rounded-xl bg-slate-950/80 hover:bg-slate-900 text-slate-300 hover:text-white backdrop-blur-md transition-colors"
                    title="Inspect Lightbox"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white mb-1">{asset.title}</h3>
                    <p className="text-[11px] text-slate-400 leading-relaxed mb-3">{asset.description}</p>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {asset.tags.map((t, i) => (
                        <span key={i} className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800/80 text-slate-400">
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                    <button
                      onClick={() => handleSaveToMediaBin(asset)}
                      className="btn-outline-cyan text-[11px] py-1.5 flex-1"
                    >
                      <FolderPlus className="w-3.5 h-3.5" />
                      <span>Save to Media Bin</span>
                    </button>
                    <button
                      onClick={() => handleCopyLink(asset.imageUrl)}
                      className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
                      title="Copy Image URL"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Lightbox Modal */}
          {lightboxAsset && (
            <div
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
              onClick={() => setLightboxAsset(null)}
            >
              <div
                className="glass-card max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-3xl p-6 relative border-slate-700"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setLightboxAsset(null)}
                  className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  <div className="rounded-2xl overflow-hidden bg-slate-950 border border-slate-800">
                    <img
                      src={lightboxAsset.imageUrl}
                      alt={lightboxAsset.title}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  <div className="space-y-4">
                    <span className="badge-cyan">{lightboxAsset.sourceLabel}</span>
                    <h2 className="text-xl font-bold text-white font-heading">{lightboxAsset.title}</h2>
                    <p className="text-xs text-slate-300 leading-relaxed">{lightboxAsset.description}</p>
                    
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5 text-xs text-slate-400">
                      <div>Author: <span className="text-slate-200 font-semibold">{lightboxAsset.author}</span></div>
                      <div>Aspect Ratio: <span className="text-cyan-400 font-mono">{lightboxAsset.aspectRatio}</span></div>
                      <div>Category: <span className="text-slate-200 capitalize">{lightboxAsset.category}</span></div>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        onClick={() => {
                          handleSaveToMediaBin(lightboxAsset);
                          setLightboxAsset(null);
                        }}
                        className="btn-primary flex-1 text-xs"
                      >
                        <FolderPlus className="w-4 h-4" />
                        <span>Add to Media Bin</span>
                      </button>
                      <button
                        onClick={() => {
                          onLaunchStudio('website-video');
                          setLightboxAsset(null);
                        }}
                        className="btn-emerald flex-1 text-xs"
                      >
                        <Video className="w-4 h-4" />
                        <span>Create Video</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      )}

      {/* ═════════════════════════════════════════════════════════════════════════════════
          PAGE 6: SOLUTIONS & USE CASES
      ═════════════════════════════════════════════════════════════════════════════════ */}
      {activePage === 'solutions' && (
        <main className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="badge-purple mb-3">TAILORED INDUSTRY SOLUTIONS</span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading">
              Built for Scale Across Industries
            </h1>
            <p className="text-slate-400 mt-4 text-sm sm:text-base">
              Explore how SaaS founders, e-commerce brands, developers, and creators automate their multimedia production pipeline.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {/* SaaS Founders */}
            <div className="glass-card p-8 rounded-3xl space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">SaaS Founders & Marketing</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Convert cold website traffic into active trial users with autonomous 60-second product walkthroughs, feature release reels, and automated onboarding.
              </p>
              <div className="pt-2">
                <span className="text-xs font-semibold text-emerald-400">+340% Higher Conversion Rate</span>
              </div>
            </div>

            {/* E-Commerce */}
            <div className="glass-card p-8 rounded-3xl space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">E-Commerce & DTC Brands</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Generate high-converting TikTok Shop and Instagram product video reels with dynamic pricing pop-ups, kinetic subtitles, and verified C2PA authenticity.
              </p>
              <div className="pt-2">
                <span className="text-xs font-semibold text-emerald-400">5x Faster Content Turnaround</span>
              </div>
            </div>

            {/* GitHub & Developers */}
            <div className="glass-card p-8 rounded-3xl space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
                <Github className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Developers & GitHub Teams</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Turn complex repository READMEs and pull requests into crystal-clear architectural video overviews with syntax-highlighted code visualizers.
              </p>
              <div className="pt-2">
                <span className="text-xs font-semibold text-emerald-400">Zero Video Editing Required</span>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ═════════════════════════════════════════════════════════════════════════════════
          PAGE 7: LIVE INTERACTIVE PLAYGROUND
      ═════════════════════════════════════════════════════════════════════════════════ */}
      {activePage === 'playground' && (
        <main className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="badge-cyan mb-3">LIVE INTERACTIVE SANDBOX</span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading">
              Test Avatar & Kinetic Video Live
            </h1>
            <p className="text-slate-400 mt-4 text-sm sm:text-base">
              Interact with the live presenter, swap poses, toggle kinetic caption styles, and preview website video synchronization in real-time.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Controls */}
            <div className="space-y-6">
              {/* 1. Select Avatar */}
              <div className="glass-card p-5">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-3">
                  1. Select Presenter Host
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {AVATAR_PRESETS.map((av) => (
                    <button
                      key={av.id}
                      onClick={() => setPlaygroundAvatar(av)}
                      className={`p-2.5 rounded-xl border flex items-center gap-2.5 transition-all text-left ${
                        playgroundAvatar.id === av.id
                          ? 'border-cyan-500 bg-cyan-500/15 text-white'
                          : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <img
                        src={av.imageUrl}
                        alt={av.name}
                        className="w-8 h-8 rounded-full object-cover border border-slate-700"
                      />
                      <div className="truncate">
                        <p className="text-xs font-semibold truncate text-slate-200">{av.name}</p>
                        <p className="text-[10px] text-slate-500 truncate">{av.role}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Select Pose */}
              <div className="glass-card p-5">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-3">
                  2. Presenter Pose & Gesture
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['welcoming', 'presenting', 'explaining', 'analyzing', 'concluding'] as AvatarPose[]).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPlaygroundPose(p)}
                      className={`px-2.5 py-2 rounded-xl text-xs font-medium capitalize transition-all border ${
                        playgroundPose === p
                          ? 'border-cyan-500 bg-cyan-500/20 text-cyan-300'
                          : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Subtitle Style */}
              <div className="glass-card p-5">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-3">
                  3. Kinetic Subtitle Style
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'kinetic-pop', label: 'Kinetic Pop (Yellow)' },
                    { id: 'neon-glow', label: 'Neon Glow (Cyan)' },
                    { id: 'cyberpunk-highlight', label: 'Cyberpunk (Pink)' },
                    { id: 'classic-clean', label: 'Classic Clean' },
                  ].map((st) => (
                    <button
                      key={st.id}
                      onClick={() => setPlaygroundSubtitleStyle(st.id as KineticSubtitleStyle)}
                      className={`px-3 py-2 rounded-xl text-xs font-medium transition-all border ${
                        playgroundSubtitleStyle === st.id
                          ? 'border-cyan-500 bg-cyan-500/20 text-cyan-300'
                          : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Interactive Player Canvas */}
            <div className="lg:col-span-2">
              <div className="glass-card p-6 rounded-3xl border-slate-700/80 h-full flex flex-col justify-between">
                {/* Simulated Screen */}
                <div className="relative rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden h-80 flex flex-col justify-between p-5">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800/80 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                      <span className="font-mono">Live Interactive Player — Omni Studio v2.0</span>
                    </div>
                    <span className="badge-cyan text-[10px]">C2PA VERIFIED</span>
                  </div>

                  {/* Center Content: Split website and Avatar */}
                  <div className="grid grid-cols-2 gap-4 items-center my-auto">
                    {/* Simulated website */}
                    <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-4">
                      <div className="h-4 w-28 bg-cyan-500/40 rounded mb-2" />
                      <div className="h-2 w-full bg-slate-800 rounded mb-1" />
                      <div className="h-2 w-4/5 bg-slate-800 rounded mb-3" />
                      <div className="h-12 bg-slate-800/60 rounded border border-slate-700/40 flex items-center justify-center text-[10px] text-slate-400">
                        Interactive Website Video Footage
                      </div>
                    </div>

                    {/* Avatar */}
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-20 h-20 rounded-full border-2 border-cyan-400 p-1 overflow-hidden shadow-xl shadow-cyan-500/30">
                        <img
                          src={playgroundAvatar.imageUrl}
                          alt={playgroundAvatar.name}
                          className="w-full h-full object-cover rounded-full"
                        />
                      </div>
                      <p className="text-xs font-bold text-white mt-2">{playgroundAvatar.name}</p>
                      <p className="text-[10px] text-cyan-400">State: {playgroundPose}</p>
                    </div>
                  </div>

                  {/* Kinetic Subtitles Output */}
                  <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
                    <div className="flex flex-wrap items-center justify-center gap-1.5 text-sm font-bold">
                      {playgroundWords.map((word, i) => {
                        const isCurrent = i === playgroundWordIndex;
                        let highlightClass = 'text-slate-400';
                        if (isCurrent) {
                          if (playgroundSubtitleStyle === 'kinetic-pop') {
                            highlightClass = 'bg-yellow-400 text-slate-950 px-1.5 py-0.5 rounded shadow-lg scale-110 font-extrabold';
                          } else if (playgroundSubtitleStyle === 'neon-glow') {
                            highlightClass = 'text-cyan-300 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)] scale-110';
                          } else if (playgroundSubtitleStyle === 'cyberpunk-highlight') {
                            highlightClass = 'bg-pink-500 text-white px-1.5 py-0.5 rounded font-black';
                          } else {
                            highlightClass = 'text-white underline underline-offset-4';
                          }
                        }
                        return (
                          <span key={i} className={`transition-all duration-150 ${highlightClass}`}>
                            {word}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Player Controls */}
                <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-800">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setPlaygroundPlaying(!playgroundPlaying)}
                      className="btn-primary"
                    >
                      {playgroundPlaying ? (
                        <>
                          <Pause className="w-4 h-4" />
                          <span>Pause Narration</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" />
                          <span>Play Demo Narration</span>
                        </>
                      )}
                    </button>

                    <span className="text-xs text-slate-500">
                      {playgroundPlaying ? 'Playing speech with kinetic sync...' : 'Ready'}
                    </span>
                  </div>

                  <button
                    onClick={() => onLaunchStudio('website-video')}
                    className="btn-outline-cyan"
                  >
                    <span>Open in Full Studio</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ═════════════════════════════════════════════════════════════════════════════════
          PAGE 8: PRICING & PAYSTACK CHECKOUT
      ═════════════════════════════════════════════════════════════════════════════════ */}
      {activePage === 'pricing' && (
        <main className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="badge-emerald mb-3">TRANSPARENT CREDIT ARCHITECTURE</span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading">
              Flexible Credits & Enterprise Plans
            </h1>
            <p className="text-slate-400 mt-4 text-sm sm:text-base">
              Pay-as-you-go credit packages secured by Paystack with instant automated verification.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
            {/* Starter */}
            <div className="glass-card p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-white">Starter</h3>
                <p className="text-xs text-slate-400 mt-1">For independent creators</p>
                <div className="mt-4 mb-6">
                  <span className="text-3xl font-extrabold text-white font-heading">₦1,000</span>
                  <span className="text-xs text-slate-500 ml-1">/ 50 credits</span>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>50 Website-to-Video Renders</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>1080p Export Resolution</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Standard Neural Voices</span>
                  </li>
                </ul>
              </div>
              <button onClick={onOpenPaystack} className="btn-secondary w-full mt-6">
                <span>Top Up ₦1,000</span>
              </button>
            </div>

            {/* Professional */}
            <div className="glass-card p-6 flex flex-col justify-between border-cyan-500/50 bg-cyan-500/5 relative shadow-xl shadow-cyan-500/10">
              <span className="absolute -top-3 right-4 badge-cyan font-bold">MOST POPULAR</span>
              <div>
                <h3 className="text-lg font-bold text-white">Professional</h3>
                <p className="text-xs text-slate-400 mt-1">For agencies and SaaS founders</p>
                <div className="mt-4 mb-6">
                  <span className="text-3xl font-extrabold text-cyan-400 font-heading">₦3,500</span>
                  <span className="text-xs text-slate-500 ml-1">/ 200 credits</span>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    <span>200 Renders + Custom Avatars</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    <span>4K Super-Resolution Upscaling</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    <span>Live Voice Recording Studio</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    <span>Brand Kit & Watermark Matrix</span>
                  </li>
                </ul>
              </div>
              <button onClick={onOpenPaystack} className="btn-primary w-full mt-6">
                <span>Top Up ₦3,500</span>
              </button>
            </div>

            {/* Enterprise */}
            <div className="glass-card p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-white">Enterprise</h3>
                <p className="text-xs text-slate-400 mt-1">For high-volume growth teams</p>
                <div className="mt-4 mb-6">
                  <span className="text-3xl font-extrabold text-white font-heading">₦15,000</span>
                  <span className="text-xs text-slate-500 ml-1">/ 1,000 credits</span>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>1,000 Multiplatform Renders</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>C2PA Cryptographic Signatures</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Batch Multi-Ratio Hub</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>REST API Access Token</span>
                  </li>
                </ul>
              </div>
              <button onClick={onOpenPaystack} className="btn-secondary w-full mt-6">
                <span>Top Up ₦15,000</span>
              </button>
            </div>

            {/* Unlimited */}
            <div className="glass-card p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-white">Unlimited Pro</h3>
                <p className="text-xs text-slate-400 mt-1">For enterprise scale</p>
                <div className="mt-4 mb-6">
                  <span className="text-3xl font-extrabold text-purple-400 font-heading">₦50,000</span>
                  <span className="text-xs text-slate-500 ml-1">/ 5,000 credits</span>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-400" />
                    <span>5,000 Credits (High Throughput)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-400" />
                    <span>Priority GPU Rendering Node</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-400" />
                    <span>Dedicated Solution Architect</span>
                  </li>
                </ul>
              </div>
              <button onClick={onOpenPaystack} className="btn-secondary w-full mt-6">
                <span>Top Up ₦50,000</span>
              </button>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="max-w-3xl mx-auto space-y-3">
            <h2 className="text-2xl font-bold text-white text-center mb-6 font-heading">
              Frequently Asked Questions
            </h2>
            {[
              {
                q: 'How does Paystack credit verification work?',
                a: 'When you initialize checkout, Paystack handles the secure transaction. Once completed, our server verifies the reference via HMAC SHA512 signature and automatically deposits the credits into your account balance in real-time.',
              },
              {
                q: 'Can I upload my own custom avatar photo or video?',
                a: 'Yes. In the Website-to-Video Studio, click "Upload Custom Avatar" to import your own spokesperson image or video, which is automatically saved to your Media Bin.',
              },
              {
                q: 'What is C2PA Provenance and Content Credentials?',
                a: 'C2PA is the global open standard for digital content authenticity. Omni Studio embeds cryptographic manifests containing author DIDs, AI model timestamps, and tamper-evident SHA256 hashes.',
              },
            ].map((faq, i) => (
              <div key={i} className="glass-card p-4 rounded-xl">
                <button
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full flex items-center justify-between text-left text-sm font-semibold text-slate-200"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform ${
                      activeFaq === i ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {activeFaq === i && (
                  <p className="text-xs text-slate-400 mt-2.5 leading-relaxed pt-2 border-t border-slate-800">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </main>
      )}

      {/* ═════════════════════════════════════════════════════════════════════════════════
          PAGE 9: DEVELOPER REST API & C2PA SPECS
      ═════════════════════════════════════════════════════════════════════════════════ */}
      {activePage === 'docs' && (
        <main className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="badge-cyan mb-3">DEVELOPER PLATFORM & REST API</span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading">
              API Documentation & C2PA Trust
            </h1>
            <p className="text-slate-400 mt-4 text-sm sm:text-base">
              Integrate Omni Studio video rendering, neural speech synthesis, and cryptographic provenance directly into your CI/CD and applications.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {/* cURL Example */}
            <div className="glass-card p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-cyan-400" />
                  <h3 className="text-sm font-bold text-white">Generate Video Scenes (cURL)</h3>
                </div>
                <span className="badge-cyan text-[10px]">POST /api/generate-video-scenes</span>
              </div>
              <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-cyan-300 font-mono overflow-x-auto leading-relaxed">
{`curl -X POST https://omni-studio.vercel.app/api/generate-video-scenes \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "url": "https://stripe.com",
    "avatarPreset": "elena",
    "aspectRatio": "16:9",
    "subtitleStyle": "kinetic-pop"
  }'`}
              </pre>
            </div>

            {/* Node.js / TypeScript Example */}
            <div className="glass-card p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-purple-400" />
                  <h3 className="text-sm font-bold text-white">Node.js SDK Integration</h3>
                </div>
                <span className="badge-purple text-[10px]">TypeScript</span>
              </div>
              <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-purple-300 font-mono overflow-x-auto leading-relaxed">
{`import { OmniStudioClient } from '@omnistudio/sdk';

const client = new OmniStudioClient({ apiKey: process.env.OMNI_KEY });
const video = await client.videos.createFromWebsite({
  url: 'https://github.com',
  layout: 'split-50-50',
  c2paSign: true,
});
console.log('Export URL:', video.downloadUrl);`}
              </pre>
            </div>
          </div>

          {/* C2PA Provenance Spec Box */}
          <div className="glass-card p-8 rounded-3xl border-emerald-500/40">
            <div className="flex items-center gap-3 mb-4">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
              <h2 className="text-xl font-bold text-white font-heading">
                Cryptographic C2PA Manifest Standard
              </h2>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Every video exported through Omni Studio can be cryptographically watermarked with an Ed25519-signed assertion manifest adhering to C2PA standards.
            </p>
            <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-emerald-400 font-mono overflow-x-auto">
{`{
  "@context": "https://c2pa.org/standards/manifest/v1",
  "title": "Website Explainer Video",
  "author": "did:c2pa:omni:briefgroup:enterprise-01",
  "signature": { "algorithm": "Ed25519", "verified": true },
  "assertions": [{
    "label": "c2pa.ai.metadata",
    "data": { "generatorModel": "Gemini 2.0 Flash + Neural TTS", "provenance": "Cryptographically Signed" }
  }]
}`}
            </pre>
          </div>
        </main>
      )}

      {/* ─── Global Footer ─── */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
              <Video className="w-4 h-4" />
            </div>
            <div>
              <span className="text-sm font-bold text-white font-heading">Omnimedia AI Studio Hub</span>
              <p className="text-[11px] text-slate-500">Enterprise media production by Brief Group</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-slate-400">
            <button onClick={() => onNavigatePage('home')} className="hover:text-cyan-400 transition-colors">Overview</button>
            <button onClick={() => onNavigatePage('website-video')} className="hover:text-cyan-400 transition-colors">Website to Video</button>
            <button onClick={() => onNavigatePage('trending-shorts')} className="hover:text-cyan-400 transition-colors">Viral Shorts</button>
            <button onClick={() => onNavigatePage('voice-audio')} className="hover:text-cyan-400 transition-colors">Audio Studio</button>
            <button onClick={() => onNavigatePage('gallery')} className="hover:text-cyan-400 transition-colors">Visual Hub</button>
            <button onClick={() => onNavigatePage('solutions')} className="hover:text-cyan-400 transition-colors">Solutions</button>
            <button onClick={() => onNavigatePage('pricing')} className="hover:text-cyan-400 transition-colors">Pricing</button>
            <button onClick={() => onNavigatePage('docs')} className="hover:text-cyan-400 transition-colors">Docs & C2PA</button>
          </div>

          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} Omnimedia Studio. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
