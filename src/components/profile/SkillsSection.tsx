"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  GripVertical,
  Plus,
  X,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { FormField } from "@/components/ui/FormField";
import { Modal } from "@/components/ui/Modal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SkillItem } from "@/types/profile";

interface SkillsSectionProps {
  items: SkillItem[];
  previewMode: boolean;
  showEmptySections: boolean;
  onAdd: (name: string) => void;
  onDelete: (id: string) => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
  onNotify: (text: string, type?: "success" | "error") => void;
}

export function SkillsSection({
  items,
  previewMode,
  showEmptySections,
  onAdd,
  onDelete,
  onReorder,
  onNotify,
}: SkillsSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [skillInput, setSkillInput] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<SkillItem | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  const isEmpty = items.length === 0;
  if (isEmpty && (previewMode || !showEmptySections)) {
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parts = skillInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length === 0) return;

    parts.forEach((p) => onAdd(p));
    setSkillInput("");
    setModalOpen(false);
    onNotify(
      parts.length > 1
        ? `Se añadieron ${parts.length} aptitudes.`
        : "Aptitud añadida al perfil."
    );
  };

  return (
    <>
      <Card id="section-skills" className="p-6">
        <SectionHeader
          title="Aptitudes"
          previewMode={previewMode}
          onAdd={() => {
            setSkillInput("");
            setModalOpen(true);
          }}
          addLabel="Añadir aptitud"
        />

        {isEmpty ? (
          <div className="mt-3 rounded-[6px] border border-dashed border-black/15 bg-[#F4F2EE]/50 p-4 text-center">
            <p className="text-sm text-black/60">
              No hay aptitudes cargadas todavía.
            </p>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="li-btn-outline-blue mt-2.5 px-3.5 py-1 text-xs"
            >
              Añadir aptitud
            </button>
          </div>
        ) : (
          <>
            <div className="mt-4 flex flex-wrap gap-2">
              {items.map((skill, idx) => (
                <div
                  key={skill.id}
                  draggable={!previewMode}
                  onDragStart={() => setDragIndex(idx)}
                  onDragOver={(e) => {
                    if (!previewMode) e.preventDefault();
                  }}
                  onDrop={() => {
                    if (dragIndex !== null && dragIndex !== idx) {
                      onReorder(dragIndex, idx);
                    }
                    setDragIndex(null);
                  }}
                  onDragEnd={() => setDragIndex(null)}
                  className={`inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-[#EDF3F8]/70 px-3 py-1.5 text-[14px] font-medium text-black/90 transition-colors ${
                    !previewMode
                      ? "cursor-grab hover:border-[#0A66C2]/50 hover:bg-[#EDF3F8]"
                      : ""
                  } ${dragIndex === idx ? "opacity-50" : ""}`}
                >
                  {!previewMode && (
                    <GripVertical className="h-3.5 w-3.5 text-black/35" />
                  )}
                  <span>{skill.name}</span>

                  {!previewMode && (
                    <div className="ml-0.5 flex items-center gap-0.5 border-l border-black/10 pl-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => onReorder(idx, idx - 1)}
                        title="Mover a la izquierda"
                        aria-label={`Mover ${skill.name} a la izquierda`}
                        className="rounded-full p-0.5 text-black/45 hover:bg-black/10 hover:text-black/80 disabled:opacity-25"
                      >
                        <ArrowLeft className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === items.length - 1}
                        onClick={() => onReorder(idx, idx + 1)}
                        title="Mover a la derecha"
                        aria-label={`Mover ${skill.name} a la derecha`}
                        className="rounded-full p-0.5 text-black/45 hover:bg-black/10 hover:text-black/80 disabled:opacity-25"
                      >
                        <ArrowRight className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(skill)}
                        title="Eliminar aptitud"
                        aria-label={`Eliminar ${skill.name}`}
                        className="rounded-full p-0.5 text-black/45 hover:bg-[#CC1016]/10 hover:text-[#CC1016]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {!previewMode && (
              <p className="mt-3 text-xs text-black/50">
                Podés arrastrar los chips o usar las flechas para cambiar el orden.
              </p>
            )}
          </>
        )}
      </Card>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Añadir aptitud"
        maxWidthClass="max-w-[520px]"
        footer={
          <div className="flex w-full justify-end gap-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="li-btn-outline-gray"
            >
              Cancelar
            </button>
            <button
              type="submit"
              form="skill-form"
              className="li-btn-primary gap-1"
            >
              <Plus className="h-4 w-4" />
              Guardar
            </button>
          </div>
        }
      >
        <form id="skill-form" onSubmit={handleSubmit} className="space-y-4">
          <FormField
            label="Aptitud"
            htmlFor="skill-input"
            required
            hint="Podés agregar varias a la vez separándolas por coma (ej: GraphQL, Docker, Figma)."
          >
            <input
              id="skill-input"
              type="text"
              required
              autoFocus
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              className="li-input"
              placeholder="Ej: TypeScript, Arquitectura Frontend"
            />
          </FormField>
        </form>
      </Modal>

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            onDelete(deleteTarget.id);
            onNotify("Aptitud eliminada.");
          }
        }}
        title="¿Eliminar aptitud?"
        description={`Se eliminará «${deleteTarget?.name ?? ""}» de tus aptitudes.`}
      />
    </>
  );
}
