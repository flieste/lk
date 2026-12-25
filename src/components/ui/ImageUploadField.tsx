"use client";

import React, { useRef, useState } from "react";
import { Loader2, Search, Trash2, Upload } from "lucide-react";
import { compressImageToBase64 } from "@/lib/imageUtils";

interface LogoCandidate {
  title: string;
  imageUrl: string;
  source: string;
}

interface ImageUploadFieldProps {
  label: string;
  value: string | null;
  onChange: (base64: string | null) => void;
  searchQuery?: string;
  maxWidth?: number;
  maxHeight?: number;
  fallbackIcon?: React.ReactNode;
  previewClassName?: string;
}

export function ImageUploadField({
  label,
  value,
  onChange,
  searchQuery,
  maxWidth = 180,
  maxHeight = 180,
  fallbackIcon,
  previewClassName = "h-12 w-12 rounded-[4px]",
}: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [searching, setSearching] = useState(false);
  const [applyingUrl, setApplyingUrl] = useState<string | null>(null);
  const [candidates, setCandidates] = useState<LogoCandidate[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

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

  const applyCandidate = async (candidate: LogoCandidate) => {
    setError(null);
    setApplyingUrl(candidate.imageUrl);
    try {
      const res = await fetch(
        `/api/logo-fetch?url=${encodeURIComponent(candidate.imageUrl)}`
      );
      const data = (await res.json()) as { dataUrl?: string; error?: string };
      if (!res.ok || !data.dataUrl) {
        throw new Error(data.error || "No se pudo cargar ese logo.");
      }
      onChange(data.dataUrl);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "No se pudo aplicar el logo."
      );
    } finally {
      setApplyingUrl(null);
    }
  };

  const handleAutoSearch = async () => {
    const query = (searchQuery ?? "").trim();
    if (!query) {
      setError("Escribí primero el nombre de la empresa o institución.");
      return;
    }

    setError(null);
    setSearching(true);
    setHasSearched(true);
    setCandidates([]);

    try {
      const res = await fetch(
        `/api/logo-search?q=${encodeURIComponent(query)}`
      );
      const data = (await res.json()) as {
        candidates?: LogoCandidate[];
        error?: string;
      };
      if (!res.ok) {
        throw new Error(data.error || "No se pudo realizar la búsqueda.");
      }

      const found = data.candidates ?? [];
      setCandidates(found);

      if (found.length === 0) {
        setError("No se encontraron logos. Podés subir una imagen manualmente.");
        return;
      }

      // Aplicar el primer resultado automáticamente para mayor comodidad
      await applyCandidate(found[0]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "No se pudo buscar el logo."
      );
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="space-y-2">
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
              className="h-full w-full object-contain bg-white"
            />
          ) : (
            fallbackIcon
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {searchQuery !== undefined && (
            <button
              type="button"
              disabled={searching || loading}
              onClick={handleAutoSearch}
              className="li-btn-primary gap-1.5 px-3 py-1 text-xs"
            >
              {searching ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Search className="h-3.5 w-3.5" />
              )}
              {searching ? "Buscando..." : "Buscar logo"}
            </button>
          )}

          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            disabled={loading || searching}
            onClick={() => inputRef.current?.click()}
            className="li-btn-outline-blue gap-1.5 px-3 py-1 text-xs"
          >
            <Upload className="h-3.5 w-3.5" />
            {loading ? "Procesando..." : value ? "Cambiar logo" : "Subir imagen"}
          </button>

          {value && (
            <button
              type="button"
              onClick={() => {
                onChange(null);
                setError(null);
              }}
              className="li-btn-outline-gray gap-1 px-3 py-1 text-xs"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Quitar
            </button>
          )}
        </div>
      </div>

      {candidates.length > 0 && (
        <div className="rounded-[6px] border border-black/10 bg-[#F4F2EE]/60 p-2.5">
          <p className="mb-2 text-[11px] font-medium text-black/60">
            Resultados encontrados (elegí otro si no te convence):
          </p>
          <div className="flex flex-wrap gap-2">
            {candidates.map((cand) => {
              const isApplying = applyingUrl === cand.imageUrl;
              return (
                <button
                  key={cand.imageUrl}
                  type="button"
                  disabled={Boolean(applyingUrl)}
                  onClick={() => applyCandidate(cand)}
                  title={`${cand.title} · ${cand.source}`}
                  className="group relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-[4px] border border-black/15 bg-white p-1 transition-all hover:border-[#0A66C2] hover:ring-2 hover:ring-[#0A66C2]/25 disabled:opacity-50"
                >
                  {isApplying ? (
                    <Loader2 className="h-4 w-4 animate-spin text-[#0A66C2]" />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={cand.imageUrl}
                      alt={cand.title}
                      className="max-h-full max-w-full object-contain"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {hasSearched && candidates.length === 0 && !searching && !error && (
        <p className="text-xs text-black/55">No hubo coincidencias para ese nombre.</p>
      )}

      {error && <p className="text-xs text-[#CC1016]">{error}</p>}
    </div>
  );
}
