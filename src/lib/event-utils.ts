import type { Ceremony, Couple } from "@/lib/mock-data";

const PLACEHOLDER_PATTERN = /\b(to be announced|tba|tbd|coming soon|pending)\b/i;

/**
 * Returns true if a ceremony field is empty or contains placeholder copy.
 */
export function isMissingDetail(value?: string): boolean {
  if (!value) return true;
  const trimmed = value.trim();
  if (!trimmed) return true;
  return PLACEHOLDER_PATTERN.test(trimmed);
}

/**
 * Builds a Google Maps search URL for a ceremony when real venue/address details exist.
 */
export function getGoogleMapsUrl(ceremony: Ceremony): string | null {
  const venue = isMissingDetail(ceremony.venue) ? "" : (ceremony.venue ?? "").trim();
  const address = isMissingDetail(ceremony.address) ? "" : (ceremony.address ?? "").trim();
  const query = [venue, address].filter(Boolean).join(", ");
  if (!query) return null;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function parseTimeParts(timeStr?: string): { hours: number; minutes: number } | null {
  if (!timeStr || isMissingDetail(timeStr)) return null;
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?/i);
  if (!match) return null;
  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const meridiem = match[3]?.toUpperCase();
  if (meridiem === "PM" && hours < 12) hours += 12;
  if (meridiem === "AM" && hours === 12) hours = 0;
  if (hours > 23 || minutes > 59) return null;
  return { hours, minutes };
}

/**
 * Generates an RFC 5545 .ics calendar payload in Asia/Kolkata (IST) timezone.
 * Returns null when the ceremony date is missing, placeholder, or unparseable.
 */
export function buildCeremonyIcs(ceremony: Ceremony, couple: Couple): string | null {
  if (!ceremony.date || isMissingDetail(ceremony.date)) return null;

  const parsedDate = new Date(ceremony.date);
  if (Number.isNaN(parsedDate.getTime())) return null;

  const year = parsedDate.getFullYear();
  const month = parsedDate.getMonth() + 1;
  const day = parsedDate.getDate();

  const timeParts = parseTimeParts(ceremony.time);
  const dateStamp = `${year}${pad2(month)}${pad2(day)}`;
  const nowUtc = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

  const location = [
    isMissingDetail(ceremony.venue) ? "" : ceremony.venue?.trim(),
    isMissingDetail(ceremony.address) ? "" : ceremony.address?.trim(),
  ]
    .filter(Boolean)
    .join(", ");

  const summary = `${couple.bride} & ${couple.groom} — ${ceremony.title}`;
  const descriptionParts = [`Royal wedding ceremony: ${ceremony.title}`];
  if (ceremony.dressCode && !isMissingDetail(ceremony.dressCode)) {
    descriptionParts.push(`Dress code: ${ceremony.dressCode.trim()}`);
  }

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Royal Indian Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-TIMEZONE:Asia/Kolkata",
    "BEGIN:VTIMEZONE",
    "TZID:Asia/Kolkata",
    "BEGIN:STANDARD",
    "DTSTART:19700101T000000",
    "TZOFFSETFROM:+0530",
    "TZOFFSETTO:+0530",
    "TZNAME:IST",
    "END:STANDARD",
    "END:VTIMEZONE",
    "BEGIN:VEVENT",
    `UID:${escapeIcsText(ceremony.id)}@royal-wedding-invitation`,
    `DTSTAMP:${nowUtc}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `DESCRIPTION:${escapeIcsText(descriptionParts.join("\\n"))}`,
  ];

  if (timeParts) {
    const startH = pad2(timeParts.hours);
    const startM = pad2(timeParts.minutes);
    const endDate = new Date(year, month - 1, day, timeParts.hours + 2, timeParts.minutes);
    const endStamp = `${endDate.getFullYear()}${pad2(endDate.getMonth() + 1)}${pad2(
      endDate.getDate()
    )}T${pad2(endDate.getHours())}${pad2(endDate.getMinutes())}00`;

    lines.push(`DTSTART;TZID=Asia/Kolkata:${dateStamp}T${startH}${startM}00`);
    lines.push(`DTEND;TZID=Asia/Kolkata:${endStamp}`);
  } else {
    const nextDay = new Date(year, month - 1, day + 1);
    const nextStamp = `${nextDay.getFullYear()}${pad2(nextDay.getMonth() + 1)}${pad2(
      nextDay.getDate()
    )}`;
    lines.push(`DTSTART;VALUE=DATE:${dateStamp}`);
    lines.push(`DTEND;VALUE=DATE:${nextStamp}`);
  }

  if (location) {
    lines.push(`LOCATION:${escapeIcsText(location)}`);
  }

  lines.push("END:VEVENT", "END:VCALENDAR");

  return lines.join("\r\n");
}
