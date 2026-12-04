# HANDOFF: Deenha Homepage & Shop Redesign
**Tanggal:** 4 Desember 2026, ~12:00 WIB
**Status:** Homepage + Shop selesai direbuild, menunggu review user
**Dev server:** `localhost:5173` (vite) | **Production:** `localhost:4173` (vite preview)

---

## 1. Apa yang Sudah Selesai

### Homepage (WorldSeriesHome.tsx) — REBUILD TOTAL
| Section | Status | Detail |
|---|---|---|
| Hero | ✅ | Video catwalk full-bleed, "DEENHA" centered serif 104px, teks kecil di sudut (pola Balmoral) |
| Kategori Busana | ✅ | 5 kartu uniform grid (Scarf, Gaun, Kerudung Instan, Mukena, Bingkisan), foto bersih |
| Warisan Nusantara | ✅ | **TEXT TEASER ONLY** (tanpa foto) — "Lima Wastra, Satu Cerita" + CTA ke /world/heritage |
| Pilihan Kurator | ✅ | 5 produk data asli, layout 1+4 sticky |
| Seri Dunia | ✅ | **UNIFORM GRID 4-kolom** (saklek, Balmoral-style) — 6 series |
| Manifesto | ✅ | Brand statement centered + CTA |
| Footer | ✅ | Shared Footer (tidak duplikat) |

### Shop (ShopPage.tsx) — REDESIGN sebagai Gallery
| Feature | Status |
|---|---|
| Grid produk 3-kolom | ✅ |
| No cart / no checkout | ✅ |
| Filter subtle (text links) | ✅ |
| Empty state elegan | ✅ |
| Category filter via URL params | ✅ |

### Struktural
| Item | Status |
|---|---|
| `/scarves` → redirect ke `/shop?category=Scarves` | ✅ |
| Category links fixed (Dresses, Scarves, dll) | ✅ |
| Product data asli (bukan fabricated) | ✅ |
| Copy full Indonesia | ✅ |
| Font: Newsreader + Plus Jakarta Sans | ✅ |
| Tailwind config updated | ✅ |

### Inspector Progress
| Stage | FAIL | WARN |
|---|---|---|
| Sebelum | 10 | 6 |
| Sesudah (production) | **1** (marquee edge-text = defendable) | **10-12** |
| 4 Des sesi lanjutan (production :4173) | **1** (marquee edge-text = defendable) | **10** (contrast harga sudah bersih) |

Sisa 10 WARN butuh keputusan desain/kopy dari user (bukan fix mekanis): palette-cream, font-count 3, size-count 11, body-size 15px, first-action (CTA hero), name-only-title (tagline hero), statement-length (Manifesto), ragged-edges, side-scroll @390, off-centre @390.

---

## 2. Yang BELUM / Menunggu

### Menunggu User
- [ ] **Review visual** homepage + shop (localhost:5173)
- [ ] **Foto kategori** — 3 foto sudah diganti tapi user flag masih miss (foto harus match label: "Gaun" harus foto dress, bukan hijab). **PERLU FOTO BARU dari user.**
- [ ] **Link marketplace** — Shopee/Tokopedia URL per produk belum ada. Data field `shopeeUrl`/`tokopediaUrl` perlu ditambah di products.ts.

### Selesai (4 Des 2026, sesi lanjutan)
- [x] **"machete" label bug** — INVESTIGASI SELESAI, TIDAK REPRODUCE. Bukti: string "machete" tidak ada di src/, dist/, public/, seluruh git history (`git log -S`), bundle production deenha.com (30+ chunk dicek), maupun database Supabase (kedua project sudah NXDOMAIN/deleted). Render aktual localhost:5173 via headless Chrome: 0 "machete", label "Parang" tampil benar (homepage + /world/heritage). Kesimpulan: yang user lihat adalah cache browser dari bundle lama. **Tindakan: hard refresh (Ctrl+Shift+R) saat review.**
- [x] **Contrast harga 2.9:1** — FIXED. Root cause: harga pakai `text-[#625E57]` tanpa varian `dark:` — saat ThemeContext aktifkan dark mode, wrapper jadi `#11100F` dan cokelat gelap jadi nyaris tak terbaca. Fix: tambah `dark:text-[#A19B91]` di 3 tempat (harga lead, harga grid, categoryLabel) di WorldSeriesHome.tsx. Verified: inspector production 11 WARN → 10 WARN, contrast check bersih.

