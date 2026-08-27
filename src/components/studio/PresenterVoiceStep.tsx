import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Mic,
  MicOff,
  Upload,
  Play,
  Pause,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  RefreshCw,
  Check,
  Plus,
  Volume2,
  VolumeX,
  FileAudio,
  Camera,
  Layers,
  X,
  CheckCircle2,
  Sliders,
} from 'lucide-react';
import { useStudioStore, DEFAULT_AVATARS, type CustomAvatar } from '../../store/studioStore';
import { useToast } from '../../context/ToastContext';

export default function PresenterVoiceStep() {
  const {
    selectedAvatar,
    setSelectedAvatar,
    customAvatars,
    addCustomAvatar,
    selectedVoice,
    setSelectedVoice,
    recordedAudioBlob,
    recordedAudioUrl,
    setRecordedAudio,
    uploadedAudioName,
    setUploadedAudioName,
    generatedScript,
    setGeneratedScript,
    scrapedData,
    setWizardStep,
    scenes,
    setScenes,
  } = useStudioStore();

  const { addToast } = useToast();

  // Custom Avatar Modal
  const [showUploadAvatarModal, setShowUploadAvatarModal] = useState(false);
  const [customAvatarName, setCustomAvatarName] = useState('');
  const [customAvatarRole, setCustomAvatarRole] = useState('Custom Presenter');
  const [customAvatarPreview, setCustomAvatarPreview] = useState<string | null>(null);

  // Audio Recording State (Web Audio API)
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [isPlayingRecording, setIsPlayingRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordingTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);

  // Script tone & regenerating state
  const [scriptTone, setScriptTone] = useState<'conversational' | 'authoritative' | 'hype' | 'storyteller'>('conversational');
  const [isRegeneratingScript, setIsRegeneratingScript] = useState(false);

  // Clean up recording timer
  useEffect(() => {
    return () => {
      if (recordingTimerRef.current) clearInterval(recordingTimerRef.current);
    };
  }, []);

  // Web Audio API Recording Handler
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const audioUrl = URL.createObjectURL(audioBlob);
        setRecordedAudio(audioBlob, audioUrl);
        setSelectedVoice('custom-recorded');
        addToast('success', 'Custom voiceover recorded successfully!');
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingSeconds(0);

      recordingTimerRef.current = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } catch {
      addToast('error', 'Microphone access denied or not supported');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach((track) => track.stop());
      setIsRecording(false);
      if (recordingTimerRef.current) clearInterval(recordingTimerRef.current);
    }
  };

  // Audio File Upload
  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const audioUrl = URL.createObjectURL(file);
      setRecordedAudio(file, audioUrl);
      setUploadedAudioName(file.name);
      setSelectedVoice('custom-upload');
      addToast('success', `Loaded audio track: ${file.name}`);
    }
  };

  // Avatar Upload Handler
  const handleAvatarFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setCustomAvatarPreview(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const saveCustomAvatar = () => {
    if (!customAvatarPreview) {
      addToast('error', 'Please select or upload a photo of yourself');
      return;
    }

    const newAvatar: CustomAvatar = {
      id: `custom-av-${Date.now()}`,
      name: customAvatarName.trim() || 'My Custom Avatar',
      role: customAvatarRole.trim() || 'Spokesperson',
      imageUrl: customAvatarPreview,
      isCustom: true,
    };

    addCustomAvatar(newAvatar);
    setShowUploadAvatarModal(false);
    setCustomAvatarPreview(null);
    setCustomAvatarName('');
    addToast('success', `Created custom presenter: ${newAvatar.name}!`);
  };

  // Regenerate Script with Gemini 2.0 / smart AI fallback
  const handleRegenerateScript = async () => {
    setIsRegeneratingScript(true);
    const domain = scrapedData?.domain || 'this platform';

    try {
      const res = await fetch('/api/ai/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: scrapedData?.title || domain,
          format: scriptTone,
          targetAudience: 'general creators and customers',
        }),
      });

      const data = await res.json();
      if (data.script?.fullScript) {
        setGeneratedScript(data.script.fullScript);
        addToast('success', 'Generated fresh video script!');
      }
    } catch {
      // High converting fallback script
      const scriptVariations = {
        conversational: `Welcome to ${domain}! If you've been looking for a modern, effortless way to streamline your workflows and scale your output, you're in the right place. Built on fast, reliable cloud architecture, it gives you everything you need in one intuitive studio. Try it today!`,
        authoritative: `${domain} represents the benchmark in enterprise multimedia automation. By fusing precision cloud infrastructure with real-time video compositing, teams eliminate manual production overhead while guaranteeing verified digital authenticity. Launch your trial now.`,
        hype: `Stop scrolling if you want to know how the best creators build high-converting videos in seconds! Meet ${domain} — the all-in-one studio engine that transforms websites into viral video campaigns instantly. Check it out right now!`,
        storyteller: `Every great brand has a story, but telling it at scale used to take weeks. With ${domain}, your website becomes a dynamic living narrative presented by realistic avatars with authentic voice narration. Welcome to the future of storytelling.`,
      };

      setGeneratedScript(scriptVariations[scriptTone]);
      addToast('success', 'Regenerated script with selected tone!');
    } finally {
      setIsRegeneratingScript(false);
    }
  };

  // Audition AI Voice preset
  const handleAuditionPreset = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.02;
      window.speechSynthesis.speak(utterance);
      addToast('info', 'Auditioning voice synthesis...');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      {/* Header Banner */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-coral-50 border border-coral-200/80 text-coral-700 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-coral-500" />
          <span>Step 2: Presenter, Voice & Narration Config</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-heading">
          Choose Your Presenter & Voice
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Select an AI avatar host or upload your own likeness. Record your real voice, upload an audio track, or choose from warm neural voice profiles.
        </p>
      </div>

      {/* ─── SECTION 1: AVATAR SELECTOR ─── */}
      <div className="warm-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 font-heading">
              1. Choose Video Presenter / Avatar
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Select an AI spokesperson or upload a photo/video of yourself
            </p>
          </div>

          <button
            onClick={() => setShowUploadAvatarModal(true)}
            className="btn-warm-soft px-4 py-2"
          >
            <Plus className="w-4 h-4 text-coral-600" />
            <span>+ Upload Your Avatar</span>
          </button>
        </div>

        {/* Avatar Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {/* Custom Avatars First */}
          {customAvatars.map((av) => (
            <button
              key={av.id}
              onClick={() => setSelectedAvatar(av)}
              className={`p-3 rounded-2xl border text-left transition-all relative overflow-hidden group ${
                selectedAvatar.id === av.id
                  ? 'border-coral-500 bg-coral-50/40 shadow-warm-md ring-2 ring-coral-500/20'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="w-full aspect-square rounded-xl overflow-hidden bg-slate-100 mb-2.5 relative">
                <img src={av.imageUrl} alt={av.name} className="w-full h-full object-cover" />
                <span className="absolute top-2 left-2 badge-coral text-[9px] px-1.5 py-0 bg-white/90">
                  Custom
                </span>
                {selectedAvatar.id === av.id && (
                  <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-coral-500 text-white flex items-center justify-center shadow-sm">
                    <Check className="w-3 h-3" />
                  </div>
                )}
              </div>
              <p className="text-xs font-bold text-slate-900 truncate">{av.name}</p>
              <p className="text-[10px] text-slate-500 truncate">{av.role}</p>
            </button>
          ))}

          {/* Default Preset Avatars */}
          {DEFAULT_AVATARS.map((av) => (
            <button
              key={av.id}
              onClick={() => setSelectedAvatar(av)}
              className={`p-3 rounded-2xl border text-left transition-all relative overflow-hidden group ${
                selectedAvatar.id === av.id
                  ? 'border-coral-500 bg-coral-50/40 shadow-warm-md ring-2 ring-coral-500/20'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="w-full aspect-square rounded-xl overflow-hidden bg-slate-100 mb-2.5 relative">
                <img src={av.imageUrl} alt={av.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                {selectedAvatar.id === av.id && (
                  <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-coral-500 text-white flex items-center justify-center shadow-sm">
                    <Check className="w-3 h-3" />
                  </div>
                )}
              </div>
              <p className="text-xs font-bold text-slate-900 truncate">{av.name}</p>
              <p className="text-[10px] text-coral-600 font-medium truncate">{av.tag}</p>
            </button>
          ))}
        </div>
      </div>

      {/* ─── SECTION 2: VOICE & NARRATION OPTIONS ─── */}
      <div className="warm-card p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900 font-heading">
            2. Voice & Narration Method
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Use studio neural voice presets, record your real microphone, or upload an audio track
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Option A: Preset AI Voices */}
          <div
            onClick={() => setSelectedVoice('warm')}
            className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-3 ${
              selectedVoice === 'warm' || selectedVoice === 'professional' || selectedVoice === 'energetic'
                ? 'border-coral-500 bg-coral-50/20 shadow-warm-sm'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-coral-100 flex items-center justify-center text-coral-600">
                <Volume2 className="w-5 h-5" />
              </div>
              {(selectedVoice === 'warm' || selectedVoice === 'professional' || selectedVoice === 'energetic') && (
                <span className="badge-coral">Active</span>
              )}
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Preset Neural Voices</h3>
              <p className="text-xs text-slate-500 mt-1">Warm, professional studio-quality voices</p>
            </div>

            {/* Voice Pill Selector */}
            <div className="space-y-1.5 pt-2">
              {[
                { id: 'warm', label: 'Warm Narrator (Elena)' },
                { id: 'professional', label: 'Professional Host (Marcus)' },
                { id: 'energetic', label: 'Energetic Storyteller (Amara)' },
              ].map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedVoice(v.id as any);
                    handleAuditionPreset(v.label);
                  }}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium border flex items-center justify-between transition-colors ${
                    selectedVoice === v.id
                      ? 'border-coral-400 bg-coral-100/60 text-coral-800 font-semibold'
                      : 'border-slate-200 text-slate-700 bg-white hover:bg-slate-50'
                  }`}
                >
                  <span>{v.label}</span>
                  <Play className="w-3 h-3 text-coral-500" />
                </button>
              ))}
            </div>
          </div>

          {/* Option B: Record My Voice (Web Audio API) */}
          <div
            className={`p-5 rounded-2xl border transition-all space-y-3 ${
              selectedVoice === 'custom-recorded'
                ? 'border-coral-500 bg-coral-50/20 shadow-warm-sm'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700">
                <Mic className="w-5 h-5" />
              </div>
              {selectedVoice === 'custom-recorded' && <span className="badge-amber">Active</span>}
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Record My Voice</h3>
              <p className="text-xs text-slate-500 mt-1">Narrate directly using your microphone</p>
            </div>

            {/* Recorder Controls */}
            <div className="pt-2 space-y-3">
              {isRecording ? (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 space-y-2 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                    <span className="text-xs font-bold text-red-600 font-mono">
                      Recording: {recordingSeconds}s
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={stopRecording}
                    className="w-full py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold transition-colors"
                  >
                    Stop & Save Voiceover
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={startRecording}
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-sm"
                >
                  <Mic className="w-4 h-4 text-amber-400" />
                  <span>Start Recording Mic</span>
                </button>
              )}

              {recordedAudioUrl && (
                <div className="p-2.5 rounded-xl bg-cream-100 border border-slate-200 flex items-center justify-between">
                  <span className="text-[11px] font-medium text-slate-700 truncate">
                    ✓ Custom Mic Recording Ready
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (recordedAudioUrl) {
                        const audio = new Audio(recordedAudioUrl);
                        audio.play();
                      }
                    }}
                    className="p-1 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-coral-600"
                    title="Play Audio"
                  >
                    <Play className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Option C: Upload Audio Track */}
          <div
            className={`p-5 rounded-2xl border transition-all space-y-3 ${
              selectedVoice === 'custom-upload'
                ? 'border-coral-500 bg-coral-50/20 shadow-warm-sm'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700">
                <FileAudio className="w-5 h-5" />
              </div>
              {selectedVoice === 'custom-upload' && <span className="badge-emerald">Active</span>}
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Upload Audio File</h3>
              <p className="text-xs text-slate-500 mt-1">Import pre-recorded .mp3 or .wav narration</p>
            </div>

            <div className="pt-2">
              <label className="w-full py-2.5 rounded-xl bg-white border border-dashed border-slate-300 hover:border-coral-400 text-slate-700 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm">
                <Upload className="w-4 h-4 text-slate-400" />
                <span>{uploadedAudioName || 'Choose Audio File'}</span>
                <input type="file" accept="audio/*" onChange={handleAudioUpload} className="hidden" />
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* ─── SECTION 3: AUTO-GENERATED AI SCRIPT ─── */}
      <div className="warm-card p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 font-heading">
              3. AI Video Script Generator
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Edit the narration text or switch tone for custom pacing
            </p>
          </div>

          {/* Tone Selector & Regenerate */}
          <div className="flex items-center gap-2">
            <select
              value={scriptTone}
              onChange={(e) => setScriptTone(e.target.value as any)}
              className="input-warm text-xs py-1.5 px-2.5 font-medium"
            >
              <option value="conversational">Warm Conversational</option>
              <option value="authoritative">Authoritative & Technical</option>
              <option value="hype">High-Energy Viral</option>
              <option value="storyteller">Narrative Storyteller</option>
            </select>

            <button
              onClick={handleRegenerateScript}
              disabled={isRegeneratingScript}
              className="btn-warm-secondary text-xs py-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-coral-600 ${isRegeneratingScript ? 'animate-spin' : ''}`} />
              <span>Regenerate</span>
            </button>
          </div>
        </div>

        {/* Editable Script Textarea */}
        <div className="relative">
          <textarea
            value={generatedScript}
            onChange={(e) => setGeneratedScript(e.target.value)}
            rows={5}
            placeholder="Write or edit your video narration script..."
            className="input-warm text-sm leading-relaxed p-4 font-normal"
          />
          <div className="flex items-center justify-between pt-2 text-[11px] text-slate-400">
            <span>Estimated Duration: ~{Math.max(15, Math.round(generatedScript.split(' ').length / 2.4))} seconds</span>
            <span>{generatedScript.split(' ').length} words</span>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between pt-4">
        <button
          onClick={() => setWizardStep(1)}
          className="btn-warm-secondary text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Scraper</span>
        </button>

        <button
          onClick={() => setWizardStep(3)}
          className="btn-coral px-8 py-3 text-sm shadow-coral-glow"
        >
          <span>Next: Storyboard & Video Preview</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* ─── UPLOAD CUSTOM AVATAR MODAL ─── */}
      {showUploadAvatarModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="warm-card max-w-md w-full p-6 space-y-5 bg-white shadow-warm-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-coral-100 text-coral-600 flex items-center justify-center">
                  <User className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-slate-900 font-heading">
                  Upload Custom Avatar
                </h3>
              </div>
              <button
                onClick={() => setShowUploadAvatarModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Photo / Video Preview */}
            <div className="space-y-3">
              {customAvatarPreview ? (
                <div className="relative w-36 h-36 mx-auto rounded-2xl overflow-hidden border-2 border-coral-500 shadow-warm-md">
                  <img src={customAvatarPreview} alt="Preview" className="w-full h-full object-cover" />
                  <button
                    onClick={() => setCustomAvatarPreview(null)}
                    className="absolute top-1 right-1 p-1 rounded-full bg-black/60 text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <label className="w-full h-36 rounded-2xl border-2 border-dashed border-slate-300 hover:border-coral-400 bg-cream-50 flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors">
                  <Camera className="w-8 h-8 text-slate-400" />
                  <span className="text-xs font-semibold text-slate-700">Click to upload photo / selfie</span>
                  <span className="text-[10px] text-slate-400">JPG, PNG, or MP4 video</span>
                  <input type="file" accept="image/*,video/*" onChange={handleAvatarFile} className="hidden" />
                </label>
              )}

              {/* Name & Role Inputs */}
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Avatar Name</label>
                <input
                  type="text"
                  value={customAvatarName}
                  onChange={(e) => setCustomAvatarName(e.target.value)}
                  placeholder="e.g. Sarah Jenkins (Founder)"
                  className="input-warm text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Role / Tag</label>
                <input
                  type="text"
                  value={customAvatarRole}
                  onChange={(e) => setCustomAvatarRole(e.target.value)}
                  placeholder="e.g. Product Spokesperson"
                  className="input-warm text-xs"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setShowUploadAvatarModal(false)}
                className="btn-warm-secondary flex-1 text-xs"
              >
                Cancel
              </button>
              <button
                onClick={saveCustomAvatar}
                className="btn-coral flex-1 text-xs"
              >
                Save Presenter
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
