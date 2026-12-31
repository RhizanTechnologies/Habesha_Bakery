import { EthDateTime } from "ethiopian-calendar-date-converter";

const ETH_MONTHS = [
  "Meskerem",
  "Tikimt",
  "Hidar",
  "Tahsas",
  "Tir",
  "Yakatit",
  "Maggabit",
  "Miyazya",
  "Ginbot",
  "Sene",
  "Hamle",
  "Nehase",
  "Pagume"
];

const GREG_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec"
];

const GREG_FULL_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];

/**
 * Returns the active calendar preference stored in localStorage.
 * Defaults to "ETHIOPIAN".
 */
export function getActiveCalendarPreference(): "ETHIOPIAN" | "GREGORIAN" {
  if (typeof window !== "undefined") {
    try {
      const saved = localStorage.getItem("bakery_calendar_preference");
      if (saved === "GREGORIAN") return "GREGORIAN";
    } catch {
      // Ignore localStorage exceptions
    }
  }
  return "ETHIOPIAN";
}

/**
 * Pure Gregorian date formatter
 */
export function formatGregDate(dateInput: Date | string | number | null | undefined, includeTime = false): string {
  if (!dateInput) return "N/A";
  try {
    const d = new Date(dateInput);
    if (isNaN(d.getTime())) return "N/A";

    const monthName = GREG_MONTHS[d.getMonth()];
    const dateStr = `${monthName} ${d.getDate()}, ${d.getFullYear()}`;

    if (!includeTime) return dateStr;

    const hours = String(d.getHours()).padStart(2, "0");
    const minutes = String(d.getMinutes()).padStart(2, "0");
    return `${dateStr} · ${hours}:${minutes}`;
  } catch {
    return String(dateInput);
  }
}

/**
 * Formats a Date into Ethiopian 12-hour clock time (6 hours offset from Western time:
 * e.g. 08:00 AM Western -> 02:00 Morning, 02:00 PM Western -> 08:00 Day).
 */
export function formatEthTime(
  dateInput: Date | string | number | null | undefined,
  includeSeconds = false,
  language?: string
): string {
  if (!dateInput) return "N/A";
  try {
    const d = new Date(dateInput);
    if (isNaN(d.getTime())) return "N/A";

    const h = d.getHours();
    const ethHour = ((h + 18) % 12) || 12;
    const hh = String(ethHour).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    const ss = String(d.getSeconds()).padStart(2, "0");

    let period = "";
    if (language === "am") {
      if (h >= 6 && h < 12) period = "ጠዋት";
      else if (h >= 12 && h < 18) period = "ቀን";
      else if (h >= 18) period = "ምሽት";
      else period = "ሌሊት";
    } else if (language === "om") {
      if (h >= 6 && h < 12) period = "Ganama";
      else if (h >= 12 && h < 18) period = "Guyyaa";
      else if (h >= 18) period = "Galgala";
      else period = "Halkan";
    } else {
      if (h >= 6 && h < 12) period = "Morning";
      else if (h >= 12 && h < 18) period = "Day";
      else if (h >= 18) period = "Evening";
      else period = "Night";
    }

    return includeSeconds ? `${hh}:${mm}:${ss} ${period}` : `${hh}:${mm} ${period}`;
  } catch {
    return String(dateInput);
  }
}

/**
 * Pure Ethiopian Calendar formatter
 */
export function formatPureEthDate(dateInput: Date | string | number | null | undefined, includeTime = false): string {
  if (!dateInput) return "N/A";
  try {
    const d = new Date(dateInput);
    if (isNaN(d.getTime())) return "N/A";

    const eth = EthDateTime.fromEuropeanDate(d);
    const monthName = ETH_MONTHS[eth.month - 1] || `Month ${eth.month}`;
    const dateStr = `${monthName} ${eth.date}, ${eth.year}`;

    if (!includeTime) return dateStr;

    return `${dateStr} · ${formatEthTime(d, false)}`;
  } catch {
    return String(dateInput);
  }
}

/**
 * Main application date formatter.
 * Automatically checks the system calendar preference ("ETHIOPIAN" vs "GREGORIAN")
 * and formats accordingly.
 * Note: Named formatEthDate for drop-in compatibility with existing codebase pages.
 */
export function formatEthDate(dateInput: Date | string | number | null | undefined, includeTime = false): string {
  if (getActiveCalendarPreference() === "GREGORIAN") {
    return formatGregDate(dateInput, includeTime);
  }
  return formatPureEthDate(dateInput, includeTime);
}

/**
 * Alias for formatEthDate
 */
export const formatAppDate = formatEthDate;

/**
 * Returns month name based on active calendar
 */
export function getEthMonthName(monthIndex: number): string {
  if (getActiveCalendarPreference() === "GREGORIAN") {
    return GREG_FULL_MONTHS[monthIndex - 1] || `Month ${monthIndex}`;
  }
  return ETH_MONTHS[monthIndex - 1] || `Month ${monthIndex}`;
}

export { ETH_MONTHS, GREG_MONTHS, GREG_FULL_MONTHS, EthDateTime };
