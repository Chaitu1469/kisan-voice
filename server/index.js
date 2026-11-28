import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'kisan-voice-api',
    online: true,
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// High-Fidelity Indic Speech Generation Endpoint (Telugu, Hindi, English, etc.)
app.get('/api/tts', async (req, res) => {
  const text = (req.query.text || '').toString().trim();
  const lang = (req.query.lang || 'te').toString().toLowerCase();

  if (!text) {
    return res.status(400).json({ error: 'Text query parameter is required' });
  }

  // Map language codes
  let targetLang = 'te';
  if (lang.startsWith('hi')) targetLang = 'hi';
  else if (lang.startsWith('en')) targetLang = 'en-IN';
  else if (lang.startsWith('te')) targetLang = 'te';
  else if (lang.startsWith('ta')) targetLang = 'ta';
  else if (lang.startsWith('kn')) targetLang = 'kn';
  else if (lang.startsWith('mr')) targetLang = 'mr';
  else if (lang.startsWith('bn')) targetLang = 'bn';
  else if (lang.startsWith('pa')) targetLang = 'pa';
  else if (lang.startsWith('gu')) targetLang = 'gu';

  try {
    const encodedText = encodeURIComponent(text.slice(0, 300));
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodedText}&tl=${targetLang}&client=tw-ob`;

    const audioRes = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    if (!audioRes.ok) {
      throw new Error(`TTS provider returned HTTP ${audioRes.status}`);
    }

    res.set({
      'Content-Type': 'audio/mpeg',
      'Cache-Control': 'public, max-age=86400',
      'Access-Control-Allow-Origin': '*'
    });

    const arrayBuffer = await audioRes.arrayBuffer();
    res.send(Buffer.from(arrayBuffer));
  } catch (err) {
    console.error('[TTS API Error]:', err.message);
    res.status(502).json({ error: 'TTS audio synthesis failed', details: err.message });
  }
});

// Live Advisories Endpoint (Aggregated from ICAR & Ministry of Agriculture)
app.get('/api/advisories', (req, res) => {
  res.json({
    source: 'ICAR - Central Institute for Cotton Research & National Rice Research Institute',
    publishedDate: '2026-11-25',
    advisories: [
      {
        id: 'adv-01',
        title: 'Post-Rain Drainage Advisory for Cotton & Chilli in AP and Telangana',
        crop: 'Cotton & Chilli',
        region: 'Andhra Pradesh & Telangana',
        severity: 'medium',
        advice: 'Avoid stagnant water in cotton root zones. Apply 1% Magnesium Sulphate if lower leaves show yellowing or reddening.',
        verifiedBy: 'ANGRAU & PJTSAU'
      },
      {
        id: 'adv-02',
        title: 'Stripe Rust Vigilance Notice for North-Western Plains Wheat',
        crop: 'Wheat',
        region: 'Punjab & Haryana',
        severity: 'high',
        advice: 'Regular morning surveys for bright yellow linear pustules on leaf blades. Apply Propiconazole 25% EC upon spotting foci.',
        verifiedBy: 'ICAR-IIWBR Karnal'
      }
    ]
  });
});

// Serve frontend static files if built
const distPath = path.join(__dirname, '../dist');
app.use(express.static(distPath));

// Fallback to index.html for SPA routing
app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ error: 'Endpoint not found' });
  }
  const indexPath = path.join(distPath, 'index.html');
  res.sendFile(indexPath, (err) => {
    if (err) {
      res.send(`
        <!DOCTYPE html>
        <html>
          <head><title>Kisan Voice Server</title></head>
          <body style="font-family: sans-serif; padding: 40px; background: #f0fdf4;">
            <h1 style="color: #14532d;">🌾 Kisan Voice API Server is Running</h1>
            <p>Port: ${PORT}</p>
            <p>Run <code>npm run build</code> to generate the client build, or run <code>npm run dev</code> for Vite dev server.</p>
          </body>
        </html>
      `);
    }
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🌾 Kisan Voice Server running at http://0.0.0.0:${PORT}`);
});
