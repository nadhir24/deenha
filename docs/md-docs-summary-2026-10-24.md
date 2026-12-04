# Ringkasan & Status 2 Dokumen MD di Repo DEENHA

- **Tanggal**: 2026-10-24
- **Disusun oleh**: Hermes Agent (sesi desktop), berdasarkan pembacaan file + verifikasi kode & git log
- **Terkait**: `docs/ui-ux-scan-report-2026-10-24.md`

---

## 1. `.agent/prompts/deenha-world-series.md`

### Apa ini
**Master one-shot prompt** (780 baris) buatan **Nadhir (nadhir24)** — dokumen instruksi yang di-paste ke AI coding agent (Claude Code, Codex, Cursor, dll) untuk mendorong penuh redesain deenha.com menjadi showroom interaktif **"DEENHA World Series"**. Ini *prompt kerja*, bukan kode dan bukan desain murni.

### Tugasnya
1. **Redesign jadi "dunia" interaktif**: loading screen 0–100% (aset nyata, target 3–5 detik, fallback statis + reduced-motion), lalu showroom entrance dengan figur model/editorial tengah + 3 portal: **Heritage Textile Worlds / New Series / Abstract New Arrivals**.
2. **Isi tiga dunia**:
   - Heritage: Songket, Parang, Lombok, Kawung, Borneo — masing-masing punya hero media, editorial intro, gallery, spesifikasi, product card, CTA Shopee/Tokopedia. **Songket = flagship** dengan scroll-scrub video (`songket-scroll-hero.mp4`, fallback bertingkat).
   - New Series: Hagia Sophia + Cairo — konteks faktual dipisah dari interpretasi kreatif; dilarang ngarang sejarah.
   - Abstract: New Arrival pakai placeholder yang bisa diganti.
3. **Scope launch**: hanya **Scarves** tampil publik; kategori lain (Dailywear, Instant Hijab, Pashmina, Prayset, Privé Deenha) wajib hidden tapi **bisa di-toggle lewat Site Editor** tanpa ubah kode.
4. **Design token eksplisit**: palet 14 warna (`--ink: #1D1B19`, `--muted-gold: #B59A62`, dst), font **Cormorant Garamond** (display) + Inter (interface), skala type & spacing 4px.
5. **Route** `/world`, `/world/heritage(/songket|parang|lombok|kawung|borneo)`, `/world/new-series(/hagia-sophia|cairo)`, `/world/abstract` — disesuaikan dengan router yang ada.
6. **Performa** (LCP mobile < 2,5s, JS < 250KB gzip, Lighthouse 85+), **aksesibilitas** (semantic HTML, keyboard, target sentuh 44px, no hover-only), komponen reusable (WorldLoader, WorldPortal, ScrollStory, dll), tracking event `marketplace_click`.
7. **Definition of Done ketat**: build `npm run build` lolos, test lolos, app dijalankan & dicek visual — dilarang klaim selesai dari plan/mockup. Aturan keras: no invented history, no Supabase egress, no secret exposure.

### Sudah dilakukan? — **YA, sekitar 70–80% (inti sudah live)**

Bukti ✅:
- Git log: `e8e5c3b chore: launch World Series experience`, `17a6adf feat(proto): ... Songket scroll-scrub video prototype`, `c091971 feat(world): character select 3D carousel`, `43abc4e fix(world): unlock showcase, fill heritage/cities media, mobile hero`.
- Landing `/` → `src/components/world/WorldSeriesHome.tsx` dengan loader progress 0–100% nyata (state `progress`, aria-label "Preparing DEENHA World Series, {progress}%").
- Route `/world`, `/world/:group`, `/world/:group/:slug` + `WorldPage` / `WorldCollectionPage` / `WorldDetailPage`.
- `src/data/worldSeries.ts` memakai aset Songket persis sesuai prompt (`SONGKET_VIDEO`, IMG_6370–6379 dari folder Warisan Nusantara).
- `SiteEditor.tsx` punya panel **"World Series Visibility"** (toggle per group/collection) → sistem visibility sesuai spec.
- Tracking `marketplace_click` ada di `src/lib/analytics.ts` dan dipakai di `WorldDetailPage`.
- Token sebagian ada: `--world-ink: #1D1B19` ✓, `--world-gold: #B59A62` ✓ (nilai persis, nama var sedikit beda).

