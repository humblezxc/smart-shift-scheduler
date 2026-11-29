import { describe, expect, it } from "vitest";
import { canSeePay, redactPay } from "./pay";

describe("canSeePay", () => {
    it("allows owners, admins and managers", () => {
        expect(canSeePay("owner")).toBe(true);
        expect(canSeePay("admin")).toBe(true);
        expect(canSeePay("manager")).toBe(true);
    });

    it("refuses viewers, unknown roles and missing roles", () => {
        expect(canSeePay("viewer")).toBe(false);
        expect(canSeePay("cashier")).toBe(false);
        expect(canSeePay(null)).toBe(false);
        expect(canSeePay(undefined)).toBe(false);
    });
});

describe("redactPay", () => {
    const rows = [
        { id: 1, first_name: "Anna", hourly_rate: 31.4 },
        { id: 2, first_name: "Piotr", hourly_rate: 28.1 },
    ];

    it("returns the rates unchanged when allowed", () => {
        expect(redactPay(rows, true)).toEqual(rows);
    });

    it("clears every rate and keeps the other fields when not allowed", () => {
        expect(redactPay(rows, false)).toEqual([
            { id: 1, first_name: "Anna", hourly_rate: null },
            { id: 2, first_name: "Piotr", hourly_rate: null },
        ]);
    });

    it("does not modify the rows it was given", () => {
        redactPay(rows, false);
        expect(rows[0].hourly_rate).toBe(31.4);
    });
});
