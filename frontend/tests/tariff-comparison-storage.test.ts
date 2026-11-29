import { effectScope } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  MAX_COMPARISON_TARIFFS,
  useTariffComparisonStorage,
  type SavedComparisonTariff,
} from "../src/tariff-comparison-storage";
import type { HomeAssistant } from "../src/types";

const tariff: SavedComparisonTariff = {
  name: "Entwurf",
  number: 3,
  type: "time-of-use",
  price: "31,25",
  baseFee: "",
  baseFeePeriod: "yearly",
  bonus: "",
  windows: [{ start: "22:", end: "06:00", price: "25,5", share: "20" }],
};

const scopes: ReturnType<typeof effectScope>[] = [];

function compareWithStorage(
  callWS: (message: Readonly<Record<string, unknown>>) => Promise<unknown>,
  entryId?: string,
  connection?: HomeAssistant["connection"],
) {
  const hass: HomeAssistant = {
    language: "de",
    states: {},
    connection,
    callWS: <T>(message: Readonly<Record<string, unknown>>) =>
      callWS(message) as Promise<T>,
  };
  const restore = vi.fn();
  const scope = effectScope();
  scopes.push(scope);
  const storage = scope.run(() =>
    useTariffComparisonStorage(
      () => hass,
      entryId,
      () => ({ annualConsumption: "2000", tariffs: [tariff] }),
      restore,
    ),
  )!;
  return { ...storage, restore, dispose: () => scope.stop() };
}

