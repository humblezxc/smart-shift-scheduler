import { describe, expect, it } from "vitest";
import { formatShiftTime, printableEmployees, scheduleTotals, weekTotals } from "./shift-utils";

describe("printableEmployees", () => {
    const active = { id: 1, archived_at: null };
    const activeIdle = { id: 2, archived_at: null };
    const leftMidMonth = { id: 3, archived_at: "2027-01-15T10:00:00+00:00" };
    const leftLongAgo = { id: 4, archived_at: "2026-06-01T10:00:00+00:00" };
    const shifts = [{ employee_id: 1 }, { employee_id: 3 }, { employee_id: 1 }];

    it("keeps current employees and former ones who worked that month, in the same order", () => {
        expect(printableEmployees([active, activeIdle, leftMidMonth, leftLongAgo], shifts)).toEqual([active, activeIdle, leftMidMonth]);
    });

    it("drops former employees without shifts that month", () => {
        expect(printableEmployees([leftLongAgo], shifts)).toEqual([]);
    });
});

describe("scheduleTotals", () => {
    it("counts shifts and hours without any pay figure", () => {
        expect(scheduleTotals([
            { start_time: "2027-01-11T04:30:00+00:00", end_time: "2027-01-11T13:30:00+00:00" },
            { start_time: "2027-01-11T13:30:00+00:00", end_time: "2027-01-11T22:00:00+00:00" },
        ])).toEqual({ totalShifts: 2, totalHours: 17.5, totalCost: null });
    });
});

describe("formatShiftTime", () => {
    it("shows the time in the organization's time zone, not the machine's", () => {
        expect(formatShiftTime("2027-01-11T04:30:00+00:00", "Europe/Warsaw")).toBe("05:30");
        expect(formatShiftTime("2027-07-12T03:30:00+00:00", "Europe/Warsaw")).toBe("05:30");
        expect(formatShiftTime("2027-01-11T04:30:00+00:00", "Europe/Kyiv")).toBe("06:30");
    });
});

describe("weekTotals", () => {
    it("adds up hours and pay across employees", () => {
        expect(weekTotals([{ hours: 8, earned: 251.2 }, { hours: 8.5, earned: 266.9 }], 2))
            .toEqual({ totalShifts: 2, totalHours: 16.5, totalCost: 518 });
    });

    it("rounds hours to one decimal and pay to whole units", () => {
        expect(weekTotals([{ hours: 7.25, earned: 100.4 }, { hours: 0.33, earned: 0.05 }], 2))
            .toEqual({ totalShifts: 2, totalHours: 7.6, totalCost: 100 });
    });

    it("returns zeros for a week without shifts", () => {
        expect(weekTotals([], 0)).toEqual({ totalShifts: 0, totalHours: 0, totalCost: 0 });
    });
});
