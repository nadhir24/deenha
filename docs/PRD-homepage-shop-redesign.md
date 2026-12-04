# PRD: DEENHA Homepage & Shop Redesign

**Tanggal:** 4 Desember 2026
**Prioritas:** Homepage + Shop (World Heritage menyusul)
**Status:** DRAFT — menunggu approval sebelum eksekusi

---

## 1. Konteks & Positioning

DEENHA adalah website **gallery/showcase** untuk brand modest fashion Indonesia dengan fokus heritage textiles (Songket, Parang, Lombok, Kawung, Borneo).

**Bukan e-commerce.** Tidak ada keranjang belanja, tidak ada checkout. Pengunjung melihat karya → diarahkan ke marketplace resmi (Shopee, Tokopedia) untuk transaksi.

**Referensi desain:** Balmoral Running (balmoralrunning.com) — editorial, restrained, premium. Video full-bleed, typography serif besar, whitespace generous, zero card boxes, zero shadows.

**Tech stack:** React 18 + Vite + Tailwind CSS + Framer Motion + react-i18next (ID/EN/FR/ZH)
**Bahasa default:** Indonesia (SEMUA copy satu bahasa, jangan campur)

---

## 2. Design System (dari Grand Design Neon)

### Typography
| Role | Font | Size (desktop) | Notes |
|---|---|---|---|
| Hero Wordmark | Newsreader (300) | 104px | tracking 0.28em, centered |
| Section Heading | Newsreader (400) | 40px | leading 1.15 |
| Editorial Statement | Newsreader (300) | 36px | leading 1.35 |
| Product Name | Plus Jakarta Sans (400) | 16px | |
| Body | Plus Jakarta Sans (400) | 15px | leading 1.65 |
| Price | Plus Jakarta Sans (400) | 14px | tabular-nums |
| Micro Label | Plus Jakarta Sans (500) | 11px | uppercase, tracking 0.16em |

### Colors
| Role | Light | Dark |
|---|---|---|
| Canvas | `#F9F8F5` | `#11100F` |
| Surface band | `#F1EFEA` | `#191816` |
| Ink | `#161513` | `#F4F2ED` |
| Muted text | `#625E57` | `#A19B91` |
| Faint text | `#8E8980` | `#6E6961` |
| Border | `#E4E0D8` | `#282623` |
| Image placeholder | `#E8E5DE` | `#22201D` |

### Heritage Colors (exact)
Songket `#B59A62` · Parang `#A9654E` · Lombok `#8A927D` · Kawung `#718093` · Borneo `#27364A`

### Spacing
- Container: max 1440px, padding 16px (mobile) / 32px (tablet) / 48px (desktop)
- Section gap: py-20 (mobile) / py-24 (tablet) / py-36 (desktop)
- Grid gap: 12px (mobile) / 20px (tablet) / 24px (desktop)
- Border radius: **0px** (square corners everywhere)

---

## 3. HOMEPAGE — Section by Section

### Section 01: Hero (Full-Bleed Video)
- **Video:** `hero-catwalk.mp4` (fashion show), autoplay, muted, loop
- **Wordmark:** "DEENHA" centered, Newsreader 104px, tracking 0.28em
- **Kiri bawah:** "Koleksi 2026" (micro label) + "Jelajahi Koleksi" (CTA → /shop)
- **Kanan bawah** (desktop only): "Busana bersahaja dan helaian wastra Nusantara, dirancang untuk keanggunan sehari-hari."
- **Scrim:** gradient atas (45% opacity) + bawah (70% opacity) untuk readability
- **Mobile:** deskripsi kanan disembunyikan. Wordmark 44px.
- **Navbar:** wordmark hidden di top homepage (muncul saat scroll > 80px)

