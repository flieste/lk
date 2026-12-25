import { MonthYear } from "@/types/profile";

export const MONTHS_ES = [
  { value: 1, short: "ene", label: "Enero" },
  { value: 2, short: "feb", label: "Febrero" },
  { value: 3, short: "mar", label: "Marzo" },
  { value: 4, short: "abr", label: "Abril" },
  { value: 5, short: "may", label: "Mayo" },
  { value: 6, short: "jun", label: "Junio" },
  { value: 7, short: "jul", label: "Julio" },
  { value: 8, short: "ago", label: "Agosto" },
  { value: 9, short: "sep", label: "Septiembre" },
  { value: 10, short: "oct", label: "Octubre" },
  { value: 11, short: "nov", label: "Noviembre" },
  { value: 12, short: "dic", label: "Diciembre" },
] as const;

export function getYearOptions(minYear = 1970, futureOffset = 10): number[] {
  const currentYear = new Date().getFullYear();
  const maxYear = currentYear + futureOffset;
  const years: number[] = [];
  for (let y = maxYear; y >= minYear; y--) {
    years.push(y);
  }
  return years;
}

export function formatMonthYear(date: MonthYear | null | undefined): string {
  if (!date || !date.year) return "";
  const monthObj = MONTHS_ES.find((m) => m.value === date.month);
  if (!monthObj) return String(date.year);
  return `${monthObj.short} ${date.year}`;
}

export function formatTotalMonthsLabel(totalMonths: number): string {
  if (totalMonths <= 0) {
    return "menos de 1 mes";
  }

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const parts: string[] = [];
  if (years > 0) {
    parts.push(`${years} ${years === 1 ? "año" : "años"}`);
  }
  if (months > 0) {
    parts.push(`${months} ${months === 1 ? "mes" : "meses"}`);
  }

  return parts.join(" ");
}

export function calculateDurationLabel(
  start: MonthYear,
  end: MonthYear | null,
  current: boolean
): string {
  const now = new Date();
  const endMonth = current || !end ? now.getMonth() + 1 : end.month;
  const endYear = current || !end ? now.getFullYear() : end.year;

  // LinkedIn incluye el mes de inicio y fin (+1)
  const totalMonths =
    (endYear - start.year) * 12 + (endMonth - start.month) + 1;

  return formatTotalMonthsLabel(totalMonths);
}

/**
 * Calcula la duración total combinada de varios cargos en una misma empresa
 * usando la unión de meses ocupados (evita contar dos veces el mes de transición).
 */
export function calculateGroupDurationLabel(
  ranges: Array<{ start: MonthYear; end: MonthYear | null; current: boolean }>
): string {
  const now = new Date();
  const nowMonth = now.getMonth() + 1;
  const nowYear = now.getFullYear();

  const occupiedMonths = new Set<number>();
  const MAX_SPAN_PER_ROLE = 1200; // tope de seguridad (100 años)

  for (const r of ranges) {
    const startIdx = r.start.year * 12 + (r.start.month - 1);
    const endYear = r.current || !r.end ? nowYear : r.end.year;
    const endMonth = r.current || !r.end ? nowMonth : r.end.month;
    const endIdx = endYear * 12 + (endMonth - 1);

    if (endIdx < startIdx) continue;
    const cappedEnd = Math.min(endIdx, startIdx + MAX_SPAN_PER_ROLE);
    for (let m = startIdx; m <= cappedEnd; m++) {
      occupiedMonths.add(m);
    }
  }

  return formatTotalMonthsLabel(occupiedMonths.size);
}

export function formatDateRangeWithDuration(
  start: MonthYear,
  end: MonthYear | null,
  current: boolean
): string {
  const startStr = formatMonthYear(start);
  const endStr = current ? "actualidad" : end ? formatMonthYear(end) : "";
  const duration = calculateDurationLabel(start, end, current);

  if (!endStr) return startStr;
  return `${startStr} - ${endStr} · ${duration}`;
}

export function formatSimpleDateRange(
  start: MonthYear,
  end: MonthYear | null,
  current: boolean
): string {
  const startStr = formatMonthYear(start);
  const endStr = current ? "actualidad" : end ? formatMonthYear(end) : "";
  if (!endStr) return startStr;
  return `${startStr} - ${endStr}`;
}
