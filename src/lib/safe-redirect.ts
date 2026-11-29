const CONTROL_CHARACTERS = /[\u0000-\u001f\u007f]/;

export function safeRedirectPath(value: string | null | undefined, fallback = "/"): string {
    if (!value || !value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) {
        return fallback;
    }
    if (CONTROL_CHARACTERS.test(value)) {
        return fallback;
    }
    return value;
}
