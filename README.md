# fern-v1

Archived static capture of **fern v1** — the pre-acquisition fern, from before `4xmq/akane/rah` bought cherri and reskinned cherri v3 into fern v2 (`BRAND=fern`). This is the genuinely-different earlier build, reassembled from two old asset dumps.

## What's in here

- **Frontend + decoy** — a Vite SPA (`assets/mhxr-*` chunks, entry `assets/mhxr-e-BQkQz3Yz.js`) wrapped in a "HistoryClass" edu decoy (`index.html`).
- **Scramjet v1 engine** — the in-browser proxy runtime (`pjcm/`, `yliq/worker.js`, `yowqhf.js`, `zsrl/`).
- **UV (Ultraviolet) assets** — a second engine's pieces: service worker `xmu/dvbu.sw.js`, transport `umsw/wygh.wasm.wasm`, client `xmu/dvbu.*`, and `assets/kspy-*` chunks.
- `_external/` — mirrored third-party deps (ad/analytics SDKs), not required to boot.

## How far it boots

Served as a static site, it gets surprisingly far:

- ✅ Decoy shell renders ("HistoryClass"), SPA mounts, proxy iframe + "Browser Controls" bar appear.
- ✅ **Scramjet v1 controller initializes** (console: *"you are using the last version of scramjet v1, please upgrade to v2"*).
- ❌ Service worker won't register — the SW bundle `/lvt/iuud.bundle.js` is **missing from both dumps**.
- ❌ No wisp backend, so no actual proxying even with the SW.

So: UI + engine init work; proxying is blocked on one missing SW bundle and the absent backend. One file short of a live demo.

## Run

```bash
python3 -m http.server 8000   # or any static server at repo root
# open http://localhost:8000/
```

Ads/analytics (lumin, GTM, `js.rev.iq`, Cloudflare insights, abdct) are external and will just fail — harmless.

---

Historical archive of a now-defunct build, kept for reference.
