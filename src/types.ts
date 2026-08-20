// ─── Scene & Video Types ───
export interface VideoScene {
  sceneNumber: number;
  title: string;
  duration: string;
  voiceScript: string;
  avatarPose: 'presenting' | 'analyzing' | 'explaining' | 'concluding' | 'welcoming' | string;
  visualizerCode: string;
}

export type AspectRatio = '16:9' | '9:16' | '1:1' | '4:5';

export interface VideoProject {
  id: string;
  title: string;
  source: string;
  scenes: VideoScene[];
  createdAt: string;
  status: 'draft' | 'generating' | 'rendering' | 'exported';
  aspectRatio: AspectRatio;
}

// ─── Voice & Audio Types ───
export type VoiceEmotion = 'hype' | 'storyteller' | 'energetic' | 'professional' | 'calm' | 'dramatic';

export interface VoiceProfile {
  id: string;
  name: string;
  language: string;
  gender: 'male' | 'female' | 'neutral';
  emotion: VoiceEmotion;
  sampleRate: number;
  accent?: string;
  previewUrl?: string;
}

export type NeuralVoice = VoiceProfile;

export interface AudioRecording {
  id: string;
  name: string;
  blob?: Blob;
  url: string;
  duration: number;
  waveformData: number[];
  createdAt: string;
}

// ─── Media Types ───
export type MediaKind = 'video' | 'image' | 'audio';

export interface MediaAsset {
  id: string;
  name: string;
  type: MediaKind;
  kind?: MediaKind;
  url: string;
  size: number;
  duration?: number;
  thumbnail?: string;
  folderId: string;
  folder?: string;
  tags: string[];
  createdAt: string;
  selected: boolean;
}

export interface MediaFolder {
  id: string;
  name: string;
  parentId: string | null;
  assetCount: number;
  expanded: boolean;
  assetIds?: string[];
}

// ─── Brand Kit Types ───
export interface BrandKit {
  id: string;
  name: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  watermarkPosition: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';
  watermarkOpacity: number;
  fontHeading: string;
  fontBody: string;
  logoUrl?: string;
}

// ─── Template & Batch Types ───
export interface ExportPreset {
  id: string;
  name: string;
  ratio: AspectRatio;
  resolution: string;
  selected: boolean;
}

export interface SubtitlePreset {
  id: string;
  name: string;
  style: 'kinetic-yellow' | 'neon-glow' | 'cyberpunk' | 'classic' | 'minimal';
  fontSize: number;
  position: 'top' | 'center' | 'bottom';
}

export interface BatchExportJob {
  id: string;
  title: string;
  format: string;
  resolution: string;
  progress: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  fileSize?: string;
  downloadUrl?: string;
  createdAt: string;
}

// ─── Shorts Types ───
export interface ShortsPreset {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  tracks: TimelineTrack[];
}

export interface TimelineTrack {
  id: string;
  type: 'video' | 'voice' | 'subtitles' | 'music';
  label: string;
  clips: TimelineClip[];
  muted: boolean;
  locked: boolean;
}

export interface TimelineClip {
  id: string;
  start: number;
  end: number;
  duration?: number;
  content: string;
  color: string;
}

// ─── Payment Types ───
export interface PaystackTransaction {
  reference: string;
  status: 'pending' | 'success' | 'failed';
  amount: number;
  currency: string;
  email: string;
  credits: number;
  createdAt: string;
}

export interface CreditTier {
  id: string;
  name: string;
  label?: string;
  credits: number;
  price: number;
  currency: string;
  popular: boolean;
}

// ─── GitHub Types ───
export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  fullName?: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  private: boolean;
  html_url: string;
  htmlUrl?: string;
  cloneUrl?: string;
  default_branch: string;
  defaultBranch?: string;
  updated_at: string;
  updatedAt?: string;
}

export interface GitHubConnection {
  connected: boolean;
  username?: string;
  avatarUrl?: string;
  accessToken?: string;
  token?: string;
  selectedRepo?: GitHubRepo | null;
  repos: GitHubRepo[];
}

// ─── Analytics Types ───
export interface AnalyticsData {
  totalViews: number;
  engagementRate: number;
  totalExports: number;
  creditsUsed: number;
  dailyViews: { date: string; views: number }[];
  platformBreakdown: { platform: string; views: number; color: string }[];
}

// ─── Trust & Safety Types ───
export interface SafetyCheck {
  id: string;
  name: string;
  status: 'passed' | 'warning' | 'failed' | 'pending';
  details: string;
  timestamp: string;
}

// ─── Enhancement Types ───
export interface EnhancementSettings {
  upscale4k: boolean;
  noiseRemoval: boolean;
  subtitlePreset: SubtitlePreset['style'];
  lutFilter: string;
  brightness: number;
  contrast: number;
  saturation: number;
}

// ─── System Status Types ───
export type DiagnosticStatus = 'online' | 'offline' | 'degraded';

export interface SystemDiagnostic {
  service: string;
  status: DiagnosticStatus;
  latency: number;
  lastChecked: string;
}

// ─── Navigation Types ───
export type ViewId =
  | 'website-video'
  | 'trending-shorts'
  | 'voice-audio'
  | 'media-bin'
  | 'brand-kit'
  | 'editing-suite'
  | 'templates-batch'
  | 'analytics'
  | 'trust-safety'
  | 'settings'
  | 'chatbot'
  | 'ai-chatbot'
  | 'recent-activity'
  | 'distribution';

// ─── Toast Types ───
export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
  duration?: number;
}

// ─── App State ───
export interface AppState {
  currentView: ViewId;
  theme: 'dark' | 'light';
  credits: number;
  showTour: boolean;
  showGitHubDeploy: boolean;
  showPaystackCheckout: boolean;
  githubConnection: GitHubConnection;
}
