import express from 'express';
import cors from 'cors';
import multer from 'multer';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import picsartfordevelopers from '@api/picsartfordevelopers';
import { Readable } from 'stream';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


// Load environment variables
dotenv.config();

const app = express();
const port = process.env.PORT || 5001;

// Middlewares
app.use(cors({
  origin: '*', // Allow all origins for local studio environment ease
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-simulation-mode']
}));
app.use(express.json());

// Set up Multer for memory storage (files are kept as buffers in memory)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB limit to support high-res crops
  }
});

// Help helpers to detect and retrieve API keys
const getRemoveBgKey = () => {
  if (process.env.REMOVE_BG_API_KEY && process.env.REMOVE_BG_API_KEY.trim() !== '' && process.env.REMOVE_BG_API_KEY !== 'your_removebg_api_key_here') {
    return process.env.REMOVE_BG_API_KEY;
  }
  const picsartKey = process.env.PICSART_API_KEY;
  if (picsartKey && picsartKey.trim() !== '' && picsartKey !== 'your_picsart_api_key_here' && !picsartKey.startsWith('paat-')) {
    return picsartKey;
  }
  return null;
};

const getPicsartKey = () => {
  const picsartKey = process.env.PICSART_API_KEY;
  if (picsartKey && picsartKey.trim() !== '' && picsartKey !== 'your_picsart_api_key_here' && picsartKey.startsWith('paat-')) {
    return picsartKey;
  }
  return null;
};

const isApiKeyConfigured = () => {
  return getRemoveBgKey() !== null || getPicsartKey() !== null;
};

// Route: API Status Check
app.get('/api/status', (req, res) => {
  const removeBgKey = getRemoveBgKey();
  const picsartKey = getPicsartKey();
  const active = removeBgKey !== null || picsartKey !== null;
  
  res.json({
    status: 'ok',
    mode: active ? 'live' : 'simulation',
    removeBgProvider: removeBgKey !== null ? 'remove.bg' : (picsartKey !== null ? 'picsart' : 'none'),
    enhanceProvider: picsartKey !== null ? 'picsart' : 'none',
    message: active
      ? `Connected. BG Removal: ${removeBgKey !== null ? 'remove.bg' : 'picsart'}. Enhance: ${picsartKey !== null ? 'picsart' : 'simulation'}.`
      : 'No API keys found. Running in simulation mode.'
  });
});

// Route: Serve Demo Portrait Image
app.get('/api/demo-image', (req, res) => {
  const demoPath = path.join(__dirname, 'demo.png');
  if (fs.existsSync(demoPath)) {
    res.setHeader('Content-Type', 'image/png');
    return res.sendFile(demoPath);
  }
  res.status(404).json({ error: 'Demo image not found' });
});

// Route: Remove Background
app.post('/api/remove-bg', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file uploaded.' });
    }

    const removeBgKey = getRemoveBgKey();
    const picsartKey = getPicsartKey();
    const forceSimulation = req.headers['x-simulation-mode'] === 'true' || (!removeBgKey && !picsartKey);

    if (forceSimulation) {
      console.log('[Backend] [RemoveBG] Simulating background removal (returning original cropped image)...');
      // In simulation mode, we mimic a small delay (1.2s) and return the original image buffer
      await new Promise(resolve => setTimeout(resolve, 1200));
      res.setHeader('Content-Type', req.file.mimetype);
      return res.send(req.file.buffer);
    }

    // CASE 1: Call remove.bg API
    if (removeBgKey) {
      console.log('[Backend] [RemoveBG] Contacting remove.bg API...');
      const formData = new FormData();
      const file = new File([req.file.buffer], req.file.originalname, { type: req.file.mimetype });
      formData.append('image_file', file);
      formData.append('size', 'auto');

      const response = await fetch('https://api.remove.bg/v1.0/removebg', {
        method: 'POST',
        headers: {
          'X-Api-Key': removeBgKey
        },
        body: formData
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        const errorText = errJson.errors?.[0]?.title || response.statusText;
        console.error('[Backend] [RemoveBG] remove.bg API failed:', errorText);
        console.log('API nhi chal rhi h. Aap Keshav ko call kro: 7505245788 / API is not working. Please call Keshav: 7505245788');
        return res.status(response.status).json({
          error: 'Aap Keshav ko call kro: 7505245788 (API nhi chal rhi h) / API is not working. Please call Keshav: 7505245788',
          details: errorText
        });
      }

      // remove.bg returns the binary PNG cutout bytes directly
      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      res.setHeader('Content-Type', 'image/png');
      return res.send(buffer);
    }

    // CASE 2: Call Picsart API
    if (picsartKey) {
      console.log('[Backend] [RemoveBG] Contacting Picsart API...');
      const formData = new FormData();
      const file = new File([req.file.buffer], req.file.originalname, { type: req.file.mimetype });
      formData.append('image', file);
      
      // Support all parameters from the official Picsart schema, allowing client overrides
      const outputType = req.body.output_type || 'cutout';
      const model = req.body.model || 'urn:air:picsart:model:picsart:sod@10';
      const format = req.body.format || 'PNG';
      
      formData.append('output_type', outputType);
      formData.append('model', model);
      formData.append('format', format);

      if (req.body.bg_color) {
        formData.append('bg_color', req.body.bg_color);
      }
      if (req.body.scale) {
        formData.append('scale', req.body.scale);
      }
      if (req.body.auto_center) {
        formData.append('auto_center', req.body.auto_center);
      }
      if (req.body.bg_blur) {
        formData.append('bg_blur', req.body.bg_blur);
      }
      if (req.body.stroke_size) {
        formData.append('stroke_size', req.body.stroke_size);
      }
      if (req.body.stroke_color) {
        formData.append('stroke_color', req.body.stroke_color);
      }
      if (req.body.stroke_opacity) {
        formData.append('stroke_opacity', req.body.stroke_opacity);
      }
      if (req.body.shadow) {
        formData.append('shadow', req.body.shadow);
      }
      if (req.body.shadow_opacity) {
        formData.append('shadow_opacity', req.body.shadow_opacity);
      }
      if (req.body.shadow_blur) {
        formData.append('shadow_blur', req.body.shadow_blur);
      }

      const response = await fetch('https://api.picsart.io/tools/1.0/removebg', {
        method: 'POST',
        headers: {
          'x-picsart-api-key': picsartKey,
          'accept': 'application/json'
        },
        body: formData
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('[Backend] [RemoveBG] Picsart API failed:', errorText);
        console.log('API nhi chal rhi h. Aap Keshav ko call kro: 7505245788 / API is not working. Please call Keshav: 7505245788');
        return res.status(response.status).json({ 
          error: 'Aap Keshav ko call kro: 7505245788 (API nhi chal rhi h) / API is not working. Please call Keshav: 7505245788', 
          details: errorText 
        });
      }

      const data = await response.json();
      console.log('[Backend] [RemoveBG] Picsart response JSON:', data);

      if (data.status !== 'success' || !data.data || !data.data.url) {
        return res.status(502).json({ 
          error: 'Picsart background removal returned an invalid success status.', 
          details: data 
        });
      }

      // Secondary fetch to download the processed image URL
      console.log('[Backend] [RemoveBG] Fetching output image from URL:', data.data.url);
      const imgResponse = await fetch(data.data.url);
      if (!imgResponse.ok) {
        throw new Error(`Failed to download result image from ${data.data.url}`);
      }

      const arrayBuffer = await imgResponse.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      res.setHeader('Content-Type', 'image/png');
      return res.send(buffer);
    }

  } catch (error) {
    console.error('[Backend] [RemoveBG] Server error:', error);
    console.log('API nhi chal rhi h. Aap Keshav ko call kro: 7505245788 / API is not working. Please call Keshav: 7505245788');
    res.status(500).json({ 
      error: 'Aap Keshav ko call kro: 7505245788 (API nhi chal rhi h) / API is not working. Please call Keshav: 7505245788', 
      details: error.message 
    });
  }
});

