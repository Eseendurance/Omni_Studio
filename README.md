# 🎬 Omnimedia AI Studio Hub (Omni Studio)

> **Enterprise Autonomous AI Creative Studio** — Transform URLs, topics, and GitHub repositories into high-converting videos, viral vertical shorts, and mastered neural audio with cryptographic C2PA provenance.

![Omnimedia AI Studio Hub Banner](public/logo.svg)

---

## 🚀 Key Features

- **🌐 Website-to-Video Studio**: Multi-aspect ratio canvas (`16:9`, `9:16`, `1:1`, `4:5`), live WebM in-browser video recording (`canvas.captureStream` + `MediaRecorder`), interactive scene choreographing with avatar poses, and browser speech synthesis auditioning.
- **📱 Trending Shorts Studio**: 4 viral vertical background engines (*Reddit gameplay runner*, *Subway / Parkour*, *AI matrix graph*, *Fake text pop-in*), paired with 4 kinetic subtitle typography animations (`Yellow Pop`, `Neon Cyan`, `Cyber Pink`, `Karaoke Pill`).
- **🎙️ Neural Voice & Audio Studio**: 15+ neural TTS voice profiles with emotion modulation (*Hype*, *Storyteller*, *Energetic*, *Calm*, *Dramatic*), real-time mic recording with Web Audio FFT spectrum visualizer, procedural sound effect soundboard, and C2PA cryptographic signature manifest inspector.
- **🎨 Brand Kit Studio**: Curated color themes (*Cyberpunk Neon*, *Midnight Pro*, *Emerald Luxury*, *Sunset Horizon*, *Monochrome Noir*), dynamic brand identity canvas generator, and customizable watermark positioning.
- **✨ Editing Enhancement Suite**: Interactive Before/After split comparison slider, Hollywood LUT color grading (*Cinematic Teal & Orange*, *Golden Hour*, *Cyber Blue*, *1970s Film*), 4K super resolution shader simulation, and 3-band master audio EQ.
- **📦 Templates & Batch Hub**: Multi-ratio concurrent export queue (`16:9`, `9:16`, `1:1`, `4:5`) with 60 FPS fluidity and 4K super-resolution toggles.
- **📊 Distribution & Audience Analytics**: Real-time multiplatform telemetry across YouTube Shorts, TikTok, Instagram Reels, and LinkedIn with audience retention drop curves (0-30s) and CSV exports.
- **📂 Media Bin Vault**: Centralized asset organizer with search, kind filtering (video, image, audio), full-screen media preview modal, and tagging.
- **🤖 AI Creative Assistant**: Instant prompt directory, copyable markdown scripts, and autonomous workflow director.
- **💳 Paystack Credit Checkout**: Built-in payment gateway integration for credit top-ups.
- **🐙 GitHub OAuth & Repo-to-Video**: Direct repository inspection and architectural video walkthrough generator.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Lucide Icons, Canvas 2D API, Web Audio API, MediaRecorder API
- **Backend / Serverless**: Express, Node.js, `@google/genai` (Gemini 2.0 Flash), Axios, Paystack API, GitHub OAuth API
- **Deployment**: Vercel (Vite Static SPA + Vercel Serverless Functions in `api/`)

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory (or configure in Vercel Project Settings):

```env
PORT=5000
GEMINI_API_KEY=your_gemini_api_key
PAYSTACK_SECRET_KEY=sk_live_or_test_your_paystack_key
PAYSTACK_PUBLIC_KEY=pk_live_or_test_your_paystack_key
GITHUB_CLIENT_ID=your_github_oauth_client_id
GITHUB_CLIENT_SECRET=your_github_oauth_client_secret
VITE_API_BASE_URL=
```

---

## 💻 Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start full-stack development (Vite + Express server)
npm run dev

# 3. Build for production
npm run build
```

---

## 🚀 Vercel Deployment

This repository is pre-configured for zero-config Vercel deployment:
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **API Rewrites**: Defined in `vercel.json` routing `/api/*` to `api/index.ts`.

---

## 📄 License

MIT License © 2026 Brief Group / Omnimedia AI Studio Hub.
