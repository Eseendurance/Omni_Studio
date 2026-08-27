import { create } from 'zustand';
import type { AspectRatio, AvatarProfile, VideoScene } from '../types';

export interface ScrapedWebsiteData {
  url: string;
  domain: string;
  brandName: string;
  title: string;
  description: string;
  logoUrl: string;
  ogImage: string;
  primaryColors: string[];
  screenshots: string[];
  features: { title: string; desc: string }[];
  suggestedScript: string;
}

export interface VideoProjectItem {
  id: string;
  title: string;
  url: string;
  aspectRatio: AspectRatio;
  duration: string;
  scenesCount: number;
  avatarName: string;
  avatarImage: string;
  voiceName: string;
  thumbnailUrl: string;
  downloadUrl?: string;
  createdAt: string;
  status: 'draft' | 'rendered' | 'ready';
}

export interface CustomAvatar {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  isCustom: boolean;
  videoUrl?: string;
}

export interface StudioState {
  // Wizard step (1: Input & Scrape, 2: Avatar & Voice, 3: Storyboard & Preview)
  wizardStep: 1 | 2 | 3;
  setWizardStep: (step: 1 | 2 | 3) => void;

  // Active workspace tab
  currentTab: 'studio' | 'templates' | 'history' | 'brand-kit' | 'gallery';
  setCurrentTab: (tab: 'studio' | 'templates' | 'history' | 'brand-kit' | 'gallery') => void;

  // Step 1: Input & Scraping
  urlInput: string;
  setUrlInput: (url: string) => void;
  isScraping: boolean;
  setIsScraping: (val: boolean) => void;
  scrapedData: ScrapedWebsiteData | null;
  setScrapedData: (data: ScrapedWebsiteData | null) => void;

  // Step 2: Avatar, Voice & Script
  selectedAvatar: AvatarProfile | CustomAvatar;
  setSelectedAvatar: (avatar: AvatarProfile | CustomAvatar) => void;
  customAvatars: CustomAvatar[];
  addCustomAvatar: (avatar: CustomAvatar) => void;

  selectedVoice: 'warm' | 'professional' | 'energetic' | 'custom-recorded' | 'custom-upload';
  setSelectedVoice: (voice: 'warm' | 'professional' | 'energetic' | 'custom-recorded' | 'custom-upload') => void;
  recordedAudioBlob: Blob | null;
  recordedAudioUrl: string | null;
  setRecordedAudio: (blob: Blob | null, url: string | null) => void;
  uploadedAudioName: string | null;
  setUploadedAudioName: (name: string | null) => void;

  generatedScript: string;
  setGeneratedScript: (script: string) => void;

  // Step 3: Storyboard & Preview
  scenes: VideoScene[];
  setScenes: (scenes: VideoScene[]) => void;
  updateScene: (index: number, updated: Partial<VideoScene>) => void;
  addScene: () => void;
  removeScene: (index: number) => void;
  activeSceneIndex: number;
  setActiveSceneIndex: (index: number) => void;

  aspectRatio: AspectRatio;
  setAspectRatio: (ratio: AspectRatio) => void;
  isPlaying: boolean;
  setIsPlaying: (val: boolean) => void;

  // Video Exporting
  isExporting: boolean;
  exportProgress: number;
  startExport: () => Promise<void>;
  exportedVideoUrl: string | null;
  showExportModal: boolean;
  setShowExportModal: (val: boolean) => void;

  // Brand Kit Customization
  brandKit: {
    logoUrl: string;
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
    fontName: string;
  };
  setBrandKit: (kit: Partial<StudioState['brandKit']>) => void;

  // Dashboard History
  projectHistory: VideoProjectItem[];
  saveCurrentToHistory: () => void;
  loadProjectFromHistory: (project: VideoProjectItem) => void;
}

export const DEFAULT_AVATARS: AvatarProfile[] = [
  {
    id: 'av-elena',
    name: 'Elena Rostova',
    title: 'Enterprise Host',
    role: 'Global Spokesperson',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=85',
    tag: 'Warm & Professional',
    accentColor: '#FF6B4A',
  },
  {
    id: 'av-marcus',
    name: 'Marcus Vance',
    title: 'Tech Architect',
    role: 'Developer Lead',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=85',
    tag: 'Authoritative',
    accentColor: '#1E293B',
  },
  {
    id: 'av-amara',
    name: 'Amara Diallo',
    title: 'Product Growth',
    role: 'Conversion Lead',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=85',
    tag: 'Friendly & Dynamic',
    accentColor: '#10B981',
  },
  {
    id: 'av-alex',
    name: 'Alex Chen',
    title: 'Creative Evangelist',
    role: 'Storyteller',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=85',
    tag: 'Energetic Storyteller',
    accentColor: '#F59E0B',
  },
  {
    id: 'av-sophia',
    name: 'Sophia Laurent',
    title: 'Executive Advisor',
    role: 'Client Partner',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&auto=format&fit=crop&q=85',
    tag: 'Empathetic & Calm',
    accentColor: '#E85230',
  },
  {
    id: 'av-david',
    name: 'David Okafor',
    title: 'Solutions Director',
    role: 'Global Presenter',
    imageUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500&auto=format&fit=crop&q=85',
    tag: 'High Energy',
    accentColor: '#FF6B4A',
  },
];

