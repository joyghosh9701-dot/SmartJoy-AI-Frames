/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json({ limit: '10mb' }));

const PORT = 3000;

// Lazy initialization helper for Gemini SDK to prevent crashes on missing keys
let aiInstance: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  if (!aiInstance) {
    aiInstance = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

// 1. Health Probe API
app.get("/api/health", (req, res) => {
  const hasKey = !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY";
  res.json({
    status: "ok",
    geminiKeyDetected: hasKey,
    timestamp: new Date().toISOString()
  });
});

// 2. Intelligent AI Assistant and Art Director API
app.post("/api/gemini/assistant", async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required in call." });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Return a simulated high-fidelity response if API Key is not yet ready, so the application remains perfectly operational!
      // This is dynamic, beautiful, and completely matches the theme.
      const lowercasePrompt = prompt.toLowerCase();
      let templateIdSelected = "retro-polaroid";
      let caption = `Moments with you are like polaroids - beautiful, timeless, and framed forever. ✨`;
      let hashtags = ["#GoldenHour", "#VintageFeel", "#PolaroidMoments", "#AestheticVibes"];
      let suggestedTitle = "Our Beautiful Sunset";
      let suggestedSub = "Captured in time";
      let tone: 'cyberpunk' | 'vintage' | 'orange-teal' | 'gold-luxury' | 'noir' | 'scandinavian' | 'none' = "vintage";
      let lighting = { brightness: 105, contrast: 95, saturation: 110 };

      if (lowercasePrompt.includes("spotify") || lowercasePrompt.includes("song") || lowercasePrompt.includes("music")) {
        templateIdSelected = "spotify-ui";
        caption = "You are the melody that resonates in my heart every single day. Play our song forever 🎶";
        hashtags = ["#MyPlaylist", "#AcousticVibes", "#LoveSongs", "#SmartJoyFrames"];
        suggestedTitle = "Melody of Love";
        suggestedSub = "Volume: Max";
        tone = "none";
      } else if (lowercasePrompt.includes("netflix") || lowercasePrompt.includes("movie") || lowercasePrompt.includes("cinema")) {
        templateIdSelected = "netflix-poster";
        caption = "Netflix & Chill? More like an award-winning blockbuster starring the love of my life 🍿🎬";
        hashtags = ["#Blockbuster", "#NetflixVibe", "#CinematicMasterpiece", "#MovieNight"];
        suggestedTitle = "OUR ENDLESS STORY";
        suggestedSub = "Season 1 • Now Streaming";
        tone = "orange-teal";
        lighting = { brightness: 90, contrast: 120, saturation: 85 };
      } else if (lowercasePrompt.includes("neon") || lowercasePrompt.includes("glitch") || lowercasePrompt.includes("cyber")) {
        templateIdSelected = "cyber-neon";
        caption = "Lost in the neon trails of a futuristic city with my absolute favorite human ⚡🔮";
        hashtags = ["#NeonGlow", "#FutureAesthetic", "#CyberpunkVibe", "#NeonGrid"];
        suggestedTitle = "SYSTEM ACTIVATED";
        suggestedSub = "Port 3000 Online";
        tone = "cyberpunk";
        lighting = { brightness: 110, contrast: 110, saturation: 140 };
      } else if (lowercasePrompt.includes("whatsapp") || lowercasePrompt.includes("chat") || lowercasePrompt.includes("text")) {
        templateIdSelected = "whatsapp-chat";
        caption = "Unread messages don't matter because my favorite conversation is always right beside me. ❤️";
        hashtags = ["#WhatsAppAesthetic", "#LateNightChats", "#LoveText", "#Memories"];
        suggestedTitle = "Companion Chats";
        suggestedSub = "Active now";
        tone = "none";
      } else if (lowercasePrompt.includes("wedding") || lowercasePrompt.includes("marry") || lowercasePrompt.includes("gold")) {
        templateIdSelected = "wedding-gold";
        caption = "From this beautiful day until the end of time, our souls are forever intertwined. 💍✨";
        hashtags = ["#SaveTheDate", "#WeddingBell", "#HappilyEverAfter", "#LuxuryFloral"];
        suggestedTitle = "The Wedding of Joy";
        suggestedSub = "Exclusive Evening Gilded Invite";
        tone = "gold-luxury";
        lighting = { brightness: 100, contrast: 100, saturation: 120 };
      } else if (lowercasePrompt.includes("birthday") || lowercasePrompt.includes("cake") || lowercasePrompt.includes("happy")) {
        templateIdSelected = "birthday-neon";
        caption = "Celebrating another golden year of light, endless joy, and fantastic accomplishments! 🎂🎈";
        hashtags = ["#HappyBirthday", "#Celebrations", "#NewAge", "#JoySpark"];
        suggestedTitle = "HAPPY BIRTHDAY";
        suggestedSub = "Another Chapter of Brilliance 🎉";
        tone = "none";
      }

      return res.json({
        mocked: true,
        data: {
          templateIdSelected,
          caption,
          hashtags,
          suggestedTitle,
          suggestedSub,
          lightingTweak: lighting,
          tone,
          explanation: `[Developer Mode Mock] Hand-selected the premium "${templateIdSelected}" layout. Configured a custom ${tone} tint filter, boosted brightness, auto-translated sentiment into stunning hashtags, and generated customized layout subtitles.`
        }
      });
    }

    // Call real Gemini API
    const systemInstruction = `
      You are SmartJoy AI Art Director, a world-class luxury photo poster developer and AI agent.
      Your task is to analyze the user's natural language request for a photo frame, poster, layout, or design aesthetic,
      and map it to the optimal aesthetic template configuration.

      Available Template IDs to choose from:
      - 'spotify-ui' (Modern Spotify Music player overlay)
      - 'retro-polaroid' (Clean classic light Polaroid frame print with marker font)
      - 'netflix-poster' (Dramatic Netflix movie release grid)
      - 'google-search-frame' (Fun search bar asking who is the cutest or dearest)
      - 'whatsapp-chat' (Aesthetic dark romantic messages layout)
      - 'cyber-neon' (Cyberpunk fuchsia glowing borders with high contrast)
      - 'vogue-magazine' (Luxury editorial fashion frontpage Vogue style)
      - 'scrapbook-tape' (Cute textured torn paper scrapbook element)
      - 'birthday-neon' (Neon gold particle festive birthday celebration)
      - 'romantic-cinematic' (Black letterbox bars, teal/orange movie tone)
      - 'family-wall' (Minimalist ash-wood Nordic gallery theme)
      - 'instagram-beige' (Warm cream-colored design canvas)
      - 'wedding-gold' (Gilded frame luxury wedding card style)
      - 'retro-film-strip' (Camera viewport strip film sprocket theme)
      - 'friendship-vibe' (Playful highlighter marker scrapbook layout)
      - 'talking-avatar' (Subtle virtual particle waveform for talking heads)

      You must respond strictly with valid JSON. Do not include markdown wraps besides the raw JSON object inside the schema.
    `;

    const userPromptText = `
      User prompt is: "${prompt}"

      Classify this prompt and select the absolute best premium templateIdSelected from the choices.
      Generate a poetic caption for the memory, select 4 fitting tech/lifestyle/love hashtags.
      Determine proper lighting changes (brightness 80-130, contrast 80-130, saturation 80-150) and choice of colorGrade tone filter ('cyberpunk', 'vintage', 'orange-teal', 'gold-luxury', 'noir', 'scandinavian', 'none').
      Suggest a highly tailored 'suggestedTitle' and 'suggestedSub' appropriate for this customized frame. Provide a beautiful short explanation of your choices.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPromptText,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["templateIdSelected", "caption", "hashtags", "suggestedTitle", "suggestedSub", "lightingTweak", "tone", "explanation"],
          properties: {
            templateIdSelected: { type: Type.STRING, description: "Selected template ID from the available template IDs list." },
            caption: { type: Type.STRING, description: "A highly premium, romantic, poetic or exciting caption corresponding to the frame theme." },
            hashtags: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Array of exactly 4 relevant social media hashtags."
            },
            suggestedTitle: { type: Type.STRING, description: "Suggested main text overlay, song title, search query, or movie name." },
            suggestedSub: { type: Type.STRING, description: "Suggested subtitle, season number, message sender, or artist credit name." },
            lightingTweak: {
              type: Type.OBJECT,
              required: ["brightness", "contrast", "saturation"],
              properties: {
                brightness: { type: Type.INTEGER, description: "Lighting value from 80 (dim) to 130 (bright)." },
                contrast: { type: Type.INTEGER, description: "Contrast value from 80 to 130." },
                saturation: { type: Type.INTEGER, description: "Saturation level value from 80 to 150." }
              }
            },
            tone: {
              type: Type.STRING,
              description: "Must be exactly one of: 'cyberpunk', 'vintage', 'orange-teal', 'gold-luxury', 'noir', 'scandinavian', 'none'."
            },
            explanation: { type: Type.STRING, description: "A beautifully written description explaining how the AI analyzed the mood and stylized the layout." }
          }
        }
      }
    });

    const parsedJson = JSON.parse(response.text || "{}");
    res.json({
      success: true,
      data: parsedJson
    });
  } catch (error: any) {
    console.error("Gemini assistant error:", error);
    res.status(500).json({ error: error.message || "Failed to process AI assistant recommendation." });
  }
});

// 3. Instant Captain & Hashtags Composer API
app.post("/api/gemini/caption-generate", async (req, res) => {
  try {
    const { category, style, prompt } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // Return beautiful offline composability mock
      const captionsList = [
        `Collecting beautiful chapters with my absolute favorite, styled in magnificent ${style || 'aesthetic'}. ✨`,
        `Grateful for the laughter, the quiet days, and everything in between. Here's a toast to us. 🥂`,
        `Every visual memory is a postcard our hearts send to our future selves. Keeping this close.`
      ];
      return res.json({
        captions: captionsList,
        hashtags: ["#SmartJoyFrames", "#AestheticCore",`#${category || 'Aesthetic'}Life`, "#RetroSaaS"]
      });
    }

    const systemInstruction = "You are a master social media copywriter. Write eye-catching, beautifully composed caption copy.";
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Generate 3 completely unique, premium and evocative visual captions and a pool of 5 relative hashtags for social posts. Topic Category: "${category || 'General'}". Visual style option: "${style || 'Premium Dark'}". Additional context context clues: "${prompt || 'Happy memories together'}". Respond inside a JSON with strict fields 'captions' (array of 3 strings) and 'hashtags' (array of 5 strings).`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["captions", "hashtags"],
          properties: {
            captions: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            hashtags: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (err: any) {
    console.error("Caption error:", err);
    res.status(500).json({ error: err.message || "Caption generation failed." });
  }
});

// 4. Talking Photo Premium Voice Synthesis API
app.post("/api/gemini/talking-audio", async (req, res) => {
  try {
    const { text, voice } = req.body;
    if (!text) {
      return res.status(400).json({ error: "Speech text is required." });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Secure fallback for preview: We let the frontend use local window.speechSynthesis OR high fidelity custom animated ripples
      return res.json({
        offlineFallback: true,
        message: "Gemini API key is absent/not-selected in Secrets panel. Standard high-fidelity audio synthesis active in viewer browser tab!"
      });
    }

    // Call real TTS generative audio modality!
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-tts-preview",
      contents: [{ parts: [{ text: `Read this message clearly and with premium warm narration: "${text}"` }] }],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: voice || "Kore" }
          }
        }
      }
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      res.json({
        success: true,
        audioData: base64Audio,
        mimeType: "audio/wav"
      });
    } else {
      res.status(500).json({ error: "Failed to generate voice speech audio streams." });
    }
  } catch (error: any) {
    console.error("Generative speech error:", error);
    res.status(500).json({ error: error.message || "Generative voice synthesis failed." });
  }
});

// Configure Vite or Serve static assets
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SmartJoy AI Frames server listening actively on port ${PORT}`);
  });
}

setupServer();
