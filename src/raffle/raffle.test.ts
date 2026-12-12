import { describe, expect, it } from "vitest";
import { attendeesFromCsv, parseCsv } from "./csv";
import { pickOne, secureRandomInt } from "./draw";

describe("parseCsv", () => {
  it("handles BOM, quotes, commas, line breaks and CRLF", () => {
    const text = '﻿a,"b, c","say ""hi"""\r\n1,"two\nlines",3\r\n\r\n';
    expect(parseCsv(text)).toEqual([
      ["a", "b, c", 'say "hi"'],
      ["1", "two\nlines", "3"],
    ]);
  });
});

describe("attendeesFromCsv", () => {
  const header = "guest_id,name,first_name,last_name,email,checked_in_at";
  it("keeps checked-in guests once each", () => {
    const csv = [
      header,
      "g1,Ana  López,Ana,López,ana@x.com,2026-12-12T21:00:00Z",
      "g2,,Beto,Paz,beto@x.com,2026-12-12T21:01:00Z",
      "g3,Carla Ruiz,Carla,Ruiz,carla@x.com,",
      "g4,Ana López,Ana,López,ANA@x.com,2026-12-12T21:02:00Z",
    ].join("\n");
    expect(attendeesFromCsv(csv).map((a) => a.name)).toEqual(["Ana López", "Beto Paz"]);
  });

  it("keeps everyone when nobody has a check-in time", () => {
    const csv = [header, "g1,Ana,,,a@x.com,", "g2,Beto,,,b@x.com,"].join("\n");
    expect(attendeesFromCsv(csv)).toHaveLength(2);
  });

  it("falls back to the first column without a name column", () => {
    expect(attendeesFromCsv("persona\nAna\nBeto\n").map((a) => a.name)).toEqual(["Ana", "Beto"]);
  });
});

describe("secureRandomInt", () => {
  it("rejects values that would bias the result", () => {
    const values = [0xffff_ffff, 7];
    const random = (buffer: Uint32Array) => {
      buffer[0] = values.shift()!;
      return buffer;
    };
    expect(secureRandomInt(3, random)).toBe(7 % 3);
  });

  it("stays in range", () => {
    for (let i = 0; i < 200; i++) {
      const value = secureRandomInt(5);
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(5);
    }
    expect(pickOne([])).toBeUndefined();
  });
});
