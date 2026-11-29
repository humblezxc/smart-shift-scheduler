"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signup } from "../actions";
import { settleAction } from "@/lib/settle-action";
import { useLanguage } from "@/context/language-context";
import Link from "next/link";

export function SignupForm() {
    const { t } = useLanguage();
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(formData: FormData) {
        setLoading(true);
        setError(null);

        const result = await settleAction(signup(formData), t("common.something_went_wrong"));

        if (result?.error) {
            setError(result.error);
            setLoading(false);
        }
    }

    return (
        <form action={handleSubmit} className="space-y-4">
            {error && (
                <div className="bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded">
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

            <div className="space-y-2">
                <Label htmlFor="email">{t("forms.email")}</Label>
                <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    disabled={loading}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="password">{t("forms.password")}</Label>
                <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    minLength={6}
                    required
                    disabled={loading}
                />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
                {loading ? t("auth.creatingAccount") : t("auth.createAccount")}
            </Button>

            <p className="text-center text-sm text-muted-foreground">
                {t("team.alreadyHaveAccount")}{" "}
                <Link href="/login" className="text-primary hover:underline">
                    {t("auth.signInLink")}
                </Link>
            </p>
        </form>
    );
}
