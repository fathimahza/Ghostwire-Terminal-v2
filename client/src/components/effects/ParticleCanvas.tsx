import { useEffect, useRef, useState } from "react";

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [particles, setParticles] = useState<Array<{ x: number; y: number; speed: number; char: string }>>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    const chars = "01SECTOR7GHOSTWIRE";
    const next: Array<{ x: number; y: number; speed: number; char: string }> = [];
    for (let i = 0; i < 80; i++) {
      next.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, speed: 0.2 + Math.random() * 0.8, char: chars[Math.floor(Math.random() * chars.length)] });
    }
    setParticles(next);
    const animate = () => {
      ctx.fillStyle = "rgba(5, 5, 7, 0.1)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(0, 245, 212, 0.3)";
      ctx.font = "14px JetBrains Mono";
      particles.forEach((p) => {
        ctx.fillText(p.char, p.x, p.y);
        p.y += p.speed;
        if (p.y > canvas.height) p.y = 0;
      });
      requestAnimationFrame(animate);
    };
    animate();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0 opacity-30" />;
}
