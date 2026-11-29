"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { toast } from "sonner";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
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

import { shiftSchema, ShiftFormValues } from "../schemas";
import { createShift } from "../actions";
import { Employee } from "@/types";
import { useLanguage } from "@/context/language-context";

interface Props {
    date: Date;
    employees: Employee[];
}

export function AddShiftDialog({ date, employees }: Props) {
    const [open, setOpen] = useState(false);
    const { t } = useLanguage();

    const form = useForm<z.input<typeof shiftSchema>, unknown, ShiftFormValues>({
        resolver: zodResolver(shiftSchema),
        defaultValues: {
            date: date,
            employee_id: 0,
            start_time: "09:00",
            end_time: "17:00",
        },
    });

    async function onSubmit(values: ShiftFormValues) {
        const result = await createShift(values);
        if (result.error) {
            toast.error(result.error);
        } else {
            toast.success("Shift created!");
            setOpen(false);
            form.reset({ ...values, date: date });
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="ghost" size="sm" className="w-full mt-2 text-muted-foreground hover:text-primary hover:bg-accent border border-dashed border-border">
                    <Plus className="w-4 h-4 mr-1" /> {t("common.add")}
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{t("scheduler.add_shift")}</DialogTitle>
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
                                        onValueChange={(val) => field.onChange(Number(val))}
                                        value={field.value ? String(field.value) : undefined}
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
                        <Button type="submit" className="w-full">{t("forms.save_shift")}</Button>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}