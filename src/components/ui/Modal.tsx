"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  maxWidthClass?: string;
}

export function Modal({
  isOpen,
  onClose,
  title,
  children,
  footer,
  maxWidthClass = "max-w-[744px]",
}: ModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/65 p-4 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="li-modal-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative flex max-h-[90vh] w-full flex-col overflow-hidden rounded-[8px] bg-white shadow-2xl ${maxWidthClass}`}
      >
        {/* Cabecera estilo LinkedIn */}
        <div className="flex items-center justify-between border-b border-black/[0.08] px-6 py-4">
          <h2
            id="li-modal-title"
            className="text-[20px] font-semibold leading-6 text-black/90"
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="li-icon-btn -mr-2"
            aria-label="Cerrar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Contenido scrolleable */}
        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>

        {/* Pie fijo */}
        {footer && (
          <div className="flex items-center justify-between gap-3 border-t border-black/[0.08] bg-white px-6 py-3">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
