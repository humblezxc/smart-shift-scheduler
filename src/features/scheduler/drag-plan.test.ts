import { describe, expect, it } from "vitest";
import { Shift } from "@/types";
import { moveShiftLocally, planDrop, swapShiftsLocally } from "./drag-plan";

function shift(id: number, start: string, end: string, employeeId = id): Shift {
    return { id, employee_id: employeeId, start_time: start, end_time: end };
}

const morning = shift(1, "2027-01-11T05:30:00", "2027-01-11T14:30:00");
const evening = shift(2, "2027-01-11T14:30:00", "2027-01-11T23:00:00");
const nextDay = shift(3, "2027-01-12T09:00:00", "2027-01-12T15:00:00");
const night = shift(4, "2027-01-13T22:00:00", "2027-01-14T06:00:00");

describe("planDrop", () => {
    it("does nothing without a dragged shift or a target", () => {
        expect(planDrop(undefined, { type: "shift", shift: evening })).toBeNull();
        expect(planDrop(morning, undefined)).toBeNull();
    });

    it("swaps when dropped on another shift of the same day", () => {
        expect(planDrop(morning, { type: "shift", shift: evening })).toEqual({ kind: "swap", dragged: morning, target: evening });
    });

    it("moves to that day when dropped on a shift of another day", () => {
        expect(planDrop(morning, { type: "shift", shift: nextDay })).toEqual({ kind: "move", dragged: morning, date: "2027-01-12" });
    });

    it("moves when dropped on the column of another day", () => {
        expect(planDrop(morning, { date: "2027-01-15" })).toEqual({ kind: "move", dragged: morning, date: "2027-01-15" });
    });

    it("does nothing when dropped on its own day or on itself", () => {
        expect(planDrop(morning, { date: "2027-01-11" })).toBeNull();
        expect(planDrop(morning, { type: "shift", shift: morning })).toBeNull();
    });
});

describe("moveShiftLocally", () => {
    it("keeps the hours on the new day", () => {
        expect(moveShiftLocally(morning, "2027-01-15")).toEqual(shift(1, "2027-01-15T05:30:00", "2027-01-15T14:30:00"));
    });

    it("keeps an overnight shift ending the next morning", () => {
        expect(moveShiftLocally(night, "2027-01-31")).toEqual(shift(4, "2027-01-31T22:00:00", "2027-02-01T06:00:00"));
    });
});

describe("swapShiftsLocally", () => {
    it("exchanges the hours and keeps each shift on its own day and employee", () => {
        expect(swapShiftsLocally(morning, evening)).toEqual([
            shift(1, "2027-01-11T14:30:00", "2027-01-11T23:00:00"),
            shift(2, "2027-01-11T05:30:00", "2027-01-11T14:30:00"),
        ]);
    });

    it("lets the shift that takes overnight hours end the next morning", () => {
        expect(swapShiftsLocally(nextDay, night)).toEqual([
            shift(3, "2027-01-12T22:00:00", "2027-01-13T06:00:00"),
            shift(4, "2027-01-13T09:00:00", "2027-01-13T15:00:00"),
        ]);
    });
});
