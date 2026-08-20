import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Initialize Gemini client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error('GEMINI_API_KEY not configured');
  return new GoogleGenAI({ apiKey });
};

// ─── POST /api/generate-video-scenes ───
app.post('/api/generate-video-scenes', async (req, res) => {
  try {
    const { url, topic } = req.body;
    if (!url && !topic) {
      return res.status(400).json({ error: 'URL or topic is required' });
    }

    const ai = getGeminiClient();
    const prompt = `You are a professional video producer. Given the following ${url ? `website URL: ${url}` : `topic: ${topic}`}, 
    generate a JSON array of 4-5 video scene objects. Each scene must have:
    - sceneNumber (integer)
    - title (string, short catchy title)
    - duration (string, e.g. "0:08")
    - voiceScript (string, 2-3 sentences of narration)
    - avatarPose (string: one of "presenting", "analyzing", "explaining", "concluding", "welcoming")
    - visualizerCode (string: a short description of the visual animation for this scene)
    
    Return ONLY valid JSON array, no markdown or extra text.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      config: { responseMimeType: 'application/json' },
      contents: prompt,
    });

    const scenes = JSON.parse(response.text || '[]');
    res.json({ scenes, source: url || topic });
  } catch (error: any) {
    console.error('Scene generation error:', error.message);
    res.status(500).json({ error: 'Failed to generate video scenes', details: error.message });
  }
});

// ─── POST /api/generate-voiceover ───
app.post('/api/generate-voiceover', async (req, res) => {
  try {
    const { text, voice = 'default', emotion = 'neutral' } = req.body;
    if (!text) return res.status(400).json({ error: 'Text is required' });

    const ai = getGeminiClient();
    const prompt = `Generate a structured audio description for text-to-speech.
    Text: "${text}"
    Voice profile: ${voice}
    Emotion: ${emotion}
    
    Return JSON with: { "audioDescription": string, "duration": string, "sampleRate": number, "waveformData": number[] (array of 64 float values 0-1 for visualization) }`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      config: { responseMimeType: 'application/json' },
      contents: prompt,
    });

    const audioData = JSON.parse(response.text || '{}');
    res.json(audioData);
  } catch (error: any) {
    console.error('Voiceover generation error:', error.message);
    res.status(500).json({ error: 'Failed to generate voiceover', details: error.message });
  }
});

// ─── POST /api/paystack/initialize ───
app.post('/api/paystack/initialize', async (req, res) => {
  try {
    const { email, amount, currency = 'NGN' } = req.body;
    if (!email || !amount) {
      return res.status(400).json({ error: 'Email and amount are required' });
    }

    const secretKey = process.env.PAYSTACK_SECRET_KEY;
    if (!secretKey) return res.status(500).json({ error: 'Paystack not configured' });

    const response = await axios.post(
      'https://api.paystack.co/transaction/initialize',
      { email, amount: Math.round(amount * 100), currency, metadata: { custom_fields: [{ display_name: 'Omnimedia Credits', variable_name: 'credits', value: Math.floor(amount / 100) }] } },
      { headers: { Authorization: `Bearer ${secretKey}`, 'Content-Type': 'application/json' } }
    );

    res.json(response.data);
  } catch (error: any) {
    console.error('Paystack init error:', error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to initialize payment', details: error.response?.data?.message || error.message });
  }
});

// ─── GET /api/paystack/verify/:reference ───
app.get('/api/paystack/verify/:reference', async (req, res) => {
  try {
    const { reference } = req.params;
    const secretKey = process.env.PAYSTACK_SECRET_KEY;
    if (!secretKey) return res.status(500).json({ error: 'Paystack not configured' });

    const response = await axios.get(
      `https://api.paystack.co/transaction/verify/${reference}`,
      { headers: { Authorization: `Bearer ${secretKey}` } }
    );

    const { status, amount, metadata } = response.data.data;
    const credits = status === 'success' ? Math.floor((amount / 100) / 100) : 0;

    res.json({ status, amount, credits, reference, message: status === 'success' ? 'Payment verified, credits granted' : 'Payment not successful' });
  } catch (error: any) {
    console.error('Paystack verify error:', error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to verify payment', details: error.response?.data?.message || error.message });
  }
});

