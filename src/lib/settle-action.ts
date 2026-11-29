export async function settleAction<T>(action: Promise<T>, fallbackError: string): Promise<T | { error: string }> {
    try {
        return await action;
    } catch {
        return { error: fallbackError };
    }
}
