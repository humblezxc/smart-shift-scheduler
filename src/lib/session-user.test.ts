import { describe, expect, it } from "vitest";
import { sessionUserFromClaims } from "./session-user";

describe("sessionUserFromClaims", () => {
    it("reads the user id and email from verified token claims", () => {
        expect(sessionUserFromClaims({ sub: "8a6f0c1e-1111-4222-8333-444455556666", email: "owner@shop.test", role: "authenticated" }))
            .toEqual({ id: "8a6f0c1e-1111-4222-8333-444455556666", email: "owner@shop.test" });
    });

    it("returns no user without claims or without a subject", () => {
        expect(sessionUserFromClaims(null)).toBeNull();
        expect(sessionUserFromClaims(undefined)).toBeNull();
        expect(sessionUserFromClaims({ email: "owner@shop.test" })).toBeNull();
        expect(sessionUserFromClaims({ sub: "" })).toBeNull();
    });

    it("leaves the email empty when the claim is missing or not text", () => {
        expect(sessionUserFromClaims({ sub: "u1" })).toEqual({ id: "u1", email: undefined });
        expect(sessionUserFromClaims({ sub: "u1", email: 42 })).toEqual({ id: "u1", email: undefined });
    });
});