### Section 02: Kategori Busana (5-Kolom Grid)
- **5 kartu:** Scarf (16), Gaun (3), Kerudung Instan (3), Mukena (2), Bingkisan (1)
- **Foto:** HARUS square crop atau 4:5 portrait — **JANGAN oval/rounded**
- **Label + count** di bawah foto (bukan di atas)
- **Link:** `/shop?category=XXX` (dengan filter yang bener)
- **Mobile:** horizontal snap rail (w-68vw per kartu)
- **⚠️ ISSUE:** Foto kategori yang sekarang ada yang oval/crop aneh — perlu diganti dengan foto produk asli yang square/4:5

### Section 03: Warisan Nusantara (Interactive Heritage)
- **Layout:** split kiri (6 kolom) + kanan (5 kolom, sticky image)
- **Kiri:** heading "Lima Wastra, Satu Cerita" + 5 chapter list (interactive hover/tap)
  - Songket (Palembang), Parang (Keraton Jawa), Lombok (Nusa Tenggara), Kawung (Yogyakarta), Borneo (Kalimantan)
  - Tiap chapter: nomor index, nama, titik warna hex, excerpt singkat, link →
- **Kanan:** foto model 3:4 yang crossfade saat hover chapter
- **⚠️ RENCANA VIDEO:** Nanti diganti MiniMax H3 video per chapter (5 video). Untuk sekarang pakai foto statis dulu.
- **⚠️ LABEL SALAH:** "machete" harus "Parang" (cek cache browser)

### Section 04: Pilihan Kurator (Featured Products)
- **Layout:** 1 lead sticky (kiri, 5 kolom) + 4 produk grid 2x2 (kanan, 7 kolom)
- **5 produk (data asli dari products.ts):**
  1. Songket Scarves — Rp 249.000 (lead, badge WARISAN)
  2. Eliza Premium Voal Scarf — Rp 189.000
  3. Luna Silk Scarf Collection — Rp 259.000 (badge BARU)
  4. Zahra Elegant Dress — Rp 459.000
  5. Fatima Premium Pray Set — Rp 389.000
- **Link:** `/product/:id` (bukan /shop generic)
- **Rasio:** 3:4 (vertikal) untuk SEMUA foto produk

### Section 05: Seri Dunia (Gallery Wall)
- **6 series:** Hagia Sophia, Cairo, Kintsugi Japan, Alyssum Flowers, Arabic, Keffiyeh
- **Layout:** 12-kolom asymmetric, offset vertikal bervariasi
- **⚠️ SPACING ISSUE:** Offset vertikal perlu sistem yang konsisten (bukan random). Sistem: staggered 2-kolom di mobile, 12-kolom scatter di desktop dengan gap terkontrol.

### Section 06: Manifesto (Brand Story)
- **Copy:** "Kami percaya kesahajaan tidak pernah kehilangan daya. Setiap helai DEENHA lahir dari pertemuan wastra Nusantara, material pilihan, dan potongan yang tenang."
- **CTA:** "Baca Kisah Kami" → /about
- **Layout:** centered, max-width 760px, py-44 desktop

### Section 07: Footer
- **4 kolom:** Brand + Newsletter | Belanja | Eksplorasi | Layanan
- **Bottom:** copyright dynamic year + language switcher (ID/EN/FR/ZH)
- **⚠️ JANGAN duplikat dengan shared Footer component**

---

## 4. SHOP — Gallery Page (REDESIGN)

### Konsep
Halaman `/shop` = **gallery karya**, bukan katalog e-commerce. Setiap produk ditampilkan seperti karya di galeri.

### Layout
- **Grid:** 3 kolom desktop, 2 kolom tablet, 1 kolom mobile
- **Foto:** 3:4 portrait, full-width per cell, square corners
- **Info di bawah foto:** nama produk (16px) + harga (14px) + link marketplace
- **TIDAK ADA:** keranjang belanja, checkout, wishlist button, "Add to cart"
- **TIDAK ADA:** filter sidebar yang mencolok

### Filter (Subtle)
- **Kategori:** horizontal text links di atas grid (Scarf | Gaun | Kerudung Instan | Mukena | Bingkisan | Semua)
- **URL params:** `/shop?category=Scarves` (tetap support deep link)
- **Active state:** underline atau bold (bukan pill/badge)

