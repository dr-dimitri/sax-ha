export function normalizeTime(value: string): string {
  const trimmed = value.trim();
  const candidate = /^\d{4}$/.test(trimmed)
    ? `${trimmed.slice(0, 2)}:${trimmed.slice(2)}`
    : trimmed;
  return timeSeconds(candidate) === null ? value : candidate;
}
export function timeSeconds(value: string): number | null {
  if (!/^([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(value)) return null;
  const [hours, minutes, seconds = 0] = value.split(":").map(Number);
  return hours! * 3600 + minutes! * 60 + seconds;
}

// REQ-VUE-CHARGING: keep existing second precision until both times are edited.
export function displayTime(value: string | undefined): string | null {
  if (!value || timeSeconds(value) === null) return null;
  return value.endsWith(":00") && value.length === 8
    ? value.slice(0, 5)
    : value;
}
