import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;
const N8N_BASE = process.env.N8N_URL || "http://localhost:5678";

app.use(express.json({ limit: "10mb" }));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { "User-Agent": "aistudio-build" } }
});

// ── /api/chat — Gemini chatbot ────────────────────────────────────────────────
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history, reports } = req.body;
    if (!message) return res.status(400).json({ error: "Message is required" });

    // Try n8n first, fall back to direct Gemini
    try {
      const n8nRes = await fetch(`${N8N_BASE}/webhook/ai-chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history, reports })
      });
      if (n8nRes.ok) {
        const data = await n8nRes.json();
        return res.json({ text: data.text || data.response || data });
      }
    } catch (_) { /* n8n not running, fall through to direct Gemini */ }

    let reportsContext = "";
    if (reports && Array.isArray(reports) && reports.length > 0) {
      reportsContext = "\n\nHere are the CURRENT active reported issues in the system:\n" + 
        reports.map((r: any, i: number) => `${i+1}. Title: "${r.title}" | Category: "${r.category}" | Status: "${r.status}" | Location: "${r.locationName}" | Description: "${r.description}" | Reported by: "${r.reporterName || 'Citizen'}"`).join("\n");
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: [
        ...(history || []),
        { role: "user", parts: [{ text: message }] }
      ],
      config: {
        systemInstruction:
          "You are a friendly and smart local civic AI assistant for the Meerut Cantt Cantonment Board Civic Integrity Division. Help citizens file complaints, learn about civic issues, explain categories (Infrastructure, Sanitation, Safety, Utilities, Environment), explain how the platform works, and guide them with civic solutions. Keep responses concise, supportive, and informative. Do not use complex markdown features. " +
          "If the user asks about recent reported issues, specific status updates, or category breakdowns, refer to the actual reported issues listed below and share their real details (like title, category, description, and status) instead of returning placeholder/template responses." +
          reportsContext
      }
    });
    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Chat error:", error);
    res.status(500).json({ error: error.message || "Something went wrong" });
  }
});

// ── /api/analyze-image — Gemini image analysis ───────────────────────────────
app.post("/api/analyze-image", async (req, res) => {
  try {
    const { imageUrl } = req.body;
    if (!imageUrl) return res.status(400).json({ error: "Image URL is required" });

    let base64EncodeString = "";
    let mimeType = "image/jpeg";
    try {
      const imgRes = await fetch(imageUrl);
      if (!imgRes.ok) throw new Error(`Failed to fetch image: ${imgRes.statusText}`);
      const buffer = await imgRes.arrayBuffer();
      base64EncodeString = Buffer.from(buffer).toString("base64");
      mimeType = imgRes.headers.get("content-type") || "image/jpeg";
    } catch (fetchErr: any) {
      return res.status(400).json({ error: `Could not fetch image: ${fetchErr.message}` });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: [{
        parts: [
          { inlineData: { mimeType, data: base64EncodeString } },
          { text: "Analyze this civic issue photo. Suggest a concise headline title (max 8 words), a detailed description (max 50 words), and classify it into one of these 5 categories: 'Infrastructure', 'Sanitation', 'Safety', 'Utilities', 'Environment'." }
        ]
      }],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Suggested short title of the issue." },
            description: { type: Type.STRING, description: "Professional description of the issue and why it's a priority." },
            category: { type: Type.STRING, description: "Exactly one of: Infrastructure, Sanitation, Safety, Utilities, Environment." }
          },
          required: ["title", "description", "category"]
        }
      }
    });

    if (!response.text) throw new Error("No response from Gemini API");
    res.json(JSON.parse(response.text));
  } catch (error: any) {
    console.error("Image analysis error:", error);
    res.status(500).json({ error: error.message || "Something went wrong" });
  }
});

// ── /api/predictive-insights — n8n webhook proxy ─────────────────────────────
app.post("/api/predictive-insights", async (req, res) => {
  try {
    const n8nRes = await fetch(`${N8N_BASE}/webhook/predictive-insights`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body)
    });
    if (!n8nRes.ok) throw new Error(`n8n returned ${n8nRes.status}`);
    const data = await n8nRes.json();
    res.json(data);
  } catch (error: any) {
    console.error("Predictive insights error:", error);
    // Return a fallback so the UI doesn't break if n8n is offline
    res.status(503).json({ error: "Predictive insights service unavailable. Start n8n to enable this feature." });
  }
});

// ── Vite / Static ─────────────────────────────────────────────────────────────
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => res.sendFile(path.join(distPath, "index.html")));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
    console.log(`   n8n expected at: ${N8N_BASE}`);
  });
}

setupVite();
