"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { setupOrganization } from "./actions";
import { settleAction } from "@/lib/settle-action";
import { useLanguage } from "@/context/language-context";

export function SetupOrgForm() {
    const { t } = useLanguage();
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(formData: FormData) {
        setLoading(true);
        setError(null);

        const result = await settleAction(setupOrganization(formData), t("common.something_went_wrong"));

        if (result?.error) {
            setError(result.error);
            setLoading(false);
        }
    }

    return (
        <form action={handleSubmit} className="space-y-4">
            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                    {error}
                </div>
            )}

            <div className="space-y-2">
                <Label htmlFor="organizationName">{t("settings.orgName")}</Label>
                <Input
                    id="organizationName"
                    name="organizationName"
                    type="text"
                    placeholder={t("auth.orgNamePlaceholder")}
                    required
                    disabled={loading}
                />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
                {loading ? t("auth.creatingOrg") : t("auth.createOrg")}
            </Button>
        </form>
    );
}
