"use client";

import React, { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  GraduationCap,
  GripVertical,
  Pencil,
  Trash2,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { ExpandableText } from "@/components/ui/ExpandableText";
import { FormField } from "@/components/ui/FormField";
import { ImageUploadField } from "@/components/ui/ImageUploadField";
import { Modal } from "@/components/ui/Modal";
import { MonthYearSelect } from "@/components/ui/MonthYearSelect";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { formatSimpleDateRange } from "@/lib/dateUtils";
import { EducationItem } from "@/types/profile";

interface EducationSectionProps {
  items: EducationItem[];
  previewMode: boolean;
  showEmptySections: boolean;
  onSave: (item: Omit<EducationItem, "id"> & { id?: string }) => void;
  onDelete: (id: string) => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
  onNotify: (text: string, type?: "success" | "error") => void;
}

const currentYear = new Date().getFullYear();

function createEmptyEducation(): Omit<EducationItem, "id"> {
  return {
    institution: "",
    degree: "",
    fieldOfStudy: "",
    startDate: { month: 3, year: currentYear - 4 },
    endDate: { month: 12, year: currentYear },
    current: false,
    description: "",
    logoBase64: null,
  };
}

export function EducationSection({
  items,
  previewMode,
  showEmptySections,
  onSave,
  onDelete,
  onReorder,
  onNotify,
}: EducationSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [form, setForm] = useState<Omit<EducationItem, "id">>(
    createEmptyEducation()
  );
  const [deleteTarget, setDeleteTarget] = useState<EducationItem | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  const isEmpty = items.length === 0;
  if (isEmpty && (previewMode || !showEmptySections)) {
    return null;
  }

  const openAddModal = () => {
    setEditingId(undefined);
    setForm(createEmptyEducation());
    setModalOpen(true);
  };

  const openEditModal = (item: EducationItem) => {
    setEditingId(item.id);
    setForm({
      institution: item.institution,
      degree: item.degree,
      fieldOfStudy: item.fieldOfStudy,
      startDate: item.startDate,
      endDate: item.endDate ?? { month: 12, year: currentYear },
      current: item.current,
      description: item.description,
      logoBase64: item.logoBase64,
    });
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.institution.trim()) return;

    onSave({
      id: editingId,
      ...form,
      institution: form.institution.trim(),
      degree: form.degree.trim(),
      fieldOfStudy: form.fieldOfStudy.trim(),
      description: form.description.trim(),
      endDate: form.current ? null : form.endDate,
    });
    setModalOpen(false);
    onNotify(
      editingId ? "Educación actualizada." : "Educación añadida al perfil."
    );
  };

  return (
    <>
      <Card id="section-education" className="p-6">
        <SectionHeader
          title="Educación"
          previewMode={previewMode}
          onAdd={openAddModal}
          addLabel="Añadir educación"
        />

        {isEmpty ? (
          <div className="mt-3 rounded-[6px] border border-dashed border-black/15 bg-[#F4F2EE]/50 p-4 text-center">
            <p className="text-sm text-black/60">
              No hay estudios cargados todavía.
            </p>
            <button
              type="button"
              onClick={openAddModal}
              className="li-btn-outline-blue mt-2.5 px-3.5 py-1 text-xs"
            >
              Añadir educación
            </button>
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-black/[0.08]">
            {items.map((item, idx) => {
              const subtitle = [item.degree, item.fieldOfStudy]
                .filter(Boolean)
                .join(", ");

              return (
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
                  className={`flex gap-3 py-4 first:pt-0 last:pb-0 ${
                    dragIndex === idx ? "opacity-50" : ""
                  }`}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[4px] border border-black/10 bg-[#EEF3F8]">
                    {item.logoBase64 ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.logoBase64}
                        alt={item.institution}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <GraduationCap className="h-6 w-6 text-black/50" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="text-[16px] font-semibold leading-snug text-black/90">
                          {item.institution}
                        </h3>
                        {subtitle && (
                          <p className="text-[14px] text-black/90">
                            {subtitle}
                          </p>
                        )}
                        <p className="text-[14px] text-black/60">
                          {formatSimpleDateRange(
                            item.startDate,
                            item.endDate,
                            item.current
                          )}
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
                            aria-label="Subir estudio"
                            className="li-icon-btn h-8 w-8 disabled:opacity-30"
                          >
                            <ArrowUp className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === items.length - 1}
                            onClick={() => onReorder(idx, idx + 1)}
                            title="Bajar"
                            aria-label="Bajar estudio"
                            className="li-icon-btn h-8 w-8 disabled:opacity-30"
                          >
                            <ArrowDown className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditModal(item)}
                            title="Editar educación"
                            aria-label="Editar educación"
                            className="li-icon-btn h-8 w-8"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(item)}
                            title="Eliminar educación"
                            aria-label="Eliminar educación"
                            className="li-icon-btn h-8 w-8 hover:text-[#CC1016]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      )}
                    </div>

                    {item.description && (
                      <ExpandableText
                        text={item.description}
                        className="mt-2.5"
                      />
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Card>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Editar educación" : "Añadir educación"}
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
                form="education-form"
                className="li-btn-primary"
              >
                Guardar
              </button>
            </div>
          </div>
        }
      >
        <form
          id="education-form"
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <FormField label="Institución educativa" htmlFor="edu-inst" required>
            <input
              id="edu-inst"
              type="text"
              required
              value={form.institution}
              onChange={(e) =>
                setForm({ ...form, institution: e.target.value })
              }
              className="li-input"
              placeholder="Ej: Universidad de Buenos Aires (UBA)"
            />
          </FormField>

          <FormField label="Título" htmlFor="edu-degree">
            <input
              id="edu-degree"
              type="text"
              value={form.degree}
              onChange={(e) => setForm({ ...form, degree: e.target.value })}
              className="li-input"
              placeholder="Ej: Licenciatura en Ciencias de la Computación"
            />
          </FormField>

          <FormField label="Disciplina académica" htmlFor="edu-field">
            <input
              id="edu-field"
              type="text"
              value={form.fieldOfStudy}
              onChange={(e) =>
                setForm({ ...form, fieldOfStudy: e.target.value })
              }
              className="li-input"
              placeholder="Ej: Ingeniería de Software"
            />
          </FormField>

          <label className="flex cursor-pointer items-center gap-2.5 text-sm text-black/90">
            <input
              type="checkbox"
              checked={form.current}
              onChange={(e) =>
                setForm({ ...form, current: e.target.checked })
              }
              className="h-4 w-4 rounded accent-[#0A66C2]"
            />
            Actualmente cursando
          </label>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <MonthYearSelect
              label="Fecha de inicio"
              required
              value={form.startDate}
              onChange={(startDate) => setForm({ ...form, startDate })}
              futureOffset={2}
            />
            <MonthYearSelect
              label="Fecha de finalización (o prevista)"
              disabled={form.current}
              value={form.endDate ?? { month: 12, year: currentYear }}
              onChange={(endDate) => setForm({ ...form, endDate })}
              futureOffset={10}
            />
          </div>

          <FormField label="Descripción" htmlFor="edu-desc">
            <textarea
              id="edu-desc"
              rows={4}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="li-input leading-relaxed"
              placeholder="Actividades, menciones, tesis o ayudantías..."
            />
          </FormField>

          <ImageUploadField
            label="Logo de la institución (opcional)"
            value={form.logoBase64}
            onChange={(logoBase64) => setForm({ ...form, logoBase64 })}
            searchQuery={form.institution}
            fallbackIcon={<GraduationCap className="h-6 w-6 text-black/50" />}
          />
        </form>
      </Modal>

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            onDelete(deleteTarget.id);
            onNotify("Educación eliminada.");
          }
        }}
        title="¿Eliminar estudio?"
        description={`Se eliminará «${deleteTarget?.institution ?? ""}» de tu perfil.`}
      />
    </>
  );
}
