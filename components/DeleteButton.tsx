"use client";

import { X } from "lucide-react";

interface DeleteButtonProps {
  onClick: () => void;
  size?: "sm" | "md";
  variant?: "default" | "pill";
}

export default function DeleteButton({ onClick, size = "md", variant = "default" }: DeleteButtonProps) {
  const sizeClasses = size === "sm" 
    ? "h-4 w-4" 
    : "h-5 w-5";
  
  const iconSize = size === "sm" ? 9 : 12;
  
  const positionClasses = variant === "pill"
    ? "top-1/2 -translate-y-1/2 right-1.5"
    : size === "sm"
    ? "top-1 right-1"
    : "top-3 right-3";

  return (
    <button
      onClick={onClick}
      className={`absolute ${positionClasses} opacity-0 group-hover:opacity-100 flex ${sizeClasses} items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600 transition-all shadow-sm hover:shadow-md`}
      aria-label="Usuń"
    >
      <X size={iconSize} />
    </button>
  );
}
