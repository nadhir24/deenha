# PRD — Halaman `/world/heritage` (DEENHA World Series)

- **Proyek**: DEENHA — React 18 + Vite + TypeScript + Tailwind, path `C:/Users/LPA-PKP/deenha`
- **Status dokumen**: DRAFT untuk review user — **belum diimplementasi**
- **Penulis**: agent profile `ui-ux` (Hermes)
- **Referensi**: `.agent/prompts/deenha-world-series.md` (spec master, 780 baris — DESAIN TOKENS bagian 473–535), `docs/ui-ux-scan-report-2026-10-24.md`, `src/data/worldSeries.ts`, `src/components/world/TextileVideo.tsx`, `src/pages/WorldCollectionPage.tsx`
- **Aturan**: dokumen ini adalah *arahan kerja* untuk fase build. Bukan pengganti spec master; kalau konflik, spec master (terutama aturan: no invented history, no Supabase egress, no secret exposure) tetap berlaku.
- **Revisi (hasil review user)**: (1) `songket-scroll-hero.mp4` DITOLAK — semua video PENDING regen Seedance (§6); (2) copywriting lama DITOLAK — prinsip copy baru di §3, slot copy jadi `[COPY PENDING]`; (3) section baru §9 Design Quality Constraints (Taste Skill + Impeccable) sebagai hard gate build.

---

## 1. Tujuan Halaman

Mengubah `/world/heritage` dari **grid 5 kartu koleksi generik** menjadi **satu halaman panjang "full showcase"**: pengalaman scroll naratif sinematik yang memperkenalkan lima koleksi heritage (Songket → Parang → Lombok → Kawung → Borneo) secara berurutan, masing-masing dengan segmen video-scrubbing per koleksi, lalu ditutup dengan spesifikasi produk dan CTA marketplace.

Halaman ini adalah "World 1 — Heritage Textile Worlds" dari spec master, tetapi dipecah pendekatannya: **PRD dulu, build menyusul setelah review** (keputusan user — spec master terlalu besar untuk dijalankan sekaligus).

### Success metrics

| Metrik | Target | Cara ukur |
|---|---|---|
| LCP mobile | < 2.5 dtk | Lighthouse (throttled 4G) |
| LCP desktop | < 2.0 dtk | Lighthouse |
| Lighthouse Performance mobile | ≥ 85 | Lighthouse |
| CLS | < 0.1 | Lighthouse |
| Waktu interaktif segmen scrubbing | 60 fps saat scroll desktop | DevTools Performance, 1x scroll penuh |
| Jumlah video yang aktif bersamaan | 1 (satu) | Inspeksi runtime |
| Pengguna reduced-motion | Melihat konten lengkap (poster + copy + spec + CTA) tanpa animasi | Checklist manual `prefers-reduced-motion` |
| CTA marketplace | 2 CTA per koleksi (Shopee + Tokopedia), tautan kanonik yang ada | Klik manual + cek `marketplace_click` event |

> Catatan jujur: semua angka di atas adalah **target yang harus diuji saat build** — belum ada hasil pengukuran nyata pada saat dokumen ini ditulis.

---

## 2. User Journey (Scroll Narrative)

Perjalanan pengguna adalah satu scroll panjang dengan ritme **"intro → cerita → detail → beli"** yang diulang lima kali, sekali per koleksi:

1. **Tiba di halaman** — melihat Hero Heritage: judul dunia, indeks 5 koleksi (Songket · Parang · Lombok · Kawung · Borneo) sebagai anchor link.
2. **Section Songket** — video sticky mulai; scroll mengendalikan playback (desktop) atau memutar loop/poster (mobile). Judul, eyebrow "Heritage Textile World", dan editorial copy muncul di awal segmen.
3. **Masuk ke tekstur** — scrub membawa kamera dari siluet produk ke close-up motif; copy material/drape menyertai.
4. **Resolusi Songket** — spesifikasi (material, ukuran, finishing, care), kartu/klip produk, CTA Shopee + Tokopedia.
5. **Transisi koleksi** — divider editorial (warna aksen koleksi berikutnya mulai terasa), lalu pola yang sama berulang untuk **Parang → Lombok → Kawung → Borneo**.
6. **Akhir halaman** — "Heritage Index": ringkasan 5 koleksi dengan anchor link balik, CTA terakhir, kembali ke beranda World Series.

