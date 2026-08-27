import React from 'react';
import { motion } from 'framer-motion';
import {
  LayoutGrid,
  ArrowRight,
  Play,
  Monitor,
  Smartphone,
  Square as SquareIcon,
  Sparkles,
  Zap,
  Globe,
  Layers,
} from 'lucide-react';
import { useStudioStore } from '../../store/studioStore';
import { useToast } from '../../context/ToastContext';
import type { AspectRatio } from '../../types';

interface TemplateItem {
  id: string;
  title: string;
  category: string;
  description: string;
  url: string;
  aspectRatio: AspectRatio;
  duration: string;
  scenesCount: number;
  imageUrl: string;
  avatarName: string;
  tags: string[];
  scriptPreview: string;
}

const TEMPLATES: TemplateItem[] = [
  {
    id: 'tmpl-saas',
    title: 'SaaS Product Walkthrough & Demo',
    category: 'Software & Technology',
    description: 'Crisp, modern product walkthrough designed for high-converting SaaS landing pages and lead generation.',
    url: 'https://stripe.com',
    aspectRatio: '16:9',
    duration: '0:35',
    scenesCount: 4,
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
    avatarName: 'Elena Rostova',
    tags: ['SaaS', 'Fintech', '16:9 Landscape', 'Enterprise'],
    scriptPreview: 'Discover the next generation of automated digital workflows engineered for speed and reliability.',
  },
  {
    id: 'tmpl-ecommerce',
    title: 'E-Commerce Product Showcase',
    category: 'Retail & Brands',
    description: 'Dynamic product unboxing and feature breakdown tailored for social feeds, Shopify stores, and ad campaigns.',
    url: 'https://allbirds.com',
    aspectRatio: '9:16',
    duration: '0:28',
    scenesCount: 3,
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80',
    avatarName: 'Amara Diallo',
    tags: ['E-Commerce', 'Shopify', '9:16 Vertical', 'TikTok & Reels'],
    scriptPreview: 'Step into sustainable comfort with precision-crafted materials designed for all-day performance.',
  },
  {
    id: 'tmpl-portfolio',
    title: 'Agency & Creative Portfolio Tour',
    category: 'Design & Agency',
    description: 'Elegant visual walkthrough showcasing case studies, client results, and agency capabilities.',
    url: 'https://framer.com',
    aspectRatio: '16:9',
    duration: '0:40',
    scenesCount: 4,
    imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80',
    avatarName: 'Sophia Laurent',
    tags: ['Portfolio', 'Design', 'Case Studies', 'Agency'],
    scriptPreview: 'We craft immersive digital identities and bespoke design systems for world-class visionary brands.',
  },
  {
    id: 'tmpl-github',
    title: 'GitHub Open Source Repo Walkthrough',
    category: 'Developer Tools',
    description: 'Fast-paced developer tour breaking down repository architecture, quick-start commands, and star traction.',
    url: 'https://github.com',
    aspectRatio: '16:9',
    duration: '0:30',
    scenesCount: 3,
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
    avatarName: 'Marcus Vance',
    tags: ['GitHub', 'Open Source', 'TypeScript', 'DevTools'],
    scriptPreview: 'Introducing an ultra-fast, type-safe framework built to accelerate modern full-stack development.',
  },
  {
    id: 'tmpl-mobile',
    title: 'Mobile App Launch & Feature Teaser',
    category: 'Mobile & Consumer',
    description: 'Vertical social teaser highlighting gestures, app screens, and app store download call-to-actions.',
    url: 'https://notion.so',
    aspectRatio: '9:16',
    duration: '0:25',
    scenesCount: 3,
    imageUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&auto=format&fit=crop&q=80',
    avatarName: 'Alex Chen',
    tags: ['Mobile App', 'iOS', 'Android', '9:16 Vertical'],
    scriptPreview: 'All your thoughts, docs, and projects united in one powerful workspace on your mobile device.',
  },
  {
    id: 'tmpl-square',
    title: 'LinkedIn & Social Thought Leadership',
    category: 'Social Marketing',
    description: '1:1 Square square explainer formatted for maximum organic reach and readability on LinkedIn feeds.',
    url: 'https://linear.app',
    aspectRatio: '1:1',
    duration: '0:32',
    scenesCount: 4,
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
    avatarName: 'David Okafor',
    tags: ['LinkedIn', 'B2B', '1:1 Square', 'Thought Leadership'],
    scriptPreview: 'How high-velocity engineering teams eliminate bottlenecks and ship game-changing software.',
  },
];

export default function TemplateGalleryView() {
  const {
    setUrlInput,
    setAspectRatio,
    setWizardStep,
    setCurrentTab,
    setGeneratedScript,
  } = useStudioStore();

  const { addToast } = useToast();

  const handleApplyTemplate = (tmpl: TemplateItem) => {
    setUrlInput(tmpl.url);
    setAspectRatio(tmpl.aspectRatio);
    setGeneratedScript(tmpl.scriptPreview);
    setWizardStep(3);
    setCurrentTab('studio');
    addToast('success', `Applied "${tmpl.title}" template to Studio!`);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header Banner */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-coral-50 border border-coral-200/80 text-coral-700 text-xs font-semibold">
          <LayoutGrid className="w-3.5 h-3.5 text-coral-500" />
          <span>Pre-Built Video Presentation Styles</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-heading">
          Template Gallery
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Select from production-tested templates optimized for SaaS, E-Commerce, Developer Walkthroughs, and Social Ads.
        </p>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TEMPLATES.map((tmpl) => (
          <motion.div
            key={tmpl.id}
            whileHover={{ y: -4 }}
            className="warm-card overflow-hidden flex flex-col justify-between group shadow-warm-sm hover:shadow-warm-lg transition-all"
          >
            {/* Image Preview Banner */}
            <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
              <img
                src={tmpl.imageUrl}
                alt={tmpl.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

              {/* Badges Overlay */}
              <div className="absolute top-3 left-3 flex items-center gap-1.5">
                <span className="badge-coral bg-white/95 text-[10px] shadow-sm">
                  {tmpl.aspectRatio}
                </span>
                <span className="badge-slate bg-black/70 text-white text-[10px] border-none">
                  {tmpl.duration}
                </span>
              </div>

              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                <span className="font-semibold truncate">{tmpl.category}</span>
                <span className="text-[10px] text-white/80">{tmpl.scenesCount} Scenes</span>
              </div>
            </div>

            {/* Card Body */}
            <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900 font-heading leading-snug group-hover:text-coral-600 transition-colors">
                  {tmpl.title}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {tmpl.description}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {tmpl.tags.map((tag) => (
                  <span key={tag} className="text-[10px] px-2 py-0.5 rounded-md bg-cream-200 text-slate-700 font-medium">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-500 font-medium">Host: {tmpl.avatarName}</span>
                <button
                  onClick={() => handleApplyTemplate(tmpl)}
                  className="btn-coral text-xs py-1.5 px-3.5 shadow-sm"
                >
                  <span>Use Template</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
