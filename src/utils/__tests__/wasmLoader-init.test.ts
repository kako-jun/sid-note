/**
 * initSidFret の初期化ガードのテスト（モジュール状態を分けるため別ファイル）。
 * - 並行呼び出しで wasm の初期化は1回だけ走る
 * - 失敗したら次回呼び出しで再試行できる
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

describe("initSidFret", () => {
  it("並行して呼んでも初期化は1回だけ走り、完了後は ready になる", async () => {
    let resolveInit: () => void = () => {};
    mockInit.mockImplementation(
      () =>
        new Promise<void>((resolve) => {
          resolveInit = resolve;
        })
    );

    const p1 = initSidFret();
    const p2 = initSidFret();
    expect(mockInit).toHaveBeenCalledTimes(1);
    expect(isSidFretReady()).toBe(false);

    resolveInit();
    await Promise.all([p1, p2]);
    expect(isSidFretReady()).toBe(true);

    // 完了後の呼び出しは初期化を再実行しない
    await initSidFret();
    expect(mockInit).toHaveBeenCalledTimes(1);
  });
});
