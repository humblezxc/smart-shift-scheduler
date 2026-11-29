import { describe, expect, it } from "vitest";
import { weekTotals } from "./shift-utils";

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
