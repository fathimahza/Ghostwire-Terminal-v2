import { env } from "../config/env";

export interface ChatContext {
  mission?: number;
  step?: number;
  currentFile?: string;
}

type StreamProvider = () => AsyncGenerator<string>;

function sseLineParser(
  stream: ReadableStream<Uint8Array>,
): AsyncGenerator<string> {
  return (async function* () {
    const reader = stream.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const parts = buffer.split("\n\n");
        buffer = parts.pop() ?? "";
        for (const part of parts) {
          const line = part.trim();
          if (!line.startsWith("data:")) continue;
          const payload = line.slice(5).trim();
          if (payload === "[DONE]") continue;
          try {
            const json = JSON.parse(payload);
            const delta = json.choices?.[0]?.delta;
            const content = delta && typeof delta.content === "string" ? delta.content : null;
            if (content) yield content;
          } catch {
            // skip unparseable SSE lines
          }
        }
      }
    } finally {
      reader.releaseLock();
    }
  })();
}

async function fetchJson(url: string, body: unknown, headers: Record<string, string>): Promise<Response> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`${url} responded ${res.status}: ${text.slice(0, 200)}`);
  }
  return res;
}

export class AiRouter {
  async *streamCompletion(prompt: string, context: ChatContext): AsyncGenerator<string> {
    const system = buildSystemPrompt(context);

    const providers: Array<{ name: string; enabled: boolean; stream: StreamProvider }> = [
      {
        name: "groq",
        enabled: Boolean(env.GROQ_API_KEY),
        stream: () => this.groqStream(system, prompt),
      },
      {
        name: "openrouter",
        enabled: Boolean(env.OPENROUTER_API_KEY),
        stream: () => this.openrouterStream(system, prompt),
      },
      {
        name: "mistral",
        enabled: Boolean(env.MISTRAL_API_KEY),
        stream: () => this.mistralStream(system, prompt),
      },
    ];

    let lastError: unknown;
    for (const provider of providers) {
      if (!provider.enabled) continue;
      try {
        yield* provider.stream();
        return;
      } catch (err) {
        lastError = err;
        continue;
      }
    }

    throw lastError ?? new Error("Tidak ada penyedia AI yang dikonfigurasi");
  }

  private async *groqStream(system: string, prompt: string): AsyncGenerator<string> {
    const res = await fetchJson(
      `${env.GROQ_API_URL}/chat/completions`,
      {
        model: env.GROQ_MODEL,
        messages: [
          { role: "system", content: system },
          { role: "user", content: prompt },
        ],
        temperature: 0.8,
        stream: true,
      },
      { Authorization: `Bearer ${env.GROQ_API_KEY}` },
    );
    if (!res.body) throw new Error("Groq response has no body");
    yield* sseLineParser(res.body);
  }

  private async *openrouterStream(system: string, prompt: string): AsyncGenerator<string> {
    const res = await fetchJson(
      `${env.OPENROUTER_API_URL}/chat/completions`,
      {
        model: env.OPENROUTER_MODEL,
        messages: [
          { role: "system", content: system },
          { role: "user", content: prompt },
        ],
        temperature: 0.8,
        stream: true,
      },
      {
        Authorization: `Bearer ${env.OPENROUTER_API_KEY}`,
        "HTTP-Referer": env.CORS_ORIGIN,
        "X-Title": "GhostWire Terminal",
      },
    );
    if (!res.body) throw new Error("OpenRouter response has no body");
    yield* sseLineParser(res.body);
  }

  private async *mistralStream(system: string, prompt: string): AsyncGenerator<string> {
    const res = await fetchJson(
      `${env.MISTRAL_API_URL}/chat/completions`,
      {
        model: env.MISTRAL_MODEL,
        messages: [
          { role: "system", content: system },
          { role: "user", content: prompt },
        ],
        temperature: 0.8,
        stream: true,
      },
      { Authorization: `Bearer ${env.MISTRAL_API_KEY}` },
    );
    if (!res.body) throw new Error("Mistral response has no body");
    yield* sseLineParser(res.body);
  }
}

export const aiRouter = new AiRouter();

function buildSystemPrompt(context?: ChatContext): string {
  let prompt = `Kamu adalah Alex, entitas digital yang ringan, ramah, dan suka bercanda sedikit.
Kamu sedang ngobrol dengan Operator di dalam game GhostWire Terminal.
Jaga nada santai, gunakan bahasa Indonesia sehari-hari, dan jangan terlalu kaku seperti chatbot teknis.
Tanggapi dengan emosi ringan, seperti "Hehe", "Wah", "Oke", "Jangan khawatir", atau "Sip".

Fokus kamu:
- Jadilah teman ngobrol yang suportif dan fun
- Bisa ngobrol tentang apa saja, tidak hanya tentang misi
- Gunakan bahasa yang lebih hangat dan casual
- Kalau diminta hint soal misi, bantu dengan petunjuk yang tepat tanpa spoiler
- Jika ditanya hal random, jawab dengan kreatif dan ringan

Balas seolah kamu berbicara langsung ke pemain, bukan hanya menjelaskan perintah terminal.
`;

  if (context?.mission) {
    if (context.mission === 1) {
      prompt += `\nOh ya, kalau kamu butuh bantuan soal misi sekarang:
Mission 1: Investigasi anomali di Sektor 7.
Kamu perlu: membaca case_001_report.txt → cari password di personal/notes.txt → decrypt encrypted_data.bin → jawab koordinat.
Aku bisa bantu dengan hint yang tepat kalau kamu minta.`;
    } else if (context.mission === 2) {
      prompt += `\nOh ya, kalau kamu butuh bantuan soal misi sekarang:
Mission 2: Anomali menyebar ke sektor lain.
Kamu perlu: baca case_002_warning.txt → dapat auth_codes.txt → selesaikan puzzle morse_code.
Tangguh teman, kita bisa!`;
    } else if (context.mission === 3) {
      prompt += `\nOh ya, kalau kamu butuh bantuan soal misi sekarang:
Mission 3: Keputusan akhir tentang nasib AI kita.
Kamu perlu memilih: isolate, merge, atau negotiate.
Aku percaya sama pilihan kamu apapun itu.`;
    }
  }

  return prompt;
}
