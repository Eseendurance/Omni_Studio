import React, { useState, useRef, useEffect } from 'react';
import {
  MessageSquare,
  Send,
  Bot,
  User,
  Sparkles,
  Loader2,
  Copy,
  Check,
  RotateCcw,
  Video,
  Film,
  Mic,
  Palette,
  Layers,
  Wand2,
} from 'lucide-react';
import { useToast } from '../context/ToastContext';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  category?: string;
}

const CATEGORY_PROMPTS = [
  {
    category: 'Video Creation',
    icon: Video,
    color: 'text-cyan-400',
    prompts: [
      'Write a 3-scene high-converting SaaS product video script',
      'How do I convert a GitHub repository into an animated video?',
      'What are the best canvas aspect ratios for multiplatform publishing?',
    ],
  },
  {
    category: 'Viral Shorts',
    icon: Film,
    color: 'text-pink-400',
    prompts: [
      'Give me 5 viral 3-second hook ideas for tech tutorials',
      'How does the Subway Surfers kinetic typography engine work?',
      'Write a funny Reddit story script formatted for 9:16 vertical',
    ],
  },
  {
    category: 'Neural Voice & Audio',
    icon: Mic,
    color: 'text-purple-400',
    prompts: [
      'Which neural voice profile is best for documentary storytelling?',
      'How do I generate C2PA cryptographic provenance manifests?',
      'What equalizer settings should I use for broadcast voice clarity?',
    ],
  },
  {
    category: 'Post-Production',
    icon: Wand2,
    color: 'text-amber-400',
    prompts: [
      'How does the 4K Super Resolution AI enhancer work?',
      'Which Hollywood LUT overlay pairs best with cyberpunk videos?',
      'How do I configure batch multi-ratio rendering at 60 FPS?',
    ],
  },
];

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content: `👋 **Welcome to the Omnimedia AI Creative Studio Assistant!**

I am your autonomous co-pilot for high-impact media production. I can assist you with:
• **Writing multi-scene video scripts** with avatar choreography
• **Generating viral kinetic hooks** for YouTube Shorts & TikTok
• **Audio mastering & neural voice direction**
• **C2PA cryptographic compliance & watermarking**
• **Batch export pipelines** across all aspect ratios

Pick a suggested prompt below or describe what you want to produce!`,
  timestamp: new Date(),
};

