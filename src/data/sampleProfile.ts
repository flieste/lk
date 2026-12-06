import { ProfileData } from "@/types/profile";

export const SAMPLE_PROFILE: ProfileData = {
  version: 1,
  header: {
    fullName: "Martín Álvarez",
    headline:
      "Senior Frontend Engineer | React, Next.js & TypeScript | Diseño de sistemas y experiencia de usuario",
    location: "Buenos Aires, Provincia de Buenos Aires, Argentina",
    websiteUrl: "https://martinalvarez.dev",
    websiteLabel: "martinalvarez.dev",
    contactEmail: "hola@martinalvarez.dev",
    publicSlug: "martin-alvarez-dev",
    connectionsLabel: "Más de 500 contactos",
    avatarBase64: null,
    bannerBase64: null,
    openToWork: {
      enabled: true,
      title: "Disponible para trabajar",
      roles:
        "Staff Frontend Engineer, Senior Frontend Engineer y Tech Lead (Frontend)",
      visibilityNote: "Solo los técnicos de selección",
    },
  },
  about:
    "Soy ingeniero de software especializado en interfaces web de alto rendimiento, arquitectura frontend y sistemas de diseño. A lo largo de los últimos 8 años trabajé en equipos de producto de fintech y SaaS construyendo aplicaciones escalables con React, Next.js y TypeScript.\n\nMe enfoco en conectar la estrategia de producto con una ejecución técnica limpia: accesibilidad, velocidad de carga, métricas reales de uso y colaboración cercana con diseño y backend. Disfruto mentorizar perfiles semi-senior y documentar decisiones técnicas que ayuden a escalar el equipo sin fricción.",
  experiences: [
    {
      id: "exp-1",
      role: "Senior Frontend Engineer",
      company: "Pampa Fintech",
      employmentType: "Jornada completa",
      location: "Buenos Aires, Argentina · Híbrido",
      startDate: { month: 3, year: 2022 },
      endDate: null,
      current: true,
      description:
        "Lidero la arquitectura del portal web para comercios y el sistema de diseño interno utilizado por 6 squads de producto.\n• Reduje el tiempo de carga inicial (LCP) en un 42 % migrando módulos clave a Next.js App Router.\n• Implementé una librería de componentes accesibles con Tailwind CSS, Storybook y pruebas automatizadas.\n• Participo en entrevistas técnicas, revisiones de arquitectura y mentoría de desarrolladores.",
      skills: ["Next.js", "TypeScript", "React", "Sistemas de diseño", "Rendimiento web"],
      logoBase64: null,
    },
    {
      id: "exp-2",
      role: "Frontend Developer",
      company: "NubeSur Digital",
      employmentType: "Jornada completa",
      location: "Ciudad Autónoma de Buenos Aires, Argentina · Remoto",
      startDate: { month: 1, year: 2020 },
      endDate: { month: 2, year: 2022 },
      current: false,
      description:
        "Desarrollo de paneles analíticos en tiempo real y flujos de onboarding para clientes corporativos de Latinoamérica.\n• Migré una aplicación legacy de JavaScript a TypeScript estricto sin interrumpir lanzamientos.\n• Coordiné junto a UX la estandarización de formularios complejos y tablas con filtros avanzados.",
      skills: ["React", "TypeScript", "Tailwind CSS", "Testing"],
      logoBase64: null,
    },
    {
      id: "exp-3",
      role: "Desarrollador Web Full Stack",
      company: "Estudio Austral",
      employmentType: "Jornada completa",
      location: "La Plata, Buenos Aires, Argentina · Presencial",
      startDate: { month: 6, year: 2018 },
      endDate: { month: 12, year: 2019 },
      current: false,
      description:
        "Diseño e implementación de sitios corporativos, plataformas de e-commerce y paneles de autogestión a medida para pymes y startups locales.",
      skills: ["JavaScript", "Node.js", "CSS", "SQL"],
      logoBase64: null,
    },
  ],
  education: [
    {
      id: "edu-1",
      institution: "Universidad de Buenos Aires (UBA)",
      degree: "Licenciatura en Ciencias de la Computación",
      fieldOfStudy: "Ingeniería de Software y Sistemas",
      startDate: { month: 3, year: 2014 },
      endDate: { month: 12, year: 2019 },
      current: false,
      description:
        "Orientación en ingeniería de software, algoritmos, estructuras de datos e interacción persona-computadora. Ayudante de segunda ad honorem en Algoritmos y Estructuras de Datos II.",
      logoBase64: null,
    },
  ],
  certifications: [
    {
      id: "cert-1",
      name: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services (AWS)",
      issueDate: { month: 9, year: 2023 },
      expirationDate: { month: 9, year: 2026 },
      noExpiration: false,
      credentialId: "AWS-CP-984210",
      credentialUrl: "https://aws.amazon.com/certification/",
      logoBase64: null,
    },
    {
      id: "cert-2",
      name: "Web Accessibility Specialist (WAS) — Preparación y Fundamentos",
      issuer: "W3Cx / edX",
      issueDate: { month: 5, year: 2022 },
      expirationDate: null,
      noExpiration: true,
      credentialId: "W3C-A11Y-4421",
      credentialUrl: "https://www.edx.org/",
      logoBase64: null,
    },
  ],
  projects: [
    {
      id: "proj-1",
      name: "Kit de Componentes Accesibles (UI-AR)",
      startDate: { month: 8, year: 2023 },
      endDate: null,
      current: true,
      description:
        "Colección open-source de componentes React + Tailwind CSS enfocados en accesibilidad con teclado, soporte completo de ARIA y documentación en español. Incluye modales, comboboxes y tablas responsivas.",
      url: "https://github.com/ejemplo/ui-ar",
    },
    {
      id: "proj-2",
      name: "Calculadora de Rendimientos y Flujo de Caja",
      startDate: { month: 4, year: 2021 },
      endDate: { month: 11, year: 2021 },
      current: false,
      description:
        "Aplicación web progresiva orientada a profesionales independientes para proyectar ingresos, gastos y reservas con exportación en JSON y CSV.",
      url: "https://github.com/ejemplo/flujo-caja",
    },
  ],
  skills: [
    { id: "sk-1", name: "React" },
    { id: "sk-2", name: "Next.js" },
    { id: "sk-3", name: "TypeScript" },
    { id: "sk-4", name: "Tailwind CSS" },
    { id: "sk-5", name: "Arquitectura Frontend" },
    { id: "sk-6", name: "Sistemas de diseño" },
    { id: "sk-7", name: "Accesibilidad web (WCAG)" },
    { id: "sk-8", name: "Node.js" },
    { id: "sk-9", name: "Optimización de rendimiento" },
  ],
  languages: [
    {
      id: "lang-1",
      language: "Español",
      proficiency: "Competencia bilingüe o nativa",
    },
    {
      id: "lang-2",
      language: "Inglés",
      proficiency: "Competencia profesional completa",
    },
    {
      id: "lang-3",
      language: "Portugués",
      proficiency: "Competencia básica limitada",
    },
  ],
};

export interface SuggestedPerson {
  id: string;
  name: string;
  headline: string;
  initials: string;
  bgColor: string;
}

export const SUGGESTED_PEOPLE: SuggestedPerson[] = [
  {
    id: "sp-1",
    name: "Sofía Méndez",
    headline: "Product Designer Lead en Mercado Finanzas · Design Systems",
    initials: "SM",
    bgColor: "#38434F",
  },
  {
    id: "sp-2",
    name: "Lucas Pereyra",
    headline: "Engineering Manager | Cloud & Distributed Systems",
    initials: "LP",
    bgColor: "#0A66C2",
  },
  {
    id: "sp-3",
    name: "Valentina Gómez",
    headline: "Tech Recruiter Senior | Perfiles IT en LATAM y Europa",
    initials: "VG",
    bgColor: "#5E6B77",
  },
  {
    id: "sp-4",
    name: "Julián Benítez",
    headline: "Staff Backend Engineer · Go, TypeScript & Kubernetes",
    initials: "JB",
    bgColor: "#2F5D62",
  },
];
