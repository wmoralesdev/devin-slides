/** RFC 4180 rows: quoted fields, doubled quotes, commas and line breaks inside quotes, CRLF. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  const source = text.replace(/^﻿/, "");
  for (let i = 0; i < source.length; i++) {
    const char = source[i];
    if (quoted) {
      if (char === '"') {
        if (source[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          quoted = false;
        }
      } else {
        field += char;
      }
    } else if (char === '"') {
      quoted = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && source[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += char;
    }
  }
  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((cells) => cells.some((cell) => cell.trim() !== ""));
}

export type Attendee = { id: string; name: string };

const clean = (value: string | undefined) => (value ?? "").replace(/\s+/g, " ").trim();

/**
 * The people in a guest list export (Luma's columns, or any CSV with a name
 * column). When the file has a check-in column, only those who checked in
 * enter the raffle. Duplicates (same guest id, email or name) count once.
 */
export function attendeesFromCsv(text: string): Attendee[] {
  const [header, ...rows] = parseCsv(text);
  if (!header) return [];
  const columns = header.map((cell) => clean(cell).toLowerCase());
  const at = (...names: string[]) => columns.findIndex((column) => names.includes(column));
  const nameAt = at("name", "nombre", "full_name", "full name");
  const firstAt = at("first_name", "first name", "nombres");
  const lastAt = at("last_name", "last name", "apellidos");
  const idAt = at("guest_id", "id");
  const emailAt = at("email", "correo");
  const checkedAt = at("checked_in_at");
  const fallbackAt = nameAt === -1 && firstAt === -1 ? 0 : -1;

  const anyCheckedIn = checkedAt !== -1 && rows.some((row) => clean(row[checkedAt]) !== "");
  const seen = new Set<string>();
  const attendees: Attendee[] = [];
  for (const row of rows) {
    if (anyCheckedIn && clean(row[checkedAt]) === "") continue;
    const name =
      clean(row[nameAt]) ||
      clean(`${clean(row[firstAt])} ${clean(row[lastAt])}`) ||
      clean(row[fallbackAt]);
    if (!name) continue;
    const keys = [clean(row[idAt]), clean(row[emailAt]).toLowerCase(), `name:${name.toLowerCase()}`].filter(Boolean);
    if (keys.some((key) => seen.has(key))) continue;
    keys.forEach((key) => seen.add(key));
    attendees.push({ id: keys[0], name });
  }
  return attendees;
}