Belum / penyimpangan ⚠️:
- **Font**: spec Cormorant Garamond → realita **Playfair Display** (`tailwind.config.js`).
- **Palette**: hanya sebagian; `WorldSeriesHome` masih hardcode `#0b0b0c` / `#c9a227` — total **4 varian emas** berbeda (temuan [A] scan UI/UX).
- **Aksesibilitas**: overlay tanpa `role="dialog"`/Escape/focus trap; Quick View & aksi admin hover-only (temuan [B], [C]).
- **i18n**: copy landing & navLinks sebagian hardcoded (temuan [A]).
- **Build & tests belum terverifikasi** di mesin ini — `node_modules` belum diinstall (`tsc is not recognized`), jadi kriteria DoD "build passes, tests pass" belum kebukti.
- Rute literal `/world/heritage/songket` belum ada (pakai pola `:group/:slug` — prompt sendiri mengizinkan adaptasi router, jadi bukan pelanggaran).

---

## 2. `docs/heritage-asset-system-design.md`

### Apa ini
**Dokumen desain/spesifikasi** (bukan prompt perintah) untuk membangun **library aset visual** reusable bagi 5 heritage: Songket, Parang, Lombok, Kawung, Borneo. Prinsip intinya: **video adalah output hilir** — produksi unit utama adalah aset diam (stills) yang di-approve dulu, baru dianimasikan.

### Tugasnya
1. **Struktur folder** `heritage/{slug}/` berisi: `references/`, `stills/{scarf-form,hijab-style,character,textile,micro,environment,motion}/`, `videos/`, `posters/`, `metadata/` + **asset bible** per heritage (motif, palet, behavior kain, lighting, allowed/forbidden).
2. **Production matrix**: 7 kategori × 6 kandidat = **42 still per heritage (210 total)** → hasil review → ± **7 motion clips per heritage (35 total)**. Pilot **Songket** dulu, lalu replikasi.
3. **Pembagian tool**: Higgsfield (master character/Soul ID, still exploration, storyboard), Seedance (image-to-video dari still yang approved — dilarang mengubah identitas textile), Website (hanya tipografi/caption/CTA — video tanpa teks/logo), Kimi K3 (caption bilingual JSON terakhir, setelah visual final).
4. **Reference policy**: jangan pernah feed semua aset sekaligus; pilih referensi sesuai tujuan shot. Master character yang sama mengikat kelima seri. Status output: `draft / review / approved / rejected / final`.
5. **Acceptance gates**: tolak output yang drift (motif, warna, wajah, tangan, proporsi scarf), teks/logo/watermark, hard cut, kamera cepat, prop budaya acak, simbol karangan, glitter berlebih, imaji iklan generik. Satu heritage baru dianggap selesai bila 42 still ter-review, referensi hero/detail/model terpilih, 7 motion clip layak, poster, dan manifest lengkap.
6. **Extend data shape website** di `worldSeries.ts`: field `assets: { references, scarfForm, hijabStyles, characterShots, textileDetails, macroShots, environments, motionClips, posters }`.
7. **Delivery order**: (1) audit & label referensi, (2) asset bible + master character Songket, (3) still matrix Songket, (4) animasi Seedance, (5) validasi naming/manifest/mapping website, (6) ulangi untuk 4 heritage lain, (7) caption prompt Kimi K3.

### Sudah dilakukan? — **BELUM, masih ~10–15% (tahap desain + awal produksi)**

Bukti:
- ✅ Desain + prompt pack selesai: 1 commit `983267b docs(heritage): add soul-id refs, asset system design, prompt pack` (bersama `docs/heritage-character-prompt-pack.md`).
- ✅ Sebagian langkah 2 (master character): `heritage/character/soul-id/` berisi **12 foto** (ground truth tier1 + hasil lolos tier2/tier3).
- ❌ Struktur `heritage/{slug}/` per koleksi: **belum ada** — `heritage/` isinya cuma `character/`.
- ❌ Asset bible, manifest, marker status review: file tidak ditemukan.
- ❌ 42 still/heritage atau 35 motion clips: **nol** — `worldSeries.ts` masih memakai gallery lama (6 gambar per seri, total 18 `IMG_`).
- ❌ Data shape `assets: {...}`: belum di-extend (grep kosong).
- ❌ Pipeline Seedance / Kimi K3: belum ada jejak di repo.

---

## Kesimpulan

| Dokumen | Jenis | Status |
|---|---|---|
| `.agent/prompts/deenha-world-series.md` | Prompt kerja redesain | **~70–80% dikerjakan** — World Series live; sisa font/palette/a11y/i18n + verifikasi build-test |
| `docs/heritage-asset-system-design.md` | Desain sistem aset | **~10–15%** — baru dokumen + 12 foto Soul ID; langkah 3–7 belum mulai |

**Pekerjaan terbengkalai siap dilanjut**: (a) `npm install` + `npm run build` + `npm test`, (b) perbaikan P0 scan UI/UX (badge overlap, hover-only, dialog semantics), (c) eksekusi heritage asset system mulai langkah 1–3 untuk Songket.
