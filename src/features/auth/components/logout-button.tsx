"use client";

import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { logout } from "../actions";
import { useLanguage } from "@/context/language-context";

export function LogoutButton() {
    const { t } = useLanguage();

    return (
        <form action={logout}>
            <Button variant="ghost" size="sm" type="submit" title={t("common.logout")} aria-label={t("common.logout")}>
                <LogOut className="h-4 w-4" />
            </Button>
        </form>
    );
}
