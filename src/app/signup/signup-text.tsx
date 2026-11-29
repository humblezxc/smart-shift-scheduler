"use client";

import { useLanguage } from "@/context/language-context";

export function SignupHeading() {
    const { t } = useLanguage();
    return <h2 className="mt-6 text-xl text-muted-foreground">{t("auth.signUpTitle")}</h2>;
}
