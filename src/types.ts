// ─── Scene & Video Types ───
export type AvatarPose = 'presenting' | 'analyzing' | 'explaining' | 'concluding' | 'welcoming';

export interface VideoScene {
  sceneNumber: number;
  title: string;
  duration: string;
  voiceScript: string;
  avatarPose: AvatarPose | string;
  visualizerCode: string;
  pitch?: number;
  rate?: number;
  bgmVolume?: number;
}

export type AspectRatio = '16:9' | '9:16' | '1:1' | '4:5';

export type SplitScreenLayout = 'pip' | 'split-50-50' | 'split-70-30';

export type WatermarkPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';

export type KineticSubtitleStyle = 
  | 'kinetic-pop' 
  | 'neon-glow' 
  | 'cyberpunk-highlight' 
  | 'classic-clean' 
  | 'minimalist';

export interface VideoProject {
  id: string;
  title: string;
  source: string;
  scenes: VideoScene[];
  createdAt: string;
  status: 'draft' | 'generating' | 'rendering' | 'exported';
  aspectRatio: AspectRatio;
  layout?: SplitScreenLayout;
}

// ─── Avatar Types ───
export interface AvatarProfile {
  id: string;
  name: string;
  title: string;
  role: string;
  imageUrl: string;
  isCustom?: boolean;
  tag: string;
  accentColor: string;
  voiceId?: string;
}

// ─── Voice & Audio Types ───
export type VoiceEmotion = 'Professional' | 'Hype' | 'Storyteller' | 'Friendly' | 'Energetic' | 'Calm' | 'Dramatic';

export type VoiceDialect = 
  | 'English (US)' 
  | 'English (UK)' 
  | 'English (AU)' 
  | 'English (NG)' 
  | 'English (IN)' 
  | 'English (CA)'
  | 'Spanish'
  | 'French'
  | 'German'
  | 'Japanese';

export interface VoiceProfile {
  id: string;
  name: string;
  language: string;
  dialect?: VoiceDialect;
  gender: 'male' | 'female' | 'neutral' | 'Male' | 'Female' | 'Neutral';
  emotion: VoiceEmotion;
  emotions?: VoiceEmotion[];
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
  waveformData?: number[];
  createdAt: string;
}

// ─── Media Types ───
export type MediaKind = 'video' | 'image' | 'audio' | 'avatar' | 'brand';

export interface MediaAsset {
  id: string;
  name: string;
  type?: MediaKind;
  kind: MediaKind;
  url: string;
  size: number;
  duration?: number;
  thumbnail?: string;
  folderId?: string;
  folder: string;
  tags: string[];
  createdAt?: string;
  addedAt?: string;
  selected?: boolean;
}

export interface MediaFolder {
  id: string;
  name: string;
  parentId: string | null;
  assetCount?: number;
  expanded?: boolean;
  assetIds: string[];
}

// ─── Brand Kit & C2PA Provenance Types ───
export interface C2PAMetadata {
  enabled: boolean;
  authorDid: string;
  claimGenerator: string;
  assertions: {
    aiModel: string;
    action: string;
    timestamp: string;
    sha256Hash: string;
    verifiedSignature: boolean;
  };
}

export interface BrandKit {
  id: string;
  name: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  fontHeading: string;
  fontBody: string;
  watermarkPosition: WatermarkPosition;
  watermarkOpacity: number;
  watermarkScale: number;
  logoUrl?: string;
  c2pa: C2PAMetadata;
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
  style: KineticSubtitleStyle;
  fontSize: number;
  position: 'top' | 'center' | 'bottom';
  fontColor: string;
  highlightColor: string;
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
export type ShortsPreset = 'Reddit Story' | 'Minecraft Gameplay' | 'AI Facts' | 'Fake Text Drama';

export interface TimelineClip {
  id: string;
  start: number;
  end?: number;
  duration: number;
  content: string;
  color?: string;
}

export interface TimelineTrack {
  id: string;
  type: 'video' | 'voice' | 'subtitles' | 'music';
  label: string;
  clips: TimelineClip[];
  muted: boolean;
  locked: boolean;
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
  name?: string;
  label: string;
  credits: number;
  price: number;
  currency: string;
  popular?: boolean;
  features?: string[];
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
  renderingStats: { date: string; count: number; avgTimeSec: number }[];
  exportHistory: { id: string; name: string; type: string; format: string; timestamp: string; size: string }[];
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
  subtitlePreset: KineticSubtitleStyle;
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
// ─── Visual Gallery & Curated Asset Types ───
export type VisualSource = 'unsplash' | 'pinterest' | 'google-web';

export interface VisualAssetItem {
  id: string;
  title: string;
  category: string;
  source: VisualSource;
  sourceLabel: string;
  imageUrl: string;
  thumbUrl: string;
  author: string;
  authorUrl?: string;
  aspectRatio: AspectRatio;
  tags: string[];
  dimensions?: string;
  description: string;
}

export interface CuratedVisualCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  count: number;
}

export interface WebsiteAnalysisResult {
  url: string;
  title: string;
  description: string;
  favicon?: string;
  ogImage?: string;
  brandColors?: string[];
  features: { title: string; desc: string }[];
  suggestedScript: string;
}

// ─── Navigation Types ───
export type AppMode = 'landing' | 'studio';

export type LandingPageViewId = 
  | 'home' 
  | 'website-video' 
  | 'trending-shorts' 
  | 'voice-audio' 
  | 'gallery' 
  | 'solutions' 
  | 'features' 
  | 'playground' 
  | 'pricing' 
  | 'docs';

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
  | 'ai-chatbot'
  | 'recent-activity';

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
  appMode: AppMode;
  landingPage: LandingPageViewId;
  currentView: ViewId;
  theme: 'dark' | 'light';
  credits: number;
  showTour: boolean;
  showGitHubDeploy: boolean;
  showPaystackCheckout: boolean;
  githubConnection: GitHubConnection;
}

