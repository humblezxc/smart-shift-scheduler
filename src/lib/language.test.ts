import { describe, expect, it } from "vitest";
import { resolveLanguage } from "./language";

describe("resolveLanguage", () => {
    it("uses the language from the link first", () => {
        expect(resolveLanguage("uk", "pl")).toBe("uk");
        expect(resolveLanguage("en", "pl")).toBe("en");
    });

    it("falls back to the saved choice when the link has none or an unknown one", () => {
        expect(resolveLanguage(null, "pl")).toBe("pl");
        expect(resolveLanguage("de", "uk")).toBe("uk");
    });

    it("defaults to English", () => {
        expect(resolveLanguage(null, null)).toBe("en");
        expect(resolveLanguage("de", "fr")).toBe("en");
        expect(resolveLanguage(undefined, undefined)).toBe("en");
    });
});
