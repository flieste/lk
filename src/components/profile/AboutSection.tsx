"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { ExpandableText } from "@/components/ui/ExpandableText";
import { FormField } from "@/components/ui/FormField";
import { Modal } from "@/components/ui/Modal";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface AboutSectionProps {
  about: string;
  previewMode: boolean;
  showEmptySections: boolean;
  onSaveAbout: (text: string) => void;
  onNotify: (text: string, type?: "success" | "error") => void;
}

export function AboutSection({
  about,
  previewMode,
  showEmptySections,
  onSaveAbout,
  onNotify,
}: AboutSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [draft, setDraft] = useState(about);

  const isEmpty = !about.trim();
  if (isEmpty && (previewMode || !showEmptySections)) {
    return null;
  }

  const openModal = () => {
    setDraft(about);
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveAbout(draft.trim());
    setModalOpen(false);
    onNotify("Sección «Acerca de» actualizada.");
  };

  return (
    <>
      <Card id="section-about" className="p-6">
        <SectionHeader
          title="Acerca de"
          previewMode={previewMode}
          onEdit={openModal}
          editLabel="Editar Acerca de"
        />

        {isEmpty ? (
          <div className="mt-3 rounded-[6px] border border-dashed border-black/15 bg-[#F4F2EE]/50 p-4 text-center">
            <p className="text-sm text-black/60">
              Todavía no agregaste una descripción en Acerca de.
            </p>
            <button
              type="button"
              onClick={openModal}
              className="li-btn-outline-blue mt-2.5 px-3.5 py-1 text-xs"
            >
              Escribir resumen
            </button>
          </div>
        ) : (
          <div className="mt-3">
            <ExpandableText text={about} />
          </div>
        )}
      </Card>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Editar acerca de"
        footer={
          <div className="flex w-full items-center justify-between">
            <span className="text-xs text-black/55">
              {draft.length} / 2.600 caracteres
            </span>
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
                form="about-form"
                className="li-btn-primary"
              >
                Guardar
              </button>
            </div>
          </div>
        }
      >
        <form id="about-form" onSubmit={handleSubmit} className="space-y-3">
          <FormField
            label="Contá tu trayectoria, especialidad y logros principales"
            htmlFor="about-textarea"
            hint="En LinkedIn se muestran las primeras 3 líneas con el botón «...ver más»."
          >
            <textarea
              id="about-textarea"
              rows={8}
              maxLength={2600}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              className="li-input leading-relaxed"
              placeholder="Escribí tu resumen profesional..."
            />
          </FormField>
        </form>
      </Modal>
    </>
  );
}
