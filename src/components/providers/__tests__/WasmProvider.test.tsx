/**
 * @jest-environment jsdom
 *
 * WasmProvider の描画テスト。
 * - 初期化に失敗したら Loading で固まらず、エラー表示と再試行ボタンが出る
 * - 再試行で初期化が成功したら children が ready 状態になる
 */
jest.mock("@/utils/wasmLoader", () => ({
  initSidFret: jest.fn(),
}));

import WasmProvider, { useWasmReady } from "../WasmProvider";
import { initSidFret } from "@/utils/wasmLoader";
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const mockInit = initSidFret as jest.Mock;

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

function ReadyProbe() {
  const ready = useWasmReady();
  return <span>{ready ? "ready" : "loading"}</span>;
}

describe("WasmProvider", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
    jest.restoreAllMocks();
  });

  it("初期化に失敗したらエラー表示と再試行ボタンが出て、再試行で復旧する", async () => {
    mockInit.mockRejectedValueOnce(new Error("wasm load failed"));
    await act(async () => {
      root.render(
        <WasmProvider>
          <ReadyProbe />
        </WasmProvider>
      );
    });

    // 失敗時は children ではなくエラー表示になる（永久 Loading にならない）
    expect(container.textContent).toContain("読み込みに失敗しました");
    const button = container.querySelector("button");
    expect(button?.textContent).toBe("再試行");

    // 再試行で初期化が成功したら children が ready になる
    mockInit.mockResolvedValueOnce(undefined);
    await act(async () => {
      button?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    expect(mockInit).toHaveBeenCalledTimes(2);
    expect(container.textContent).toContain("ready");
  });

  it("初期化が成功したら children が ready 状態で表示される", async () => {
    mockInit.mockResolvedValueOnce(undefined);
    await act(async () => {
      root.render(
        <WasmProvider>
          <ReadyProbe />
        </WasmProvider>
      );
    });
    expect(container.textContent).toContain("ready");
    expect(container.textContent).not.toContain("読み込みに失敗しました");
  });
});
