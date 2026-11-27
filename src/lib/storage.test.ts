import { beforeEach, describe, expect, it, vi } from "vitest";

describe("storage", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.restoreAllMocks();
  });

  it("returns the fallback for a missing key", async () => {
    await import("fake-indexeddb/auto");
    const { load } = await import("./storage");

    await expect(load("absent", 7)).resolves.toBe(7);
  });

  it("round-trips a value through IndexedDB", async () => {
    await import("fake-indexeddb/auto");
    const { load, save } = await import("./storage");

    await save("counter", { value: 3 });

    await expect(load("counter", { value: 0 })).resolves.toEqual({ value: 3 });
  });

  it("uses the memory fallback when IndexedDB is unavailable", async () => {
    vi.stubGlobal("indexedDB", undefined);
    const { getStorageMode, load, save } = await import("./storage");

    await save("counter", 5);

    await expect(getStorageMode()).resolves.toBe("memory");
    await expect(load("counter", 0)).resolves.toBe(5);
  });
});
