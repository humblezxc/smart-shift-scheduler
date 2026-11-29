import type { Language } from "@/lib/translations";

const LANGUAGES: readonly string[] = ["en", "pl", "uk"];

export function resolveLanguage(fromLink: string | null | undefined, fromStorage: string | null | undefined): Language {
    for (const candidate of [fromLink, fromStorage]) {
        if (candidate && LANGUAGES.includes(candidate)) {
            return candidate as Language;
        }
    }
    return "en";
}
