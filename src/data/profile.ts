export const hardware = {
  machine: "Lenovo IdeaPad Slim 5",
  os: "Windows 11",
  cpu: "13th Gen Intel Core i7-1355U",
  ramGb: 16,
  gpu: "Intel Iris Xe (integrated)",
  dedicatedGpu: false,
  inferenceNotes:
    "No CUDA GPU — local LLMs run on CPU/iGPU. 7B Q4 is usable; 13B+ is painful. Prefer cloud for speed.",
} as const;

export const stack = {
  frontend: {
    name: "Open WebUI",
    how: "conda activate open-webui → open-webui serve",
    url: "http://localhost:8080",
    port: 8080,
  },
  agent: {
    name: "OpenManus",
    path: "C:\\Users\\vtanc\\OpenManus",
    condaEnv: "open_manus",
    mode: "single-shot (not persistent chat loop)",
  },
  bridge: {
    name: "OpenManus Runner",
    type: "Open WebUI Tool",
    how: "subprocess → OpenManus → return output into chat",
  },
  backend: {
    primary: "Groq",
    primaryModel: "llama-3.3-70b-versatile",
    fallback: "Ollama (local)",
    reason: "Local Ollama too slow without GPU; Groq is free/fast (rate limits apply)",
  },
  localModels: ["qwen2.5:7b", "llama3.2:latest", "llama3.2-vision:latest"],
  activePreset: "ElonGiveMeFastLocalAI",
  alsoInstalled: ["Ollama", "LM Studio"],
} as const;

export const knownIssues = [
  {
    id: "groq-silence",
    title: "Occasional non-responses",
    suspected: "Groq free-tier rate limits",
    fix: "Add retry/backoff in the tool, or rotate to a second free key / OpenRouter fallback when 429s hit.",
  },
  {
    id: "tool-routing",
    title: "Model skips OpenManus",
    suspected: "Built-in knowledge-base tools preferred unless prompted",
    fix: "System prompt: force OpenManus Runner for agent tasks; disable unused tools on the preset; few-shot examples that call the tool.",
  },
] as const;

export const priorities = {
  cost: "low",
  speed: "high",
  privacy: "high",
  tension:
    "Privacy wants local; speed wants cloud. Hybrid wins on this laptop: private drafts local, heavy/fast work on free/cheap APIs.",
} as const;
