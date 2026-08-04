import { execFile } from "node:child_process";
import { access } from "node:fs/promises";
import { promisify } from "node:util";
import { stack } from "@/data/profile";

const execFileAsync = promisify(execFile);

export type ServiceState = "up" | "down" | "unknown";

export interface ServiceStatus {
  id: string;
  name: string;
  state: ServiceState;
  detail?: string;
  url?: string;
}

async function probeHttp(url: string, timeoutMs = 2500): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal, cache: "no-store" });
    return res.ok || res.status === 401 || res.status === 403;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

async function pathExists(path: string): Promise<boolean> {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

export async function getOllamaModels(): Promise<string[]> {
  try {
    const { stdout } = await execFileAsync("ollama", ["list"], {
      timeout: 8000,
      windowsHide: true,
    });
    const lines = stdout.trim().split(/\r?\n/).slice(1);
    return lines
      .map((line) => line.split(/\s+/)[0])
      .filter(Boolean);
  } catch {
    try {
      const res = await fetch("http://127.0.0.1:11434/api/tags", {
        cache: "no-store",
        signal: AbortSignal.timeout(2500),
      });
      if (!res.ok) return [];
      const data = (await res.json()) as { models?: { name: string }[] };
      return (data.models ?? []).map((m) => m.name);
    } catch {
      return [];
    }
  }
}

export async function getLiveStatus(): Promise<{
  services: ServiceStatus[];
  ollamaModels: string[];
  checkedAt: string;
}> {
  const [ollamaUp, webuiUp, openManusPresent, ollamaModels] = await Promise.all([
    probeHttp("http://127.0.0.1:11434/api/tags"),
    probeHttp(stack.frontend.url),
    pathExists(stack.agent.path),
    getOllamaModels(),
  ]);

  const services: ServiceStatus[] = [
    {
      id: "ollama",
      name: "Ollama",
      state: ollamaUp ? "up" : "down",
      detail: ollamaUp
        ? `${ollamaModels.length} model(s) installed`
        : "Not reachable on :11434",
      url: "http://localhost:11434",
    },
    {
      id: "open-webui",
      name: "Open WebUI",
      state: webuiUp ? "up" : "down",
      detail: webuiUp
        ? "Responding on :8080"
        : "Start with: conda activate open-webui → open-webui serve",
      url: stack.frontend.url,
    },
    {
      id: "openmanus",
      name: "OpenManus",
      state: openManusPresent ? "up" : "down",
      detail: openManusPresent
        ? `${stack.agent.path} (${stack.agent.mode})`
        : "Path missing",
    },
    {
      id: "groq",
      name: "Groq (configured)",
      state: "unknown",
      detail: `${stack.backend.primaryModel} — probe needs GROQ_API_KEY in env`,
      url: "https://console.groq.com",
    },
    {
      id: "lmstudio",
      name: "LM Studio",
      state: "unknown",
      detail: "Installed under ~/.lmstudio — start app to expose local API",
    },
  ];

  return {
    services,
    ollamaModels,
    checkedAt: new Date().toISOString(),
  };
}
