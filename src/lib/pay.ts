const PAY_ROLES = new Set(["owner", "admin", "manager"]);

export function canSeePay(role: string | null | undefined): boolean {
    return !!role && PAY_ROLES.has(role);
}

export function redactPay<T extends { hourly_rate?: number | null }>(rows: T[], allowed: boolean): T[] {
    if (allowed) {
        return rows;
    }
    return rows.map((row) => ({ ...row, hourly_rate: null }));
}
