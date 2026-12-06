"use client";

import React from "react";
import { MONTHS_ES, getYearOptions } from "@/lib/dateUtils";
import { MonthYear } from "@/types/profile";

interface MonthYearSelectProps {
  label: string;
  value: MonthYear;
  onChange: (value: MonthYear) => void;
  disabled?: boolean;
  required?: boolean;
  futureOffset?: number;
}

export function MonthYearSelect({
  label,
  value,
  onChange,
  disabled = false,
  required = false,
  futureOffset = 10,
}: MonthYearSelectProps) {
  const years = getYearOptions(1970, futureOffset);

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

        <select
          value={value.year}
          disabled={disabled}
          onChange={(e) =>
            onChange({ ...value, year: Number(e.target.value) })
          }
          aria-label={`${label} - Año`}
          className="li-input disabled:cursor-not-allowed disabled:bg-black/[0.04] disabled:text-black/45"
        >
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
