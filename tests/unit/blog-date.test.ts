import { describe, expect, it, vi } from "vitest";
import { formatBlogDate } from "../../src/lib/blog-date";

describe("date-only article labels", () => {
  it("uses the same Bosnian text without relying on runtime ICU support", () => {
    const formatter = vi.spyOn(Intl, "DateTimeFormat").mockImplementation(() => { throw new Error("Locale data unavailable"); });
    try { expect(formatBlogDate("ba", "2026-11-29")).toBe("29. novembar 2026."); }
    finally { formatter.mockRestore(); }
  });
  it("preserves Serbian and Slovenian date conventions", () => {
    expect(formatBlogDate("rs", "2026-08-01")).toBe("1. avgust 2026.");
    expect(formatBlogDate("si", "2026-03-01")).toBe("1. marec 2026");
  });
});
