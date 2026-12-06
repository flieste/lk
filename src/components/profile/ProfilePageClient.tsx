"use client";

import React, { useCallback, useRef, useState } from "react";
import { EditorToolbar } from "@/components/layout/EditorToolbar";
import { RightSidebar } from "@/components/layout/RightSidebar";
import { TopNav } from "@/components/layout/TopNav";
import { AboutSection } from "@/components/profile/AboutSection";
import { CertificationsSection } from "@/components/profile/CertificationsSection";
import { EducationSection } from "@/components/profile/EducationSection";
import { ExperienceSection } from "@/components/profile/ExperienceSection";
import { LanguagesSection } from "@/components/profile/LanguagesSection";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { ProjectsSection } from "@/components/profile/ProjectsSection";
import { SkillsSection } from "@/components/profile/SkillsSection";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { Toast, ToastMessage } from "@/components/ui/Toast";
import { useProfile } from "@/hooks/useProfile";
import { SectionKey } from "@/types/profile";

export default function ProfilePageClient() {
  const {
    profile,
    storageError,
    updateHeader,
    updateAbout,
    saveExperience,
    deleteExperience,
    reorderExperiences,
    saveEducation,
    deleteEducation,
    reorderEducation,
    saveCertification,
    deleteCertification,
    reorderCertifications,
    saveProject,
    deleteProject,
    reorderProjects,
    addSkill,
    deleteSkill,
    reorderSkills,
    saveLanguage,
    deleteLanguage,
    reorderLanguages,
    exportProfileJson,
    importProfileJson,
    resetProfile,
  } = useProfile();

  const [previewMode, setPreviewMode] = useState(false);
  const [showEmptySections, setShowEmptySections] = useState(true);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [headerEditTrigger, setHeaderEditTrigger] = useState(0);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const notify = useCallback(
    (text: string, type: "success" | "error" = "success") => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({ id: Date.now(), text, type });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 3200);
    },
    []
  );

  const handleImportJson = async (file: File) => {
    const ok = await importProfileJson(file);
    if (ok) {
      notify("Perfil importado correctamente desde JSON.");
    } else {
      notify(
        "El archivo JSON no tiene un formato válido de perfil.",
        "error"
      );
    }
  };

  const handleExportJson = () => {
    exportProfileJson();
    notify("Respaldo JSON descargado.");
  };

  const handleJumpToSection = (section: SectionKey) => {
    setShowEmptySections(true);
    window.setTimeout(() => {
      const el = document.getElementById(`section-${section}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 60);
  };

  const currentExperience =
    profile.experiences.find((e) => e.current) ?? profile.experiences[0];
  const latestEducation = profile.education[0];

  return (
    <div className="min-h-screen bg-[#F4F2EE] pb-16">
      <TopNav
        avatarBase64={profile.header.avatarBase64}
        fullName={profile.header.fullName}
      />

      <EditorToolbar
        previewMode={previewMode}
        onTogglePreview={() => setPreviewMode((prev) => !prev)}
        showEmptySections={showEmptySections}
        onToggleEmptySections={() => setShowEmptySections((prev) => !prev)}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
        onRequestReset={() => setResetModalOpen(true)}
        storageError={storageError}
      />

      {/* Layout de dos columnas estilo LinkedIn (~2/3 principal + ~1/3 lateral) */}
      <main className="mx-auto mt-4 grid max-w-[1128px] grid-cols-1 gap-6 px-3 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-2">
          <ProfileHeader
            header={profile.header}
            currentExperience={currentExperience}
            latestEducation={latestEducation}
            previewMode={previewMode}
            onUpdateHeader={updateHeader}
            onJumpToSection={handleJumpToSection}
            onExportJson={handleExportJson}
            onNotify={notify}
            externalEditTrigger={headerEditTrigger}
          />

          <AboutSection
            about={profile.about}
            previewMode={previewMode}
            showEmptySections={showEmptySections}
            onSaveAbout={updateAbout}
            onNotify={notify}
          />

          <ExperienceSection
            items={profile.experiences}
            previewMode={previewMode}
            showEmptySections={showEmptySections}
            onSave={saveExperience}
            onDelete={deleteExperience}
            onReorder={reorderExperiences}
            onNotify={notify}
          />

          <EducationSection
            items={profile.education}
            previewMode={previewMode}
            showEmptySections={showEmptySections}
            onSave={saveEducation}
            onDelete={deleteEducation}
            onReorder={reorderEducation}
            onNotify={notify}
          />

          <CertificationsSection
            items={profile.certifications}
            previewMode={previewMode}
            showEmptySections={showEmptySections}
            onSave={saveCertification}
            onDelete={deleteCertification}
            onReorder={reorderCertifications}
            onNotify={notify}
          />

          <ProjectsSection
            items={profile.projects}
            previewMode={previewMode}
            showEmptySections={showEmptySections}
            onSave={saveProject}
            onDelete={deleteProject}
            onReorder={reorderProjects}
            onNotify={notify}
          />

          <SkillsSection
            items={profile.skills}
            previewMode={previewMode}
            showEmptySections={showEmptySections}
            onAdd={addSkill}
            onDelete={deleteSkill}
            onReorder={reorderSkills}
            onNotify={notify}
          />

          <LanguagesSection
            items={profile.languages}
            previewMode={previewMode}
            showEmptySections={showEmptySections}
            onSave={saveLanguage}
            onDelete={deleteLanguage}
            onReorder={reorderLanguages}
            onNotify={notify}
          />
        </div>

        <RightSidebar
          publicSlug={profile.header.publicSlug}
          previewMode={previewMode}
          onEditPublicUrl={() => setHeaderEditTrigger((n) => n + 1)}
        />
      </main>

      <ConfirmModal
        isOpen={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        onConfirm={() => {
          resetProfile();
          notify("Se restableció el perfil de ejemplo.");
        }}
        title="¿Restablecer el perfil de ejemplo?"
        description="Se reemplazarán todos los datos actuales guardados en este navegador por el perfil ficticio de ejemplo. Si querés conservar tu versión actual, exportá primero el JSON."
        confirmLabel="Sí, restablecer"
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
