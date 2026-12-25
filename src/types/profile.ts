export interface MonthYear {
  month: number; // 1 - 12
  year: number;
}

export type EmploymentType =
  | "Jornada completa"
  | "Media jornada"
  | "Autónomo"
  | "Profesional independiente"
  | "Contrato temporal"
  | "Prácticas"
  | "Formación"
  | "Contrato de temporada";

export const EMPLOYMENT_TYPES: EmploymentType[] = [
  "Jornada completa",
  "Media jornada",
  "Autónomo",
  "Profesional independiente",
  "Contrato temporal",
  "Prácticas",
  "Formación",
  "Contrato de temporada",
];

export type LanguageProficiency =
  | "Competencia básica"
  | "Competencia básica limitada"
  | "Competencia profesional"
  | "Competencia profesional completa"
  | "Competencia bilingüe o nativa";

export const LANGUAGE_PROFICIENCIES: LanguageProficiency[] = [
  "Competencia básica",
  "Competencia básica limitada",
  "Competencia profesional",
  "Competencia profesional completa",
  "Competencia bilingüe o nativa",
];

export interface OpenToWork {
  enabled: boolean;
  title: string;
  roles: string;
  visibilityNote: string;
}

export interface ProfileHeaderData {
  fullName: string;
  headline: string;
  location: string;
  websiteUrl: string;
  websiteLabel: string;
  contactEmail: string;
  publicSlug: string;
  connectionsLabel: string;
  avatarBase64: string | null;
  bannerBase64: string | null;
  openToWork: OpenToWork;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  employmentType: EmploymentType;
  location: string;
  startDate: MonthYear;
  endDate: MonthYear | null;
  current: boolean;
  description: string;
  skills: string[];
  logoBase64: string | null;
  groupWithSameCompany?: boolean;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: MonthYear;
  endDate: MonthYear | null;
  current: boolean;
  description: string;
  logoBase64: string | null;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  issueDate: MonthYear;
  expirationDate: MonthYear | null;
  noExpiration: boolean;
  credentialId: string;
  credentialUrl: string;
  logoBase64: string | null;
}

export interface ProjectItem {
  id: string;
  name: string;
  startDate: MonthYear;
  endDate: MonthYear | null;
  current: boolean;
  description: string;
  url: string;
}

export interface SkillItem {
  id: string;
  name: string;
}

export interface LanguageItem {
  id: string;
  language: string;
  proficiency: LanguageProficiency;
}

export interface ProfileData {
  version: number;
  header: ProfileHeaderData;
  about: string;
  experiences: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  projects: ProjectItem[];
  skills: SkillItem[];
  languages: LanguageItem[];
}

export type SectionKey =
  | "about"
  | "experiences"
  | "education"
  | "certifications"
  | "projects"
  | "skills"
  | "languages";
