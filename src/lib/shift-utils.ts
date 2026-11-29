import { formatInTimeZone } from "date-fns-tz";
import { Shift } from "@/types";

export function formatShiftTime(iso: string, timeZone: string): string {
    return formatInTimeZone(new Date(iso), timeZone, "HH:mm");
}

export function calculateTotalHours(shifts: Shift[]): number {
    return shifts.reduce((acc, s) => {
        const start = new Date(s.start_time);
        const end = new Date(s.end_time);
        return acc + (end.getTime() - start.getTime()) / (1000 * 60 * 60);
    }, 0);
}

export function printableEmployees<E extends { id: number; archived_at?: string | null }>(
    employees: E[],
    shifts: Array<{ employee_id: number }>
): E[] {
    const worked = new Set(shifts.map((shift) => shift.employee_id));
    return employees.filter((employee) => !employee.archived_at || worked.has(employee.id));
}

export function scheduleTotals(shifts: Array<{ start_time: string; end_time: string }>) {
    const hours = shifts.reduce((sum, shift) => sum + (new Date(shift.end_time).getTime() - new Date(shift.start_time).getTime()) / 3_600_000, 0);
    return {
        totalShifts: shifts.length,
        totalHours: Math.round(hours * 10) / 10,
        totalCost: null,
    };
}

export function weekTotals(byEmployee: Array<{ hours: number; earned: number }>, totalShifts: number) {
    const hours = byEmployee.reduce((sum, row) => sum + row.hours, 0);
    const cost = byEmployee.reduce((sum, row) => sum + row.earned, 0);
    return {
        totalShifts,
        totalHours: Math.round(hours * 10) / 10,
        totalCost: Math.round(cost),
    };
}