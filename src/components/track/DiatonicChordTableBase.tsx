"use client";

import PopupOnClick from "@/components/common/PopupOnClick";
import { getFunctionalHarmonyFilter } from "@/utils/functionalHarmonyFilter";
import { playChord, playNoteSound } from "@/utils/noteSoundPlayer";
import { getChordPositions } from "@/utils/wasmLoader";
import Image from "next/image";
import React from "react";

export type HarmonyInfo = {
  roman: string;
  desc: string;
};

export type DiatonicChordTableBaseProps = {
  scaleKey: string;
  /** 対象スケールのダイアトニックコード一覧を返す */
  getChords: (scaleKey: string) => string[];
  /** 度数（1〜7）からローマ数字と説明を返す */
  harmonyInfo: (degree: number) => HarmonyInfo;
  /** 本体行の先頭セルに出すラベル */
  rowLabel: React.ReactNode;
  /** 本体行のコードセルの style */
  cellStyle: React.CSSProperties;
  /** 本体行のコードセルの className（任意） */
  cellClassName?: (index: number) => string | undefined;
};

/**
 * ダイアトニックコード表の共通実装。
 * 通常版（DiatonicChordTable）と7th版（DiatonicChord7thTable）は
 * コード一覧の取得元・機能和声情報・ラベル・セル装飾だけが違う。
 */
const DiatonicChordTableBase: React.FC<DiatonicChordTableBaseProps> = ({
  scaleKey,
  getChords,
  harmonyInfo,
  rowLabel,
  cellStyle,
  cellClassName,
}) => {
  return (
    <table
      style={{
        marginTop: 16,
        marginLeft: "5%",
        marginRight: "5%",
        width: "90%",
        tableLayout: "fixed",
      }}
    >
      <thead>
        <tr style={{ color: "#888888" }}>
          <td width={100}></td>
          {[1, 2, 3, 4, 5, 6, 7].map((degree) => {
            const functionalHarmony = degree;
            return (
              <td key={degree} style={{ cursor: "pointer", position: "relative" }}>
                <PopupOnClick
                  trigger={
                    <span style={{ fontSize: "0.75rem", whiteSpace: "nowrap" }}>
                      {harmonyInfo(degree).roman}
                    </span>
                  }
                  popup={
                    <>
                      <Image
                        src={`/functional_harmony/${functionalHarmony}.drawio.svg`}
                        alt={`${functionalHarmony}`}
                        width={16}
                        height={16}
                        style={{ filter: getFunctionalHarmonyFilter(functionalHarmony) }}
                      />
                      <span style={{ marginLeft: -4 }}>{harmonyInfo(degree).desc}</span>
                    </>
                  }
                  popupStyle={{
                    padding: "6px 28px 6px 12px",
                  }}
                />
              </td>
            );
          })}
        </tr>
      </thead>
      <tbody>
        <tr>
          <td
            style={{
              color: "#888888",
              fontSize: "0.75rem",
              lineHeight: 1,
            }}
          >
            {rowLabel}
          </td>
          {getChords(scaleKey).map((chord, index) => {
            const chordPitches = Array.from(
              new Set(getChordPositions(chord).map((pos) => pos.pitch.replace(/\d+$/, "")))
            );
            return (
              <td key={index} className={cellClassName?.(index)} style={cellStyle}>
                <PopupOnClick
                  trigger={
                    <button style={{ cursor: "pointer", whiteSpace: "nowrap" }} onClick={() => playChord(chord)}>
                      {chord}
                    </button>
                  }
                  popup={
                    <span>
                      {chordPitches.map((pitch, i) => (
                        <React.Fragment key={pitch}>
                          <button style={{ cursor: "pointer" }} onClick={() => playNoteSound(pitch + "3", 1.5)}>
                            {pitch}
                          </button>
                          {i < chordPitches.length - 1 && ", "}
                        </React.Fragment>
                      ))}
                    </span>
                  }
                />
              </td>
            );
          })}
        </tr>
      </tbody>
    </table>
  );
};

export default DiatonicChordTableBase;
