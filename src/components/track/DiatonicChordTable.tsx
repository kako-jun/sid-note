"use client";

import DiatonicChordTableBase from "@/components/track/DiatonicChordTableBase";
import { getScaleDiatonicChords, romanNumeralHarmonyInfo } from "@/utils/wasmLoader";
import React from "react";

export type DiatonicChordTableProps = {
  scaleKey: string;
};

const DiatonicChordTable: React.FC<DiatonicChordTableProps> = ({ scaleKey }) => {
  return (
    <DiatonicChordTableBase
      scaleKey={scaleKey}
      getChords={getScaleDiatonicChords}
      harmonyInfo={romanNumeralHarmonyInfo}
      rowLabel="Diatonic Chord"
      cellStyle={{
        paddingTop: 4,
        lineHeight: 1,
        fontSize: "0.75rem",
      }}
    />
  );
};

export default DiatonicChordTable;
