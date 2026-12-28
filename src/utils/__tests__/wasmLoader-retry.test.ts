/**
 * initSidFret の失敗時リトライのテスト（モジュール状態を分けるため別ファイル）。
 * 初期化に失敗しても Promise が破棄され、次回呼び出しで再試行できること。
 */
jest.mock("sid-fret", () => ({
  __esModule: true,
  default: jest.fn(),
  get_chord_positions: jest.fn(),
  get_chord_positions_with_tuning: jest.fn(),
}));

import initWasm from "sid-fret";
import { initSidFret, isSidFretReady } from "../wasmLoader";

const mockInit = initWasm as unknown as jest.Mock;

describe("initSidFret の失敗時", () => {
  it("失敗したら ready にならず、次回呼び出しで再試行できる", async () => {
    mockInit.mockRejectedValueOnce(new Error("wasm load failed"));
    await expect(initSidFret()).rejects.toThrow("wasm load failed");
    expect(isSidFretReady()).toBe(false);

    mockInit.mockResolvedValueOnce(undefined);
    await expect(initSidFret()).resolves.toBeUndefined();
    expect(mockInit).toHaveBeenCalledTimes(2);
    expect(isSidFretReady()).toBe(true);
  });
});
