"use client";

import React, { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Building2,
  Diamond,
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
import { formatDateRangeWithDuration } from "@/lib/dateUtils";
import {
  EMPLOYMENT_TYPES,
  EmploymentType,
  ExperienceItem,
} from "@/types/profile";

interface ExperienceSectionProps {
  items: ExperienceItem[];
  previewMode: boolean;
  showEmptySections: boolean;
  onSave: (item: Omit<ExperienceItem, "id"> & { id?: string }) => void;
  onDelete: (id: string) => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
  onNotify: (text: string, type?: "success" | "error") => void;
}

const currentYear = new Date().getFullYear();

function createEmptyExperience(): Omit<ExperienceItem, "id"> {
  return {
    role: "",
    company: "",
    employmentType: "Jornada completa",
    location: "",
    startDate: { month: 1, year: currentYear },
    endDate: { month: 12, year: currentYear },
    current: true,
    description: "",
    skills: [],
    logoBase64: null,
  };
}

export function ExperienceSection({
  items,
  previewMode,
  showEmptySections,
  onSave,
  onDelete,
  onReorder,
  onNotify,
}: ExperienceSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [form, setForm] = useState<Omit<ExperienceItem, "id">>(
    createEmptyExperience()
  );
  const [skillsInput, setSkillsInput] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<ExperienceItem | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  const isEmpty = items.length === 0;
  if (isEmpty && (previewMode || !showEmptySections)) {
    return null;
  }

  const openAddModal = () => {
    setEditingId(undefined);
    setForm(createEmptyExperience());
    setSkillsInput("");
    setModalOpen(true);
  };

  const openEditModal = (item: ExperienceItem) => {
    setEditingId(item.id);
    setForm({
      role: item.role,
      company: item.company,
      employmentType: item.employmentType,
      location: item.location,
      startDate: item.startDate,
      endDate: item.endDate ?? { month: 12, year: currentYear },
      current: item.current,
      description: item.description,
      skills: item.skills,
      logoBase64: item.logoBase64,
    });
    setSkillsInput(item.skills.join(", "));
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.role.trim() || !form.company.trim()) return;

    const parsedSkills = skillsInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    onSave({
      id: editingId,
      ...form,
      role: form.role.trim(),
      company: form.company.trim(),
      location: form.location.trim(),
      description: form.description.trim(),
      endDate: form.current ? null : form.endDate,
      skills: parsedSkills,
    });
    setModalOpen(false);
    onNotify(
      editingId ? "Experiencia actualizada." : "Experiencia añadida al perfil."
    );
  };

  return (
    <>
      <Card id="section-experiences" className="p-6">
        <SectionHeader
          title="Experiencia"
          previewMode={previewMode}
          onAdd={openAddModal}
          addLabel="Añadir experiencia"
        />

        {isEmpty ? (
          <div className="mt-3 rounded-[6px] border border-dashed border-black/15 bg-[#F4F2EE]/50 p-4 text-center">
            <p className="text-sm text-black/60">
              No hay experiencias laborales cargadas.
            </p>
            <button
              type="button"
              onClick={openAddModal}
              className="li-btn-outline-blue mt-2.5 px-3.5 py-1 text-xs"
            >
              Añadir puesto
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
                className={`group flex gap-3 py-4 first:pt-0 last:pb-0 ${
                  dragIndex === idx ? "opacity-50" : ""
                }`}
              >
                {/* Logo de la empresa */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[4px] border border-black/10 bg-[#EEF3F8]">
                  {item.logoBase64 ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.logoBase64}
                      alt={item.company}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Building2 className="h-6 w-6 text-black/50" />
                  )}
                </div>

                {/* Detalle del puesto */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-[16px] font-semibold leading-snug text-black/90">
                        {item.role}
                      </h3>
                      <p className="text-[14px] text-black/90">
                        {item.company}
                        {item.employmentType ? ` · ${item.employmentType}` : ""}
                      </p>
                      <p className="text-[14px] text-black/60">
                        {formatDateRangeWithDuration(
                          item.startDate,
                          item.endDate,
                          item.current
                        )}
                      </p>
                      {item.location && (
                        <p className="text-[14px] text-black/60">
                          {item.location}
                        </p>
                      )}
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
                          aria-label="Subir experiencia"
                          className="li-icon-btn h-8 w-8 disabled:opacity-30"
                        >
                          <ArrowUp className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === items.length - 1}
                          onClick={() => onReorder(idx, idx + 1)}
                          title="Bajar"
                          aria-label="Bajar experiencia"
                          className="li-icon-btn h-8 w-8 disabled:opacity-30"
                        >
                          <ArrowDown className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditModal(item)}
                          title="Editar experiencia"
                          aria-label="Editar experiencia"
                          className="li-icon-btn h-8 w-8"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          title="Eliminar experiencia"
                          aria-label="Eliminar experiencia"
                          className="li-icon-btn h-8 w-8 hover:text-[#CC1016]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>

                  {item.description && (
                    <ExpandableText text={item.description} className="mt-2.5" />
                  )}

                  {item.skills.length > 0 && (
                    <div className="mt-2.5 flex items-start gap-1.5 text-[14px] text-black/90">
                      <Diamond className="mt-1 h-3.5 w-3.5 shrink-0 text-black/70" />
                      <p className="leading-snug">
                        <span className="font-semibold">Aptitudes: </span>
                        {item.skills.join(" · ")}
                      </p>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>

      {/* Modal: Alta / Edición de experiencia */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Editar experiencia" : "Añadir experiencia"}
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
                form="experience-form"
                className="li-btn-primary"
              >
                Guardar
              </button>
            </div>
          </div>
        }
      >
        <form
          id="experience-form"
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <FormField label="Cargo" htmlFor="exp-role" required>
            <input
              id="exp-role"
              type="text"
              required
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="li-input"
              placeholder="Ej: Senior Frontend Engineer"
            />
          </FormField>

          <FormField label="Tipo de empleo" htmlFor="exp-type">
            <select
              id="exp-type"
              value={form.employmentType}
              onChange={(e) =>
                setForm({
                  ...form,
                  employmentType: e.target.value as EmploymentType,
                })
              }
              className="li-input"
            >
              {EMPLOYMENT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label="Empresa u organización" htmlFor="exp-company" required>
            <input
              id="exp-company"
              type="text"
              required
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              className="li-input"
              placeholder="Ej: Pampa Fintech"
            />
          </FormField>

          <FormField label="Ubicación" htmlFor="exp-location">
            <input
              id="exp-location"
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="li-input"
              placeholder="Ej: Buenos Aires, Argentina · Híbrido"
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
            Actualmente trabajo aquí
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
              futureOffset={0}
            />
          </div>

          <FormField label="Descripción" htmlFor="exp-desc">
            <textarea
              id="exp-desc"
              rows={5}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="li-input leading-relaxed"
              placeholder="Describí tus responsabilidades, impacto y logros..."
            />
          </FormField>

          <FormField
            label="Aptitudes relacionadas"
            htmlFor="exp-skills"
            hint="Separalas por coma (ej: React, Next.js, TypeScript)."
          >
            <input
              id="exp-skills"
              type="text"
              value={skillsInput}
              onChange={(e) => setSkillsInput(e.target.value)}
              className="li-input"
              placeholder="React, Next.js, TypeScript"
            />
          </FormField>

          <ImageUploadField
            label="Logo de la empresa (opcional)"
            value={form.logoBase64}
            onChange={(logoBase64) => setForm({ ...form, logoBase64 })}
            searchQuery={form.company}
            fallbackIcon={<Building2 className="h-6 w-6 text-black/50" />}
          />
        </form>
      </Modal>

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            onDelete(deleteTarget.id);
            onNotify("Experiencia eliminada.");
          }
        }}
        title="¿Eliminar experiencia?"
        description={`Se eliminará «${deleteTarget?.role ?? ""} en ${
          deleteTarget?.company ?? ""
        }» de tu perfil.`}
      />
    </>
  );
}
