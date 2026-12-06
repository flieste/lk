"use client";

import React, { useRef, useState } from "react";
import { Trash2, Upload } from "lucide-react";
import { compressImageToBase64 } from "@/lib/imageUtils";

interface ImageUploadFieldProps {
  label: string;
  value: string | null;
  onChange: (base64: string | null) => void;
  maxWidth?: number;
  maxHeight?: number;
  fallbackIcon?: React.ReactNode;
  previewClassName?: string;
}

export function ImageUploadField({
  label,
  value,
  onChange,
  maxWidth = 180,
  maxHeight = 180,
  fallbackIcon,
  previewClassName = "h-12 w-12 rounded-[4px]",
}: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setLoading(true);
    try {
      const compressed = await compressImageToBase64(file, {
        maxWidth,
        maxHeight,
        quality: 0.84,
        mimeType: "image/jpeg",
      });
      onChange(compressed);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "No se pudo procesar la imagen."
      );
    } finally {
      setLoading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-1.5">
      <span className="block text-[13px] font-medium text-black/75">
        {label}
      </span>
      <div className="flex items-center gap-3">
        <div
          className={`flex shrink-0 items-center justify-center overflow-hidden border border-black/10 bg-[#EEF3F8] ${previewClassName}`}
        >
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt={label}
              className="h-full w-full object-cover"
            />
          ) : (
            fallbackIcon
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            disabled={loading}
            onClick={() => inputRef.current?.click()}
            className="li-btn-outline-blue gap-1.5 px-3 py-1 text-xs"
          >
            <Upload className="h-3.5 w-3.5" />
            {loading ? "Procesando..." : value ? "Cambiar logo" : "Subir imagen"}
          </button>

          {value && (
            <button
              type="button"
              onClick={() => onChange(null)}
              className="li-btn-outline-gray gap-1 px-3 py-1 text-xs"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Quitar
            </button>
          )}
        </div>
      </div>
      {error && <p className="text-xs text-[#CC1016]">{error}</p>}
    </div>
  );
}
