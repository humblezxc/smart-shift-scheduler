import { addDays, format } from "date-fns";
import { Shift } from "@/types";

export interface DropTarget {
    type?: string;
    shift?: Shift;
    date?: string;
}

export type DropPlan =
    | { kind: "swap"; dragged: Shift; target: Shift }
    | { kind: "move"; dragged: Shift; date: string };

function localDate(iso: string): string {
    return format(new Date(iso), "yyyy-MM-dd");
}

function localTime(iso: string): string {
    return format(new Date(iso), "HH:mm");
}

export function planDrop(dragged: Shift | undefined, over: DropTarget | undefined): DropPlan | null {
    if (!dragged || !over) {
        return null;
    }
    if (over.type === "shift" && over.shift) {
        if (over.shift.id === dragged.id) {
            return null;
        }
        const targetDate = localDate(over.shift.start_time);
        if (targetDate === localDate(dragged.start_time)) {
            return { kind: "swap", dragged, target: over.shift };
        }
        return { kind: "move", dragged, date: targetDate };
    }
    if (over.date && over.date !== localDate(dragged.start_time)) {
        return { kind: "move", dragged, date: over.date };
    }
    return null;
}

function withTimes(shift: Shift, date: string, start: string, end: string): Shift {
    const endDate = end <= start ? format(addDays(new Date(`${date}T00:00:00`), 1), "yyyy-MM-dd") : date;
    return { ...shift, start_time: `${date}T${start}:00`, end_time: `${endDate}T${end}:00` };
}

export function moveShiftLocally(shift: Shift, date: string): Shift {
    return withTimes(shift, date, localTime(shift.start_time), localTime(shift.end_time));
}

export function swapShiftsLocally(a: Shift, b: Shift): [Shift, Shift] {
    return [
        withTimes(a, localDate(a.start_time), localTime(b.start_time), localTime(b.end_time)),
        withTimes(b, localDate(b.start_time), localTime(a.start_time), localTime(a.end_time)),
    ];
}
