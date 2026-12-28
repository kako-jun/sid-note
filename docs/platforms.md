# 動作環境とデプロイ

## ブラウザ

モダンブラウザであれば動作する。
Canvas API を使用しているため、IE などのレガシーブラウザは非対応。

Windows 環境では線の太さを自動調整する処理が含まれている（`navigator.userAgent` で判定）。

## ローカル開発

依存する sibling リポジトリ `sid-fret` の WASM パッケージを先にビルドしてから：

```bash
cd sid-fret
npm run build:wasm

cd ../sid-note
npm ci
npm run dev
```

`http://localhost:3000` で開発サーバーが起動する。

テストの実行：

```bash
# Lint / 型チェック / TypeScript テスト（Jest）
npm run lint
npm run typecheck
npm test

# Rust テストは sid-fret リポジトリ側で実行する
cd ../sid-fret && cargo test
```

## Cloudflare Pages

本番は Cloudflare Pages にデプロイする。ビルドコマンドは `npm run build:cloudflare`
（`scripts/cloudflare-build.sh` が sid-fret の clone・WASM ビルド・`npm ci`・
`npm run build` をまとめて行う）。出力ディレクトリは `out`（静的エクスポート）。

## WASM ビルド

音楽理論の計算は Rust 製ライブラリ `sid-fret` を WASM 化して使う
（`file:../sid-fret/pkg` として参照）。パッケージのビルドには `wasm-pack` が必要：

```bash
# wasm-pack のインストール
curl https://rustwasm.github.io/wasm-pack/installer/init.sh -sSf | sh

# WASM ビルド（sid-fret リポジトリで）
cd sid-fret
npm run build:wasm
```
