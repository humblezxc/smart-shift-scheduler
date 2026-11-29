import { describe, expect, it } from "vitest";
import { safeRedirectPath } from "./safe-redirect";

describe("safeRedirectPath", () => {
    it("keeps a path on this site", () => {
        expect(safeRedirectPath("/settings")).toBe("/settings");
        expect(safeRedirectPath("/stats?month=2026-11")).toBe("/stats?month=2026-11");
    });

    it("falls back when there is no value", () => {
        expect(safeRedirectPath(null)).toBe("/");
        expect(safeRedirectPath(undefined)).toBe("/");
        expect(safeRedirectPath("")).toBe("/");
    });

    it("rejects absolute and protocol-relative URLs", () => {
        expect(safeRedirectPath("https://evil.example")).toBe("/");
        expect(safeRedirectPath("//evil.example")).toBe("/");
        expect(safeRedirectPath("/\\evil.example")).toBe("/");
    });

    it("rejects values that change the host when appended to the origin", () => {
        expect(safeRedirectPath("@evil.example")).toBe("/");
        expect(safeRedirectPath(".evil.example")).toBe("/");
    });

    it("rejects control characters that browsers strip from URLs", () => {
        expect(safeRedirectPath("/\t/evil.example")).toBe("/");
        expect(safeRedirectPath("/\n/evil.example")).toBe("/");
    });

    it("uses the given fallback", () => {
        expect(safeRedirectPath("//evil.example", "/welcome")).toBe("/welcome");
    });
});
