import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { translations } from "./translations";

function sourceFiles(dir: string): string[] {
    return readdirSync(dir).flatMap((name) => {
        const path = join(dir, name);
        if (statSync(path).isDirectory()) {
            return sourceFiles(path);
        }
        return /\.tsx?$/.test(name) && !name.endsWith(".test.ts") ? [path] : [];
    });
}

function lookup(dictionary: unknown, key: string): unknown {
    return key.split(".").reduce<unknown>((node, part) => {
        if (node && typeof node === "object" && part in node) {
            return (node as Record<string, unknown>)[part];
        }
        return undefined;
    }, dictionary);
}

describe("translations", () => {
    it("define every key the code passes to t() in every language", () => {
        const keys = new Set<string>();
        for (const file of sourceFiles(join(process.cwd(), "src"))) {
            for (const match of readFileSync(file, "utf8").matchAll(/\bt\(\s*["'`]([a-zA-Z0-9_.]+)["'`]\s*\)/g)) {
                keys.add(match[1]);
            }
        }

        const missing = [...keys].flatMap((key) =>
            Object.entries(translations)
                .filter(([, dictionary]) => typeof lookup(dictionary, key) !== "string")
                .map(([language]) => `${language}: ${key}`)
        );

        expect(keys.size).toBeGreaterThan(200);
        expect(missing).toEqual([]);
    });
});
