"use client";

import { useLanguage } from "@/context/language-context";

export function SetupOrgHeading() {
    const { t } = useLanguage();
    return (
        <>
            <h2 className="mt-6 text-xl text-muted-foreground">{t("auth.setupOrgTitle")}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{t("auth.setupOrgDesc")}</p>
        </>
    );
}