Prinsip: pengguna **hanya perlu tahu satu gestur** — scroll. Semua informasi penting (judul, spec, CTA) tetap tercapai bahkan kalau video gagal dimuat.

---

## 3. Struktur Halaman — Section by Section

Urutan koleksi **WAJIB**: Songket → Parang → Lombok → Kawung → Borneo (keputusan user).

**Prinsip copywriting (baru — hasil review user; berlaku untuk SEMUA teks halaman ini):**

- Bahasa Indonesia editorial yang **jujur tentang produk**: tekstur, motif, bahan, cara pakai.
- **TANPA** frasa puitis kosong / condescending. Blacklist (sudah dihapus dari draft ini, **jangan pernah dipakai lagi**): *"Threads of ceremony, translated for today."* dan *"dibaca ulang untuk dipakai setiap hari"*.
- **TANPA** klaim sejarah baru yang tidak didukung (aturan spec master tetap berlaku).
- **TANPA** terjemahan Inggris yang dipaksakan.
- Copy yang belum tersedia → placeholder eksplisit `[COPY PENDING: editorial copy per koleksi dari user]`. **Jangan mengarang copy final di dokumen ini** — copy final disediakan user.

### 3.1 Hero — Heritage World Intro (di atas semua koleksi)

- Breadcrumb: `Home · World Series · Heritage Textile Worlds` (tautan kembali jelas — aksesibilitas: "clear return navigation").
- Judul display: **Heritage Textile Worlds** (font display, `display-lg`).
- Copy pembuka: `[COPY PENDING: editorial copy intro dari user]` — **jangan mengarang copy di dokumen ini**; ikuti prinsip copywriting di atas (fokus produk: tekstur, motif, bahan, cara pakai).
- **Story Progress / Heritage Index**: daftar horizontal 5 anchor (`#songket`, `#parang`, …) + indikator progres scroll (opsional, komponen `StoryProgress` dari spec master).
- Tombol "Jelajahi koleksi" (bukan hover-only, target sentuh ≥ 44px; label final mengikuti user/Site Editor).

### 3.2 Section Koleksi (×5, struktur identik per koleksi)

Setiap section memakai pola scrubbing:

| Segmen | % scroll section | Isi |
|---|---|---|
| A — Intro | 0–20% | Eyebrow (`Heritage Textile World`), judul koleksi (display-lg), tagline `[COPY PENDING: editorial copy per koleksi dari user]` — description lama `worldSeries.ts` ikut DITOLAK, jangan dipakai, video/poster mulai terlihat |
| B — Scrub story | 20–80% | Video sticky-scrub aktif (desktop); copy pendek material/drape/pattern overlay di sisi kiri/kanan (kontras aman, lihat §7) |
| C — Spec + CTA | 80–100% | Spesifikasi (material, measurements, finishing, care — **hanya field yang tersedia**), 1–2 kartu produk/klip galeri, CTA Shopee + Tokopedia |

> Pola 0–20 / 20–80 / 80–100 adalah default. **Songket (flagship) boleh memakai pembagian spes master (0–20 intro, 20–50 galeri, 50–80 scrub, 80–100 spec)** — keputusan detail ada di user saat review; PRD menawarkan default seragam untuk 5 koleksi agar ritme konsisten dan implementasi sederhana.

**Data per koleksi** (dari `src/data/worldSeries.ts`, tidak di-hardcode di komponen):

| Urut | Koleksi | Slug | Aksen (accent) | Aset hari ini |
|---|---|---|---|---|
| 1 | Songket | `songket` | `#B59A62` muted-gold | 6 gambar, **video pending Seedance** (`songket-scroll-hero.mp4` DITOLAK user — dibuang saat build) |
| 2 | Parang | `parang` | `#A9654E` terracotta | 6 gambar, **video pending** |
| 3 | Lombok | `lombok` | `#8A927D` muted-sage | 6 gambar, **video pending** |
| 4 | Kawung | `kawung` | `#718093` dusty-blue | 6 gambar, **video pending** |
| 5 | Borneo | `borneo` | `#27364A` deep-indigo | 6 gambar, **video pending** |

### 3.3 Heritage Index (penutup)

- Grid/list 5 koleksi: thumbnail + judul + tagline + anchor link ke masing-masing section.
- Tautan kembali ke `/` (World Series home) dan ke `/world` bila relevan.
- Bukan grid kartu belanja — tetap terasa editorial.

