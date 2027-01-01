# sid-note

<p>
  <a href="https://nostalgic.llll-ll.com"><img src="https://api.nostalgic.llll-ll.com/visit?action=increment&id=github-f0208dbb&format=image&theme=github" alt="Visitors" align="middle"></a>
  <a href="https://nostalgic.llll-ll.com/yokoso"><img src="https://api.nostalgic.llll-ll.com/yokoso?action=get&id=github-f0208dbb&format=image" alt="Welcome" align="middle"></a>
</p>

A bass guitar fingering viewer that shows lines more concretely than TAB.

## Features

- Fretboard visualization
- Music theory integration
- Multiple fingering candidates
- Circle of fifths / harmony views
- Music theory powered by Rust/WASM (`sid-fret`)

## Local development

`sid-note` depends on sibling repo `sid-fret` (its WASM package is referenced
as `file:../sid-fret/pkg`, so the package must be built before `npm ci`).
Building the package requires a Rust toolchain and `wasm-pack`
(see `docs/platforms.md` for installation).

```bash
git clone git@github.com:kako-jun/sid-note.git
git clone git@github.com:kako-jun/sid-fret.git

cd sid-fret
npm run build:wasm

cd ../sid-note
npm ci
npm run dev
```

## Tests

```bash
npm run lint
npm run typecheck
npm test
```

The Rust side lives in the `sid-fret` repo; run its tests there
(`cd ../sid-fret && cargo test`).

## Cloudflare Pages build

`main` is the new WASM / reboot version. Keep the old site only as a comparison URL.

Use this build command for GitHub-linked Cloudflare Pages:

```bash
npm run build:cloudflare
```

The build follows the same pattern as `orber`:

- install Rust toolchain if missing
- install `wasm-pack` if missing
- clone `sid-fret` when the sibling repo does not exist
- build the WASM package on the fly
- run `npm ci` and `npm run build`

### Suggested Pages setup

- Production branch: `main`
- Build command: `npm run build:cloudflare`
- Build output directory: `out`
- Framework preset: none (custom)

Optional comparison site:

- Branch: `legacy-pre-wasm-main`
- Domain: `legacy.sid-note.llll-ll.com`

If you want to pin another `sid-fret` revision, change `sid-fret.ref` or set
`SID_FRET_REF` in Cloudflare Pages environment variables.

## License

MIT
