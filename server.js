import fs from 'fs';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS and increase JSON payload limit for base64 images/audio
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Serve static frontend files
app.use(express.static(__dirname));

// Clean routes for About / Creator
app.get('/about', (req, res) => res.sendFile(path.join(__dirname, 'about.html')));

// Dynamic View Route for Open Graph previews (Clean/Custom/No-photo)
app.get('/view.html', (req, res) => {
  if (req.query.no_og === '1' || req.query.og === 'none') {
    return res.sendFile(path.join(__dirname, 'view-clean.html'));
  }
  const customImg = req.query.og_img || req.query.custom_img;
  if (customImg && typeof customImg === 'string') {
    try {
      let html = fs.readFileSync(path.join(__dirname, 'view.html'), 'utf8');
      const safeImg = customImg.replace(/"/g, '&quot;');
      html = html.replace(/https:\/\/wishcraft-12\.netlify\.app\/og-preview-1\.jpg/g, safeImg);
      return res.send(html);
    } catch(e) {
      console.warn("Custom OG injection error:", e);
    }
  }
  return res.sendFile(path.join(__dirname, 'view.html'));
});

app.get('/view-clean.html', (req, res) => {
  return res.sendFile(path.join(__dirname, 'view-clean.html'));
});
app.get('/creator', (req, res) => res.redirect(301, '/about'));

// Favicon handler
app.get('/favicon.ico', (req, res) => res.status(204).end());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    mode: 'templates',
    nodeVersion: process.version
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`=========================================`);
  console.log(`  WishCraft Server running!`);
  console.log(`  URL: http://localhost:${PORT}`);
  console.log(`=========================================`);
});
