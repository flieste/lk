"use client";

import React from "react";
import { Pencil, UserPlus } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SUGGESTED_PEOPLE } from "@/data/sampleProfile";

interface RightSidebarProps {
  publicSlug: string;
  previewMode: boolean;
  onEditPublicUrl?: () => void;
}

export function RightSidebar({
  publicSlug,
  previewMode,
  onEditPublicUrl,
}: RightSidebarProps) {
  const cleanSlug = publicSlug.trim() || "tu-perfil";

  return (
    <aside className="space-y-2">
      {/* Tarjeta: Idioma del perfil + Perfil público y URL */}
      <Card className="p-4">
        <div className="flex items-start justify-between gap-2 pb-4">
          <div>
            <h3 className="text-[16px] font-semibold leading-5 text-black/90">
              Idioma del perfil
            </h3>
            <p className="mt-1 text-[14px] text-black/60">Español</p>
          </div>
          {!previewMode && (
            <button
              type="button"
              title="Idioma del perfil (decorativo)"
              aria-label="Idioma del perfil"
              className="li-icon-btn -mr-1.5 -mt-1.5 h-8 w-8 cursor-default"
            >
              <Pencil className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="border-t border-black/[0.08] pt-4">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="text-[16px] font-semibold leading-5 text-black/90">
                Perfil público y URL
              </h3>
              <p className="mt-1 break-all text-[13px] text-black/60">
                www.linkedin.com/in/{cleanSlug}
              </p>
            </div>
            {!previewMode && onEditPublicUrl && (
              <button
                type="button"
                onClick={onEditPublicUrl}
                title="Editar URL pública"
                aria-label="Editar URL pública"
                className="li-icon-btn -mr-1.5 -mt-1.5 h-8 w-8 shrink-0"
              >
                <Pencil className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </Card>

      {/* Tarjeta: Personas que quizás conozcas */}
      <Card className="p-4">
        <h3 className="text-[16px] font-semibold leading-5 text-black/90">
          Personas que quizás conozcas
        </h3>
        <p className="mt-0.5 text-xs text-black/60">De tu sector</p>

        <ul className="mt-4 divide-y divide-black/[0.08]">
          {SUGGESTED_PEOPLE.map((person) => (
            <li
              key={person.id}
              className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
            >
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white"
                style={{ backgroundColor: person.bgColor }}
                aria-hidden="true"
              >
                {person.initials}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-semibold text-black/90">
                  {person.name}
                </p>
                <p className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-black/60">
                  {person.headline}
                </p>
                <button
                  type="button"
                  title="Botón decorativo"
                  className="li-btn-outline-gray mt-2.5 gap-1.5 px-3.5 py-1 text-[13px] cursor-default"
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  Conectar
                </button>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </aside>
  );
}
