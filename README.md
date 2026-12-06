# PEMBURU KOMET v3 — @climaxku

[![Make.fun](https://make.fun/badge/best-space-exploration-game-20261204-1200.svg)](https://make.fun/c/best-space-exploration-game-20261204-1200)
[![Rank](https://make.fun/badge/best-space-exploration-game-20261204-1200/Climaxcuy/space-comet-climaxku/rank.svg)](https://make.fun/c/best-space-exploration-game-20261204-1200)
[![Reward](https://make.fun/badge/best-space-exploration-game-20261204-1200/Climaxcuy/space-comet-climaxku/reward.svg)](https://make.fun/c/best-space-exploration-game-20261204-1200)

Game eksplorasi luar angkasa orisinal untuk bounty **best-space-exploration-game-20261204-1200**
($175, Top 50 dibayar). Dibangun segar di sesi ini, tanpa menyalin ronde lama.

## Cerita

Kapal **LAYANG** berburu **komet SISIR** — komet berekor es 12 km yang melintas
sistem **KERRA**, planet bercincin berpijar dengan dua bulan. Fuel dan waktu misi
membuat setiap rute jadi keputusan: manfaatkan **busur slingshot** KERRA untuk
menghemat fuel, docking di **EMBER-4** untuk mengisi ore, dan scan komet sebelum
ekornya lewat.

## Cara main

Buka `game/index.html` di desktop Chrome (tanpa network, semua file lokal).

- **WASD / panah** — thrust (fuel terkuras, kapal drift)
- **Spasi** — scan: cincin scan menjawab, discovery mendarat
- **D** — docking bila dekat EMBER-4
- **Klik** — tetapkan tujuan, kapal belok pelan ke sana

HUD lengkap di setiap frame: bar atas (FUEL / ORE / SKOR), **peta mini** sistem
KERRA di pojok kanan atas, **panel WAKTU** misi di pojok kanan bawah, dan
**LOG PENEMUAN** di kiri. Perbaikan v3: peta mini dan panel WAKTU diparkir di
langit kosong — keduanya **tidak menutupi bagian mana pun dari planet KERRA** —
dan komet SISIR selalu utuh di dalam frame, tidak terpotong tepi bawah.

## Dua varian

- **Varian A — komet sebagai hero (YANG DIKIRIM):** SISIR melintas dengan ekor
  panjang menyeberang langit atas, LAYANG mendekati docking. Komposisi diagonal
  lebih dinamis; komet 12 km terbaca sebagai peristiwa utama frame.
- **Varian B — slingshot sebagai hero:** busur orbit putus-putus mengelilingi
  KERRA, LAYANG menunggangi puncak busur. Kometnya kecil di kanan bawah dan
  kurang terbaca sebagai hero — kalah dari A, tidak dikirim.

## Struktur source (satu tugas jelas per file)

| File | Tugas |
| --- | --- |
| `game/index.html` | Halaman game, canvas 1280×800 |
| `game/src/config.js` | Konstanta + geometri layar + penjaga panel-vs-KERRA |
| `game/src/random.js` | RNG deterministik (mulberry32), bintang & nebula |
| `game/src/world.js` | Keadaan dunia: planet, komet, kapal, log, skor |
| `game/src/render.js` | Menggambar langit, planet, komet, kapal |
| `game/src/hud.js` | Bar atas, peta mini, panel WAKTU, log penemuan |
| `game/src/input.js` | Keyboard/mouse + fisika thrust & drift |
| `game/src/shots.js` | Preset screenshot deterministik (`?shot=`, `?variant=`) |
| `game/src/audio.js` | Bunyi WebAudio tanpa aset |
| `game/src/main.js` | Boot: mode shot (satu frame) / mode main (loop) |

## Hand-in

`main.ts` (Node 22, stdlib saja) menyalin `game/` + `screenshots/` ke
`MAKEFUN_OUTPUT_DIR` dan menulis `dossier.json` via `vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots (tepat 4, render nyata dari kode game sendiri): `1-cover.jpg`
(cover), `2-play.jpg`, `3-log.jpg`, `4-map.jpg`.

## Lisensi

MIT — lihat `LICENSE`.
