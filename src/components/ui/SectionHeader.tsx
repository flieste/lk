"use client";

import React from "react";
import { Pencil, Plus } from "lucide-react";

interface SectionHeaderProps {
  title: string;
  previewMode: boolean;
  onAdd?: () => void;
  addLabel?: string;
  onEdit?: () => void;
  editLabel?: string;
}

export function SectionHeader({
  title,
  previewMode,
  onAdd,
  addLabel = "Añadir",
  onEdit,
  editLabel = "Editar",
}: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="text-[20px] font-semibold leading-6 text-black/90">
        {title}
      </h2>
      {!previewMode && (onAdd || onEdit) && (
        <div className="flex items-center gap-1">
          {onAdd && (
            <button
              type="button"
              onClick={onAdd}
              className="li-icon-btn"
              title={addLabel}
              aria-label={addLabel}
            >
              <Plus className="h-5 w-5" />
            </button>
          )}
          {onEdit && (
            <button
              type="button"
              onClick={onEdit}
              className="li-icon-btn"
              title={editLabel}
              aria-label={editLabel}
            >
              <Pencil className="h-[18px] w-[18px]" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
