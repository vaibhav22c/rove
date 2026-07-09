const LOCATION_ACRONYMS = new Set(["usa", "uk", "uae", "u.s.a", "u.s."]);

function capitalizeWord(word: string): string {
  const lower = word.toLowerCase();
  if (LOCATION_ACRONYMS.has(lower)) {
    return word.replace(/\./g, "").toUpperCase();
  }
  if (word.length <= 1) return word.toUpperCase();
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

export function formatPersonName(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .map((part) => capitalizeWord(part))
    .join(" ");
}

export function formatRoleTitle(title: string): string {
  return title
    .trim()
    .split(/\s+/)
    .map((word) => capitalizeWord(word))
    .join(" ");
}

export function formatLocation(location: string): string {
  return location
    .split(",")
    .map((segment) =>
      segment
        .trim()
        .split(/\s+/)
        .map((word) => capitalizeWord(word))
        .join(" ")
    )
    .join(", ");
}

export function formatStartDate(dateStr: string): string {
  const [year, month, day] = dateStr.split("-").map(Number);
  if (!year || !month || !day) return dateStr;

  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatSalary(salary: string, currency: string): string {
  const numeric = Number(salary.replace(/,/g, ""));
  if (Number.isNaN(numeric)) {
    return `${currency} ${salary}`;
  }
  return `${currency} ${numeric.toLocaleString("en-US")}`;
}
