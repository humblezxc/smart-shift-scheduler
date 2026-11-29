"use client";

import React, { createContext, useContext, useState, useCallback, useMemo, useSyncExternalStore } from "react";
import { translations, Language } from "@/lib/translations";
import { useRouter, usePathname } from "next/navigation";

type LanguageContextType = {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
};

type TranslationTree = { [key: string]: string | TranslationTree };

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const noopSubscribe = () => () => {};

function readLanguageFromUrl(): Language {
    if (typeof window === 'undefined') {
        return 'en';
    }
    const langParam = new URLSearchParams(window.location.search).get('lang');
    return langParam === 'pl' || langParam === 'uk' ? langParam : 'en';
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);
    const [selectedLanguage, setLanguageState] = useState<Language>(readLanguageFromUrl);
    const language = hydrated ? selectedLanguage : 'en';
    const router = useRouter();
    const pathname = usePathname();

    const setLanguage = useCallback((lang: Language) => {
        setLanguageState(lang);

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