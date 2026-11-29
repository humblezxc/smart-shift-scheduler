"use client";

import { useLanguage } from "@/context/language-context";

export function LoginHeading() {
    const { t } = useLanguage();
    return <h2 className="mt-6 text-xl text-muted-foreground">{t("auth.signInTitle")}</h2>;
}

export function LoginFormFallback() {
    const { t } = useLanguage();
    return <div>{t("common.loading")}</div>;
}
