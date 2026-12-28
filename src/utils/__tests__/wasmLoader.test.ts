/**
 * wasmLoader の型付きラッパーのテスト。
 * sid-fret（wasm）の戻り値は `any` 宣言のため、境界で ChordPosition[] として
 * 受けられていることと、引数の受け渡しを確認する。
 */
jest.mock("sid-fret", () => ({
  __esModule: true,
  default: jest.fn(),
  get_chord_positions: jest.fn(),
  get_chord_positions_with_tuning: jest.fn(),
}));

import { get_chord_positions, get_chord_positions_with_tuning } from "sid-fret";
import { getChordPositions, getChordPositionsWithTuning } from "../wasmLoader";

const mockPositions = [
  { string: 4, fret: 3, pitch: "C3", interval: "1" },
  { string: 3, fret: 2, pitch: "E3", interval: "3" },
  { string: 2, fret: 0, pitch: "G3", interval: "5" },
];

describe("getChordPositions", () => {
  it("wasm の戻り値をそのまま ChordPosition[] として返す", () => {
    (get_chord_positions as jest.Mock).mockReturnValue(mockPositions);
    const result = getChordPositions("C");
    expect(get_chord_positions).toHaveBeenCalledWith("C");
    expect(result).toEqual(mockPositions);
    expect(result[0]).toEqual({ string: 4, fret: 3, pitch: "C3", interval: "1" });
  });

  it("チューニング指定版も同様に委譲する", () => {
    (get_chord_positions_with_tuning as jest.Mock).mockReturnValue(mockPositions);
    const result = getChordPositionsWithTuning("C", "bass_4");
    expect(get_chord_positions_with_tuning).toHaveBeenCalledWith("C", "bass_4");
    expect(result).toEqual(mockPositions);
  });
});
