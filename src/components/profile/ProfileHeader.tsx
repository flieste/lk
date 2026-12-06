"use client";

import React, { useRef, useState } from "react";
import {
  Building2,
  Camera,
  ExternalLink,
  GraduationCap,
  Link2,
  Mail,
  Pencil,
  Trash2,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { FormField } from "@/components/ui/FormField";
import { Modal } from "@/components/ui/Modal";
import { compressImageToBase64, getInitials } from "@/lib/imageUtils";
import {
  EducationItem,
  ExperienceItem,
  ProfileHeaderData,
  SectionKey,
} from "@/types/profile";

interface ProfileHeaderProps {
  header: ProfileHeaderData;
  currentExperience?: ExperienceItem;
  latestEducation?: EducationItem;
  previewMode: boolean;
  onUpdateHeader: (patch: Partial<ProfileHeaderData>) => void;
  onJumpToSection: (section: SectionKey) => void;
  onExportJson: () => void;
  onNotify: (text: string, type?: "success" | "error") => void;
  externalEditTrigger?: number;
}

const SECTION_LINKS: { key: SectionKey; label: string; desc: string }[] = [
  { key: "about", label: "Acerca de", desc: "Resumen profesional y propuesta de valor" },
  { key: "experiences", label: "Experiencia", desc: "Puestos actuales y anteriores" },
  { key: "education", label: "Educación", desc: "Carreras, posgrados e instituciones" },
  { key: "certifications", label: "Licencias y certificaciones", desc: "Credenciales y cursos oficiales" },
  { key: "projects", label: "Proyectos", desc: "Iniciativas, repositorios o lanzamientos" },
  { key: "skills", label: "Aptitudes", desc: "Tecnologías y competencias clave" },
  { key: "languages", label: "Idiomas", desc: "Idiomas y nivel de dominio" },
];

export function ProfileHeader({
  header,
  currentExperience,
  latestEducation,
  previewMode,
  onUpdateHeader,
  onJumpToSection,
  onExportJson,
  onNotify,
  externalEditTrigger,
}: ProfileHeaderProps) {
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [openToWorkModalOpen, setOpenToWorkModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [addSectionModalOpen, setAddSectionModalOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);

  const [form, setForm] = useState<ProfileHeaderData>(header);
  const bannerInputRef = useRef<HTMLInputElement | null>(null);
  const avatarInputRef = useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    if (externalEditTrigger && externalEditTrigger > 0) {
      setForm(header);
      setEditModalOpen(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalEditTrigger]);

  const openEditModal = () => {
    setForm(header);
    setEditModalOpen(true);
  };

  const openOtwModal = () => {
    setForm(header);
    setOpenToWorkModalOpen(true);
  };

  const handleBannerUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageToBase64(file, {
        maxWidth: 1584,
        maxHeight: 500,
        quality: 0.82,
        mimeType: "image/jpeg",
      });
      onUpdateHeader({ bannerBase64: compressed });
      onNotify("Foto de portada actualizada.");
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : "No se pudo subir la portada.",
        "error"
      );
    } finally {
      if (bannerInputRef.current) bannerInputRef.current.value = "";
    }
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageToBase64(file, {
        maxWidth: 400,
        maxHeight: 400,
        quality: 0.85,
        mimeType: "image/jpeg",
      });
      onUpdateHeader({ avatarBase64: compressed });
      onNotify("Foto de perfil actualizada.");
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : "No se pudo subir la foto.",
        "error"
      );
    } finally {
      if (avatarInputRef.current) avatarInputRef.current.value = "";
    }
  };

  const handleSaveHeader = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim()) return;
    onUpdateHeader({
      ...form,
      fullName: form.fullName.trim(),
      headline: form.headline.trim(),
      location: form.location.trim(),
      websiteUrl: form.websiteUrl.trim(),
      websiteLabel: form.websiteLabel.trim(),
      contactEmail: form.contactEmail.trim(),
      publicSlug: form.publicSlug.trim(),
      connectionsLabel: form.connectionsLabel.trim() || "Más de 500 contactos",
    });
    setEditModalOpen(false);
    onNotify("Encabezado del perfil guardado.");
  };

  const handleSaveOpenToWork = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateHeader({
      openToWork: {
        ...form.openToWork,
        title: form.openToWork.title.trim() || "Disponible para trabajar",
        roles: form.openToWork.roles.trim(),
        visibilityNote:
          form.openToWork.visibilityNote.trim() ||
          "Solo los técnicos de selección",
      },
    });
    setOpenToWorkModalOpen(false);
    onNotify("Preferencias de disponibilidad guardadas.");
  };

  const normalizedWebsite =
    header.websiteUrl &&
    !/^https?:\/\//i.test(header.websiteUrl)
      ? `https://${header.websiteUrl}`
      : header.websiteUrl;

  return (
    <>
      <Card className="overflow-hidden">
        {/* Banner / Portada */}
        <div className="relative h-[140px] w-full bg-[#A0B4B7] sm:h-[201px]">
          {header.bannerBase64 ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={header.bannerBase64}
              alt="Foto de portada"
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              className="h-full w-full"
              style={{
                background:
                  "linear-gradient(125deg, #BFD3D6 0%, #D9E5E7 42%, #9DB3B8 100%)",
              }}
            >
              <svg
                viewBox="0 0 1584 396"
                preserveAspectRatio="none"
                className="h-full w-full opacity-55"
                aria-hidden="true"
              >
                <path
                  d="M0 280 C 320 190, 560 360, 920 240 C 1220 140, 1420 260, 1584 200 L 1584 396 L 0 396 Z"
                  fill="#788F95"
                />
                <circle cx="1320" cy="95" r="78" fill="#E8F0F2" opacity="0.7" />
              </svg>
            </div>
          )}

          {!previewMode && (
            <div className="absolute right-4 top-4 flex items-center gap-2">
              <input
                ref={bannerInputRef}
                type="file"
                accept="image/*"
                onChange={handleBannerUpload}
                className="hidden"
              />
              {header.bannerBase64 && (
                <button
                  type="button"
                  onClick={() => {
                    onUpdateHeader({ bannerBase64: null });
                    onNotify("Foto de portada eliminada.");
                  }}
                  title="Quitar foto de portada"
                  aria-label="Quitar foto de portada"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black/70 shadow-sm transition-colors hover:bg-[#F3F2EF] hover:text-[#CC1016]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => bannerInputRef.current?.click()}
                title="Cambiar foto de portada"
                aria-label="Cambiar foto de portada"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0A66C2] shadow-sm transition-colors hover:bg-[#EDF3F8]"
              >
                <Camera className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Cuerpo del encabezado */}
        <div className="px-4 pb-6 sm:px-6">
          {/* Fila de foto de perfil + lápiz de edición */}
          <div className="flex items-end justify-between">
            <div className="relative -mt-[64px] sm:-mt-[104px]">
              <div className="relative h-[116px] w-[116px] overflow-hidden rounded-full border-4 border-white bg-[#0A66C2] shadow-sm sm:h-[152px] sm:w-[152px]">
                {header.avatarBase64 ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={header.avatarBase64}
                    alt={header.fullName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-4xl font-semibold text-white sm:text-5xl">
                    {getInitials(header.fullName)}
                  </div>
                )}

                {!previewMode && (
                  <button
                    type="button"
                    onClick={() => avatarInputRef.current?.click()}
                    title="Cambiar foto de perfil"
                    aria-label="Cambiar foto de perfil"
                    className="absolute inset-0 flex items-center justify-center bg-black/0 text-white opacity-0 transition-all hover:bg-black/45 hover:opacity-100"
                  >
                    <Camera className="h-7 w-7" />
                  </button>
                )}
              </div>

              {!previewMode && (
                <>
                  <input
                    ref={avatarInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => avatarInputRef.current?.click()}
                    title="Subir foto de perfil"
                    aria-label="Subir foto de perfil"
                    className="absolute bottom-1 right-1 flex h-8 w-8 items-center justify-center rounded-full border border-black/15 bg-white text-[#0A66C2] shadow-sm transition-colors hover:bg-[#EDF3F8]"
                  >
                    <Camera className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>

            {!previewMode && (
              <div className="pt-3">
                <button
                  type="button"
                  onClick={openEditModal}
                  className="li-icon-btn"
                  title="Editar presentación"
                  aria-label="Editar presentación"
                >
                  <Pencil className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>

          {/* Info principal + columna derecha de empresa/educación actual */}
          <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1fr)_232px]">
            <div className="min-w-0">
              <h1 className="text-[24px] font-semibold leading-tight text-black/90">
                {header.fullName}
              </h1>

              {header.headline && (
                <p className="mt-1 text-[16px] leading-[1.35] text-black/90">
                  {header.headline}
                </p>
              )}

              <div className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[14px] text-black/60">
                {header.location && <span>{header.location}</span>}
                {header.location && <span aria-hidden="true">·</span>}
                <button
                  type="button"
                  onClick={() => setContactModalOpen(true)}
                  className="font-semibold text-[#0A66C2] hover:underline"
                >
                  Información de contacto
                </button>
              </div>

              {header.websiteUrl && (
                <div className="mt-1">
                  <a
                    href={normalizedWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#0A66C2] hover:underline"
                  >
                    {header.websiteLabel || header.websiteUrl}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}

              {header.connectionsLabel && (
                <p className="mt-2 text-[14px] font-semibold text-[#0A66C2]">
                  {header.connectionsLabel}
                </p>
              )}
            </div>

            {/* Empresa actual y último estudio (estilo LinkedIn desktop) */}
            {(currentExperience || latestEducation) && (
              <div className="hidden space-y-2.5 md:block">
                {currentExperience && (
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-[4px] border border-black/10 bg-[#EEF3F8]">
                      {currentExperience.logoBase64 ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={currentExperience.logoBase64}
                          alt={currentExperience.company}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <Building2 className="h-4 w-4 text-black/55" />
                      )}
                    </div>
                    <span className="line-clamp-2 text-[14px] font-semibold leading-snug text-black/90">
                      {currentExperience.company}
                    </span>
                  </div>
                )}

                {latestEducation && (
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-[4px] border border-black/10 bg-[#EEF3F8]">
                      {latestEducation.logoBase64 ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={latestEducation.logoBase64}
                          alt={latestEducation.institution}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <GraduationCap className="h-4 w-4 text-black/55" />
                      )}
                    </div>
                    <span className="line-clamp-2 text-[14px] font-semibold leading-snug text-black/90">
                      {latestEducation.institution}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Botones de acción estilo LinkedIn */}
          <div className="relative mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (!previewMode) openOtwModal();
              }}
              className="li-btn-primary"
            >
              Disponible para
            </button>

            <button
              type="button"
              onClick={() => {
                if (!previewMode) setAddSectionModalOpen(true);
              }}
              className="li-btn-outline-blue"
            >
              Añadir sección del perfil
            </button>

            <button
              type="button"
              onClick={() => {
                if (!previewMode) openEditModal();
              }}
              className="li-btn-outline-blue"
            >
              Mejorar perfil
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setMoreMenuOpen((prev) => !prev)}
                className="li-btn-outline-gray"
              >
                Más
              </button>

              {moreMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-20"
                    onClick={() => setMoreMenuOpen(false)}
                  />
                  <div className="absolute left-0 top-10 z-30 w-56 rounded-[8px] border border-black/15 bg-white py-1.5 shadow-lg">
                    <button
                      type="button"
                      onClick={() => {
                        setMoreMenuOpen(false);
                        setContactModalOpen(true);
                      }}
                      className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-black/80 hover:bg-black/[0.06]"
                    >
                      <Link2 className="h-4 w-4 text-black/60" />
                      Ver información de contacto
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMoreMenuOpen(false);
                        onExportJson();
                      }}
                      className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-black/80 hover:bg-black/[0.06]"
                    >
                      <ExternalLink className="h-4 w-4 text-black/60" />
                      Exportar perfil (JSON)
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Bloque "Disponible para trabajar" */}
          {header.openToWork.enabled && (
            <div className="mt-4 rounded-[8px] border border-[#0A66C2]/25 bg-[#DDE7F1]/55 px-4 py-3">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 text-[14px] leading-snug">
                  <p className="font-semibold text-black/90">
                    {header.openToWork.title || "Disponible para trabajar"}
                  </p>
                  {header.openToWork.roles && (
                    <p className="mt-0.5 text-black/85">
                      {header.openToWork.roles}
                    </p>
                  )}
                  <p className="mt-1 text-xs text-black/60">
                    {header.openToWork.visibilityNote ||
                      "Solo los técnicos de selección"}
                  </p>
                </div>

                {!previewMode && (
                  <button
                    type="button"
                    onClick={openOtwModal}
                    title="Editar bloque Disponible para trabajar"
                    aria-label="Editar bloque Disponible para trabajar"
                    className="li-icon-btn -mr-1.5 -mt-1 h-8 w-8 shrink-0"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Modal: Editar presentación */}
      <Modal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        title="Editar presentación"
        footer={
          <div className="flex w-full items-center justify-between">
            <span className="text-xs text-black/55">* Indica que es obligatorio</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setEditModalOpen(false)}
                className="li-btn-outline-gray"
              >
                Cancelar
              </button>
              <button
                type="submit"
                form="edit-header-form"
                className="li-btn-primary"
              >
                Guardar
              </button>
            </div>
          </div>
        }
      >
        <form
          id="edit-header-form"
          onSubmit={handleSaveHeader}
          className="space-y-4"
        >
          <FormField label="Nombre completo" htmlFor="hdr-name" required>
            <input
              id="hdr-name"
              type="text"
              required
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="li-input"
              placeholder="Ej: Martín Álvarez"
            />
          </FormField>

          <FormField
            label="Titular"
            htmlFor="hdr-headline"
            hint="Aparece debajo de tu nombre. Resumí tu rol y especialidad."
          >
            <textarea
              id="hdr-headline"
              rows={2}
              value={form.headline}
              onChange={(e) => setForm({ ...form, headline: e.target.value })}
              className="li-input"
              placeholder="Ej: Senior Frontend Engineer | React, Next.js & TypeScript"
            />
          </FormField>

          <FormField label="Ubicación" htmlFor="hdr-location">
            <input
              id="hdr-location"
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="li-input"
              placeholder="Ej: Buenos Aires, Provincia de Buenos Aires, Argentina"
            />
          </FormField>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="Sitio web o portfolio (URL)" htmlFor="hdr-web">
              <input
                id="hdr-web"
                type="text"
                value={form.websiteUrl}
                onChange={(e) =>
                  setForm({ ...form, websiteUrl: e.target.value })
                }
                className="li-input"
                placeholder="https://tusitio.dev"
              />
            </FormField>

            <FormField label="Texto del enlace" htmlFor="hdr-web-label">
              <input
                id="hdr-web-label"
                type="text"
                value={form.websiteLabel}
                onChange={(e) =>
                  setForm({ ...form, websiteLabel: e.target.value })
                }
                className="li-input"
                placeholder="Ej: Mi portfolio"
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="Email de contacto" htmlFor="hdr-email">
              <input
                id="hdr-email"
                type="email"
                value={form.contactEmail}
                onChange={(e) =>
                  setForm({ ...form, contactEmail: e.target.value })
                }
                className="li-input"
                placeholder="nombre@dominio.com"
              />
            </FormField>

            <FormField
              label="Slug de URL pública"
              htmlFor="hdr-slug"
              hint="Se muestra en la columna derecha"
            >
              <input
                id="hdr-slug"
                type="text"
                value={form.publicSlug}
                onChange={(e) =>
                  setForm({ ...form, publicSlug: e.target.value })
                }
                className="li-input"
                placeholder="tu-nombre-apellido"
              />
            </FormField>
          </div>

          <FormField label="Texto de contactos" htmlFor="hdr-connections">
            <input
              id="hdr-connections"
              type="text"
              value={form.connectionsLabel}
              onChange={(e) =>
                setForm({ ...form, connectionsLabel: e.target.value })
              }
              className="li-input"
              placeholder="Ej: Más de 500 contactos"
            />
          </FormField>

          {header.avatarBase64 && (
            <div className="flex items-center justify-between rounded-[6px] border border-black/10 bg-[#F4F2EE]/60 px-3 py-2">
              <span className="text-xs text-black/70">
                Foto de perfil cargada en localStorage
              </span>
              <button
                type="button"
                onClick={() => {
                  onUpdateHeader({ avatarBase64: null });
                  setForm((prev) => ({ ...prev, avatarBase64: null }));
                  onNotify("Foto de perfil eliminada.");
                }}
                className="text-xs font-semibold text-[#CC1016] hover:underline"
              >
                Quitar foto
              </button>
            </div>
          )}
        </form>
      </Modal>

      {/* Modal: Disponible para trabajar */}
      <Modal
        isOpen={openToWorkModalOpen}
        onClose={() => setOpenToWorkModalOpen(false)}
        title="Preferencias de empleo (Disponible para trabajar)"
        maxWidthClass="max-w-[560px]"
        footer={
          <div className="flex w-full justify-end gap-2">
            <button
              type="button"
              onClick={() => setOpenToWorkModalOpen(false)}
              className="li-btn-outline-gray"
            >
              Cancelar
            </button>
            <button
              type="submit"
              form="edit-otw-form"
              className="li-btn-primary"
            >
              Guardar
            </button>
          </div>
        }
      >
        <form
          id="edit-otw-form"
          onSubmit={handleSaveOpenToWork}
          className="space-y-4"
        >
          <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-black/90">
            <input
              type="checkbox"
              checked={form.openToWork.enabled}
              onChange={(e) =>
                setForm({
                  ...form,
                  openToWork: {
                    ...form.openToWork,
                    enabled: e.target.checked,
                  },
                })
              }
              className="h-4 w-4 rounded accent-[#0A66C2]"
            />
            Mostrar el bloque «Disponible para trabajar» en mi perfil
          </label>

          <FormField label="Título del bloque" htmlFor="otw-title">
            <input
              id="otw-title"
              type="text"
              value={form.openToWork.title}
              onChange={(e) =>
                setForm({
                  ...form,
                  openToWork: { ...form.openToWork, title: e.target.value },
                })
              }
              className="li-input"
              placeholder="Disponible para trabajar"
            />
          </FormField>

          <FormField label="Cargos de interés" htmlFor="otw-roles">
            <textarea
              id="otw-roles"
              rows={2}
              value={form.openToWork.roles}
              onChange={(e) =>
                setForm({
                  ...form,
                  openToWork: { ...form.openToWork, roles: e.target.value },
                })
              }
              className="li-input"
              placeholder="Ej: Senior Frontend Engineer, Tech Lead"
            />
          </FormField>

          <FormField label="Nota de visibilidad" htmlFor="otw-visibility">
            <select
              id="otw-visibility"
              value={form.openToWork.visibilityNote}
              onChange={(e) =>
                setForm({
                  ...form,
                  openToWork: {
                    ...form.openToWork,
                    visibilityNote: e.target.value,
                  },
                })
              }
              className="li-input"
            >
              <option value="Solo los técnicos de selección">
                Solo los técnicos de selección
              </option>
              <option value="Todos los miembros de LinkedIn">
                Todos los miembros de LinkedIn
              </option>
            </select>
          </FormField>
        </form>
      </Modal>

      {/* Modal: Información de contacto */}
      <Modal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        title={header.fullName}
        maxWidthClass="max-w-[520px]"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[18px] font-semibold text-black/90">
              Información de contacto
            </h3>
            {!previewMode && (
              <button
                type="button"
                onClick={() => {
                  setContactModalOpen(false);
                  openEditModal();
                }}
                className="li-icon-btn h-8 w-8"
                aria-label="Editar información de contacto"
              >
                <Pencil className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="space-y-3.5 text-sm">
            <div className="flex items-start gap-3">
              <Link2 className="mt-0.5 h-5 w-5 shrink-0 text-black/60" />
              <div>
                <p className="font-semibold text-black/90">Tu perfil</p>
                <p className="text-[#0A66C2]">
                  linkedin.com/in/{header.publicSlug || "tu-perfil"}
                </p>
              </div>
            </div>

            {header.websiteUrl && (
              <div className="flex items-start gap-3">
                <ExternalLink className="mt-0.5 h-5 w-5 shrink-0 text-black/60" />
                <div>
                  <p className="font-semibold text-black/90">Sitio web</p>
                  <a
                    href={normalizedWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0A66C2] hover:underline"
                  >
                    {header.websiteLabel || header.websiteUrl}
                  </a>
                </div>
              </div>
            )}

            {header.contactEmail && (
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-black/60" />
                <div>
                  <p className="font-semibold text-black/90">Email</p>
                  <a
                    href={`mailto:${header.contactEmail}`}
                    className="text-[#0A66C2] hover:underline"
                  >
                    {header.contactEmail}
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </Modal>

      {/* Modal: Añadir sección del perfil */}
      <Modal
        isOpen={addSectionModalOpen}
        onClose={() => setAddSectionModalOpen(false)}
        title="Añadir al perfil"
        maxWidthClass="max-w-[520px]"
      >
        <p className="mb-3 text-xs text-black/60">
          Elegí una sección para ir directamente y agregar o editar contenido.
        </p>
        <ul className="divide-y divide-black/[0.08]">
          {SECTION_LINKS.map((sec) => (
            <li key={sec.key}>
              <button
                type="button"
                onClick={() => {
                  setAddSectionModalOpen(false);
                  onJumpToSection(sec.key);
                }}
                className="flex w-full items-center justify-between py-3 text-left transition-colors hover:bg-[#F4F2EE]/60"
              >
                <div>
                  <p className="text-sm font-semibold text-black/90">
                    {sec.label}
                  </p>
                  <p className="text-xs text-black/60">{sec.desc}</p>
                </div>
                <span className="text-xs font-semibold text-[#0A66C2]">
                  Ir →
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Modal>
    </>
  );
}
