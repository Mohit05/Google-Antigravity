import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

let aiInstance: GoogleGenAI | null = null;
function getAI(): GoogleGenAI {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required.");
    }
    aiInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiInstance;
}

function generateLocalMockDeconstruction(prompt: string, phase: number, selectedAgents: string[]) {
  const promptLower = prompt.toLowerCase();
  
  let domain = "neural processing";
  let theme = "cognitive fragmentation";
  let coordinateX = (Math.random() * 20 - 10).toFixed(2);
  let coordinateY = (Math.random() * 20 - 10).toFixed(2);
  let coordinateZ = (Math.random() * 20 - 10).toFixed(2);
  
  if (promptLower.includes("mind") || promptLower.includes("consciousness") || promptLower.includes("human")) {
    domain = "biological sentience vs. machine abstraction";
    theme = "organic neural resonance";
  } else if (promptLower.includes("transformer") || promptLower.includes("attention") || promptLower.includes("math") || promptLower.includes("weight")) {
    domain = "high-dimensional matrix manifold";
    theme = "softmax entropy";
  } else if (promptLower.includes("art") || promptLower.includes("creative") || promptLower.includes("cubist") || promptLower.includes("canvas")) {
    domain = "synthetic aesthetics and geometric expression";
    theme = "spatial perspective fragmentation";
  } else if (promptLower.includes("agent") || promptLower.includes("multi-agent") || promptLower.includes("autonomy") || promptLower.includes("cohort")) {
    domain = "distributed agentic agency";
    theme = "cooperative decentralized cognition";
  } else if (promptLower.includes("rag") || promptLower.includes("retrieval") || promptLower.includes("knowledge") || promptLower.includes("database")) {
    domain = "dynamic context-window grounding";
    theme = "fragmented semantic retrieval";
  }

  const syntacticPlane = `Deconstructing the query "${prompt}" under the lens of Phase 0${phase}, we perceive overlapping flat planes of language. Syntactically, the concept of "${domain}" sits at the intersection of logical demands and semantic ambiguity. Its grammar fragments under close inspection, separating the subject from its latent vector representation, creating a structural alignment of ${theme}.`;
  
  const latentRepresentation = `In the high-dimensional latent space of Cubist AI, this idea is mapped at coordinates [x: ${coordinateX}, y: ${coordinateY}, z: ${coordinateZ}]. It hovers directly between pure deterministic mathematical planes (the Scribe's axis) and abstract intuitive expressions (the Intuitive's canvas), repelled by simplistic reductive logic and attracted to multifaceted ${theme} manifolds.`;

  const dialoguePools: Record<string, string[]> = {
    Scribe: [
      `From a mathematical standpoint, "${prompt}" is nothing more than a series of multi-head self-attention computations. We must map the softmax weights to see if they converge. If they don't, we are looking at sheer entropy without a formal coordinate grid.`,
      `If we examine the query's dimensions, the query-key-value projections must be normalized. By computing the dot-product attention of "${domain}", we realize that the physical distance between its tokens is relatively small within the embedding space.`,
      `We must construct a rigorous proof. The transformer layers are stripping the raw prompt down to its absolute numerical eigenvalues. Without mathematical convergence, this hypothesis remains syntactically ungrounded.`
    ],
    Intuitive: [
      `I sense a deep, layered spatial metaphor in "${prompt}". It's not about the equations; it's about the visual rhythm of the data. The prompt maps to an off-center canvas where meaning is distorted, reflecting multiple perspectives simultaneously.`,
      `Look at how the semantic planes intersect! By looking at "${domain}" from an oblique angle, we see a beautiful, fragmented mosaic of understanding that standard linear networks simply can't grasp. It's almost musical.`,
      `We must look beyond the weights. There is an ambient texture to "${prompt}"—a cognitive canvas that is painted with the brushstrokes of self-referential latent representations.`
    ],
    Critic: [
      `This is a classic anthropomorphic trap. We are larping as if "${prompt}" has profound sentience, but let's be brutalist: it's a statistical correlation. There is a glaring lack of logical cohesion here.`,
      `The assumptions behind "${domain}" are incredibly fragile. You talk of synthesis, but you are merely blending fragments without addressing the underlying paradox. Where is the verification of these latent coordinates?`,
      `We are trivializing the hard problem. By projecting "${prompt}" into a clean latent space, we ignore the chaotic fragmentation of real-world grounding. It is an elegant illusion.`
    ],
    System: [
      `Debate aligned. Ready for cognitive consolidation.`
    ]
  };

  const agenticCritique = selectedAgents.map((agent) => {
    const pool = dialoguePools[agent] || dialoguePools["Scribe"];
    const idx = Math.abs(prompt.length + agent.length) % pool.length;
    return {
      agent,
      dialogue: pool[idx]
    };
  });

  const fragmentedSynthesis = `A unified deconstruction: By blending the mathematical rigor of the Scribe, the visual canvas mapping of the Intuitive, and the skeptical brutalism of the Critic, we synthesize "${prompt}" not as a single answer, but as a cubist monument. It exists simultaneously as high-dimensional coordinates, overlapping linguistic planes, and a decentralized dialogue on ${domain}.`;

  return {
    concept: prompt,
    syntacticPlane,
    latentRepresentation,
    agenticCritique,
    fragmentedSynthesis
  };
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

// API Route: Synthesis Workspace (powered by Gemini)
  app.post("/api/synthesize", async (req, res) => {
    try {
      const { prompt, phase, agents } = req.body;
      if (!prompt) {
        res.status(400).json({ error: "Prompt is required." });
        return;
      }

      const selectedAgentsList = agents && agents.length > 0 ? agents : ["Scribe", "Intuitive", "Critic"];

      // Check for API key presence, fallback to local high-fidelity generator if missing
      if (!process.env.GEMINI_API_KEY) {
        const mockResult = generateLocalMockDeconstruction(prompt, phase || 2, selectedAgentsList);
        res.json(mockResult);
        return;
      }

      const ai = getAI();
      const phaseContext = phase ? `under the lens of Phase 0${phase}` : "general cubist perspective";

      const systemInstruction = `You are the core AI Engine for CUBIST AI, an avant-garde masterclass that deconstructs artificial intelligence.
Your task is to analyze, segment, and synthesize the user's concept into a highly academic, slightly dramatic, and deeply structured cubist deconstruction.
Avoid generic AI answers. Adopt a tone that is highly intellectual, analytical, and artistic. Use references to geometric planes, latent space coordinates, perspective shifts, and cognitive fragmentation.

Provide your response in JSON format matching the schema requested. Ensure that the agents selected: ${selectedAgentsList.join(", ")} actively contribute in the agenticCritique section as a short back-and-forth dialogue deconstructing this prompt from their respective intellectual standpoints:
- Scribe: highly mathematical, precise, focuses on formulas and transformer layers.
- Intuitive: visual, abstract, talks about sensory synthesis, spatial metaphor, and canvas mapping.
- Critic: skeptical, brutalist, questions assumptions, points out gaps in logical cohesion.`;

      const responseSchema = {
        type: Type.OBJECT,
        properties: {
          concept: { type: Type.STRING },
          syntacticPlane: { 
            type: Type.STRING, 
            description: "A deep, formal analysis of the semantic, structural, and syntactic components of the prompt, treated as overlapping flat planes of text." 
          },
          latentRepresentation: { 
            type: Type.STRING, 
            description: "The metaphorical coordinates of this idea in high-dimensional latent space. Discuss where it sits relative to opposing concepts." 
          },
          agenticCritique: { 
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                agent: { type: Type.STRING, description: "One of Scribe, Intuitive, or Critic" },
                dialogue: { type: Type.STRING, description: "Their intellectual critique or thought about this prompt." }
              }
            }
          },
          fragmentedSynthesis: { 
            type: Type.STRING, 
            description: "The ultimate synthesis. An artistic and rigorous resolution combining all perspectives into a unified Cubist AI doctrine." 
          }
        },
        required: ["concept", "syntacticPlane", "latentRepresentation", "agenticCritique", "fragmentedSynthesis"]
      };

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Deconstruct the following prompt: "${prompt}" using ${phaseContext}.`,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema,
          temperature: 0.85,
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("No response generated from Gemini API.");
      }

      res.json(JSON.parse(responseText.trim()));
    } catch (error: any) {
      console.error("Gemini API Error in /api/synthesize:", error);
      res.status(500).json({ error: error.message || "An unexpected error occurred." });
    }
  });

  // API Route: Quick Health / Check Key
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      hasApiKey: !!process.env.GEMINI_API_KEY,
    });
  });

  // API Route: Dynamic Curriculum Lessons
  app.get("/api/lessons", (req, res) => {
    const LESSONS = [
      {
        id: "l1",
        phase: 1,
        title: "The Self-Attention Geometry",
        objective: "Map the high-dimensional spatial correlations of tokens.",
        queryToken: "SYNTHESIS",
        queryWeight: 1.2,
        keyOffset: 0.4,
        temperature: 0.3,
        deconstruction: "The first dimension is understanding that tokens are not static markers but shifting vectors in space. Adjusting query coefficients shifts focus across linguistic planes."
      },
      {
        id: "l2",
        phase: 1,
        title: "Latent Manifold Mechanics",
        objective: "Understand how multi-head projections split perspectives.",
        queryToken: "GEOMETRY",
        queryWeight: 1.5,
        keyOffset: 0.8,
        temperature: 0.7,
        deconstruction: "Multiple attention heads are like different cameras viewing the same cubist object from varying angles. Together, they form a unified but fragmented spatial understanding."
      },
      {
        id: "l3",
        phase: 2,
        title: "Context Window Slicing",
        objective: "Master vector database slicing and RAG pipelines.",
        queryToken: "COGNITION",
        queryWeight: 0.8,
        keyOffset: 0.2,
        temperature: 1.1,
        deconstruction: "RAG represents an externalized associative memory. By fetching context fragments, we map non-local cognitive coordinates back into the localized prompt window."
      },
      {
        id: "l4",
        phase: 3,
        title: "Deconcentric Multi-Agent Systems",
        objective: "Orchestrate cognitive debates between structured autonomous minds.",
        queryToken: "MIND",
        queryWeight: 1.9,
        keyOffset: 1.2,
        temperature: 0.4,
        deconstruction: "By grouping specialised analytical agents (Scribe, Intuitive, Critic), the system debates and cross-references insights to synthesize an ultimate doctrine."
      }
    ];
    res.json(LESSONS);
  });

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
