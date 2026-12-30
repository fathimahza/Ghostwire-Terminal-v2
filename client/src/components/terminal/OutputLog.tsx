import { useCallback } from "react";
import type { Message } from "@/types/game";

type OutputLogProps = { logs: Message[] };

export default function OutputLog({ logs }: OutputLogProps) {
  const ref = useCallback((node: HTMLDivElement | null) => {
    if (node) node.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div className="flex-1 overflow-y-auto mb-2 space-y-1 text-[11px] pr-2">
      {logs.slice(-50).map((log) => (
        <div
          key={log.id}
          className={
            log.sender === "alex"
              ? "text-cyber-purple border-l-2 border-cyber-purple pl-2"
              : log.sender === "user"
                ? "text-cyber-cyan"
                : "text-cyber-white"
          }
        >
          {log.text}
        </div>
      ))}
      <div ref={ref} />
    </div>
  );
}
