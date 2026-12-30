import { useCallback, useState } from "react";

type InputBarProps = {
  value: string;
  onChange: (v: string) => void;
  onCommand: () => void;
  history: string[];
  options: string[];
  inputRef: React.RefObject<HTMLInputElement>;
};

export default function InputBar({ value, onChange, onCommand, history, options, inputRef }: InputBarProps) {
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const el = inputRef.current;

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        e.preventDefault();
        void onCommand();
        setHistoryIndex(null);
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (history.length === 0) return;
        setHistoryIndex((i) => {
          const next = i === null ? history.length - 1 : Math.max(0, i - 1);
          onChange(history[next]);
          return next;
        });
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (historyIndex === null) {
          onChange("");
          return;
        }
        setHistoryIndex((i) => {
          if (i === null) return null;
          const next = i + 1;
          if (next >= history.length) {
            onChange("");
            return null;
          }
          onChange(history[next]);
          return next;
        });
        return;
      }
      if (e.key === "Tab") {
        e.preventDefault();
        const parts = value.split(" ");
        const word = parts[parts.length - 1] ?? "";
        const matches = options.filter((o) => o.startsWith(word));
        if (matches.length > 0) {
          const idx = matches.indexOf(word);
          const next = idx >= 0 && idx + 1 < matches.length ? matches[idx + 1] : matches[0];
          parts.pop();
          parts.push(next);
          onChange(parts.join(" "));
        }
        el?.focus();
        return;
      }
      if (e.key === "Escape") {
        el?.blur();
      }
    },
    [value, onCommand, onChange, history, historyIndex, options, el],
  );

  return (
    <input
      ref={inputRef}
      className="terminal-input flex-1 bg-transparent outline-none text-[11px] cursor-text"
      value={value}
      onChange={(e) => {
        onChange(e.target.value);
        setHistoryIndex(null);
      }}
      onKeyDown={handleKeyDown}
      autoFocus
      placeholder="Type command..."
    />
  );
}
