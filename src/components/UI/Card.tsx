"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glowColor?: "blue" | "purple" | "default";
}

export default function Card({ children, className, glowColor = "default", ...props }: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const glowStyles = {
    default: "rgba(16, 185, 129, 0.15)",
    blue: "rgba(16, 185, 129, 0.25)",
    purple: "rgba(6, 182, 212, 0.25)",
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={cn(
        "relative rounded-2xl border border-white/5 bg-surface-dark/40 backdrop-blur-md p-6 overflow-hidden transition-all duration-300 group",
        "hover:border-white/10 hover:shadow-[0_12px_40px_-12px_rgba(0,0,0,0.5)]",
        className
      )}
      {...props}
    >
      {/* Local Spotlight Glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(350px circle at ${coords.x}px ${coords.y}px, ${glowStyles[glowColor]}, transparent 80%)`,
        }}
      />
      
      {/* Light border reflection */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(120px circle at ${coords.x}px ${coords.y}px, rgba(255, 255, 255, 0.1), transparent 80%)`,
        }}
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
}