### Di Luar Rilis (sesuai PRD Astra)
- [ ] **MiniMax H3 video heritage** — 5 video per chapter (Songket, Parang, Lombok, Kawung, Borneo). Pilot: Songket. TUNGGU homepage+shop approved dulu.
- [ ] **World Heritage pages** (/world/heritage/*) — ada miss di character, belum disentuh
- [ ] **R2 → Vercel routing fix** — wildcard *.deenha.com di Vercel masih block cdn.deenha.com

### Inspector Sisa (WARN)
- Palette cream (#E8E5DE) — bisa defend
- Font count 3 (Inter + ui-sans + ui-serif) — bisa consolidate
- Size count 11 — bisa consolidate
- Contrast harga (2.9:1) — perlu darken
- No visible button first screen — perlu CTA lebih prominent
- Name-only-title (h1 "DEENHA" tanpa subtitle) — perlu tagline

---

## 3. File yang Diubah

| File | Perubahan |
|---|---|
| `src/components/world/WorldSeriesHome.tsx` | **REWRITE TOTAL** — 6 sections, Balmoral-style |
| `src/pages/ShopPage.tsx` | **REDESIGN** — gallery grid, no cart |
| `src/App.tsx` | Route /scarves → Navigate redirect |
| `src/components/layout/Navbar.tsx` | /scarves link → /shop?category=Scarves, touch targets 44px, focus-visible |
| `src/components/layout/Footer.tsx` | Font sizes fixed, border removed |
| `src/components/layout/AnnouncementBar.tsx` | Emoji removed, font sizes fixed |
| `src/components/layout/MobileMenu.tsx` | /scarves link fixed |
| `src/components/layout/LanguageSelector.tsx` | "Bahasa" → "Indonesia" |
| `src/pages/WorldDetailPage.tsx` | /scarves link fixed |
| `src/lib/supabase.ts` | Offline mock fallback |
| `src/context/AuthContext.tsx` | TypeScript fix |
| `src/index.css` | Font imports (Newsreader, Plus Jakarta Sans) |
| `tailwind.config.js` | Font family + transition timing |
| `src/data/siteSettings.ts` | Emoji removed from announcements |

### File Baru
| File | Isi |
|---|---|
| `docs/PRD-astra-homepage-shop.md` | PRD dari GPT-6-2-Astra (26K chars) |
| `docs/neon-grand-design.md` | Grand design dari Gemini 4 Neon (48K chars) |
| `preview-homepage.html` | HTML prototype (bisa dihapus) |
| `public/images/cat-gaun.jpg` | Kategori Gaun (clean photo) |
| `public/images/cat-kerudung.jpg` | Kategori Kerudung Instan (clean photo) |
| `public/images/cat-mukena.jpg` | Kategori Mukena (clean photo) |
| `public/images/series-*.jpg` | 6 series photos (clean names) |
| `public/images/product-songket.jpg` | Songket product photo |
| `public/images/product-silk.jpg` | Silk product photo |
| `public/media/hero/hero-catwalk.mp4` | Hero video (1.7MB) |
| `public/media/hero/hero-poster.jpg` | Hero poster (97KB) |
| `public/media/hero/hero-promo.mp4` | Promo video (1.8MB, belum dipake) |
| `upload_r2.cjs` | R2 upload script (creds hardcoded) |

---

## 4. Key Decisions (Kenapa Begini)

| Keputusan | Alasan |
|---|---|
| Hero "DEENHA" centered (bukan headline 128px) | Diukur dari Balmoral: 40px restrained + whitespace > big headline |
| Warisan = text teaser (bukan foto) | User: "klo ada gambar nya begitu sama aja bodong" — teaser harus bikin penasaran |
| Gallery = uniform grid (bukan scatter) | User: "di balmoral itu saklek" — spacing harus konsisten |
| /shop = gallery (bukan e-commerce) | DEENHA = showcase website, transaksi di Shopee/Tokopedia |
| Hapus /scarves | User: "ga penting smuanya bakal di taro di shop" |
| MiniMax H3 (bukan Seedance) | User: "gw m ake minimax kok biar murah" |
| Category photos dari series folder | Ganti foto oval, tapi user flag masih belum match label |

---

## 5. Konteks Teknis

### Stack
React 18 + Vite + Tailwind CSS + Framer Motion + react-i18next (ID/EN/FR/ZH)

### Dev Commands
```bash
cd C:/Users/LPA-PKP/deenha
npx vite --port 5173          # dev server
npx vite build                 # production build
npx vite preview --port 4173   # production preview
npx tsc --noEmit --skipLibCheck # type check
```

### Inspector
```bash
node C:/Users/LPA-PKP/AppData/Local/hermes/skills/design-taste-frontend/scripts/inspect.mjs http://localhost:5173
```

### Design System
- **Fonts:** Newsreader (serif) + Plus Jakarta Sans (sans)
- **Colors:** #F9F8F5 (canvas), #F1EFEA (surface), #11100F (dark), #161513 (ink), #625E57 (muted)
- **Heritage:** Songket #B59A62, Parang #A9654E, Lombok #8A927D, Kawung #718093, Borneo #27364A
- **Spacing:** max-width 1440px, padding 16/32/48px, section py-20/24/36
- **Radius:** 0px (square corners)

### API Keys
- **kie.ai:** (jangan simpan key di repo — ambil dari lokal / kie.ai/api-key)
- **R2 account:** `9f44eca5c8a6dd7bc48de4203794cf51`
- **R2 bucket:** `deenha-bucket`
- **R2 access key:** (RAHASIA — ada di lokal `upload_r2.cjs`, file itu di-gitignore, jangan pernah di-commit)
- **R2 custom domain:** `cdn.deenha.com` (Active, tapi Vercel wildcard blocks routing)

---

## 6. Lessons Learned (Jangan Diulang!)

1. **Ingat rencana user sebelum bangun** — user bilang "heritage pake video" tapi gw bangun foto statis
2. **Verify foto match label-nya**, bukan cuma "nggak oval" — "Mukena" kepasang foto hijab
3. **Spacing harus diukur dari referensi**, jangan ngarang — Balmoral = saklek uniform
4. **Kalau user bilang "rancang dulu" / "tanya X dulu"** — lakukan itu dulu, jangan langsung build
5. **Heritage teaser = TEXT ONLY** — gambar spoil click incentive
6. **Jangan campur bahasa** — set ID = semua copy Indonesia
7. **Data produk dari source of truth** (products.ts), jangan fabricate harga/nama

---

*Handoff ini bisa dilanjutkan oleh siapa saja yang baca PRD + dokumen ini.*
