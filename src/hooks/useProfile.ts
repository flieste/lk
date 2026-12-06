"use client";

import { useCallback, useEffect, useState } from "react";
import { SAMPLE_PROFILE } from "@/data/sampleProfile";
import {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  LanguageItem,
  ProfileData,
  ProfileHeaderData,
  ProjectItem,
  SkillItem,
} from "@/types/profile";

const STORAGE_KEY = "linkedin_profile_simulator_v1";

function createId(prefix: string): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function reorderArray<T>(list: T[], fromIndex: number, toIndex: number): T[] {
  if (
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= list.length ||
    toIndex >= list.length ||
    fromIndex === toIndex
  ) {
    return list;
  }
  const updated = [...list];
  const [moved] = updated.splice(fromIndex, 1);
  updated.splice(toIndex, 0, moved);
  return updated;
}

function isValidProfileShape(data: unknown): data is ProfileData {
  if (!data || typeof data !== "object") return false;
  const candidate = data as Record<string, unknown>;
  return (
    typeof candidate.header === "object" &&
    candidate.header !== null &&
    typeof candidate.about === "string" &&
    Array.isArray(candidate.experiences) &&
    Array.isArray(candidate.education) &&
    Array.isArray(candidate.certifications) &&
    Array.isArray(candidate.projects) &&
    Array.isArray(candidate.skills) &&
    Array.isArray(candidate.languages)
  );
}

