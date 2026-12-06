"use client";

import React, { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  GripVertical,
  Pencil,
  Trash2,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { ExpandableText } from "@/components/ui/ExpandableText";
import { FormField } from "@/components/ui/FormField";
import { Modal } from "@/components/ui/Modal";
import { MonthYearSelect } from "@/components/ui/MonthYearSelect";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { formatSimpleDateRange } from "@/lib/dateUtils";
import { ProjectItem } from "@/types/profile";

interface ProjectsSectionProps {
  items: ProjectItem[];
  previewMode: boolean;
  showEmptySections: boolean;
  onSave: (item: Omit<ProjectItem, "id"> & { id?: string }) => void;
  onDelete: (id: string) => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
  onNotify: (text: string, type?: "success" | "error") => void;
}

const currentYear = new Date().getFullYear();

function createEmptyProject(): Omit<ProjectItem, "id"> {
  return {
    name: "",
    startDate: { month: 1, year: currentYear },
    endDate: { month: 12, year: currentYear },
    current: false,
    description: "",
    url: "",
  };
}

export function ProjectsSection({
  items,
  previewMode,
  showEmptySections,
  onSave,
  onDelete,
  onReorder,
  onNotify,
}: ProjectsSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [form, setForm] = useState<Omit<ProjectItem, "id">>(
    createEmptyProject()
  );
  const [deleteTarget, setDeleteTarget] = useState<ProjectItem | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  const isEmpty = items.length === 0;
  if (isEmpty && (previewMode || !showEmptySections)) {
    return null;
  }

  const openAddModal = () => {
    setEditingId(undefined);
    setForm(createEmptyProject());
    setModalOpen(true);
  };

  const openEditModal = (item: ProjectItem) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      startDate: item.startDate,
      endDate: item.endDate ?? { month: 12, year: currentYear },
      current: item.current,
      description: item.description,
      url: item.url,
    });
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    onSave({
      id: editingId,
      ...form,
      name: form.name.trim(),
      description: form.description.trim(),
      url: form.url.trim(),
      endDate: form.current ? null : form.endDate,
    });
    setModalOpen(false);
    onNotify(editingId ? "Proyecto actualizado." : "Proyecto añadido al perfil.");
  };

  return (
    <>
      <Card id="section-projects" className="p-6">
        <SectionHeader
          title="Proyectos"
          previewMode={previewMode}
          onAdd={openAddModal}
          addLabel="Añadir proyecto"
        />

        {isEmpty ? (
          <div className="mt-3 rounded-[6px] border border-dashed border-black/15 bg-[#F4F2EE]/50 p-4 text-center">
            <p className="text-sm text-black/60">
              No hay proyectos cargados todavía.
            </p>
            <button
              type="button"
              onClick={openAddModal}
              className="li-btn-outline-blue mt-2.5 px-3.5 py-1 text-xs"
            >
              Añadir proyecto
            </button>
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-black/[0.08]">
            {items.map((item, idx) => {
              const normalizedUrl =
                item.url && !/^https?:\/\//i.test(item.url)
                  ? `https://${item.url}`
                  : item.url;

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
                  className={`py-4 first:pt-0 last:pb-0 ${
                    dragIndex === idx ? "opacity-50" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-[16px] font-semibold leading-snug text-black/90">
                        {item.name}
                      </h3>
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
                          aria-label="Subir proyecto"
                          className="li-icon-btn h-8 w-8 disabled:opacity-30"
                        >
                          <ArrowUp className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === items.length - 1}
                          onClick={() => onReorder(idx, idx + 1)}
                          title="Bajar"
                          aria-label="Bajar proyecto"
                          className="li-icon-btn h-8 w-8 disabled:opacity-30"
                        >
                          <ArrowDown className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditModal(item)}
                          title="Editar proyecto"
                          aria-label="Editar proyecto"
                          className="li-icon-btn h-8 w-8"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          title="Eliminar proyecto"
                          aria-label="Eliminar proyecto"
                          className="li-icon-btn h-8 w-8 hover:text-[#CC1016]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>

                  {item.url && (
                    <div className="mt-2.5">
                      <a
                        href={normalizedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="li-btn-outline-gray gap-1.5 px-3.5 py-1 text-[13px]"
                      >
                        Mostrar proyecto
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}

                  {item.description && (
                    <ExpandableText text={item.description} className="mt-2.5" />
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </Card>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Editar proyecto" : "Añadir proyecto"}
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
                form="project-form"
                className="li-btn-primary"
              >
                Guardar
              </button>
            </div>
          </div>
        }
      >
        <form id="project-form" onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Nombre del proyecto" htmlFor="proj-name" required>
            <input
              id="proj-name"
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="li-input"
              placeholder="Ej: Kit de Componentes Accesibles"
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
            Actualmente estoy trabajando en este proyecto
          </label>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <MonthYearSelect
              label="Fecha de inicio"
              required
              value={form.startDate}
              onChange={(startDate) => setForm({ ...form, startDate })}
              futureOffset={0}
            />
            <MonthYearSelect
              label="Fecha de finalización"
              disabled={form.current}
              value={form.endDate ?? { month: 12, year: currentYear }}
              onChange={(endDate) => setForm({ ...form, endDate })}
              futureOffset={2}
            />
          </div>

          <FormField label="Descripción" htmlFor="proj-desc">
            <textarea
              id="proj-desc"
              rows={4}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="li-input leading-relaxed"
              placeholder="Explicá el objetivo, stack técnico y resultados..."
            />
          </FormField>

          <FormField label="URL del proyecto" htmlFor="proj-url">
            <input
              id="proj-url"
              type="text"
              value={form.url}
              onChange={(e) => setForm({ ...form, url: e.target.value })}
              className="li-input"
              placeholder="https://github.com/..."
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
            onNotify("Proyecto eliminado.");
          }
        }}
        title="¿Eliminar proyecto?"
        description={`Se eliminará «${deleteTarget?.name ?? ""}» de tu perfil.`}
      />
    </>
  );
}
