import { PropsWithChildren } from "react";

export default function CRTFrame({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-cyber-black text-cyber-white font-mono relative overflow-hidden">
      <div className="scanline"></div>
      <div className="vignette"></div>
      {children}
    </div>
  );
}