// ─── GET /api/github/auth-url ───
app.get('/api/github/auth-url', (_req, res) => {
  const clientId = process.env.GITHUB_CLIENT_ID;
  if (!clientId) return res.status(500).json({ error: 'GitHub OAuth not configured' });
  const url = `https://github.com/login/oauth/authorize?client_id=${clientId}&scope=repo,user`;
  res.json({ url });
});

// ─── GET /api/github/callback ───
app.get('/api/github/callback', async (req, res) => {
  try {
    const { code } = req.query;
    if (!code) return res.status(400).json({ error: 'Authorization code required' });

    const clientId = process.env.GITHUB_CLIENT_ID;
    const clientSecret = process.env.GITHUB_CLIENT_SECRET;
    if (!clientId || !clientSecret) return res.status(500).json({ error: 'GitHub OAuth not configured' });

    const response = await axios.post(
      'https://github.com/login/oauth/access_token',
      { client_id: clientId, client_secret: clientSecret, code: String(code) },
      { headers: { Accept: 'application/json' } }
    );

    res.json({ access_token: response.data.access_token, token_type: response.data.token_type, scope: response.data.scope });
  } catch (error: any) {
    console.error('GitHub callback error:', error.message);
    res.status(500).json({ error: 'GitHub OAuth failed', details: error.message });
  }
});

// ─── POST /api/github/repos ───
app.post('/api/github/repos', async (req, res) => {
  try {
    const { access_token } = req.body;
    if (!access_token) return res.status(400).json({ error: 'Access token required' });

    const response = await axios.get('https://api.github.com/user/repos?sort=updated&per_page=30', {
      headers: { Authorization: `Bearer ${access_token}` },
    });

    const repos = response.data.map((r: any) => ({
      id: r.id, name: r.name, full_name: r.full_name, description: r.description,
      language: r.language, stars: r.stargazers_count, forks: r.forks_count,
      private: r.private, html_url: r.html_url, default_branch: r.default_branch,
      updated_at: r.updated_at,
    }));

    res.json({ repos });
  } catch (error: any) {
    console.error('GitHub repos error:', error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to fetch repositories', details: error.response?.data?.message || error.message });
  }
});

// ─── POST /api/github/repo-to-video ───
app.post('/api/github/repo-to-video', async (req, res) => {
  try {
    const { repo_name, access_token } = req.body;
    if (!repo_name) return res.status(400).json({ error: 'Repository name required' });

    const ai = getGeminiClient();

    // Fetch repo structure if token provided
    let repoContext = `Repository: ${repo_name}`;
    if (access_token) {
      try {
        const treeRes = await axios.get(`https://api.github.com/repos/${repo_name}/git/trees/main?recursive=1`, {
          headers: { Authorization: `Bearer ${access_token}` },
        });
        const files = treeRes.data.tree?.filter((f: any) => f.type === 'blob').slice(0, 30).map((f: any) => f.path) || [];
        repoContext += `\nFile structure:\n${files.join('\n')}`;

        // Try to read README
        const readmeRes = await axios.get(`https://api.github.com/repos/${repo_name}/readme`, {
          headers: { Authorization: `Bearer ${access_token}`, Accept: 'application/vnd.github.raw' },
        });
        repoContext += `\n\nREADME:\n${readmeRes.data.substring(0, 2000)}`;
      } catch { /* continue without repo details */ }
    }

    const prompt = `You are a tech video producer. Analyze this GitHub repository and create a 4-scene tech walkthrough video script.
    ${repoContext}
    
    Return JSON array of 4 scenes with: sceneNumber, title, duration, voiceScript (2-3 sentences), avatarPose, visualizerCode.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      config: { responseMimeType: 'application/json' },
      contents: prompt,
    });

    const scenes = JSON.parse(response.text || '[]');
    res.json({ scenes, repo: repo_name });
  } catch (error: any) {
    console.error('Repo-to-video error:', error.message);
    res.status(500).json({ error: 'Failed to generate repo video', details: error.message });
  }
});

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString(), services: { gemini: !!process.env.GEMINI_API_KEY, paystack: !!process.env.PAYSTACK_SECRET_KEY, github: !!process.env.GITHUB_CLIENT_ID } });
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀 Omnimedia AI Studio Hub server running on port ${PORT}`);
  });
}

export default app;
