# 🔮 SmartJoy AI Frames & Video Studio V2.5

> **The ultimate full-stack generative multimedia memory framework.** Synthesize beautiful social media memory frames, cinematic movie posters, Spotify lyric layouts, and beat-matched vertical video slideshows using Google Gemini APIs with instant offline simulated fallbacks!

Designed with desktop-first precision, premium typography (Inter, Playfair Display, Caveat, JetBrains Mono), and beautiful visual themes, this app is fully production-ready. You can download this codebase or push it directly to GitHub and run it instantly.

---

## 🚀 Quick Start (Local Setup)

To run this application locally, follow these simple steps:

### 1. Install Dependencies
Ensure you have [Node.js](https://nodejs.org/) (Version 18 or above) installed.
```bash
npm install
```

### 2. Configure Environment Variables
Create a file named `.env` in the root directory (using `.env.example` as a template):
```env
# Get a free Gemini API key from Google AI Studio: https://aistudio.google.com/
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

> **⚡ Smart Fallback Feature**: If you don't provide a `GEMINI_API_KEY`, the application automatically activates a elegant, interactive **Simulated AI Art Director Fallback**! This ensures 100% of your app's layout, filters, copywriters, and visual waveforms continue working flawlessly for presentations, development, or local test runs.

### 3. Start Development Server
Run the local dev engine which serves both the high-performance Express backend and hot-reloading React-Vite frontend:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Bundling & Production Deployment

To package the code for production (fully compiling TypeScript files and preparing static assets):

```bash
# Compile client assets with Vite and bundle the Node.js Express server into dist/
npm run build

# Start the optimized production server
npm run start
```

---

## 🐙 Deployment to GitHub & Cloud Hosts

Since this is a full-stack, state-aware application, you can publish it directly to GitHub and deploy it following these simple options:

### Option A: Hosting with Server Capacity (Recommended)
This leverages the fast Express backend `/api/*` pipelines:
* **Render.com**: Connect your GitHub repository. Choose **Web Service**, select Node as the environment, and use `npm run build` as the Build Command, and `npm run start` as the Start Command. Declare your `GEMINI_API_KEY` under environment variables.
* **Railway.app / Railway**: Seamlessly detects the `package.json` configurations. Add your environmental secrets and it boots in seconds.
* **Heroku**: Uses the auto-configured build/start scripts directly. Bind to port `3000` is handled natively by container orchestration.

### Option B: Hosting with Static Platforms (Vercel, Netlify, Github-Pages)
If you deploy to a static-only provider (Vercel/Netlify), the Vite development client will still compile into a highly refined frontend. The app will seamlessly utilize browser-level fallbacks and mock engines automatically without throwing crashes!

---

## ✨ Features & Visual Crafts

* **Spotify Lyrics Playback Canvas**: Simulates interactive Spotify audio interfaces with matching album gradients, track seeks, and hearts.
* **VOGUE Luxury Fashion Cover**: Generates elegant serif title headers and spring/summer magazine release lines of editorial quality.
* **Netflix Originals Series**: Mimics dramatic high-definition widescreen releases with billing block metadata and custom badges.
* **WhatsApp Late Night Confessions**: Renders custom romantic notifications with animated double-ticks, glowing circles, and user avatars.
* **Talking Photo Avatar (Gemini Core)**: Real-time Text-to-Speech voice synthesis utilising Gemini's sound engines (`gemini-3.1-flash-tts-preview`) with active listening waveforms.
`
---

Generated securely in Google AI Studio. Code is clean, type-safe, and ready for deployment. Enjoy!