### 3.4 Transisi antar koleksi

- Divider tipis dengan label archive-label (`02 / PARANG`, dst.) dan pergeseran warna latar mengikuti `accent` koleksi (dari gelap ke gelap — halaman ini konsisten dark `--ink`).
- Transisi halus (fade/scale kecil), **bukan** animasi berat; hormati reduced-motion.

---

## 4. Wireframe (ASCII — alur scroll atas ke bawah)

```
┌────────────────────────────────────────────────────────────────────┐
│ NAVBAR (fixed, existing)                                           │
├────────────────────────────────────────────────────────────────────┤
│ 0. HERO — HERITAGE WORLD INTRO                                     │
│    breadcrumb: Home · World Series · Heritage                      │
│    ┌────────────────────────────────────────────────────────────┐  │
│    │  HERITAGE TEXTILE WORLDS            (display-lg)           │  │
│    │  [COPY PENDING: editorial copy intro dari user] │  │
│    │                                                            │  │
│    │  [ 01 Songket ][ 02 Parang ][ 03 Lombok ][ 04 Kawung ][ 05 Borneo ]  ← anchor │
│    │  [ ↓ Jelajahi koleksi ]                                   │  │
│    └────────────────────────────────────────────────────────────┘  │
│                                                                    │
│ 1. SECTION SONGKET  (min-h ~190dvh, sticky viewport di dalam)      │
│ ┌─ segmen A 0-20% ──────────────────────────────────────────────┐  │
│ │  HERITAGE TEXTILE WORLD / 01                                   │  │
│ │  SONGKET                                                       │  │
│ │  [COPY PENDING: editorial copy koleksi dari user]                  │  │
│ │  [ placeholder: poster + badge "Film coming soon" ]                 │  │
│ └────────────────────────────────────────────────────────────────┘  │
│ ┌─ segmen B 20-80% (sticky) ────────────────────────────────────┐  │
│ │  ┌────────────── video scrub (currentTime ← scroll) ────────┐ │  │
│ │  │  kamera: siluet → tekstur → motif → detail                │ │  │
│ │  └───────────────────────────────────────────────────────────┘ │  │
│ │  copy overlay: [COPY PENDING] (tema: tekstur/motif/cara pakai)       │  │
│ └────────────────────────────────────────────────────────────────┘  │
│ ┌─ segmen C 80-100% ────────────────────────────────────────────┐  │
│ │  SPEC: material | ukuran | finishing | care                    │  │
│ │  [ kartu produk ×2 ]                                           │  │
│ │  [ Shopee ]  [ Tokopedia ]                                     │  │
│ └────────────────────────────────────────────────────────────────┘  │
│ ─ ─ ─ divider: 02 / PARANG (accent #A9654E) ─ ─ ─ ─ ─ ─ ─ ─ ─ ─  │
│ 2. SECTION PARANG   — struktur sama (A/B/C)                        │
│ ─ ─ ─ divider: 03 / LOMBOK  (accent #8A927D) ─ ─ ─ ─ ─ ─ ─ ─ ─ ─  │
│ 3. SECTION LOMBOK   — struktur sama                                │
│ ─ ─ ─ divider: 04 / KAWUNG  (accent #718093) ─ ─ ─ ─ ─ ─ ─ ─ ─ ─  │
│ 4. SECTION KAWUNG   — struktur sama                                │
│ ─ ─ ─ divider: 05 / BORNEO  (accent #27364A) ─ ─ ─ ─ ─ ─ ─ ─ ─ ─  │
│ 5. SECTION BORNEO   — struktur sama                                │
│                                                                    │
│ 6. HERITAGE INDEX (penutup)                                        │
│    ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐                        │
│    │ 01  │ │ 02  │ │ 03  │ │ 04  │ │ 05  │  thumbnail+anchor       │
│    └─────┘ └─────┘ └─────┘ └─────┘ └─────┘                        │
│    [ ← Kembali ke World Series ]                                   │
├────────────────────────────────────────────────────────────────────┤
│ FOOTER (existing)                                                  │
└────────────────────────────────────────────────────────────────────┘

MODE REDUCED-MOTION / VIDEO GAGAL:
┌─ per koleksi ──────────────────────────────────────────────────────┐
│  judul + tagline + poster statis (atau galeri 3 gambar)             │
│  + copy material/drape                                              │
│  + spec + CTA  (semua konten tetap tercapai)                        │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 5. Spesifikasi Teknis Scrubbing

### 5.1 Reuse `TextileVideo.tsx` (extend, jangan duplikat)

`src/components/world/TextileVideo.tsx` hari ini (75 baris) sudah punya fondasi tepat:

- sticky `min-h-[190dvh]` + viewport `sticky top-0 min-h-[100dvh]`
- `useScroll` framer-motion → `currentTime` video (delta > 0.05s), jendela scrub 28%–76% progres section (`(progress − 0.28) / 0.48`)
- `useReducedMotion` → scrub nonaktif
- `IntersectionObserver` → pause video di luar viewport
- `muted playsInline preload="metadata"` + `poster`
- toggle Play/Pause manual saat scrub nonaktif

**Perubahan minimal yang dibutuhkan** (untuk fase build nanti):

1. Props: `src`, `poster`, `label` **plus** `accent?`, `eyebrow`, `title`, `tagline`, `spec?`, `cta?` — atau pecah jadi komposisi: `CollectionSection` yang memakai `TextileVideo` sebagai inti scrub + slot konten (lebih fleksibel untuk segmen A/C).
2. Konten hardcoded di komponen (label film, judul, deskripsi) harus **parametris per koleksi** — jangan salin-tempel komponen 5×. Copy lama di dalam komponen ikut DITOLAK; teks final mengikuti prinsip copywriting §3.
3. Scrub window saat ini (28–76%) dipetakan ke segmen B (20–80%): **samakan jadi 0.20–0.80** atau buat prop `scrubStart/scrubEnd` agar pola §3.2 berlaku seragam. Keputusan akhir saat review.

### 5.2 Fallback hierarchy (wajib, urutan)

1. **Desktop + seeking halus** → scroll-scrubbing (kondisi saat ini: `video.seekable.length > 0` && `min-width: 768px`).
2. **Desktop + scrub tersendat** (frame drop > threshold, mis. 3 detik pertama) → muted autoplay / timed transition (video jalan sendiri, scroll tetap naratif).
3. **Image-sequence fallback** → galeri 3–6 gambar `worldSeries.ts` dengan crossfade sederhana saat scroll.
4. **Mobile** → poster + muted loop (atau statis kalau video dianggap berat) + tombol Play eksplisit.
5. **Video gagal/error** (`onError`) → poster/galeri, **interaksi halaman tidak pernah terblokir**.

Aturan tetap: preload **poster saja** (bukan video penuh), hanya **satu video aktif** pada satu waktu (IntersectionObserver), pause di luar viewport.

### 5.3 Mobile behavior

- Scrub dinonaktifkan di bawah `768px` (konsisten dengan kode saat ini) — scroll-sentuh tidak cocok untuk seek frame-per-frame.
- Layout segmen A/C: single column, teks di atas media; CTA full-width bar (target ≥ 44px).
- `playsInline` + `muted` wajib (autoplay policy iOS/Android).
- Section height boleh dikurangi (mis. `min-h-[130dvh]`) agar scroll mobile tidak melelahkan; sticky viewport tetap `100dvh`.

### 5.4 Reduced motion

Saat `prefers-reduced-motion: reduce` (via `useReducedMotion()` framer-motion):

- Scrub **nonaktif** — video tidak di-seek dari scroll; poster statis atau video dengan kontrol play/pause eksplisit (perilaku tombol yang sudah ada).
- Transisi antar koleksi: tanpa fade/scale berat (potong ke state akhir).
- Semua copy, spec, CTA tetap tampil — tidak ada konten yang hanya hidup di dalam animasi.

---

## 6. Asset Spec untuk Seedance (AI Video Gen) — **STATUS: PENDING**

Aset video final akan digenerate ulang via **Seedance** — **SEMUA 5 koleksi STATUS: PENDING**. Aset lama `songket-scroll-hero.mp4` **DITOLAK total oleh user** (kualitas visual tidak layak) — tidak dipakai di mana pun (termasuk prototipe) dan dibuang saat build. Selama menunggu, **semua koleksi** memakai **placeholder strategy** (§6.3).

### 6.1 Spesifikasi umum (berlaku untuk semua koleksi)

| Aspek | Spesifikasi |
|---|---|
| Durasi | **8–12 detik** (dengan ±1 dtk lead-in/lead-out yang aman di-scrub) |
| Resolusi | **1280×720 (720p) minimum**; 1920×1080 lebih disukai untuk scrubbing (ruang crop) — naikkan hanya bila budget performa tetap tercapai |
| Codec | H.264 MP4 (sama dengan aset yang ada), `yuv420p`, progressive |
| Frame rate | **24–30 fps konsisten**; bitrate sedang (target file akhir ≤ 5 MB per video di 720p) |
| Audio | **tanpa audio** (muted playback) |
| Gerakan kamera | lambat, kontinu, **linear/tanpa cut mendadak** — scrubbing akan membalik arah scroll, jadi hindari cut keras dan motion blur berat |
| Framing | ruang aman overlay teks 30–40% sisi kiri/kanan; aksi tekstur di tengah |
| Konsistensi | grading dan pencahayaan selaras antar koleksi (satu "dunia"), palet mengikuti `accent` koleksi |
| Konten | **tanpa klaim sejarah/afirmasi budaya yang tidak didukung** — fokus pada textile, pattern, material, drape, craft (aturan spec master) |
| Bentuk | 1 video utuh per koleksi (bukan potongan shot terpisah) — scrubbing membutuhkan satu timeline kontinu |

### 6.2 Shot list per koleksi (satu video kontinu, 3 beat) — **STATUS: PENDING (regen via Seedance)**

> Semua video di bawah adalah **spesifikasi untuk generate via Seedance**, bukan aset yang sudah ada. Aset lama `songket-scroll-hero.mp4` ditolak user dan dibuang — tidak ada fallback ke video lama.

**Beat 1 — Opening (0–30% durasi):** siluet/produk dikenakan, kamera medium-wide, mood sesuai koleksi.
**Beat 2 — Journey (30–70%):** kamera bergerak masuk — drape, lipatan kain, tekstur permukaan.
**Beat 3 — Detail (70–100%):** close-up motif dan material; ending aman untuk overlay spec/CTA.

| Koleksi | Beat 1 — Opening | Beat 2 — Journey | Beat 3 — Detail | Mood / accent |
|---|---|---|---|---|
| **Songket** (regen Seedance — aset lama ditolak) | siluet syal dikenakan, cahaya hangat | kamera masuk ke drape dan kilau benang | close-up motif floral/geometris, untaian benang | ceremonial, muted-gold `#B59A62` |
| **Parang** | siluet dengan syal bermotif grafis | pergerakan kain mengikuti irama diagonal motif | close-up garis Parang, tekstur cetak/tenun | ritmis, tegas, terracotta `#A9654E` |
| **Lombok** | figur dengan syal di setting earthy/terang | kain bergeser lembut, palet bumi | detail motif lembut, serat kain | tenang, organik, sage `#8A927D` |
| **Kawung** | siluet syal geometris, cahaya stabil | kamera menyusuri bidang pola berulang | close-up geometri Kawung, lipatan rapi | measured, kalem, dusty-blue `#718093` |
| **Borneo** | siluet syal dengan garis organik, cahaya kaya | alur kain dinamis, warna hidup | detail garis organik, permukaan tekstur | hidup, ekspresif, deep-indigo `#27364A` |

