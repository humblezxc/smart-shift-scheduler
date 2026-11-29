"use client";

import { useLanguage } from "@/context/language-context";
import type { InviteDetails, InviteRole } from "@/features/team/actions";

type ClosedInviteStatus = Exclude<InviteDetails["status"], "valid">;

export function InviteStatusText({ status }: { status: ClosedInviteStatus }) {
    const { t } = useLanguage();
    const text: Record<ClosedInviteStatus, [string, string]> = {
        not_found: [t("team.inviteNotFound"), t("team.inviteNotFoundDesc")],
        revoked: [t("team.inviteRevoked"), t("team.inviteRevokedDesc")],
        expired: [t("team.inviteExpired"), t("team.inviteExpiredDesc")],
        accepted: [t("team.inviteAccepted"), t("team.inviteAcceptedDesc")],
    };
    const [title, description] = text[status];

    return (
        <>
            <h2 className="text-xl font-semibold text-foreground">{title}</h2>
            <p className="text-muted-foreground">{description}</p>
        </>
    );
}

export function GoToLoginLink() {
    const { t } = useLanguage();
    return (
        <a
            href="/login"
            className="inline-block mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
        >
            {t("auth.goToLogin")}
        </a>
    );
}

export function InviteHeading({ organizationName, role }: { organizationName: string; role: InviteRole }) {
    const { t } = useLanguage();
    const roleLabels: Record<InviteRole, string> = {
        admin: t("team.roles.admin"),
        manager: t("team.roles.manager"),
        viewer: t("team.roles.viewer"),
    };

    return (
        <>
            <h2 className="text-xl font-semibold text-foreground">
                {t("team.joinOrg")} {organizationName}
            </h2>
            <p className="text-muted-foreground text-sm">
                {t("team.invitedAsRole")} <span className="font-medium capitalize">{roleLabels[role]}</span>
            </p>
        </>
    );
}
