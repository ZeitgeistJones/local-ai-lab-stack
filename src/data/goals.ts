export type GoalId =
  | "video"
  | "stickers"
  | "research"
  | "writing"
  | "coding"
  | "grok-composer"
  | "images";

export type PathTier = "now" | "cheap" | "upgrade";

export interface GoalPath {
  tier: PathTier;
  label: string;
  cost: string;
  speed: "slow" | "medium" | "fast";
  privacy: "local" | "hybrid" | "cloud";
  stack: string[];
  steps: string[];
}

export interface Goal {
  id: GoalId;
  title: string;
  blurb: string;
  localFeasible: boolean;
  paths: GoalPath[];
}

/** Unordered set — array order is display-only, not priority. */
export const goals: Goal[] = [
  {
    id: "video",
    title: "Manus-style short video + music",
    blurb:
      "One prompt → short video with edits and music. Not realistic fully-local on Iris Xe.",
    localFeasible: false,
    paths: [
      {
        tier: "now",
        label: "Script locally, render in cloud",
        cost: "$0–15/mo",
        speed: "medium",
        privacy: "hybrid",
        stack: ["OpenManus / Groq (script + shot list)", "CapCut / DaVinci", "Suno or Udio (music)", "Pika / Kling / Luma (clips)"],
        steps: [
          "Use OpenManus Runner to produce shot list + VO script from one prompt",
          "Generate B-roll clips via a free/cheap video API",
          "Stitch + music in CapCut; keep final files local",
        ],
      },
      {
        tier: "cheap",
        label: "Agent pipeline with fal.ai / Replicate",
        cost: "$10–30/mo",
        speed: "fast",
        privacy: "cloud",
        stack: ["OpenManus tool chain", "fal.ai or Replicate", "ElevenLabs or Edge-TTS"],
        steps: [
          "Add an OpenManus tool that calls fal/Replicate for image→video",
          "Pipe audio from TTS + music stem",
          "Return a local download path into Open WebUI",
        ],
      },
      {
        tier: "upgrade",
        label: "Desktop with NVIDIA 12GB+",
        cost: "$800–1500 one-time",
        speed: "medium",
        privacy: "local",
        stack: ["ComfyUI", "SVD / Wan / HunyuanVideo", "RVC or local music models"],
        steps: [
          "This laptop cannot host serious local video gen",
          "Plan a small tower/GPU box later if privacy for video becomes non-negotiable",
        ],
      },
    ],
  },
  {
    id: "stickers",
    title: "Great sticker generation",
    blurb: "Die-cut style stickers, consistent characters, transparent PNG.",
    localFeasible: false,
    paths: [
      {
        tier: "now",
        label: "Cloud image → rembg cleanup",
        cost: "$0–5/mo",
        speed: "fast",
        privacy: "hybrid",
        stack: ["Groq (prompt craft)", "FLUX Schnell / SDXL via fal free tier", "rembg (local bg remove)"],
        steps: [
          "Prompt for flat illustration, thick outline, white border",
          "Remove background locally with rembg (CPU ok)",
          "Batch into a sticker sheet in the browser or Pillow",
        ],
      },
      {
        tier: "cheap",
        label: "Dedicated sticker LoRA + API",
        cost: "$5–15/mo",
        speed: "fast",
        privacy: "cloud",
        stack: ["Civitai sticker LoRAs on Replicate/fal", "Open WebUI image tool"],
        steps: [
          "Pick 1–2 sticker LoRAs and lock a style prompt",
          "Wire as Open WebUI image generation tool",
        ],
      },
      {
        tier: "upgrade",
        label: "Local SDXL/FLUX on discrete GPU",
        cost: "needs dGPU",
        speed: "medium",
        privacy: "local",
        stack: ["ComfyUI", "SDXL Turbo / FLUX.1 schnell GGUF"],
        steps: ["Not viable on 16GB Iris Xe for quality + speed"],
      },
    ],
  },
  {
    id: "research",
    title: "Strong research (Perplexity-like)",
    blurb: "Fast cited answers; cheap enough to run daily.",
    localFeasible: true,
    paths: [
      {
        tier: "now",
        label: "Groq + free search tool",
        cost: "$0",
        speed: "fast",
        privacy: "hybrid",
        stack: ["Groq llama-3.3-70b", "Tavily free / SearXNG / DuckDuckGo", "OpenManus research flow"],
        steps: [
          "Add a search tool OpenManus must call before answering",
          "Require citations in the system prompt",
          "Cache results to cut repeat searches",
        ],
      },
      {
        tier: "cheap",
        label: "Perplexity API or Exa",
        cost: "$5–20/mo",
        speed: "fast",
        privacy: "cloud",
        stack: ["Perplexity sonar", "or Exa + Groq synthesize"],
        steps: [
          "One Open WebUI tool: research(query) → structured answer + links",
          "Use for anything that needs fresh web truth",
        ],
      },
      {
        tier: "upgrade",
        label: "Fully local SearXNG + small model",
        cost: "$0 (slow)",
        speed: "slow",
        privacy: "local",
        stack: ["Docker SearXNG", "qwen2.5:7b via Ollama"],
        steps: [
          "Good for private docs + light web",
          "Keep Groq as speed lane when quality matters",
        ],
      },
    ],
  },
  {
    id: "writing",
    title: "Claude-level writing taste",
    blurb: "Tone, structure, restraint — not just fluency.",
    localFeasible: false,
    paths: [
      {
        tier: "now",
        label: "Groq + strong style system prompt",
        cost: "$0",
        speed: "fast",
        privacy: "cloud",
        stack: ["llama-3.3-70b-versatile", "few-shot voice samples", "edit pass prompt"],
        steps: [
          "Build a 'taste' system prompt with 3–5 writing samples you like",
          "Two-pass: draft → ruthless editor pass",
          "Local 7B only for private journaling / first drafts",
        ],
      },
      {
        tier: "cheap",
        label: "Claude API for final polish",
        cost: "$5–15/mo",
        speed: "fast",
        privacy: "cloud",
        stack: ["Anthropic Claude Haiku/Sonnet", "Groq for drafts"],
        steps: [
          "Draft on Groq, polish on Claude when stakes are high",
          "Open WebUI model switcher on the same chat",
        ],
      },
      {
        tier: "upgrade",
        label: "Open-weight writing models locally",
        cost: "needs more RAM/GPU",
        speed: "slow",
        privacy: "local",
        stack: ["Qwen2.5-14B / Command-R class on better hardware"],
        steps: ["On this machine, cloud wins for taste + speed"],
      },
    ],
  },
  {
    id: "coding",
    title: "Cursor-style repo access & editing",
    blurb: "You already have Cursor. Wire agents to the same repos.",
    localFeasible: true,
    paths: [
      {
        tier: "now",
        label: "Cursor primary + OpenManus for scripts",
        cost: "$0–20/mo (Cursor plan)",
        speed: "fast",
        privacy: "hybrid",
        stack: ["Cursor", "OpenManus workspace tools", "Groq for quick patches"],
        steps: [
          "Keep Cursor as the editor/agent for multi-file work",
          "Point OpenManus workspace at specific repos only",
          "Don't duplicate Cursor inside Open WebUI — use each for its strength",
        ],
      },
      {
        tier: "cheap",
        label: "Aider / Continue with Groq",
        cost: "$0–10/mo",
        speed: "fast",
        privacy: "hybrid",
        stack: ["Aider + Groq", "Continue.dev in VS Code/Cursor"],
        steps: [
          "Aider for terminal-driven commits",
          "Continue for inline completions with Groq/Ollama",
        ],
      },
      {
        tier: "upgrade",
        label: "Local coding model",
        cost: "$0 (slow) or better GPU",
        speed: "slow",
        privacy: "local",
        stack: ["qwen2.5-coder:7b via Ollama"],
        steps: [
          "Pull qwen2.5-coder:7b for offline/private snippets",
          "Use Groq/Cursor for anything over ~200 lines",
        ],
      },
    ],
  },
  {
    id: "grok-composer",
    title: "Value from Grok & Composer-class models",
    blurb: "Personality + agentic coding without overpaying.",
    localFeasible: false,
    paths: [
      {
        tier: "now",
        label: "xAI free tier + Cursor Composer",
        cost: "$0–20/mo",
        speed: "fast",
        privacy: "cloud",
        stack: ["xAI Grok API / grok.com", "Cursor Composer", "Groq as workhorse"],
        steps: [
          "Use Grok for brainstorming / spicy takes / X-aware research",
          "Use Cursor Composer for multi-file edits",
          "Keep Groq as the Open WebUI default for volume",
        ],
      },
      {
        tier: "cheap",
        label: "OpenRouter model router",
        cost: "$5–15/mo",
        speed: "fast",
        privacy: "cloud",
        stack: ["OpenRouter", "grok / deepseek / claude / llama"],
        steps: [
          "One API key, many models in Open WebUI",
          "Route: research→sonar/grok, code→composer/deepseek, chat→groq",
        ],
      },
      {
        tier: "upgrade",
        label: "Paid Grok + Cursor Pro",
        cost: "$30–50/mo",
        speed: "fast",
        privacy: "cloud",
        stack: ["Grok paid", "Cursor Pro/Business"],
        steps: ["Only if free tiers become the bottleneck"],
      },
    ],
  },
  {
    id: "images",
    title: "ChatGPT-quality images & thumbnails",
    blurb: "Thumbnails, social art, product mocks — quality over toy demos.",
    localFeasible: false,
    paths: [
      {
        tier: "now",
        label: "Free/fast image APIs",
        cost: "$0–10/mo",
        speed: "fast",
        privacy: "cloud",
        stack: ["FLUX Schnell (fal)", "Ideogram free", "Recraft"],
        steps: [
          "Add Open WebUI image generation pointing at fal FLUX",
          "Thumbnail prompt template: subject, contrast, text-safe zone, 16:9",
        ],
      },
      {
        tier: "cheap",
        label: "Midjourney or Ideogram paid",
        cost: "$10–30/mo",
        speed: "fast",
        privacy: "cloud",
        stack: ["Ideogram (text in image)", "MJ for aesthetics"],
        steps: ["Use when brand/thumb text must look native"],
      },
      {
        tier: "upgrade",
        label: "Local ComfyUI on dGPU",
        cost: "hardware",
        speed: "medium",
        privacy: "local",
        stack: ["FLUX.1 / SD3.5 on 12GB+ VRAM"],
        steps: ["Park until you have a discrete GPU machine"],
      },
    ],
  },
];
