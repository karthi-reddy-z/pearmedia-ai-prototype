require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

/* =========================
   TEXT ENHANCEMENT (FAKE AI)
========================= */
app.post("/enhance", (req, res) => {
  try {
    const userText = req.body.text;

    if (!userText) {
      return res.json({ error: "No input provided" });
    }

    const enhanced = `
A highly detailed, cinematic image of ${userText}, 
captured with soft natural lighting, ultra-realistic textures, 
professional DSLR photography, 50mm lens, shallow depth of field, 
sharp focus on subject, vibrant colors, high contrast, 4K resolution, 
award-winning composition, trending on ArtStation.
`;

    res.json({ result: enhanced.trim() });

  } catch (error) {
    res.json({ error: "Enhancement failed" });
  }
});

/* =========================
   IMAGE GENERATION (FREE AI)
========================= */
app.post("/generate-image", (req, res) => {
  try {
    const prompt = req.body.prompt;

    const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=512&height=512`;

    res.json({ image: imageUrl });

  } catch (error) {
    res.json({ error: "Image generation failed" });
  }
});

/* ========================= */
app.get("/", (req, res) => {
  res.send("Backend working ✅");
});

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});