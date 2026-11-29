"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { login } from "../actions";
import { settleAction } from "@/lib/settle-action";
import { useLanguage } from "@/context/language-context";
import Link from "next/link";

const DEMO_EMAIL = process.env.NEXT_PUBLIC_DEMO_EMAIL;
const DEMO_PASSWORD = process.env.NEXT_PUBLIC_DEMO_PASSWORD;

export function LoginForm() {
    const { t } = useLanguage();
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const searchParams = useSearchParams();
    const redirect = searchParams.get("redirect") || "/";
    async function handleSubmit(formData: FormData) {
        setLoading(true);
        setError(null);

        formData.set("redirect", redirect);
        const result = await settleAction(login(formData), t("common.something_went_wrong"));

        if (result?.error) {
            setError(result.error);
            setLoading(false);
        }
    }

    async function handleDemoLogin() {
        setLoading(true);
        setError(null);

        const formData = new FormData();
        formData.set("email", DEMO_EMAIL!);
        formData.set("password", DEMO_PASSWORD!);
        formData.set("redirect", redirect);

        const result = await settleAction(login(formData), t("common.something_went_wrong"));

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
                <div className="flex items-center justify-between">
                    <Label htmlFor="password">{t("forms.password")}</Label>
                    <Link href="/forgot-password" className="text-xs text-blue-600 hover:underline">
                        {t("auth.forgotPassword")}
                    </Link>
                </div>
                <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    required
                    disabled={loading}
                />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
                {loading ? t("auth.signingIn") : t("auth.signIn")}
            </Button>

            <p className="text-center text-sm text-muted-foreground">
                {t("auth.noAccount")}{" "}
                <Link href="/signup" className="text-blue-600 hover:underline">
                    {t("auth.signUpLink")}
                </Link>
            </p>

            {DEMO_EMAIL && DEMO_PASSWORD && (
                <>
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-card px-2 text-muted-foreground">{t("auth.or")}</span>
                        </div>
                    </div>

                    <Button
                        type="button"
                        variant="outline"
                        className="w-full"
                        disabled={loading}
                        onClick={handleDemoLogin}
                    >
                        {loading ? t("auth.signingIn") : t("auth.tryDemoAccount")}
                    </Button>

                    <p className="text-center text-xs text-muted-foreground">
                        {DEMO_EMAIL}
                    </p>
                </>
            )}
        </form>
    );
}