export function useProfile() {
  // Inicializamos con SAMPLE_PROFILE para que SSR y primer render en cliente coincidan sin errores de hidratación
  const [profile, setProfile] = useState<ProfileData>(SAMPLE_PROFILE);
  const [isHydrated, setIsHydrated] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (isValidProfileShape(parsed)) {
          setProfile({
            ...SAMPLE_PROFILE,
            ...parsed,
            header: {
              ...SAMPLE_PROFILE.header,
              ...parsed.header,
              openToWork: {
                ...SAMPLE_PROFILE.header.openToWork,
                ...(parsed.header.openToWork ?? {}),
              },
            },
          });
        }
      }
    } catch {
      // Si el JSON guardado estuviera dañado, mantenemos SAMPLE_PROFILE
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
      setStorageError(null);
    } catch {
      setStorageError(
        "Se alcanzó el límite de almacenamiento local. Probá subir imágenes más livianas o exportar un respaldo JSON."
      );
    }
  }, [profile, isHydrated]);

  const updateHeader = useCallback(
    (patch: Partial<ProfileHeaderData>) => {
      setProfile((prev) => ({
        ...prev,
        header: {
          ...prev.header,
          ...patch,
        },
      }));
    },
    []
  );

  const updateAbout = useCallback((about: string) => {
    setProfile((prev) => ({ ...prev, about }));
  }, []);

  // Experiencia
  const saveExperience = useCallback(
    (item: Omit<ExperienceItem, "id"> & { id?: string }) => {
      setProfile((prev) => {
        if (item.id) {
          return {
            ...prev,
            experiences: prev.experiences.map((exp) =>
              exp.id === item.id ? { ...item, id: item.id } : exp
            ),
          };
        }
        return {
          ...prev,
          experiences: [{ ...item, id: createId("exp") }, ...prev.experiences],
        };
      });
    },
    []
  );

  const deleteExperience = useCallback((id: string) => {
    setProfile((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((exp) => exp.id !== id),
    }));
  }, []);

  const reorderExperiences = useCallback((from: number, to: number) => {
    setProfile((prev) => ({
      ...prev,
      experiences: reorderArray(prev.experiences, from, to),
    }));
  }, []);

  // Educación
  const saveEducation = useCallback(
    (item: Omit<EducationItem, "id"> & { id?: string }) => {
      setProfile((prev) => {
        if (item.id) {
          return {
            ...prev,
            education: prev.education.map((edu) =>
              edu.id === item.id ? { ...item, id: item.id } : edu
            ),
          };
        }
        return {
          ...prev,
          education: [{ ...item, id: createId("edu") }, ...prev.education],
        };
      });
    },
    []
  );

  const deleteEducation = useCallback((id: string) => {
    setProfile((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== id),
    }));
  }, []);

  const reorderEducation = useCallback((from: number, to: number) => {
    setProfile((prev) => ({
      ...prev,
      education: reorderArray(prev.education, from, to),
    }));
  }, []);

  // Licencias y certificaciones
  const saveCertification = useCallback(
    (item: Omit<CertificationItem, "id"> & { id?: string }) => {
      setProfile((prev) => {
        if (item.id) {
          return {
            ...prev,
            certifications: prev.certifications.map((cert) =>
              cert.id === item.id ? { ...item, id: item.id } : cert
            ),
          };
        }
        return {
          ...prev,
          certifications: [
            { ...item, id: createId("cert") },
            ...prev.certifications,
          ],
        };
      });
    },
    []
  );

  const deleteCertification = useCallback((id: string) => {
    setProfile((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((cert) => cert.id !== id),
    }));
  }, []);

  const reorderCertifications = useCallback((from: number, to: number) => {
    setProfile((prev) => ({
      ...prev,
      certifications: reorderArray(prev.certifications, from, to),
    }));
  }, []);

  // Proyectos
  const saveProject = useCallback(
    (item: Omit<ProjectItem, "id"> & { id?: string }) => {
      setProfile((prev) => {
        if (item.id) {
          return {
            ...prev,
            projects: prev.projects.map((proj) =>
              proj.id === item.id ? { ...item, id: item.id } : proj
            ),
          };
        }
        return {
          ...prev,
          projects: [{ ...item, id: createId("proj") }, ...prev.projects],
        };
      });
    },
    []
  );

  const deleteProject = useCallback((id: string) => {
    setProfile((prev) => ({
      ...prev,
      projects: prev.projects.filter((proj) => proj.id !== id),
    }));
  }, []);

  const reorderProjects = useCallback((from: number, to: number) => {
    setProfile((prev) => ({
      ...prev,
      projects: reorderArray(prev.projects, from, to),
    }));
  }, []);

  // Aptitudes
  const addSkill = useCallback((name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setProfile((prev) => {
      const exists = prev.skills.some(
        (s) => s.name.toLowerCase() === trimmed.toLowerCase()
      );
      if (exists) return prev;
      return {
        ...prev,
        skills: [...prev.skills, { id: createId("sk"), name: trimmed }],
      };
    });
  }, []);

  const updateSkill = useCallback((id: string, name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setProfile((prev) => ({
      ...prev,
      skills: prev.skills.map((s) =>
        s.id === id ? { ...s, name: trimmed } : s
      ),
    }));
  }, []);

  const deleteSkill = useCallback((id: string) => {
    setProfile((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.id !== id),
    }));
  }, []);

  const reorderSkills = useCallback((from: number, to: number) => {
    setProfile((prev) => ({
      ...prev,
      skills: reorderArray(prev.skills, from, to),
    }));
  }, []);

  // Idiomas
  const saveLanguage = useCallback(
    (item: Omit<LanguageItem, "id"> & { id?: string }) => {
      setProfile((prev) => {
        if (item.id) {
          return {
            ...prev,
            languages: prev.languages.map((lang) =>
              lang.id === item.id ? { ...item, id: item.id } : lang
            ),
          };
        }
        return {
          ...prev,
          languages: [...prev.languages, { ...item, id: createId("lang") }],
        };
      });
    },
    []
  );

  const deleteLanguage = useCallback((id: string) => {
    setProfile((prev) => ({
      ...prev,
      languages: prev.languages.filter((lang) => lang.id !== id),
    }));
  }, []);

  const reorderLanguages = useCallback((from: number, to: number) => {
    setProfile((prev) => ({
      ...prev,
      languages: reorderArray(prev.languages, from, to),
    }));
  }, []);

  // Exportar, Importar, Restablecer
  const exportProfileJson = useCallback(() => {
    const json = JSON.stringify(profile, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const slug = (profile.header.publicSlug || "mi-perfil-linkedin")
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, "-");
    const dateStamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `${slug}-${dateStamp}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [profile]);

  const importProfileJson = useCallback(async (file: File): Promise<boolean> => {
    try {
      const text = await file.text();
      const parsed: unknown = JSON.parse(text);
      if (!isValidProfileShape(parsed)) {
        return false;
      }
      setProfile({
        ...SAMPLE_PROFILE,
        ...parsed,
        header: {
          ...SAMPLE_PROFILE.header,
          ...parsed.header,
          openToWork: {
            ...SAMPLE_PROFILE.header.openToWork,
            ...(parsed.header.openToWork ?? {}),
          },
        },
      });
      return true;
    } catch {
      return false;
    }
  }, []);

  const resetProfile = useCallback(() => {
    setProfile(SAMPLE_PROFILE);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_PROFILE));
    } catch {
      // ignore
    }
  }, []);

  return {
    profile,
    isHydrated,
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
    updateSkill,
    deleteSkill,
    reorderSkills,
    saveLanguage,
    deleteLanguage,
    reorderLanguages,
    exportProfileJson,
    importProfileJson,
    resetProfile,
  };
}