### Per Produk
- **Nama + harga** di bawah foto
- **Link marketplace:** "Beli di Shopee" / "Beli di Tokopedia" (dua link, subtle)
- **Link detail:** `/product/:id` (untuk foto lebih banyak + deskripsi)

### Empty State
- **⚠️ FIX:** "No products found / Try adjusting your filters / Clear all filters" = JELEK
- **Ganti:** "Belum ada produk di kategori ini." + link "Lihat semua produk" (elegan, centered)

### Produk (26 total)
- Scarves: 16 produk
- Dresses: 3 produk
- Bergo: 3 produk (label: "Kerudung Instan")
- Pray Set: 2 produk (label: "Mukena")
- Hampers: 1 produk (label: "Bingkisan")

---

## 5. Perubahan Struktural

### Hapus
- **Halaman `/scarves`** — redundant, semua ke `/shop?category=Scarves`
- **Route `/scarves`** di App.tsx
- **Link ke `/scarves`** di Navbar, Footer, dll → ganti ke `/shop?category=Scarves`
- **HomeFooter duplikat** — pakai shared Footer aja

### Fix
- **Category links:** pastikan `/shop?category=Dresses` (bukan "Gaun" yang nggak match data)
- **Product links:** `/product/:id` (bukan `/shop` generic)
- **"machete"** → "Parang" (heritage chapter)
- **Copy bahasa Indonesia** — cek nggak ada Inggris tersisa

---

## 6. MiniMax H3 Video Plan (untuk nanti)

**Engine:** MiniMax H3 (lebih murah dari Seedance)
**Konten:** 5 video heritage chapters (Songket, Parang, Lombok, Kawung, Borneo)
**Durasi:** ~5-8 detik per video
**Resolusi:** 768P atau 2K
**Reference:** foto model dari `soul-id/` + foto kain dari `Downloads/drive-download-*/Batik`

**Penempatan:**
- Homepage Section 03: video autoplay di background (atau per-chapter crossfade)
- Halaman `/world/heritage/:slug`: video hero per chapter

**⚠️ TUNGGU:** Jangan generate dulu sampai homepage + shop selesai.

---

## 7. Inspector Compliance (Design Rules)

Dari `design-taste-frontend` house rules yang HARUS dipenuhi:
- [ ] No eyebrows (label kecil di atas heading)
- [ ] No monospace di luar code
- [ ] No index numbering (01, 02, 03)
- [ ] No hairline rules/borders sebagai divider
- [ ] Max 2 typefaces
- [ ] Body text ≥ 16px
- [ ] No text < 13px
- [ ] No em dashes
- [ ] Square corners (0px radius)
- [ ] One language per locale
- [ ] Headlines max 2 baris
- [ ] Contrast ≥ 4.5:1

**⚠️ KONFLIK:** Grand design Neon pakai eyebrow + mono + borders. Keputusan: **ikuti house rules** (hapus eyebrow/mono/borders), pertahankan struktur layout Neon.

---

## 8. Urutan Eksekusi

1. **Fix kategori images** (hapus oval, pakai foto square/4:5 asli)
2. **Hapus `/scarves`** (route + links)
3. **Fix category links** (Dresses, Scarves, dll)
4. **Redesign `/shop`** sebagai gallery
5. **Fix homepage** (spacing, inspector FAILs, copy)
6. **Verify** (inspector + screenshot + production build)
7. **[NANTI] MiniMax H3 videos** untuk heritage

---

## 9. Open Questions

1. Foto kategori yang bagus untuk Scarf/Gaun/Kerudung Instan/Mukena/Bingkisan — dari folder mana?
2. Link marketplace per produk — data Shopee/Tokopedia URL disimpan di mana?
3. Halaman `/product/:id` — tetap ada atau langsung ke marketplace?
4. Newsletter form di footer — fungsional atau placeholder?

---

*PRD ini menunggu approval sebelum eksekusi.*
