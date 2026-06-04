"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
}

export default function Button({
  variant = "secondary",
  size = "md",
  children,
  className,
  glow = false,
  ...props
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 active:scale-95 cursor-pointer disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-white text-black hover:bg-white/90 border border-white/10 shadow-[0_4px_20px_rgba(255,255,255,0.15)]",
    secondary: "bg-white/10 text-white hover:bg-white/15 border border-white/5",
    outline: "bg-transparent text-white hover:bg-white/5 border border-white/10 hover:border-white/20",
    ghost: "bg-transparent text-text-secondary hover:text-white hover:bg-white/5",
  };

  const sizes = {
    sm: "px-4 py-1.5 text-xs",
    md: "px-6 py-2.5 text-sm",
    lg: "px-8 py-3.5 text-base",
  };

  return (
    <button
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        glow && variant === "primary" && "shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:shadow-[0_0_25px_rgba(139,92,246,0.6)]",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