**Naming & lokasi yang disarankan saat aset tiba** (jangan pindahkan/hapus aset yang ada):

```
public/media/heritage/<slug>/hero.mp4      ← alias baru (atau .mp4 asli Seedance)
public/media/heritage/<slug>/poster.jpg    ← frame 0 atau frame pilihan
```

Referensikan lewat `src/data/worldSeries.ts` (field `video` per item) — jangan hardcode path di komponen.

### 6.3 Placeholder strategy (selama aset pending)

1. **SEMUA 5 koleksi (termasuk Songket)**: tampilkan `poster` = gambar galeri pertama + **badge kecil "Film coming soon"** (jangan mengarang video palsu); segmen B berubah jadi crossfade galeri 3 gambar (fallback #3 di §5.2).
2. Referensi `SONGKET_VIDEO` di `worldSeries.ts` (mengarah ke `songket-scroll-hero.mp4`) **dicabut saat build** — field `video` dikosongkan sampai aset Seedance tiba; aset lama dibuang (keputusan user).
3. Semua slot video harus **config-driven**: begitu `video` diisi di `worldSeries.ts`, segmen scrub aktif otomatis tanpa ubah komponen.
4. Poster wajib ada untuk semua koleksi (preventif CLS + first paint).

---

## 7. Performance Budget

| Item | Anggaran |
|---|---|
| Video per koleksi | ≤ 5 MB (720p H.264), preload = `metadata` + poster saja |
| Poster/gambar | WebP/AVIF bila tersedia; `loading="lazy"` untuk semua below-fold; galeri tidak dimuat sekaligus |
| Video aktif bersamaan | **1** — pause via IntersectionObserver (sudah ada) |
| Initial JS | ≤ 250 KB gzip (praktis; halaman ini memakai code-splitting React.lazy yang sudah ada) |
| CLS | < 0.1 — beri dimensi eksplisit pada media (aspect-ratio) |
| Scrub performance | jitter seek < 5% dari gerakan scroll di desktop mid-range; jika lebih → fallback #2 |
| Layout | section height tetap (min-h dvh) agar progres scroll stabil |

Insight dari audit (`docs/ui-ux-scan-report-2026-10-24.md`): aset di `public/images/` berat karena dump arsip ikut ter-copy ke dist. **Di luar scope PRD ini**, tapi video/gambar baru sebaiknya langsung dikompresi dan ditempatkan rapi (lihat §10).

---

## 8. Accessibility (target WCAG 2.2 AA)

- **Struktur semantik**: satu `<h1>` (judul Heritage), per koleksi `<h2>`, sub-bagian `<h3>` — urutan runtut (perbaiki temuan audit [G] hierarki heading).
- **Kontras**: teks overlay di atas video **wajib** punya scrim (gradient `from-ink/75` seperti yang sudah ada) dan opasitas teks ≥ 60–70% (audit [E]: praktik lama `/40–45` gagal AA). Target 4.5:1 teks kecil, 3:1 teks besar.
- **Ukuran teks**: minimum 12px untuk label/eyebrow (audit [E]); caption mengikuti token `caption: 0.6875rem` hanya untuk teks sekunder non-esensial.
- **Keyboard**: anchor index bisa di-tab, `:focus-visible` terlihat, tombol Play/Pause reachable.
- **Target sentuh**: ≥ 44×44px untuk semua CTA dan anchor.
- **Video**: `aria-label` (sudah ada), plus teks alternatif/caption deskriptif di sekitar video (konten cerita tetap ada sebagai teks — jangan hanya hidup di video).
- **Jangan hover-only**: semua info dan aksi terlihat di sentuh & keyboard (audit [B]).
- **Reduced-motion**: lihat §5.4.
- **Status tidak lewat warna saja**: badge "Film coming soon", indikator progres scrub (jika ada) beri label teks.
- **Navigasi kembali**: breadcrumb + "Back to World Series" selalu tersedia.

---

## 9. Design Quality Constraints (Taste Skill + Impeccable)

Dua tool quality gate ini **sudah terinstall di repo** (bukan "sebaiknya install") dan wajib dipakai saat build:

### a) Taste Skill v2 — `design-taste-frontend`
- Lokasi: `C:/Users/LPA-PKP/deenha/.agents/skills/design-taste-frontend/SKILL.md`
- Aturan: agent **wajib membaca skill ini sebelum menyentuh UI**.
- Menjadi constraint kualitas desain: **typography, spacing, color, layout, motion**.

### b) Impeccable v0.1.18
- Skill: `deenha/.agents/skills/impeccable/`
- Engine binary: `scripts/bin/windows-x64/impeccable.exe`
- Hooks **sudah aktif** di `.claude/`, `.agents/`, `.github/`

### Hard gate saat build
- Build **tidak boleh dilaporkan "done"** sebelum **detector Impeccable melaporkan 0 findings**.
- Semua rules **Taste Skill** (typography, spacing, color, layout, motion) **dipatuhi**.

Reference: https://impeccable.style/ · https://www.tasteskill.dev/

> Catatan: wireframe & copy final tetap harus lolos **review user** — tools ini pelengkap quality gate, bukan pengganti review manusia. Design tokens tetap mengikuti spec master (bagian DESIGN TOKENS); tools tidak menggantikan token.

---

## 10. Scope OUT (fase ini TIDAK dikerjakan)

- Implementasi kode apa pun (dokumen ini saja; halaman `/world/heritage` di-blank jadi kanvas kosong menyusul saat build).
- World 2 (New Series: Hagia Sophia, Cairo, Arabic) dan World 3 (Abstract).
- Loading screen 0–100% + 3D entrance (bagian spec master untuk beranda).
- Halaman detail per koleksi (`/world/heritage/:slug`) — tautan kartu produk mengikuti perilaku yang sudah ada.
- Perubahan data produk Supabase, Site Editor, i18n baru (copy final menunggu dari user — lihat prinsip copywriting §3; translasi menyusul).
- Cleanup aset `public/images/` dan file sampah repo (audit [H]) — disarankan sebagai tugas terpisah.
- Perbaikan bug audit di luar halaman ini (badge tumpuk, dialog semantics, dsb. — kecuali yang menyentuh komponen yang dipakai halaman ini).
- Marketplace link baru — **hanya memakai URL kanonik yang sudah ada**.

---

## 11. Acceptance Criteria (checklist build nanti)

- [ ] `/world/heritage` menampilkan halaman panjang: Hero → Songket → Parang → Lombok → Kawung → Borneo → Heritage Index (urutan persis).
- [ ] Tiap koleksi memakai pola segmen A (0–20%) / B scrub (20–80%) / C spec+CTA (80–100%).
- [ ] Scrubbing memakai/mengembangkan `TextileVideo.tsx` (tidak ada duplikasi logika scrub).
- [ ] Fallback hierarchy §5.2 berfungsi: simulasi video gagal → poster/galeri tampil, halaman tetap bisa di-scroll dan CTA berfungsi.
- [ ] Hanya 1 video aktif pada satu waktu; video pause di luar viewport.
- [ ] Mobile (< 768px): tanpa scrub, poster/loop + tombol play, CTA ≥ 44px.
- [ ] `prefers-reduced-motion`: tanpa scrub & transisi berat, semua konten (copy, spec, CTA) tetap terlihat.
- [ ] Slot video per koleksi config-driven (`worldSeries.ts`), placeholder "Film coming soon" untuk **semua 5 koleksi** (video PENDING Seedance; `songket-scroll-hero.mp4` ditolak — referensi dicabut & aset dibuang saat build).
- [ ] Spesifikasi hanya menampilkan field yang ada (tidak ada label kosong/misal "diameter" yang tidak relevan).
- [ ] CTA Shopee + Tokopedia memakai URL kanonik yang ada; klik ter-track event `marketplace_click` (marketplace, product, collection, page location, world type).
- [ ] Kontras teks overlay lolos AA (uji manual/axe); tidak ada teks < 12px untuk konten penting.
- [ ] Heading runtut: 1× `h1`, `h2` per koleksi; breadcrumb kembali berfungsi.
- [ ] `npm run build` lulus, test yang ada lulus, Lighthouse mobile ≥ 85, LCP < 2.5 dtk mobile / < 2 dtk desktop.
- [ ] Semua copy yang tayang disediakan user (bahasa Indonesia editorial jujur — tekstur, motif, bahan, cara pakai); placeholder `[COPY PENDING]` sudah diganti; tidak ada frasa puitis kosong / terjemahan Inggris dipaksakan.
- [ ] Detector **Impeccable** melaporkan **0 findings** dan rules **Taste Skill** (typography, spacing, color, layout, motion) dipatuhi — lihat §9.
- [ ] Tidak ada klaim sejarah yang dikarang; tidak ada perubahan di luar scope; tidak ada secret/Supabase egress baru.

---

## 12. Keputusan Terbuka untuk User (saat review)

1. **Pola segmen Songket**: ikut seragam (0–20/20–80/80–100) atau tetap 4 fase spec master (0–20/20–50/50–80/80–100)?
2. **Jendela scrub `TextileVideo`**: samakan ke 20–80% (ubah konstanta `0.28/0.48`) atau biarkan dan petakan segmen B ke 28–76%?
3. **Batas height mobile**: `190dvh` dipertahankan atau dipangkas (`~130dvh`) untuk kenyamanan scroll?
4. **Copy koleksi**: user menyediakan editorial copy baru per koleksi — arah sudah jelas dari review ini (bahasa Indonesia editorial jujur, tanpa frasa puitis kosong, tanpa klaim sejarah baru, tanpa terjemahan Inggris dipaksakan). Yang ditunggu: **teks finalnya**; sampai itu, semua slot memakai `[COPY PENDING: editorial copy per koleksi dari user]`.

---

*End of document — PRD ini belum menyentuh kode. Review dulu, build menyusul setelah approval.*
