export interface BudgetTier {
  id: string;
  name: string;
  range: string;
  focus: string;
  buys: string[];
}

export const budgetTiers: BudgetTier[] = [
  {
    id: "zero",
    name: "Zero burn",
    range: "$0/mo",
    focus: "Maximize free tiers + local where it doesn't hurt",
    buys: [
      "Groq free (default chat + OpenManus)",
      "Ollama qwen2.5:7b / qwen2.5-coder:7b for private offline",
      "Tavily free or SearXNG for research",
      "fal.ai free credits for stickers/thumbnails",
      "Fix OpenManus tool routing + Groq retries (highest ROI)",
    ],
  },
  {
    id: "coffee",
    name: "Coffee money",
    range: "$5–20/mo",
    focus: "Unblock quality where free tiers fail",
    buys: [
      "OpenRouter credits (fallback when Groq 429s)",
      "Tavily / Perplexity / Exa for research",
      "fal or Replicate for stickers + thumbs",
      "Optional Claude Haiku for writing polish",
    ],
  },
  {
    id: "serious",
    name: "Serious hobby",
    range: "$30–60/mo",
    focus: "Near-product quality across modalities",
    buys: [
      "Cursor Pro (if not already)",
      "Grok paid or Midjourney/Ideogram",
      "Video gen credits (Kling/Luma/fal)",
      "Keep local Ollama only for privacy lanes",
    ],
  },
  {
    id: "hardware",
    name: "Hardware leap",
    range: "$800–1500 once",
    focus: "Real local privacy for image/video/large models",
    buys: [
      "Used/new box with RTX 4060 8GB → 4070 12GB+",
      "Keep this laptop as the Open WebUI thin client",
      "Run Ollama/ComfyUI on the GPU box; tunnel or LAN",
    ],
  },
];

export interface Downloadable {
  id: string;
  name: string;
  kind: "ollama" | "tool" | "service" | "model-api";
  command?: string;
  url?: string;
  why: string;
  fitsHardware: boolean;
  goals: string[];
}

export const downloadables: Downloadable[] = [
  {
    id: "qwen-coder",
    name: "qwen2.5-coder:7b",
    kind: "ollama",
    command: "ollama pull qwen2.5-coder:7b",
    why: "Best local coding model that still fits 16GB RAM.",
    fitsHardware: true,
    goals: ["coding"],
  },
  {
    id: "phi4-mini",
    name: "phi4-mini",
    kind: "ollama",
    command: "ollama pull phi4-mini",
    why: "Small, snappy local chat when Groq is down.",
    fitsHardware: true,
    goals: ["writing", "research"],
  },
  {
    id: "nomic-embed",
    name: "nomic-embed-text",
    kind: "ollama",
    command: "ollama pull nomic-embed-text",
    why: "Local embeddings for Open WebUI knowledge base (private docs).",
    fitsHardware: true,
    goals: ["research", "coding"],
  },
  {
    id: "rembg",
    name: "rembg",
    kind: "tool",
    command: "pip install rembg[cpu]",
    why: "Local background removal for sticker PNGs.",
    fitsHardware: true,
    goals: ["stickers"],
  },
  {
    id: "searxng",
    name: "SearXNG",
    kind: "service",
    url: "https://docs.searxng.org/",
    why: "Self-hosted search for private Perplexity-style research.",
    fitsHardware: true,
    goals: ["research"],
  },
  {
    id: "openrouter",
    name: "OpenRouter",
    kind: "model-api",
    url: "https://openrouter.ai/",
    why: "One key → Grok, DeepSeek, Claude, Llama; escape Groq rate limits.",
    fitsHardware: true,
    goals: ["writing", "grok-composer", "research", "coding"],
  },
  {
    id: "fal",
    name: "fal.ai",
    kind: "model-api",
    url: "https://fal.ai/",
    why: "Fast FLUX / video endpoints for stickers, thumbs, short clips.",
    fitsHardware: true,
    goals: ["stickers", "images", "video"],
  },
  {
    id: "llama33-local",
    name: "llama3.3:70b",
    kind: "ollama",
    command: "ollama pull llama3.3:70b",
    why: "Too large for this laptop — keep on Groq cloud.",
    fitsHardware: false,
    goals: ["writing", "research"],
  },
];