describe("tariff comparison Home Assistant storage", () => {
  afterEach(() => scopes.splice(0).forEach((scope) => scope.stop()));

  it("restores at most four tariffs, including unfinished inputs", async () => {
    const callWS = vi.fn(async () => ({
      revision: "1",
      annual_consumption: "3000,5",
      tariffs: Array(6).fill(tariff),
    }));
    const storage = compareWithStorage(callWS, "entry");
    await vi.waitFor(() => expect(storage.restore).toHaveBeenCalledOnce());
    expect(callWS).toHaveBeenCalledWith({
      type: "sax_power/dashboard/tariff_comparison/get",
      entry_id: "entry",
    });
    const [restored] = storage.restore.mock.calls[0]!;
    expect(restored.annualConsumption).toBe("3000,5");
    expect(restored.tariffs).toHaveLength(MAX_COMPARISON_TARIFFS);
    expect(restored.tariffs[0]).toEqual(tariff);
    expect(storage.status.value).toBe("ready");
    expect(callWS).toHaveBeenCalledOnce();
  });

  it("preserves edits made while a nonempty server comparison loads", async () => {
    let respond!: (snapshot: unknown) => void;
    const callWS = vi.fn(
      () =>
        new Promise((resolve) => {
          respond = resolve;
        }),
    );
    const storage = compareWithStorage(callWS, "entry");
    storage.changed();
    respond({ revision: "1", annual_consumption: "3000", tariffs: [tariff] });
    await vi.waitFor(() => expect(storage.status.value).toBe("conflict"));
    expect(storage.restore).not.toHaveBeenCalled();
    expect(callWS).toHaveBeenCalledOnce();
  });

  it("submits a scheduled change immediately when leaving the panel", async () => {
    const callWS = vi.fn(async () => ({
      revision: "1",
      annual_consumption: "",
      tariffs: [],
    }));
    const storage = compareWithStorage(callWS, "entry");
    await vi.waitFor(() => expect(storage.status.value).toBe("ready"));
    storage.changed();
    expect(callWS).toHaveBeenCalledOnce();

    storage.dispose();
    expect(callWS).toHaveBeenCalledTimes(2);
    expect(callWS).toHaveBeenLastCalledWith({
      type: "sax_power/dashboard/tariff_comparison/save",
      entry_id: "entry",
      revision: "1",
      annual_consumption: "2000",
      tariffs: [tariff],
    });
  });

  it.each(["conflict", "failed"])(
    "does not submit a later edit after leaving if the first write returns %s",
    async (code) => {
      let fail!: (reason: unknown) => void;
      const callWS = vi
        .fn()
        .mockResolvedValueOnce({
          revision: "1",
          annual_consumption: "",
          tariffs: [],
        })
        .mockImplementationOnce(
          () =>
            new Promise((_, reject) => {
              fail = reject;
            }),
        );
      const storage = compareWithStorage(callWS, "entry");
      await vi.waitFor(() => expect(storage.status.value).toBe("ready"));
      storage.changed();
      await vi.waitFor(() => expect(callWS).toHaveBeenCalledTimes(2));
      storage.changed();
      storage.dispose();

      fail({ code });
      await Promise.resolve();
      expect(callWS).toHaveBeenCalledTimes(2);
    },
  );

  it.each(["saved", "failed"])(
    "reads after the departing panel's final write is %s on the same connection and entry",
    async (outcome) => {
      const connection = {
        connected: true,
        subscribeMessage: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      };
      let release!: () => void;
      const response = new Promise<void>((done) => {
        release = done;
      });
      let writes = 0;
      const snapshot = { revision: "0", annual_consumption: "", tariffs: [] };
      const callWS = vi.fn(
        async (message: Readonly<Record<string, unknown>>) => {
          if (message.type === "sax_power/dashboard/tariff_comparison/save") {
            if (++writes === 1) {
              await response;
              if (outcome === "failed") throw new Error("write failed");
            }
            expect(message.revision).toBe(snapshot.revision);
            snapshot.revision = String(writes);
            snapshot.annual_consumption = String(message.annual_consumption);
          }
          return { ...snapshot };
        },
      );
      const first = compareWithStorage(callWS, "entry", connection);
      await vi.waitFor(() => expect(first.status.value).toBe("ready"));
      first.changed();
      await vi.waitFor(() => expect(writes).toBe(1));
      first.changed();
      first.dispose();

      const reopened = compareWithStorage(callWS, "entry", connection);
      compareWithStorage(callWS, "other-entry", connection);
      compareWithStorage(callWS, "entry", { ...connection });
      expect(callWS).toHaveBeenCalledTimes(4);
      expect(reopened.restore).not.toHaveBeenCalled();
      release();

      await vi.waitFor(() => expect(reopened.restore).toHaveBeenCalledOnce());
      expect(reopened.restore.mock.calls[0]![0].revision).toBe(
        outcome === "saved" ? "2" : "0",
      );
    },
  );

  it("waits for a confirmed conflict retry before reopening the comparison", async () => {
    const connection = {
      connected: true,
      subscribeMessage: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    };
    const stored = { revision: "1", annual_consumption: "3000", tariffs: [] };
    const saved = {
      revision: "2",
      annual_consumption: "2000",
      tariffs: [tariff],
    };
    let release!: () => void;
    const callWS = vi
      .fn()
      .mockResolvedValueOnce({
        ...stored,
        revision: "0",
        annual_consumption: "",
      })
      .mockRejectedValueOnce({ code: "conflict" })
      .mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            release = () => resolve(stored);
          }),
      )
      .mockResolvedValue(saved);
    const first = compareWithStorage(callWS, "entry", connection);
    await vi.waitFor(() => expect(first.status.value).toBe("ready"));
    first.changed();
    await vi.waitFor(() => expect(first.status.value).toBe("conflict"));
    first.retry();
    first.dispose();
    const reopened = compareWithStorage(callWS, "entry", connection);
    expect(callWS).toHaveBeenCalledTimes(3);

    release();
    await vi.waitFor(() => expect(reopened.restore).toHaveBeenCalledOnce());
    expect(callWS).toHaveBeenNthCalledWith(
      4,
      expect.objectContaining({
        type: "sax_power/dashboard/tariff_comparison/save",
        revision: stored.revision,
        annual_consumption: saved.annual_consumption,
      }),
    );
    expect(callWS).toHaveBeenNthCalledWith(5, {
      type: "sax_power/dashboard/tariff_comparison/get",
      entry_id: "entry",
    });
    expect(reopened.restore.mock.calls[0]![0].revision).toBe(saved.revision);
  });

  it.each(["", "3000"])(
    "flushes an edit made during the initial read only if the stored comparison is empty (%j)",
    async (storedConsumption) => {
      let respond!: (snapshot: unknown) => void;
      const snapshot = {
        revision: "1",
        annual_consumption: storedConsumption,
        tariffs: [],
      };
      const callWS = vi
        .fn()
        .mockImplementationOnce(
          () =>
            new Promise((resolve) => {
              respond = resolve;
            }),
        )
        .mockResolvedValueOnce({
          ...snapshot,
          revision: "2",
          annual_consumption: "2000",
          tariffs: [tariff],
        });
      const storage = compareWithStorage(callWS, "entry");
      storage.changed();
      storage.dispose();
      expect(callWS).toHaveBeenCalledOnce();

      respond(snapshot);
      await Promise.resolve();
      expect(storage.restore).not.toHaveBeenCalled();
      expect(callWS).toHaveBeenCalledTimes(storedConsumption ? 1 : 2);
      if (!storedConsumption) {
        expect(callWS).toHaveBeenLastCalledWith(
          expect.objectContaining({
            type: "sax_power/dashboard/tariff_comparison/save",
            revision: "1",
            annual_consumption: "2000",
          }),
        );
      }
    },
  );

  it("keeps the input available when the device responds with invalid data", async () => {
    const callWS = vi.fn(async () => ({ revision: "1", tariffs: [null] }));
    const storage = compareWithStorage(callWS, "entry");
    await vi.waitFor(() => expect(storage.status.value).toBe("loadError"));
    expect(storage.restore).not.toHaveBeenCalled();
  });

  it("does not use transport in a standalone calculator", () => {
    const callWS = vi.fn();
    const storage = compareWithStorage(callWS);
    storage.changed();
    expect(storage.status.value).toBe("local");
    expect(callWS).not.toHaveBeenCalled();
  });
});
