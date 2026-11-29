import { describe, expect, it } from "vitest";
import { settleAction } from "./settle-action";

describe("settleAction", () => {
    it("passes the action result through", async () => {
        await expect(settleAction(Promise.resolve({ success: true }), "fallback")).resolves.toEqual({ success: true });
        await expect(settleAction(Promise.resolve({ error: "Employee not found" }), "fallback")).resolves.toEqual({ error: "Employee not found" });
    });

    it("turns a thrown error into an error result so the form can recover", async () => {
        await expect(settleAction(Promise.reject(new Error("fetch failed")), "Something went wrong")).resolves.toEqual({ error: "Something went wrong" });
    });
});
