"use client";

import React, { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  GripVertical,
  Pencil,
  Trash2,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { FormField } from "@/components/ui/FormField";
import { Modal } from "@/components/ui/Modal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  LANGUAGE_PROFICIENCIES,
  LanguageItem,
  LanguageProficiency,
} from "@/types/profile";

interface LanguagesSectionProps {
  items: LanguageItem[];
  previewMode: boolean;
  showEmptySections: boolean;
  onSave: (item: Omit<LanguageItem, "id"> & { id?: string }) => void;
  onDelete: (id: string) => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
  onNotify: (text: string, type?: "success" | "error") => void;
}

function createEmptyLanguage(): Omit<LanguageItem, "id"> {
  return {
    language: "",
    proficiency: "Competencia profesional",
  };
}

export function LanguagesSection({
  items,
  previewMode,
  showEmptySections,
  onSave,
  onDelete,
  onReorder,
  onNotify,
}: LanguagesSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [form, setForm] = useState<Omit<LanguageItem, "id">>(
    createEmptyLanguage()
  );
  const [deleteTarget, setDeleteTarget] = useState<LanguageItem | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  const isEmpty = items.length === 0;
  if (isEmpty && (previewMode || !showEmptySections)) {
    return null;
  }

  const openAddModal = () => {
    setEditingId(undefined);
    setForm(createEmptyLanguage());
    setModalOpen(true);
  };

  const openEditModal = (item: LanguageItem) => {
    setEditingId(item.id);
    setForm({
      language: item.language,
      proficiency: item.proficiency,
    });
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.language.trim()) return;

    onSave({
      id: editingId,
      language: form.language.trim(),
      proficiency: form.proficiency,
    });
    setModalOpen(false);
    onNotify(editingId ? "Idioma actualizado." : "Idioma añadido al perfil.");
  };

  return (
    <>
      <Card id="section-languages" className="p-6">
        <SectionHeader
          title="Idiomas"
          previewMode={previewMode}
          onAdd={openAddModal}
          addLabel="Añadir idioma"
        />

        {isEmpty ? (
          <div className="mt-3 rounded-[6px] border border-dashed border-black/15 bg-[#F4F2EE]/50 p-4 text-center">
            <p className="text-sm text-black/60">
              No hay idiomas cargados todavía.
            </p>
            <button
              type="button"
              onClick={openAddModal}
              className="li-btn-outline-blue mt-2.5 px-3.5 py-1 text-xs"
            >
              Añadir idioma
            </button>
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-black/[0.08]">
            {items.map((item, idx) => (
              <li
                key={item.id}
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
                className={`flex items-start justify-between gap-2 py-3 first:pt-0 last:pb-0 ${
                  dragIndex === idx ? "opacity-50" : ""
                }`}
              >
                <div className="min-w-0">
                  <h3 className="text-[16px] font-semibold leading-snug text-black/90">
                    {item.language}
                  </h3>
                  <p className="text-[14px] text-black/60">
                    {item.proficiency}
                  </p>
                </div>

                {!previewMode && (
                  <div className="flex shrink-0 items-center gap-0.5">
                    <span
                      title="Arrastrá para reordenar"
                      className="hidden cursor-grab items-center justify-center p-1.5 text-black/35 hover:text-black/70 sm:inline-flex"
                    >
                      <GripVertical className="h-4 w-4" />
                    </span>
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => onReorder(idx, idx - 1)}
                      title="Subir"
                      aria-label="Subir idioma"
                      className="li-icon-btn h-8 w-8 disabled:opacity-30"
                    >
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === items.length - 1}
                      onClick={() => onReorder(idx, idx + 1)}
                      title="Bajar"
                      aria-label="Bajar idioma"
                      className="li-icon-btn h-8 w-8 disabled:opacity-30"
                    >
                      <ArrowDown className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditModal(item)}
                      title="Editar idioma"
                      aria-label="Editar idioma"
                      className="li-icon-btn h-8 w-8"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(item)}
                      title="Eliminar idioma"
                      aria-label="Eliminar idioma"
                      className="li-icon-btn h-8 w-8 hover:text-[#CC1016]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Editar idioma" : "Añadir idioma"}
        maxWidthClass="max-w-[520px]"
        footer={
          <div className="flex w-full items-center justify-between">
            <span className="text-xs text-black/55">* Indica que es obligatorio</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="li-btn-outline-gray"
              >
                Cancelar
              </button>
              <button
                type="submit"
                form="lang-form"
                className="li-btn-primary"
              >
                Guardar
              </button>
            </div>
          </div>
        }
      >
        <form id="lang-form" onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Idioma" htmlFor="lang-name" required>
            <input
              id="lang-name"
              type="text"
              required
              value={form.language}
              onChange={(e) => setForm({ ...form, language: e.target.value })}
              className="li-input"
              placeholder="Ej: Inglés"
            />
          </FormField>

          <FormField label="Competencia" htmlFor="lang-proficiency">
            <select
              id="lang-proficiency"
              value={form.proficiency}
              onChange={(e) =>
                setForm({
                  ...form,
                  proficiency: e.target.value as LanguageProficiency,
                })
              }
              className="li-input"
            >
              {LANGUAGE_PROFICIENCIES.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </FormField>
        </form>
      </Modal>

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            onDelete(deleteTarget.id);
            onNotify("Idioma eliminado.");
          }
        }}
        title="¿Eliminar idioma?"
        description={`Se eliminará «${deleteTarget?.language ?? ""}» de tu perfil.`}
      />
    </>
  );
}
