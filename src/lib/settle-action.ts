import { unstable_rethrow } from "next/navigation";

export async function settleAction<T>(action: Promise<T>, fallbackError: string): Promise<T | { error: string }> {
    try {
        return await action;
    } catch (error) {
        unstable_rethrow(error);
        return { error: fallbackError };
    }
}
