"use client";

import React, { createContext, useContext, useState, useCallback, useEffect, useMemo, useSyncExternalStore } from "react";
import { translations, Language } from "@/lib/translations";
import { resolveLanguage } from "@/lib/language";
import { useRouter, usePathname } from "next/navigation";

type LanguageContextType = {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
};

type TranslationTree = { [key: string]: string | TranslationTree };

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const noopSubscribe = () => () => {};

const STORAGE_KEY = 'lang';

function readStoredLanguage(): string | null {
    try {
        return window.localStorage.getItem(STORAGE_KEY);
    } catch {
        return null;
    }
}

function readInitialLanguage(): Language {
    if (typeof window === 'undefined') {
        return 'en';
    }
    return resolveLanguage(new URLSearchParams(window.location.search).get('lang'), readStoredLanguage());
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);
    const [selectedLanguage, setLanguageState] = useState<Language>(readInitialLanguage);
    const language = hydrated ? selectedLanguage : 'en';
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        document.documentElement.lang = language;
    }, [language]);

    const setLanguage = useCallback((lang: Language) => {
        setLanguageState(lang);
        try {
            window.localStorage.setItem(STORAGE_KEY, lang);
        } catch {
        }

        const params = new URLSearchParams(window.location.search);
        params.set('lang', lang);
        router.replace(`${pathname}?${params.toString()}`);
    }, [router, pathname]);

    const t = useCallback((key: string) => {
        const keys = key.split(".");
        let value: string | TranslationTree = translations[language];

        for (const k of keys) {
            if (value && typeof value === "object" && k in value) {
                value = value[k];
            } else {
                return key;
            }
        }
        return value as string;
    }, [language]);

    const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error("useLanguage must be used within a LanguageProvider");
    }
    return context;
}