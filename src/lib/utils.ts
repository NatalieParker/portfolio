import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDateRange(startDate: string, endDate: string | null) {
  const format = (date: string) => {
    const [year, month] = date.split("-");
    const monthNames = [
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
      "Dec",
    ];
    return `${monthNames[parseInt(month, 10) - 1]} ${year}`;
  };

  const start = format(startDate);
  const end = endDate ? format(endDate) : "Present";
  return `${start} – ${end}`;
}

export function getSocialHandle(url: string) {
  try {
    const parsed = new URL(url);
    return parsed.pathname.replace(/^\//, "") || parsed.hostname;
  } catch {
    return url;
  }
}