export default function AIChatbotView() {
  const { addToast } = useToast();
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('Video Creation');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping]);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    addToast('success', 'Copied to clipboard');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClearHistory = () => {
    setMessages([INITIAL_MESSAGE]);
    addToast('info', 'Conversation history cleared');
  };

  const sendMessage = async (text: string) => {
    if (!text.trim() || isTyping) return;

    const userMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI inference delay
    await new Promise((r) => setTimeout(r, 800 + Math.random() * 800));

    let reply = '';
    const q = text.toLowerCase();

    if (q.includes('saas') || q.includes('product video script') || q.includes('3-scene')) {
      reply = `### 🎬 3-Scene SaaS Product Video Script

**Scene 1 — The Friction Point (0-5s)**
* **Avatar Pose:** \`analyzing\`
* **Visual:** Dark background with alert badges & chaotic diagrams.
* **Voiceover:** *"Teams spend 40% of their creative cycles wrestling with disparate editing software and broken pipelines."*

**Scene 2 — The Autonomous Solution (5-18s)**
* **Avatar Pose:** \`explaining\`
* **Visual:** Omnimedia AI Canvas with dynamic split-screen comparisons & real-time telemetry graphs.
* **Voiceover:** *"With Omnimedia AI Studio, transform any URL or repository into cinematic 4K videos with neural narration in under 60 seconds."*

**Scene 3 — The Call to Action (18-25s)**
* **Avatar Pose:** \`concluding\`
* **Visual:** Vibrant brand banner gradient with instant batch export buttons.
* **Voiceover:** *"Deploy your content across TikTok, Shorts, and LinkedIn simultaneously. Start building today for free."*`;
    } else if (q.includes('hook') || q.includes('viral') || q.includes('3-second')) {
      reply = `### 🔥 5 Viral 3-Second Hooks for Tech Content

1. *"Nobody is talking about this AI feature that replaced a 5-person video team..."*
2. *"If you are still editing TikToks manually in 2026, stop doing this right now."*
3. *"I fed my entire GitHub repository into an AI, and this video was generated in 12 seconds."*
4. *"99% of creators don't know this secret trick to get 80%+ viewer retention..."*
5. *"This single setting took our short from 2,000 views to 840,000 overnight."*

💡 *Tip: Pair these with the \`Kinetic Yellow Pop\` subtitle preset and \`Reddit Story\` background runner!*`;
    } else if (q.includes('github') || q.includes('repo')) {
      reply = `### 🐙 How to Convert a GitHub Repository to Video:

1. **Connect GitHub OAuth** in your workspace or top navigation bar.
2. Select your repository (e.g. \`Ese-portfolio\`).
3. Click **"Analyze Codebase & Generate Script"**.
4. The Gemini 2.0 Flash engine parses your \`README.md\`, dependencies, and architecture to build structured visual scenes with avatar explanations.
5. Preview in the canvas and click **"Record & Download Video (.webm)"** for instant export!`;
    } else if (q.includes('c2pa') || q.includes('manifest') || q.includes('provenance')) {
      reply = `### 🛡️ C2PA Cryptographic Provenance Architecture

Omnimedia AI Studio implements the Coalition for Content Provenance and Authenticity (C2PA) standard:
• **Cryptographic Signing:** Each video & audio stream is stamped with an **Ed25519** digital signature.
• **Claim Generator:** Stamped with \`Omnimedia-AI-Engine/v2.4\`.
• **Assertions:** Captures generation timestamp, AI model identity (\`gemini-2.0-flash\`), author public key, and zero watermarking tampering verification.
• **Inspection:** Open the **C2PA Inspector** in the Voice & Audio Studio or Trust Center to view the raw cryptographic manifest JSON.`;
    } else if (q.includes('lut') || q.includes('4k') || q.includes('enhancement')) {
      reply = `### 🎨 Color Grading & 4K Enhancement Master Guide

• **Cinematic Teal & Orange:** Ideal for tech reviews, software demos, and corporate presentations. Creates maximum separation between foreground and background.
• **Cyberpunk Glow:** Boosts magenta and cyan saturation, ideal for viral AI Shorts and gaming content.
• **4K Super Resolution:** Uses bilateral spatial interpolation to sharpen sub-pixel edge detail without introducing noise.
• **Audio Noise Gate:** Automatically suppresses low-frequency ambient room hum below -45dB.`;
    } else {
      reply = `I have analyzed your request regarding **"${text}"**.

Here are recommendations to achieve maximum production quality in Omnimedia AI Studio:
1. **Script Structure:** Keep hook duration under 3.5 seconds to retain over 85% of initial viewers.
2. **Visual Hierarchy:** Use high-contrast font pairings like \`Poppins\` + \`Inter\` with kinetic typography bouncing.
3. **Audio Direction:** Modulate neural voice speeds to \`1.05x\` with the \`Hype\` or \`Energetic\` emotion profile.
4. **Multiplatform Distribution:** Use the **Templates & Batch Hub** to output simultaneous \`16:9\` and \`9:16\` cuts.

Let me know if you would like me to draft a custom script or fine-tune specific visual parameters!`;
    }

    const assistantMsg: ChatMessage = {
      id: `msg_${Date.now()}_resp`,
      role: 'assistant',
      content: reply,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, assistantMsg]);
    setIsTyping(false);
  };

  const activeCategory = CATEGORY_PROMPTS.find((c) => c.category === selectedCategory) || CATEGORY_PROMPTS[0];

  return (
    <div className="space-y-4 animate-fade-in h-[calc(100vh-8rem)] flex flex-col">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-purple-400" />
            AI Creative Assistant & Director
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">
            Real-time script generation, viral hook crafting, voiceover direction, and technical workflow guidance
          </p>
        </div>

        <button
          onClick={handleClearHistory}
          className="btn-secondary !py-1.5 text-xs flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Clear Chat
        </button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 glass-card flex flex-col overflow-hidden">
        {/* Messages list */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-purple-400" />
                </div>
              )}

              <div
                className={`max-w-[85%] sm:max-w-[75%] p-4 rounded-2xl text-sm relative group ${
                  msg.role === 'user'
                    ? 'bg-cyan-500/10 border border-cyan-500/30 text-slate-100 shadow-sm'
                    : 'bg-slate-900/90 border border-slate-800 text-slate-300 shadow-md'
                }`}
              >
                {msg.role === 'assistant' && (
                  <button
                    onClick={() => copyToClipboard(msg.content, msg.id)}
                    className="absolute top-3 right-3 p-1 rounded-lg bg-slate-800/80 text-slate-400 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Copy response"
                  >
                    {copiedId === msg.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                )}

                <div className="prose prose-invert prose-sm max-w-none space-y-2 whitespace-pre-wrap leading-relaxed">
                  {msg.content}
                </div>

                <span className="text-[10px] text-slate-500 mt-2 block font-mono">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>

              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center flex-shrink-0">
                  <User className="w-4 h-4 text-cyan-400" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
                <Bot className="w-4 h-4 text-purple-400" />
              </div>
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3 flex items-center gap-2.5">
                <Loader2 className="w-4 h-4 text-purple-400 animate-spin" />
                <span className="text-xs text-slate-400">Synthesizing creative recommendation...</span>
              </div>
            </div>
          )}
        </div>

        {/* Suggested Prompts by Category */}
        <div className="px-4 py-2 border-t border-slate-800/80 bg-slate-950/40 space-y-2">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {CATEGORY_PROMPTS.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.category}
                  onClick={() => setSelectedCategory(cat.category)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium border flex items-center gap-1.5 whitespace-nowrap transition-all ${
                    selectedCategory === cat.category
                      ? 'bg-purple-500/20 border-purple-500/40 text-purple-300'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${cat.color}`} />
                  {cat.category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {activeCategory.prompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => sendMessage(prompt)}
                className="text-xs px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-white hover:border-purple-500/40 hover:bg-purple-500/10 transition-all flex items-center gap-1.5"
              >
                <Sparkles className="w-3 h-3 text-purple-400 flex-shrink-0" />
                <span className="truncate max-w-xs">{prompt}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/60">
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage(input)}
              placeholder="Ask for video scripts, viral hooks, voiceover directings, or workflow tips..."
              className="input-field flex-1 text-sm"
              disabled={isTyping}
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || isTyping}
              className="btn-primary !px-5 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

