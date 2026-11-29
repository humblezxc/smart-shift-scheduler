"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { toast } from "sonner";
import { settleAction } from "@/lib/settle-action";
import { GeneralSettingsSection } from "./general-settings-section";
import { ShiftTemplatesSection } from "./shift-templates-section";
import { CustomRolesSection } from "./custom-roles-section";
import {
    OrganizationSettings,
    ShiftTemplate,
    updateOrganizationName,
    updateSettings,
    addShiftTemplate,
    deleteShiftTemplate,
    addCustomRole,
    deleteCustomRole,
} from "../actions";

interface Props {
    organization: { id: string; name: string } | null;
    settings: OrganizationSettings | null;
    teamSection?: React.ReactNode;
    canEdit?: boolean;
}

export function SettingsForm({ organization, settings, teamSection, canEdit = false }: Props) {
    const { t } = useLanguage();
    const router = useRouter();
    const [isPending, startTransition] = useTransition();

    const [orgName, setOrgName] = useState(organization?.name || "");
    const [timezone, setTimezone] = useState(settings?.timezone || "Europe/Warsaw");
    const [currency, setCurrency] = useState(settings?.currency || "PLN");
    const [weekStartsOn, setWeekStartsOn] = useState(settings?.week_starts_on ?? 1);

    const fallbackError = t("common.something_went_wrong");

    const report = (results: Array<{ error?: string | null }>) => {
        const failed = results.find((result) => result.error);
        if (failed?.error) {
            toast.error(failed.error);
        } else {
            toast.success(t("common.saved"));
        }
    };

    const handleSaveGeneral = () => {
        startTransition(async () => {
            const results: Array<{ error?: string | null }> = [];
            if (orgName !== organization?.name) {
                results.push(await settleAction(updateOrganizationName(orgName), fallbackError));
            }
            results.push(await settleAction(updateSettings({ timezone, currency, week_starts_on: weekStartsOn }), fallbackError));
            report(results);
        });
    };

    const handleAddTemplate = (template: Omit<ShiftTemplate, "id">) => {
        startTransition(async () => {
            report([await settleAction(addShiftTemplate(template), fallbackError)]);
        });
    };

    const handleDeleteTemplate = (id: string) => {
        startTransition(async () => {
            report([await settleAction(deleteShiftTemplate(id), fallbackError)]);
        });
    };

    const handleAddRole = (role: string) => {
        startTransition(async () => {
            report([await settleAction(addCustomRole(role), fallbackError)]);
        });
    };

    const handleDeleteRole = (role: string) => {
        startTransition(async () => {
            report([await settleAction(deleteCustomRole(role), fallbackError)]);
        });
    };

    return (
        <div className="min-h-screen bg-background">
            <header className="bg-card border-b h-16 flex items-center px-4 sm:px-6 sticky top-0 z-20 shadow-sm">
                <Button variant="ghost" size="icon" onClick={() => router.push("/")} aria-label={t("account.backToDashboard")}>
                    <ArrowLeft className="h-5 w-5" />
                </Button>
                <h1 className="text-lg sm:text-xl font-bold tracking-tight text-foreground ml-2">
                    {t("settings.title") || "Settings"}
                </h1>
            </header>

            <main className="p-4 sm:p-6 max-w-4xl mx-auto space-y-6">
                <GeneralSettingsSection
                    orgName={orgName}
                    setOrgName={setOrgName}
                    timezone={timezone}
                    setTimezone={setTimezone}
                    currency={currency}
                    setCurrency={setCurrency}
                    weekStartsOn={weekStartsOn}
                    setWeekStartsOn={setWeekStartsOn}
                    onSave={handleSaveGeneral}
                    isPending={isPending}
                    canEdit={canEdit}
                />

                <ShiftTemplatesSection
                    templates={settings?.shift_templates}
                    onAdd={handleAddTemplate}
                    onDelete={handleDeleteTemplate}
                    isPending={isPending}
                    canEdit={canEdit}
                />

                <CustomRolesSection
                    customRoles={settings?.custom_roles}
                    onAdd={handleAddRole}
                    onDelete={handleDeleteRole}
                    isPending={isPending}
                    canEdit={canEdit}
                />

                {teamSection}
            </main>
        </div>
    );
}
