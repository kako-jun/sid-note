/**
 * ダイアトニックコード表（通常版 / 7th版）の描画テスト。
 * 共通化した DiatonicChordTableBase 経由で、両版の差分
 * （ラベル・コード一覧・セルの交互クラス）が保たれることを確認する。
 */
jest.mock("@/utils/wasmLoader", () => ({
  getChordPositions: jest.fn(() => [
    { string: 4, fret: 3, pitch: "C3", interval: "1" },
    { string: 3, fret: 2, pitch: "E3", interval: "3" },
  ]),
  getScaleDiatonicChords: jest.fn(() => ["C", "Dm"]),
  getScaleDiatonicChordsWith7th: jest.fn(() => ["CM7", "Dm7"]),
  romanNumeralHarmonyInfo: jest.fn(() => ({ roman: "I", desc: "トニック" })),
  romanNumeral7thHarmonyInfo: jest.fn(() => ({ roman: "Imaj7", desc: "トニック7" })),
}));

jest.mock("@/utils/noteSoundPlayer", () => ({
  playChord: jest.fn(),
  playNoteSound: jest.fn(),
}));

jest.mock("@/components/common/PopupOnClick", () => ({
  __esModule: true,
  default: ({ trigger, popup }: { trigger: React.ReactNode; popup: React.ReactNode }) => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const ReactLocal = require("react");
    return ReactLocal.createElement("div", null, trigger, popup);
  },
}));

jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: Record<string, unknown>) => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const ReactLocal = require("react");
    return ReactLocal.createElement("img", props);
  },
}));

import DiatonicChord7thTable from "../DiatonicChord7thTable";
import DiatonicChordTable from "../DiatonicChordTable";
import React from "react";
import { renderToString } from "react-dom/server";

describe("DiatonicChordTable（通常版）", () => {
  it("ラベルとダイアトニックコードを描画する", () => {
    const html = renderToString(<DiatonicChordTable scaleKey="C" />);
    expect(html).toContain("Diatonic Chord");
    expect(html).toContain(">C</button>");
    expect(html).toContain(">Dm</button>");
    expect(html).not.toContain("diatonic-chord-mobile-odd");
  });
});

describe("DiatonicChord7thTable（7th版）", () => {
  it("ラベルと7thコード、交互クラスを描画する", () => {
    const html = renderToString(<DiatonicChord7thTable scaleKey="C" />);
    expect(html).toContain(">7th</td>");
    expect(html).toContain(">CM7</button>");
    expect(html).toContain(">Dm7</button>");
    expect(html).toContain("diatonic-chord-mobile-even");
    expect(html).toContain("diatonic-chord-mobile-odd");
  });
});
