"use client";

import React, { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Award,
  ExternalLink,
  GripVertical,
  Pencil,
  Trash2,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { FormField } from "@/components/ui/FormField";
import { ImageUploadField } from "@/components/ui/ImageUploadField";
import { Modal } from "@/components/ui/Modal";
import { MonthYearSelect } from "@/components/ui/MonthYearSelect";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { formatMonthYear } from "@/lib/dateUtils";
import { CertificationItem } from "@/types/profile";

interface CertificationsSectionProps {
  items: CertificationItem[];
  previewMode: boolean;
  showEmptySections: boolean;
  onSave: (item: Omit<CertificationItem, "id"> & { id?: string }) => void;
  onDelete: (id: string) => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
  onNotify: (text: string, type?: "success" | "error") => void;
}

const currentYear = new Date().getFullYear();

function createEmptyCertification(): Omit<CertificationItem, "id"> {
  return {
    name: "",
    issuer: "",
    issueDate: { month: 1, year: currentYear },
    expirationDate: { month: 1, year: currentYear + 3 },
    noExpiration: true,
    credentialId: "",
    credentialUrl: "",
    logoBase64: null,
  };
}

export function CertificationsSection({
  items,
  previewMode,
  showEmptySections,
  onSave,
  onDelete,
  onReorder,
  onNotify,
}: CertificationsSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [form, setForm] = useState<Omit<CertificationItem, "id">>(
    createEmptyCertification()
  );
  const [deleteTarget, setDeleteTarget] = useState<CertificationItem | null>(
    null
  );
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  const isEmpty = items.length === 0;
  if (isEmpty && (previewMode || !showEmptySections)) {
    return null;
  }

  const openAddModal = () => {
    setEditingId(undefined);
    setForm(createEmptyCertification());
    setModalOpen(true);
  };

  const openEditModal = (item: CertificationItem) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      issuer: item.issuer,
      issueDate: item.issueDate,
      expirationDate: item.expirationDate ?? {
        month: 1,
        year: currentYear + 3,
      },
      noExpiration: item.noExpiration,
      credentialId: item.credentialId,
      credentialUrl: item.credentialUrl,
      logoBase64: item.logoBase64,
    });
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.issuer.trim()) return;

    onSave({
      id: editingId,
      ...form,
      name: form.name.trim(),
      issuer: form.issuer.trim(),
      credentialId: form.credentialId.trim(),
      credentialUrl: form.credentialUrl.trim(),
      expirationDate: form.noExpiration ? null : form.expirationDate,
    });
    setModalOpen(false);
    onNotify(
      editingId
        ? "Certificación actualizada."
        : "Certificación añadida al perfil."
    );
  };

  return (
    <>
      <Card id="section-certifications" className="p-6">
        <SectionHeader
          title="Licencias y certificaciones"
          previewMode={previewMode}
          onAdd={openAddModal}
          addLabel="Añadir licencia o certificación"
        />

        {isEmpty ? (
          <div className="mt-3 rounded-[6px] border border-dashed border-black/15 bg-[#F4F2EE]/50 p-4 text-center">
            <p className="text-sm text-black/60">
              No hay licencias ni certificaciones cargadas.
            </p>
            <button
              type="button"
              onClick={openAddModal}
              className="li-btn-outline-blue mt-2.5 px-3.5 py-1 text-xs"
            >
              Añadir certificación
            </button>
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-black/[0.08]">
            {items.map((item, idx) => {
              const normalizedUrl =
                item.credentialUrl && !/^https?:\/\//i.test(item.credentialUrl)
                  ? `https://${item.credentialUrl}`
                  : item.credentialUrl;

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
                        alt={item.issuer}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <Award className="h-6 w-6 text-black/50" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="text-[16px] font-semibold leading-snug text-black/90">
                          {item.name}
                        </h3>
                        <p className="text-[14px] text-black/90">
                          {item.issuer}
                        </p>
                        <p className="text-[14px] text-black/60">
                          Expedición: {formatMonthYear(item.issueDate)}
                          {!item.noExpiration && item.expirationDate
                            ? ` · Vencimiento: ${formatMonthYear(
                                item.expirationDate
                              )}`
                            : ""}
                        </p>
                        {item.credentialId && (
                          <p className="text-[14px] text-black/60">
                            ID de la credencial {item.credentialId}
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
                            aria-label="Subir certificación"
                            className="li-icon-btn h-8 w-8 disabled:opacity-30"
                          >
                            <ArrowUp className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === items.length - 1}
                            onClick={() => onReorder(idx, idx + 1)}
                            title="Bajar"
                            aria-label="Bajar certificación"
                            className="li-icon-btn h-8 w-8 disabled:opacity-30"
                          >
                            <ArrowDown className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditModal(item)}
                            title="Editar certificación"
                            aria-label="Editar certificación"
                            className="li-icon-btn h-8 w-8"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(item)}
                            title="Eliminar certificación"
                            aria-label="Eliminar certificación"
                            className="li-icon-btn h-8 w-8 hover:text-[#CC1016]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      )}
                    </div>

                    {item.credentialUrl && (
                      <div className="mt-2.5">
                        <a
                          href={normalizedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="li-btn-outline-gray gap-1.5 px-3.5 py-1 text-[13px]"
                        >
                          Mostrar credencial
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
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
        title={
          editingId
            ? "Editar licencia o certificación"
            : "Añadir licencia o certificación"
        }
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
                form="cert-form"
                className="li-btn-primary"
              >
                Guardar
              </button>
            </div>
          </div>
        }
      >
        <form id="cert-form" onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Nombre" htmlFor="cert-name" required>
            <input
              id="cert-name"
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="li-input"
              placeholder="Ej: AWS Certified Cloud Practitioner"
            />
          </FormField>

          <FormField label="Empresa emisora" htmlFor="cert-issuer" required>
            <input
              id="cert-issuer"
              type="text"
              required
              value={form.issuer}
              onChange={(e) => setForm({ ...form, issuer: e.target.value })}
              className="li-input"
              placeholder="Ej: Amazon Web Services (AWS)"
            />
          </FormField>

          <label className="flex cursor-pointer items-center gap-2.5 text-sm text-black/90">
            <input
              type="checkbox"
              checked={form.noExpiration}
              onChange={(e) =>
                setForm({ ...form, noExpiration: e.target.checked })
              }
              className="h-4 w-4 rounded accent-[#0A66C2]"
            />
            Esta credencial no tiene fecha de vencimiento
          </label>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <MonthYearSelect
              label="Fecha de expedición"
              required
              value={form.issueDate}
              onChange={(issueDate) => setForm({ ...form, issueDate })}
              futureOffset={0}
            />
            <MonthYearSelect
              label="Fecha de vencimiento"
              disabled={form.noExpiration}
              value={
                form.expirationDate ?? { month: 1, year: currentYear + 3 }
              }
              onChange={(expirationDate) =>
                setForm({ ...form, expirationDate })
              }
              futureOffset={15}
            />
          </div>

          <FormField label="ID de la credencial" htmlFor="cert-id">
            <input
              id="cert-id"
              type="text"
              value={form.credentialId}
              onChange={(e) =>
                setForm({ ...form, credentialId: e.target.value })
              }
              className="li-input"
              placeholder="Ej: AWS-CP-984210"
            />
          </FormField>

          <FormField label="URL de la credencial" htmlFor="cert-url">
            <input
              id="cert-url"
              type="text"
              value={form.credentialUrl}
              onChange={(e) =>
                setForm({ ...form, credentialUrl: e.target.value })
              }
              className="li-input"
              placeholder="https://..."
            />
          </FormField>

          <ImageUploadField
            label="Logo del emisor (opcional)"
            value={form.logoBase64}
            onChange={(logoBase64) => setForm({ ...form, logoBase64 })}
            searchQuery={form.issuer}
            fallbackIcon={<Award className="h-6 w-6 text-black/50" />}
          />
        </form>
      </Modal>

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            onDelete(deleteTarget.id);
            onNotify("Certificación eliminada.");
          }
        }}
        title="¿Eliminar certificación?"
        description={`Se eliminará «${deleteTarget?.name ?? ""}» de tu perfil.`}
      />
    </>
  );
}
