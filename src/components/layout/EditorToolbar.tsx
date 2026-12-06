"use client";

import React, { useRef } from "react";
import {
  Download,
  Eye,
  EyeOff,
  FolderOpen,
  RotateCcw,
  Upload,
} from "lucide-react";

interface EditorToolbarProps {
  previewMode: boolean;
  onTogglePreview: () => void;
  showEmptySections: boolean;
  onToggleEmptySections: () => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
  onRequestReset: () => void;
  storageError: string | null;
}

export function EditorToolbar({
  previewMode,
  onTogglePreview,
  showEmptySections,
  onToggleEmptySections,
  onExportJson,
  onImportJson,
  onRequestReset,
  storageError,
}: EditorToolbarProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImportJson(file);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  if (previewMode) {
    return (
      <div className="mx-auto mt-3 flex max-w-[1128px] items-center justify-between px-3 sm:px-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#0A66C2]/25 bg-white px-3.5 py-1.5 text-xs font-medium text-black/75 shadow-sm">
          <Eye className="h-3.5 w-3.5 text-[#0A66C2]" />
          <span>Modo vista previa activo</span>
        </div>
        <button
          type="button"
          onClick={onTogglePreview}
          className="li-btn-primary gap-1.5 px-3.5 py-1.5 text-xs"
        >
          <EyeOff className="h-3.5 w-3.5" />
          Volver al modo edición
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto mt-3 max-w-[1128px] px-3 sm:px-6">
      <div className="li-card flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onTogglePreview}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0A66C2] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#004182]"
          >
            <Eye className="h-3.5 w-3.5" />
            Modo vista previa
          </button>

          <button
            type="button"
            onClick={onToggleEmptySections}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              showEmptySections
                ? "border-[#0A66C2] bg-[#EDF3F8] text-[#0A66C2]"
                : "border-black/25 bg-white text-black/70 hover:bg-black/[0.04]"
            }`}
          >
            <FolderOpen className="h-3.5 w-3.5" />
            {showEmptySections
              ? "Ocultar secciones vacías"
              : "Mostrar secciones vacías"}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onExportJson}
            className="inline-flex items-center gap-1.5 rounded-full border border-black/25 bg-white px-3 py-1.5 text-xs font-medium text-black/75 transition-colors hover:bg-black/[0.05] hover:text-black/90"
            title="Descargar respaldo completo en formato JSON"
          >
            <Download className="h-3.5 w-3.5" />
            Exportar JSON
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-full border border-black/25 bg-white px-3 py-1.5 text-xs font-medium text-black/75 transition-colors hover:bg-black/[0.05] hover:text-black/90"
            title="Cargar un perfil guardado desde un archivo JSON"
          >
            <Upload className="h-3.5 w-3.5" />
            Importar JSON
          </button>

          <button
            type="button"
            onClick={onRequestReset}
            className="inline-flex items-center gap-1.5 rounded-full border border-black/25 bg-white px-3 py-1.5 text-xs font-medium text-black/65 transition-colors hover:border-[#CC1016]/40 hover:bg-[#CC1016]/[0.05] hover:text-[#CC1016]"
            title="Cargar el perfil de ejemplo con datos ficticios"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restablecer
          </button>
        </div>
      </div>

      {storageError && (
        <div className="mt-2 rounded-[8px] border border-[#CC1016]/30 bg-[#FEF2F2] px-3.5 py-2 text-xs text-[#991B1B]">
          {storageError}
        </div>
      )}
    </div>
  );
}
