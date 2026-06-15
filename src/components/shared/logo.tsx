"use client";

import { Hexagon } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

export function Logo({ className, showText = true, size = "md" }: LogoProps) {
  const sizeClasses = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-10 w-10",
  };

  const textClasses = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <Link href="/" className={cn("flex items-center gap-2.5 group", className)}>
      <div className="relative">
        <Hexagon
          className={cn(
            sizeClasses[size],
            "text-primary transition-transform duration-300 group-hover:scale-110"
          )}
          strokeWidth={1.5}
        />
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center font-bold text-primary",
            size === "sm" ? "text-[10px]" : size === "md" ? "text-xs" : "text-sm"
          )}
        >
          AS
        </div>
      </div>
      {showText && (
        <span
          className={cn(
            textClasses[size],
            "font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent"
          )}
        >
          AssetSphere
        </span>
      )}
    </Link>
  );
}
