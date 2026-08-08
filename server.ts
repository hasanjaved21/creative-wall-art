import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Helper for Gemini AI initialization
function getGeminiAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    company: "Creative Wall Art",
    colors: {
      yellow: "#f7cb1a",
      lilac: "#ca6ddd",
      plum: "#45204c",
      main: "#010101"
    }
  });
});

// AI Mural Concept Generator
app.post("/api/ai/generate-mural-concept", async (req, res) => {
  try {
    const { venueType, theme, schoolName, wallDimensions, specificElements, targetAgeGroup } = req.body;

    const ai = getGeminiAI();

    if (!ai) {
      // Fallback generator when API key is missing or default
      return res.json({
        success: true,
        isFallback: true,
        concept: {
          title: `The Cosmic Journey of Discovery at ${schoolName || "Your School"}`,
          artisticVision: `A vibrant, multi-layered educational mural combining warm gold (#f7cb1a) rays of curiosity with deep galactic plum (#45204c) skyscapes and electric lilac (#ca6ddd) constellation lines. Specially crafted for ${targetAgeGroup || "kids of all ages"} in a ${venueType || "school hallway"}.`,
          educationalFeatures: [
            "Interactive Growth Measuring Tree built into the main trunk",
            "Hidden STEM elements & constellation puzzle map for kids to find",
            "Storybook mascot guiding students with uplifting growth mindset quotes",
            "Tactile color-wheel wheel painted at kids' eye level"
          ],
          colorPalette: [
            { hex: "#f7cb1a", name: "Sunburst Gold", usage: "Main highlights, motivational quotes, & focal elements" },
            { hex: "#ca6ddd", name: "Creative Lilac", usage: "Whimsical clouds, magical pathways & accents" },
            { hex: "#45204c", name: "Deep Plum", usage: "Shadows, contrast framing & galactic backgrounds" },
            { hex: "#010101", name: "Midnight Charcoal", usage: "Crisp outline details & wall framing" },
            { hex: "#2ecc71", name: "Meadow Green", usage: "Leaves, foliage & nature textures" }
          ],
          executionTimeline: [
            "Day 1: Wall priming, grid mapping & sharp outline projection",
            "Day 2: Base layer blocking in child-safe zero-VOC acrylics & School Paint Hour",
            "Day 3: Fine detail shading, interactive elements & anti-graffiti protective coat"
          ],
          studentParticipationPlan: "Safe handprint leaves on the Tree of Dreams during supervised School Paint Hour.",
          estimatedPaintNeeded: "8 Gallons zero-VOC certified interior/exterior paint"
        }
      });
    }

    const prompt = `You are an expert master muralist and child psychologist art director specializing in school wall murals, play spaces, and educational wall art.
Generate a creative, detailed mural concept proposal based on these details:
- Venue Type: ${venueType || "Elementary School Hallway"}
- Theme / Vision: ${theme || "Interactive Educational Adventure"}
- School/Business Name: ${schoolName || "Bright Futures Academy"}
- Wall Dimensions: ${wallDimensions || "20ft x 10ft"}
- Specific Elements Requested: ${specificElements || "Mascot, motivational quotes, interactive learning"}
- Target Age Group: ${targetAgeGroup || "Ages 5-12"}

Incorporate our signature brand palette:
1. Vibrant Yellow (#f7cb1a)
2. Soft/Bright Lilac (#ca6ddd)
3. Deep Plum (#45204c)
4. Deep Black/Midnight (#010101)

Return JSON format with the following keys ONLY:
{
  "title": "A captivating, catchy title for the mural",
  "artisticVision": "Detailed 3-4 sentence visual description of the mural design, atmosphere, and composition",
  "educationalFeatures": ["List of 3-4 interactive or learning-based design features"],
  "colorPalette": [{"hex": "#f7cb1a", "name": "Color Name", "usage": "How it is applied in the mural"}],
  "executionTimeline": ["Day 1 plan...", "Day 2 plan...", "Day 3 plan..."],
  "studentParticipationPlan": "A brief description of how kids/students can safely participate",
  "estimatedPaintNeeded": "Gallon estimate & paint specs"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const resultText = response.text || "";
    const parsedData = JSON.parse(resultText);

    return res.json({
      success: true,
      isFallback: false,
      concept: parsedData
    });
  } catch (error: any) {
    console.error("Gemini AI Concept Error:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to generate AI concept",
      message: error.message
    });
  }
});

// Quote submission endpoint
app.post("/api/quotes", (req, res) => {
  const quoteData = req.body;
  const refId = `CWA-${Math.floor(100000 + Math.random() * 900000)}`;

  res.json({
    success: true,
    referenceNumber: refId,
    receivedAt: new Date().toISOString(),
    details: quoteData,
    message: "Thank you! Our master muralist team will review your wall details and send a formal proposal within 24 hours."
  });
});

async function startServer() {
  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Creative Wall Art Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
