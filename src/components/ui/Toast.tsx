"use client";

import React from "react";
import { CheckCircle2, AlertCircle, X } from "lucide-react";

export interface ToastMessage {
  id: number;
  text: string;
  type: "success" | "error";
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  if (!toast) return null;

  return (
    <div className="fixed bottom-5 left-5 z-50 max-w-sm animate-fade-in">
      <div className="flex items-center gap-2.5 rounded-[8px] border border-black/15 bg-white px-4 py-3 text-sm text-black/90 shadow-lg">
        {toast.type === "success" ? (
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#057642]" />
        ) : (
          <AlertCircle className="h-5 w-5 shrink-0 text-[#CC1016]" />
        )}
        <span className="flex-1 leading-snug">{toast.text}</span>
        <button
          type="button"
          onClick={onDismiss}
          className="rounded-full p-1 text-black/50 hover:bg-black/[0.06] hover:text-black/80"
          aria-label="Cerrar notificación"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
