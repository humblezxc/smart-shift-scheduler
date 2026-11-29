"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { shiftSchema, ShiftFormValues } from "../schemas";
import { updateShift, deleteShift } from "../actions";
import { Employee, Shift } from "@/types";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { format } from "date-fns";
import { formatShiftTime } from "@/lib/shift-utils";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { settleAction } from "@/lib/settle-action";
import { useLanguage } from "@/context/language-context";

interface EditShiftDialogProps {
    shift: Shift;
    employees: Employee[];
    open: boolean;
    onOpenChange: (open: boolean) => void;
    timeZone?: string;
}

function shiftTime(iso: string, timeZone: string | undefined): string {
    return timeZone ? formatShiftTime(iso, timeZone) : format(new Date(iso), "HH:mm");
}

export function EditShiftDialog({ shift, employees, open, onOpenChange, timeZone }: EditShiftDialogProps) {
    const [isDeleting, setIsDeleting] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { t } = useLanguage();

    const form = useForm<z.input<typeof shiftSchema>, unknown, ShiftFormValues>({
        resolver: zodResolver(shiftSchema),
        defaultValues: {
            employee_id: shift.employee_id,
            date: new Date(shift.start_time),
            start_time: shiftTime(shift.start_time, timeZone),
            end_time: shiftTime(shift.end_time, timeZone),
        },
    });

    useEffect(() => {
        if (open && shift) {
            form.reset({
                employee_id: shift.employee_id,
                date: new Date(shift.start_time),
                start_time: shiftTime(shift.start_time, timeZone),
                end_time: shiftTime(shift.end_time, timeZone),
            });
        }
    }, [shift, open, form, timeZone]);

    async function onSubmit(values: ShiftFormValues) {
        setIsSubmitting(true);
        const res = await settleAction(updateShift(shift.id, values), t("common.something_went_wrong"));
        setIsSubmitting(false);
        if (res.error) {
            toast.error(res.error);
        } else {
            toast.success(t("common.saved"));
            onOpenChange(false);
        }
    }

    async function onDelete() {
        setIsDeleting(true);
        const res = await settleAction(deleteShift(shift.id), t("common.something_went_wrong"));
        setIsDeleting(false);
        if (res.error) {
            toast.error(res.error);
        } else {
            toast.success("Shift deleted");
            onOpenChange(false);
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{t("common.edit")} {t("common.schedule")}</DialogTitle>
                </DialogHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="employee_id"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{t("common.staff")}</FormLabel>
                                    <Select
                                        onValueChange={(v) => field.onChange(Number(v))}
                                        defaultValue={String(field.value)}
                                    >
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder={t("forms.select_employee")} />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {employees.map((emp) => (
                                                <SelectItem key={emp.id} value={String(emp.id)}>
                                                    {emp.first_name} {emp.last_name} ({emp.role})
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="start_time"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>{t("forms.start_time")}</FormLabel>
                                        <FormControl>
                                            <Input type="time" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="end_time"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>{t("forms.end_time")}</FormLabel>
                                        <FormControl>
                                            <Input type="time" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <DialogFooter className="flex flex-row justify-between items-center w-full pt-4 gap-2">
                            <Button
                                type="button"
                                variant="destructive"
                                onClick={onDelete}
                                disabled={isDeleting}
                                className="flex-1"
                            >
                                <Trash2 className="w-4 h-4 mr-2" />
                                {t("common.delete")}
                            </Button>
                            <Button type="submit" className="flex-1" disabled={isSubmitting}>
                                {isSubmitting ? (t("common.saving") || "Saving...") : t("forms.save_changes")}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}