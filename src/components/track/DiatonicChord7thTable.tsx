"use client";

import DiatonicChordTableBase from "@/components/track/DiatonicChordTableBase";
import { getScaleDiatonicChordsWith7th, romanNumeral7thHarmonyInfo } from "@/utils/wasmLoader";
import React from "react";

export type DiatonicChord7thTableProps = {
  scaleKey: string;
};

const DiatonicChord7thTable: React.FC<DiatonicChord7thTableProps> = ({ scaleKey }) => {
  return (
    <DiatonicChordTableBase
      scaleKey={scaleKey}
      getChords={getScaleDiatonicChordsWith7th}
      harmonyInfo={romanNumeral7thHarmonyInfo}
      rowLabel="7th"
      cellStyle={{
        fontSize: "0.75rem",
      }}
      cellClassName={(index) => (index % 2 === 1 ? "diatonic-chord-mobile-odd" : "diatonic-chord-mobile-even")}
    />
  );
};

export default DiatonicChord7thTable;
