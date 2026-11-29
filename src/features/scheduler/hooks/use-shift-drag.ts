"use client";

import { useState, useCallback, Dispatch, SetStateAction } from "react";
import { DragEndEvent, DragStartEvent } from "@dnd-kit/core";
import { toast } from "sonner";
import { Shift } from "@/types";
import { useLanguage } from "@/context/language-context";
import { moveShiftToDate, swapShiftTimes } from "../actions";
import { DropTarget, moveShiftLocally, planDrop, swapShiftsLocally } from "../drag-plan";

interface UseShiftDragOptions {
    onShiftsChange: Dispatch<SetStateAction<Shift[]>>;
}

function replaceShifts(shifts: Shift[], updated: Shift[]): Shift[] {
    const byId = new Map(updated.map((shift) => [shift.id, shift]));
    return shifts.map((shift) => byId.get(shift.id) ?? shift);
}

export function useShiftDrag({ onShiftsChange }: UseShiftDragOptions) {
    const [activeShift, setActiveShift] = useState<Shift | null>(null);
    const { t } = useLanguage();

    const handleDragStart = useCallback((event: DragStartEvent) => {
        const shift = event.active.data.current?.shift as Shift | undefined;
        if (shift) {
            setActiveShift(shift);
        }
    }, []);

    const handleDragEnd = useCallback(async (event: DragEndEvent) => {
        const dragged = event.active.data.current?.shift as Shift | undefined;
        const plan = planDrop(dragged, event.over?.data.current as DropTarget | undefined);

        if (!plan) {
            setActiveShift(null);
            return;
        }

        const original = plan.kind === "swap" ? [plan.dragged, plan.target] : [plan.dragged];
        const optimistic = plan.kind === "swap"
            ? swapShiftsLocally(plan.dragged, plan.target)
            : [moveShiftLocally(plan.dragged, plan.date)];

        onShiftsChange((current) => replaceShifts(current, optimistic));
        setTimeout(() => setActiveShift(null), 250);

        let failed = false;
        try {
            const result = plan.kind === "swap"
                ? await swapShiftTimes(plan.dragged.id, plan.target.id)
                : await moveShiftToDate(plan.dragged.id, plan.date);
            failed = Boolean(result.error);
        } catch {
            failed = true;
        }

        if (failed) {
            onShiftsChange((current) => replaceShifts(current, original));
            toast.error(t("scheduler.move_failed"));
        }
    }, [onShiftsChange, t]);

    return {
        activeShift,
        handleDragStart,
        handleDragEnd,
    };
}
