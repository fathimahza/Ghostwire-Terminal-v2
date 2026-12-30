import { useCallback, useRef } from "react";
import { aiChat, ApiError } from "../lib/api";
import type { AiContext } from "../types/game";

export function useAlexChat() {
  const controllerRef = useRef<AbortController | null>(null);

  const cancel = useCallback(() => {
    controllerRef.current?.abort();
    controllerRef.current = null;
  }, []);

  const send = useCallback(
    async (
      message: string,
      ctx: AiContext,
      onToken: (token: string) => void,
      onEnd: () => void,
      onError: (err: string) => void,
    ) => {
      cancel();
      const controller = new AbortController();
      controllerRef.current = controller;

      try {
        const res = await aiChat(message, ctx, controller.signal);
        const reader = res.body!.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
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
              const content = json.choices?.[0]?.delta?.content;
              if (typeof content === "string") onToken(content);
            } catch {
              // skip unparseable SSE lines
            }
          }
        }
        if (!controller.signal.aborted) onEnd();
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
        const msg = err instanceof ApiError ? err.message : err instanceof Error ? err.message : "AI gagal merespons";
        onError(msg);
      }
    },
    [cancel],
  );

  return { send, cancel };
}