// Route: Enhance Photo
app.post('/api/enhance', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file uploaded.' });
    }

    const picsartKey = getPicsartKey();
    const forceSimulation = req.headers['x-simulation-mode'] === 'true' || !picsartKey;

    if (forceSimulation) {
      console.log('[Backend] [Enhance] Simulating photo enhancement...');
      // In simulation mode, we mimic a small delay (1.5s) and return the original image buffer
      await new Promise(resolve => setTimeout(resolve, 1500));
      res.setHeader('Content-Type', req.file.mimetype);
      return res.send(req.file.buffer);
    }

    console.log('[Backend] [Enhance] Contacting Picsart SDK imageUltraUpscale...');
    picsartfordevelopers.auth(picsartKey);

    const upscaleFactor = req.body.upscale_factor || '2';
    const format = req.body.format || 'PNG';

    const stream = Readable.from(req.file.buffer);
    stream.path = req.file.originalname || 'image.png';

    const sdkRes = await picsartfordevelopers.imageUltraUpscale({
      image: stream,
      upscale_factor: parseInt(upscaleFactor, 10),
      mode: 'sync',
      format: format.toUpperCase()
    });

    const data = sdkRes.data;
    console.log('[Backend] [Enhance] Picsart SDK response JSON:', data);

    if (data.status !== 'success' || !data.data || !data.data.url) {
      return res.status(502).json({ 
        error: 'Picsart photo enhancement returned an invalid success status.', 
        details: data 
      });
    }

    // Secondary fetch to download the processed image URL
    console.log('[Backend] [Enhance] Fetching output image from URL:', data.data.url);
    const imgResponse = await fetch(data.data.url);
    if (!imgResponse.ok) {
      throw new Error(`Failed to download result image from ${data.data.url}`);
    }

    const arrayBuffer = await imgResponse.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    res.setHeader('Content-Type', 'image/png');
    res.send(buffer);

  } catch (error) {
    console.error('[Backend] [Enhance] Server error:', error);
    console.log('API nhi chal rhi h. Aap Keshav ko call kro: 7505245788 / API is not working. Please call Keshav: 7505245788');
    res.status(500).json({ 
      error: 'Aap Keshav ko call kro: 7505245788 (API nhi chal rhi h) / API is not working. Please call Keshav: 7505245788', 
      details: error.message 
    });
  }
});

// Start the server
app.listen(port, () => {
  const removeBgKey = getRemoveBgKey();
  const picsartKey = getPicsartKey();
  console.log(`===================================================`);
  console.log(`Passport Photo Editor Server running on port ${port}`);
  console.log(`remove.bg API Key Status: ${removeBgKey !== null ? 'CONFIGURED' : 'NOT CONFIGURED (Fallback Simulation)'}`);
  console.log(`Picsart API Key Status: ${picsartKey !== null ? 'CONFIGURED' : 'NOT CONFIGURED (Fallback Simulation)'}`);
  console.log(`===================================================`);
});