export const INITIAL_PROJECT_HISTORY: VideoProjectItem[] = [
  {
    id: 'proj-1',
    title: 'Stripe — Modern Global Payments Walkthrough',
    url: 'https://stripe.com',
    aspectRatio: '16:9',
    duration: '0:34',
    scenesCount: 4,
    avatarName: 'Elena Rostova',
    avatarImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
    voiceName: 'Warm Narrator (Aria)',
    thumbnailUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80',
    downloadUrl: '#',
    createdAt: '2 hours ago',
    status: 'ready',
  },
  {
    id: 'proj-2',
    title: 'Linear — Streamlined Issue Tracking & Sprints',
    url: 'https://linear.app',
    aspectRatio: '9:16',
    duration: '0:28',
    scenesCount: 3,
    avatarName: 'Marcus Vance',
    avatarImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    voiceName: 'Professional Host (Marcus)',
    thumbnailUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80',
    downloadUrl: '#',
    createdAt: 'Yesterday',
    status: 'ready',
  },
  {
    id: 'proj-3',
    title: 'Airbnb — Next-Generation Stay Experiences',
    url: 'https://airbnb.com',
    aspectRatio: '1:1',
    duration: '0:42',
    scenesCount: 4,
    avatarName: 'Amara Diallo',
    avatarImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
    voiceName: 'Energetic Storyteller (Amara)',
    thumbnailUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&auto=format&fit=crop&q=80',
    downloadUrl: '#',
    createdAt: '3 days ago',
    status: 'ready',
  },
];

export const INITIAL_DEFAULT_SCENES: VideoScene[] = [
  {
    sceneNumber: 1,
    title: 'Welcome & Value Proposition',
    duration: '0:08',
    voiceScript: 'Welcome to this product showcase. Discover an effortless way to create, automate, and share high-impact explainer videos in minutes.',
    avatarPose: 'welcoming',
    visualizerCode: 'hero-value-proposition',
    pitch: 1.0,
    rate: 1.05,
    bgmVolume: 0.2,
  },
  {
    sceneNumber: 2,
    title: 'Core Platform Engine',
    duration: '0:10',
    voiceScript: 'Engineered for seamless performance, the platform analyzes any web URL and orchestrates realistic presenters with dynamic subtitles.',
    avatarPose: 'presenting',
    visualizerCode: 'feature-architecture-grid',
    pitch: 1.0,
    rate: 1.0,
    bgmVolume: 0.25,
  },
  {
    sceneNumber: 3,
    title: 'Interactive Feature Highlights',
    duration: '0:09',
    voiceScript: 'Explore real-time visual synchronizations, custom presenter uploads, and authentic voice recording tailored for every channel.',
    avatarPose: 'explaining',
    visualizerCode: 'interactive-checkout-flow',
    pitch: 1.02,
    rate: 1.05,
    bgmVolume: 0.25,
  },
  {
    sceneNumber: 4,
    title: 'Get Started & Call to Action',
    duration: '0:08',
    voiceScript: 'Ready to bring your website to life? Launch your campaign today and start creating unforgettable video experiences with Omni Studio.',
    avatarPose: 'concluding',
    visualizerCode: 'conversion-call-to-action',
    pitch: 1.0,
    rate: 1.08,
    bgmVolume: 0.3,
  },
];

