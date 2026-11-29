export interface SessionUser {
    id: string;
    email: string | undefined;
}

export function sessionUserFromClaims(claims: Record<string, unknown> | null | undefined): SessionUser | null {
    if (!claims || typeof claims.sub !== "string" || claims.sub === "") {
        return null;
    }
    return {
        id: claims.sub,
        email: typeof claims.email === "string" ? claims.email : undefined,
    };
}
