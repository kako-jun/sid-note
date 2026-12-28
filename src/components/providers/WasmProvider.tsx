"use client";

import { initSidFret } from "@/utils/wasmLoader";
import React from "react";

const WasmContext = React.createContext(false);

export function useWasmReady(): boolean {
  return React.useContext(WasmContext);
}

export default function WasmProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  const [attempt, setAttempt] = React.useState(0);

  React.useEffect(() => {
    let cancelled = false;
    initSidFret()
      .then(() => {
        if (!cancelled) setReady(true);
      })
      .catch((err) => {
        // 初期化に失敗したまま Loading で固まらないよう、エラーと再試行を出す
        console.error("sid-fret WASM の初期化に失敗しました", err);
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  if (failed && !ready) {
    return (
      <section>
        <p>音源エンジン（WASM）の読み込みに失敗しました。</p>
        <button
          style={{ cursor: "pointer" }}
          onClick={() => {
            setFailed(false);
            setAttempt((n) => n + 1);
          }}
        >
          再試行
        </button>
      </section>
    );
  }

  return <WasmContext.Provider value={ready}>{children}</WasmContext.Provider>;
}
