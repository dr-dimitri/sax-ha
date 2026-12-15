export function instant(value: unknown) {
  // Backend timestamps need an explicit zone; local parsing invents an offset.
  if (
    typeof value !== "string" ||
    !/^\d{4}-\d{2}-\d{2}T.+(?:Z|[+-]\d{2}:\d{2})$/.test(value)
  )
    return null;
  const time = Date.parse(value);
  return Number.isFinite(time) ? time : null;
}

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

// REQ-VUE-TARIFF-EDITOR / REQ-VUE-TARIFF-COMPARISON: keep both sides of
// each conflict, including overnight windows and fully nested periods.
export function overlappingWindows(
  times: readonly { start: number | null; end: number | null }[],
): Set<number> {
  type Segment = { start: number; end: number; index: number };
  const segments: Segment[] = [];
  times.forEach(({ start, end }, index) => {
    if (start === null || end === null || start === end) return;
    if (start < end) segments.push({ start, end, index });
    else {
      segments.push({ start, end: 24 * 60 * 60, index });
      if (end > 0) segments.push({ start: 0, end, index });
    }
  });
  const conflicts = new Set<number>();
  let latest: Segment | undefined;
  for (const segment of segments.sort((a, b) => a.start - b.start)) {
    if (latest && segment.start < latest.end) {
      conflicts.add(latest.index);
      conflicts.add(segment.index);
    }
    if (!latest || segment.end > latest.end) latest = segment;
  }
  return conflicts;
}
