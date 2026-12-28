# sid-note TODOリスト

最終更新: 2026-12-28

## 🎯 現在の状態: WASM 統合完了・本番公開中

音楽理論の計算は Rust 製ライブラリ `sid-fret`（独立リポジトリ）を WASM 化して
利用している。sid-note 本体は `file:../sid-fret/pkg` でそのパッケージに依存し、
Cloudflare Pages で公開中。

---

## ✅ 完了タスク

### Phase 1〜3: Rust 移植とテスト（〜2025-11）
- [x] Rust プロジェクトセットアップ（当時は `rust-music/`、現 `sid-fret`）
- [x] 音楽理論関数の移植（note / chord / scale / harmony / chromatic / alias）
- [x] Rust・TypeScript テスト作成とデグレチェック

### Phase 4: WASM 統合
- [x] `wasm-pack` で `pkg/` を生成し、Next.js から WASM 関数を呼び出す
- [x] 初期化の一元管理（`src/utils/wasmLoader.ts` / `WasmProvider`）
- [x] TypeScript 実装の音楽理論ユーティリティを WASM 呼び出しに置き換え

### ライブラリ分離
- [x] Rust ライブラリを `sid-fret` 独立リポジトリに分離
- [x] sid-note 本体はパッケージに依存する形に変更

### 基盤整備（Issue #52、2026-12）
- [x] CI で lint・型チェック・テスト・ビルド＋ sid-fret の cargo test を回す
- [x] jest で .tsx のコンポーネントテストが書ける状態にする
- [x] 型エラー是正と `next.config.ts` の ignore 系フラグ撤去
- [x] 不要物の削除（Dockerfile / compose.yaml / nginx.conf / `rust-music/` 残置分）
- [x] WasmProvider の初期化失敗時のエラー表示と再試行
- [x] DiatonicChordTable / DiatonicChord7thTable の共通化

---

## 📋 残タスク

### テストカバレッジ向上
- [ ] React コンポーネントのテスト拡充
- [ ] sid-fret 側のエッジケーステスト追加（特殊なコード名、異名同音パターン）

### ドキュメント整備
- [ ] README.md の拡充（スクリーンショット、使い方ガイド、FAQ）
- [ ] コントリビューションガイド
- [ ] アーキテクチャ図の作成

### パフォーマンス最適化
- [ ] TypeScript 実装（旧）と WASM 実装のベンチマーク比較
- [ ] WASM バンドルサイズ削減の検討

### UI/UX 改善
- [ ] レスポンシブデザインの改善
- [ ] ダークモード対応
- [ ] アクセシビリティ向上（ARIA 属性）

### 機能追加
- [ ] ギター対応（6弦）・ウクレレ対応（4弦）・5弦ベース対応
- [ ] カスタムチューニング対応
- [ ] モードスケール対応（Dorian, Phrygian, etc.）
- [ ] テンションノートの表示
- [ ] 代理コードの提案

### ライブラリ公開（sid-fret）
- [ ] npm レジストリへの公開
- [ ] sid-note 本体の依存を npm レジストリ版に切り替える

---

**このTODOリストの管理方法:**
- タスク完了時: `- [ ]` → `- [x]`
- 新規タスク追加: 該当セクションに追記
- 優先度変更: セクション間で移動