export const useStudioStore = create<StudioState>((set, get) => ({
  wizardStep: 1,
  setWizardStep: (step) => set({ wizardStep: step }),

  currentTab: 'studio',
  setCurrentTab: (tab) => set({ currentTab: tab }),

  urlInput: 'https://stripe.com',
  setUrlInput: (url) => set({ urlInput: url }),
  isScraping: false,
  setIsScraping: (val) => set({ isScraping: val }),
  scrapedData: null,
  setScrapedData: (data) => set({ scrapedData: data }),

  selectedAvatar: DEFAULT_AVATARS[0],
  setSelectedAvatar: (avatar) => set({ selectedAvatar: avatar }),
  customAvatars: [],
  addCustomAvatar: (avatar) =>
    set((state) => ({
      customAvatars: [avatar, ...state.customAvatars],
      selectedAvatar: avatar,
    })),

  selectedVoice: 'warm',
  setSelectedVoice: (voice) => set({ selectedVoice: voice }),
  recordedAudioBlob: null,
  recordedAudioUrl: null,
  setRecordedAudio: (blob, url) => set({ recordedAudioBlob: blob, recordedAudioUrl: url }),
  uploadedAudioName: null,
  setUploadedAudioName: (name) => set({ uploadedAudioName: name }),

  generatedScript:
    "Welcome to this product showcase. Discover an effortless way to create, automate, and share high-impact explainer videos in minutes.",
  setGeneratedScript: (script) => set({ generatedScript: script }),

  scenes: INITIAL_DEFAULT_SCENES,
  setScenes: (scenes) => set({ scenes }),
  updateScene: (index, updated) =>
    set((state) => {
      const newScenes = [...state.scenes];
      if (newScenes[index]) {
        newScenes[index] = { ...newScenes[index], ...updated };
      }
      return { scenes: newScenes };
    }),
  addScene: () =>
    set((state) => {
      const nextNum = state.scenes.length + 1;
      const newScene: VideoScene = {
        sceneNumber: nextNum,
        title: `Scene ${nextNum}: Key Highlight`,
        duration: '0:08',
        voiceScript: `Here is another powerful feature of the platform designed to elevate your brand presence.`,
        avatarPose: 'explaining',
        visualizerCode: 'feature-architecture-grid',
        pitch: 1.0,
        rate: 1.05,
      };
      return { scenes: [...state.scenes, newScene] };
    }),
  removeScene: (index) =>
    set((state) => {
      if (state.scenes.length <= 1) return state;
      const newScenes = state.scenes
        .filter((_, i) => i !== index)
        .map((sc, i) => ({ ...sc, sceneNumber: i + 1 }));
      return {
        scenes: newScenes,
        activeSceneIndex: Math.min(state.activeSceneIndex, newScenes.length - 1),
      };
    }),
  activeSceneIndex: 0,
  setActiveSceneIndex: (index) => set({ activeSceneIndex: index }),

  aspectRatio: '16:9',
  setAspectRatio: (ratio) => set({ aspectRatio: ratio }),
  isPlaying: false,
  setIsPlaying: (val) => set({ isPlaying: val }),

  isExporting: false,
  exportProgress: 0,
  exportedVideoUrl: null,
  showExportModal: false,
  setShowExportModal: (val) => set({ showExportModal: val }),

  startExport: async () => {
    set({ isExporting: true, exportProgress: 10, showExportModal: true });
    
    // Smooth progress simulation
    for (let p = 20; p <= 100; p += 15) {
      await new Promise((resolve) => setTimeout(resolve, 350));
      set({ exportProgress: Math.min(100, p) });
    }

    const { urlInput, aspectRatio, scenes, selectedAvatar, selectedVoice, saveCurrentToHistory } = get();
    const fakeBlobUrl = 'https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-code-42358-large.mp4';
    
    set({
      isExporting: false,
      exportProgress: 100,
      exportedVideoUrl: fakeBlobUrl,
    });

    saveCurrentToHistory();
  },

  brandKit: {
    logoUrl: '/logo.svg',
    primaryColor: '#FF6B4A',
    secondaryColor: '#1E293B',
    accentColor: '#10B981',
    fontName: 'Plus Jakarta Sans',
  },
  setBrandKit: (kit) =>
    set((state) => ({
      brandKit: { ...state.brandKit, ...kit },
    })),

  projectHistory: INITIAL_PROJECT_HISTORY,
  saveCurrentToHistory: () =>
    set((state) => {
      const newProj: VideoProjectItem = {
        id: `proj-${Date.now()}`,
        title: state.scrapedData?.title || `Explainer for ${state.urlInput}`,
        url: state.urlInput,
        aspectRatio: state.aspectRatio,
        duration: '0:35',
        scenesCount: state.scenes.length,
        avatarName: state.selectedAvatar.name,
        avatarImage: state.selectedAvatar.imageUrl,
        voiceName: state.selectedVoice,
        thumbnailUrl:
          state.scrapedData?.ogImage ||
          'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80',
        downloadUrl: '#',
        createdAt: 'Just now',
        status: 'ready',
      };
      return { projectHistory: [newProj, ...state.projectHistory] };
    }),

  loadProjectFromHistory: (project) =>
    set({
      urlInput: project.url,
      aspectRatio: project.aspectRatio,
      wizardStep: 3,
      currentTab: 'studio',
    }),
}));
