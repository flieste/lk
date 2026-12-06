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
