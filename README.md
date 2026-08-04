# AI Stack Lab

Control center for your hybrid AI setup on the Lenovo IdeaPad Slim 5 (i7-1355U, 16GB, Iris Xe).

## What it does

- **Live stack status** — probes Ollama (`:11434`), Open WebUI (`:8080`), and OpenManus path
- **Hardware + stack profile** — your real machine, Open WebUI ↔ OpenManus bridge, Groq preset
- **Goals → paths** — video, stickers, research, writing, coding, Grok/Composer, images (unordered; not ranked) — each with now / cheap / upgrade lanes
- **Price ranges** — $0 → coffee money → serious hobby → hardware leap
- **Find & download** — Ollama pulls, tools, and APIs that move you toward those goals

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Optional: start Open WebUI and Ollama so the status panel lights up green.

```bash
conda activate open-webui
open-webui serve
```

## Your current stack (encoded in the app)

| Layer | Choice |
|--------|--------|
| Front-end | Open WebUI → `localhost:8080` |
| Agent | OpenManus @ `C:\Users\vtanc\OpenManus` |
| Bridge | OpenManus Runner tool (subprocess) |
| Inference | Groq `llama-3.3-70b-versatile` (local Ollama too slow) |
| Preset | `ElonGiveMeFastLocalAI` |

## Highest-ROI next moves

1. Fix Groq non-responses (retry/backoff + OpenRouter fallback)
2. Force OpenManus Runner in the preset system prompt; disable unused KB tools
3. Pull `qwen2.5-coder:7b` + `nomic-embed-text` for private local lanes
4. Add fal.ai / OpenRouter for stickers, thumbs, and model variety without leaving Open WebUI

## API

- `GET /api/status` — live probes + installed Ollama models
- `GET /api/profile` — hardware, stack, goals, budgets
- `GET /api/catalog?q=&goal=&local=1` — searchable downloadables
