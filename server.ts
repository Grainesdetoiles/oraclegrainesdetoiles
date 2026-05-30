import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import Stripe from "stripe";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for parsing JSON requests
  app.use(express.json());

  // Stripe Initializer
  let stripeClient: Stripe | null = null;
  function getStripe() {
    if (!stripeClient) {
      if (!process.env.STRIPE_SECRET_KEY) {
         throw new Error("STRIPE_SECRET_KEY environment variable is required.");
      }
      stripeClient = new Stripe(process.env.STRIPE_SECRET_KEY);
    }
    return stripeClient;
  }

  // AI Client Initializer
  let ai: GoogleGenAI | null = null;
  function getAi() {
    if (!ai) {
      if (!process.env.GEMINI_API_KEY) {
        throw new Error("GEMINI_API_KEY environment variable is missing.");
      }
      ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return ai;
  }

  // --- API Endpoints ---
  
  app.post("/api/chat", async (req, res) => {
    try {
      const { prompt, systemInstruction, profile } = req.body;
      const client = getAi();
      
      let finalSystemInstruction = systemInstruction || "Tu es l'IA Spirituelle de Graines d'Étoiles, une application premium de développement personnel, connaissance de soi et éveil de conscience. Ton ton est bienveillant, profond, concret et sans jargon complexe.";
      
      if (profile) {
        finalSystemInstruction += `\n\nContexte de l'utilisateur actuel:\n- Prénom: ${profile.name || 'Une belle âme'}`;
        if (profile.birthDate) finalSystemInstruction += `\n- Date de naissance: ${profile.birthDate}`;
        if (profile.birthCity) finalSystemInstruction += `\n- Lieu de naissance: ${profile.birthCity} ${profile.birthCountry ? `(${profile.birthCountry})` : ''}`;
        finalSystemInstruction += `\n\nUtilise ces informations subtilement pour personnaliser tes conseils (ex: faire un parallèle avec son signe astrologique ou sa numérologie de naissance si tu possèdes les connaissances associées), tout en restant centré sur sa question. Ne répète pas ces informations de façon robotique.`;
      }

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: finalSystemInstruction,
          temperature: 0.7,
        }
      });
      
      res.json({ text: response.text });
    } catch (e: any) {
      console.error("AI Error:", e);
      res.status(500).json({ error: e.message || "Failed to generate content" });
    }
  });

  app.post("/api/create-checkout-session", async (req, res) => {
    try {
      const { planId, type } = req.body; // e.g. "monthly", "annual", "discovery"
      const stripe = getStripe();
      
      let amount = 0;
      let name = "";
      let interval: "month" | "year" | null = null;
      
      if (planId === "discovery") {
        amount = 900; // 9.00 EUR
        name = "Offre Découverte";
      } else if (planId === "monthly") {
        amount = 1900; // 19.00 EUR
        name = "Offre Mensuelle";
        interval = "month";
      } else if (planId === "annual") {
        amount = 19000; // 190.00 EUR
        name = "Offre Annuelle";
        interval = "year";
      } else {
        return res.status(400).json({ error: "Invalid plan" });
      }

      // App URL from environment or referer fallback
      const baseUrl = process.env.APP_URL || req.headers.origin || "http://localhost:3000";

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: "eur",
              product_data: {
                name: name,
                description: "Accès Premium à Graines d'Étoiles",
              },
              unit_amount: amount,
              ...(interval ? { recurring: { interval } } : {}),
            },
            quantity: 1,
          },
        ],
        mode: interval ? "subscription" : "payment",
        success_url: `${baseUrl}/?checkout=success`,
        cancel_url: `${baseUrl}/?checkout=cancel`,
      });

      res.json({ url: session.url });
    } catch (e: any) {
      console.error("Stripe Error:", e);
      res.status(500).json({ error: e.message });
    }
  });

  // --- Vite Dev Middleware / Static File Serving ---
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
    console.log(`[API Server] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
