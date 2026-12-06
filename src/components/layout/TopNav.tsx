"use client";

import React from "react";
import {
  Bell,
  Briefcase,
  ChevronDown,
  Home,
  MessageSquareMore,
  Search,
  Users,
} from "lucide-react";
import { getInitials } from "@/lib/imageUtils";

interface TopNavProps {
  avatarBase64: string | null;
  fullName: string;
}

const NAV_ITEMS = [
  { label: "Inicio", icon: Home },
  { label: "Mi red", icon: Users },
  { label: "Empleos", icon: Briefcase },
  { label: "Mensajes", icon: MessageSquareMore },
  { label: "Notificaciones", icon: Bell },
] as const;

export function TopNav({ avatarBase64, fullName }: TopNavProps) {
  return (
    <header className="sticky top-0 z-40 h-[52px] w-full border-b border-black/[0.08] bg-white">
      <div className="mx-auto flex h-full max-w-[1128px] items-center justify-between gap-2 px-3 sm:px-6">
        {/* Izquierda: Logo + Buscador */}
        <div className="flex items-center gap-2">
          <div
            className="flex h-[34px] w-[34px] shrink-0 items-center justify-center"
            title="LinkedIn (Simulador privado)"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/linkedin-logo.svg"
              alt="LinkedIn"
              className="h-[34px] w-[34px] rounded-[4px]"
            />
          </div>

          <div className="relative hidden sm:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-black/60" />
            <input
              type="text"
              readOnly
              tabIndex={-1}
              placeholder="Buscar"
              aria-label="Buscar (decorativo)"
              className="h-[34px] w-[220px] cursor-default rounded-[4px] bg-[#EDF3F8] pl-9 pr-3 text-sm text-black/80 placeholder:text-black/60 focus:outline-none md:w-[280px]"
            />
          </div>

          <button
            type="button"
            aria-label="Buscar (decorativo)"
            className="flex h-9 w-9 items-center justify-center rounded-full text-black/60 sm:hidden"
          >
            <Search className="h-5 w-5" />
          </button>
        </div>

        {/* Derecha: Íconos decorativos estilo LinkedIn */}
        <nav
          aria-label="Navegación principal decorativa"
          className="flex h-full items-center"
        >
          <ul className="flex h-full items-center gap-1 sm:gap-2 md:gap-4">
            {NAV_ITEMS.map(({ label, icon: Icon }) => (
              <li key={label} className="flex h-full items-center">
                <button
                  type="button"
                  title={`${label} (solo visual)`}
                  className="flex h-full min-w-[44px] cursor-default flex-col items-center justify-center px-1.5 text-black/60 transition-colors hover:text-black/90 sm:min-w-[68px]"
                >
                  <Icon className="h-[22px] w-[22px]" strokeWidth={1.85} />
                  <span className="mt-0.5 hidden text-[12px] leading-none md:block">
                    {label}
                  </span>
                </button>
              </li>
            ))}

            {/* Ítem "Yo" con foto miniatura */}
            <li className="flex h-full items-center border-b-2 border-black/90">
              <button
                type="button"
                title="Yo (tu perfil)"
                className="flex h-full min-w-[48px] cursor-default flex-col items-center justify-center px-1.5 text-black/90 sm:min-w-[64px]"
              >
                {avatarBase64 ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={avatarBase64}
                    alt={fullName}
                    className="h-6 w-6 rounded-full border border-black/10 object-cover"
                  />
                ) : (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0A66C2] text-[10px] font-semibold text-white">
                    {getInitials(fullName)}
                  </div>
                )}
                <span className="mt-0.5 hidden items-center text-[12px] leading-none md:inline-flex">
                  Yo
                  <ChevronDown className="ml-0.5 h-3 w-3" />
                </span>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
