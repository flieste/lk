"use client";

import React, { useEffect, useState } from "react";
import { MONTHS_ES } from "@/lib/dateUtils";
import { MonthYear } from "@/types/profile";

interface MonthYearSelectProps {
  label: string;
  value: MonthYear;
  onChange: (value: MonthYear) => void;
  disabled?: boolean;
  required?: boolean;
  /** Mantenido por compatibilidad; el año ahora se escribe manualmente sin límite. */
  futureOffset?: number;
}

export function MonthYearSelect({
  label,
  value,
  onChange,
  disabled = false,
  required = false,
}: MonthYearSelectProps) {
  const [yearText, setYearText] = useState<string>(
    value.year ? String(value.year) : ""
  );

  useEffect(() => {
    setYearText(value.year ? String(value.year) : "");
  }, [value.year]);

  const handleYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 4);
    setYearText(digitsOnly);

    if (digitsOnly.length === 4) {
      onChange({ ...value, year: Number(digitsOnly) });
    }
  };

  const handleYearBlur = () => {
    if (yearText.length === 4) {
      onChange({ ...value, year: Number(yearText) });
    } else if (yearText === "" && value.year) {
      // Si se dejó vacío al salir del campo, restauramos el último año válido
      setYearText(String(value.year));
    }
  };

  return (
    <div className="space-y-1">
      <span className="block text-[13px] font-medium text-black/75">
        {label}
        {required && <span className="ml-0.5 text-[#0A66C2]">*</span>}
      </span>
      <div className="grid grid-cols-2 gap-2.5">
        <select
          value={value.month}
          disabled={disabled}
          onChange={(e) =>
            onChange({ ...value, month: Number(e.target.value) })
          }
          aria-label={`${label} - Mes`}
          className="li-input disabled:cursor-not-allowed disabled:bg-black/[0.04] disabled:text-black/45"
        >
          {MONTHS_ES.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>

        <input
          type="text"
          inputMode="numeric"
          pattern="[0-9]{4}"
          maxLength={4}
          required={required && !disabled}
          disabled={disabled}
          value={yearText}
          onChange={handleYearChange}
          onBlur={handleYearBlur}
          placeholder="AAAA"
          title="Ingresá un año de 4 cifras (ej: 2029)"
          aria-label={`${label} - Año`}
          className="li-input disabled:cursor-not-allowed disabled:bg-black/[0.04] disabled:text-black/45"
        />
      </div>
    </div>
  );
}
