import { getUser } from "@/lib/supabase-server";
import { getInviteByToken } from "@/features/team/actions";
import { AcceptInviteForm } from "@/features/team/components/accept-invite-form";
import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { GoToLoginLink, InviteHeading, InviteStatusText } from "./invite-text";

interface Props {
    params: Promise<{ token: string }>;
}

export default async function InvitePage({ params }: Props) {
    const { token } = await params;
    const [invite, user] = await Promise.all([getInviteByToken(token), getUser()]);

    const renderContent = () => {
        if (!invite || invite.status === "not_found") {
            return (
                <div className="text-center space-y-4">
                    <div className="mx-auto w-16 h-16 bg-red-100 dark:bg-red-950/50 rounded-full flex items-center justify-center">
                        <XCircle className="h-8 w-8 text-red-600" />
                    </div>
                    <InviteStatusText status="not_found" />
                </div>
            );
        }

        if (invite.status === "revoked") {
            return (
                <div className="text-center space-y-4">
                    <div className="mx-auto w-16 h-16 bg-red-100 dark:bg-red-950/50 rounded-full flex items-center justify-center">
                        <XCircle className="h-8 w-8 text-red-600" />
                    </div>
                    <InviteStatusText status="revoked" />
                </div>
            );
        }

        if (invite.status === "expired") {
            return (
                <div className="text-center space-y-4">
                    <div className="mx-auto w-16 h-16 bg-amber-100 dark:bg-amber-950/50 rounded-full flex items-center justify-center">
                        <Clock className="h-8 w-8 text-amber-600" />
                    </div>
                    <InviteStatusText status="expired" />
                </div>
            );
        }

        if (invite.status === "accepted") {
            return (
                <div className="text-center space-y-4">
                    <div className="mx-auto w-16 h-16 bg-green-100 dark:bg-green-950/50 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="h-8 w-8 text-green-600" />
                    </div>
                    <InviteStatusText status="accepted" />
                    <GoToLoginLink />
                </div>
            );
        }

        // Valid invite - determine the mode
        let mode: "new_user" | "logged_in_correct" | "logged_in_wrong" = "new_user";

        if (user) {
            if (user.email?.toLowerCase() === invite.email.toLowerCase()) {
                mode = "logged_in_correct";
            } else {
                mode = "logged_in_wrong";
            }
        }

        return (
            <>
                <div className="text-center space-y-2 mb-6">
                    <InviteHeading organizationName={invite.organization_name} role={invite.role} />
                </div>
                <AcceptInviteForm
                    invite={invite}
                    token={token}
                    mode={mode}
                    currentUserEmail={user?.email}
                />
            </>
        );
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="bg-card rounded-lg shadow-md border p-6 sm:p-8">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
}
