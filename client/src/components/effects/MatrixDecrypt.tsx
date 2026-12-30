import { useEffect, useRef, useState } from "react";

type MatrixDecryptProps = {
  text: string;
  active: boolean;
  onComplete: () => void;
};

export default function MatrixDecrypt({ text, active, onComplete }: MatrixDecryptProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";
    let iterations = 0;
    canvas.width = 400;
    canvas.height = 60;
    const interval = setInterval(() => {
      const scrambled = text
        .split("")
        .map((c) => (c === " " ? " " : chars[Math.floor(Math.random() * chars.length)]))
        .join("");
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#00f5d4";
      ctx.font = "14px JetBrains Mono";
      ctx.fillText(scrambled, 10, 40);
      iterations++;
      if (iterations > text.length * 0.8) {
        clearInterval(interval);
        ctx.fillText(text, 10, 40);
        onComplete();
      }
    }, 40);
    return () => clearInterval(interval);
  }, [active, text, onComplete]);

  return <canvas ref={canvasRef} className="w-full h-10 text-cyber-cyan font-mono" />;
}
