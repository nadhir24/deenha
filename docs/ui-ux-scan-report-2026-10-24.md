# LAPORAN UI/UX SCAN — DEENHA E-COMMERCE

- **Folder**: `C:\Users\LPA-PKP\deenha`
- **Tanggal**: 2026-10-24
- **Dilakukan oleh**: agent profile `ui-ux` (Hermes, model mimo-v2.6-pro)
- **Metode**: pembacaan statis file (App.tsx, komponen, styling, aset). Tidak ada file yang diubah. Tidak ada pengujian visual/runtime — klaim di bawah berdasarkan kode, bukan hasil uji pengguna.

---

## 1. OVERVIEW PROYEK + STACK

DEENHA adalah e-commerce modest fashion premium (scarves, dresses, mukena, hampers) dengan pendekatan "World Series" — landing page berupa character-select interaktif per seri koleksi (Heritage Textile, Cities of Islam, New Arrival).

Stack frontend terdeteksi:

- React 18.2 + TypeScript 5.2 + Vite 5 (SPA, code-splitting via React.lazy)
- React Router 6.21 (routing klien, vercel.json rewrite ke index.html)
- TailwindCSS 3.4 (darkMode: 'class') + CSS custom properties di `src/index.css`
- Framer Motion 11 (animasi; useReducedMotion sudah dipakai di WorldSeriesHome)
- i18next + react-i18next (4 bahasa: id, en, fr, zh — `src/i18n/locales/`)
- Supabase (data produk/jurnal/FAQ/pengaturan situs), Vercel Analytics
- react-helmet-async (SEO), DOMPurify, Vitest + Testing Library
- Font: Playfair Display (display) + Inter (body)

Dokumen referensi: `CODEBASE_MEMORY.md` (dokumentasi lengkap, akurat dengan kode).

## 2. PETA UI / KOMPONEN / HALAMAN PENTING

**Routing (`src/App.tsx`):**

- `/` → `components/world/WorldSeriesHome.tsx` (landing baru, menggantikan homepage lama)
- `/world`, `/world/:group`, `/world/:group/:slug` → `pages/World*.tsx` (jelajah koleksi)
- `/shop` → `ShopPage.tsx` (katalog + filter), `/product/:id` → `ProductDetailsPage.tsx`
- `/scarves` → `ScarvesPage.tsx` (khusus scarf)
- Konten statis: AboutPage, FAQPage, JournalPage(+Details), ContactPage, ShippingPage, ReturnsPage, SizeGuidePage, RamadanPage
- `/login`, `/admin` (ProtectedRoute, role admin/employee) → AdminDashboard + `components/admin/*` (6 manager)
- NotFoundPage (rute `*`), MaintenancePage (flag isMaintenanceMode di App.tsx:93)

**Komponen inti:**

- `layout/`: Navbar.tsx (fixed, logika warna per-scroll/theme), MobileMenu, Footer, AnnouncementBar, LanguageSelector, ProtectedRoute
- `shop/`: ProductCard.tsx (kartu produk), CartDrawer.tsx (checkout via WhatsApp), FilterSidebar, SortDropdown
- `ui/QuickViewModal.tsx`, `common/`: PromoPopup, RamadanPopup, ErrorBoundary
- `world/`: WorldSeriesHome.tsx (hero character-select + showcase), TextileVideo
- `home/`: 9 section lama (Hero, FeaturedProducts, dll) — masih ada, dipakai sebagian via ShopSection/dll
- `context/`: Auth, Cart, Wishlist, Theme, Notification (semua ada unit test)

**Styling system:**

- Token warna: `tailwind.config.js` (primary #1A1A1A, accent.gold #C9A86C, accent.rose, accent.sage, surface-*)
- Token "world" terpisah: `src/index.css:22-36` (--world-gold #B59A62, dll) + utility kelas manual (.bg-world-ink, .world-portal, .character*)
- Aset: `public/proto/img` (figure/bg character-select), `public/videos` (5 mp4 promo), `public/images` (termasuk folder ekstrak arsip besar), `public/ig image`

## 3. TEMUAN MASALAH (dengan lokasi)

### [A] KONSISTENSI DESAIN — DUA SISTEM VISUAL BERTABRAKAN (risiko sedang)

- `WorldSeriesHome.tsx` memakai warna hardcoded (#0b0b0c, #c9a227, #f4f1ec) di ~40 tempat, sementara halaman lain memakai token Tailwind (primary/accent-gold/surface) dan index.css punya varian "world" tersendiri. Jadi ada 4 "emas" berbeda: **#C9A86C** (token), **#B59A62** (world), **#c9a227** (WorldSeriesHome), **#D4AF37** (RamadanPopup/RamadanPage). Warna navigasi/Footer (terang) vs landing (gelap) juga bisa terasa seperti situs berbeda.
- Konten WorldSeriesHome hardcoded (campur Indonesia-Inggris: "Jelajahi dunia ini →", "Scroll ke showcase →") tanpa i18n — padahal situs punya 4 bahasa. Saat user pilih EN/FR/ZH, landing tetap berbahasa Indonesia. `Navbar.tsx:42-46` juga setengah ter-translate ('Scarves'/'Shop' hardcoded, `t('nav.journal')`).

### [B] INTERAKSI HOVER-ONLY (risiko tinggi untuk mobile/touch)

- `ProductCard.tsx:116` — tombol Quick View `opacity-0 group-hover:opacity-100`. Di layar sentuh hover tidak ada, jadi fitur ini praktis hilang; untuk keyboard, tombol tetap bisa di-fokus saat tak terlihat (focus tidak terlihat = masalah aksesibilitas).
- `ProductManager.tsx:639` dan `InstagramManager.tsx:108` — aksi admin (edit/hapus) hanya muncul saat hover (`opacity-0/50 group-hover:opacity-100`), masalah yang sama di perangkat sentuh.

### [C] SEMANTIK DIALOG & KEYBOARD PADA OVERLAY (risiko tinggi, aksesibilitas)

- Pencarian di seluruh `src/`: tidak ada `role="dialog"`, `aria-modal`, handler tombol Escape, atau focus trap di **QuickViewModal, CartDrawer, MobileMenu, PromoPopup, RamadanPopup**. Artinya: pengguna keyboard/screen reader tidak tahu ini dialog, tidak bisa menutup dengan Escape, dan fokus bisa lolos ke konten di belakang overlay. (Hanya WorldSeriesHome yang punya listener keydown untuk navigasi karakter.)

### [D] BUG VISUAL: BADGE TUMPUK TINDIH (risiko sedang, mudah diperbaiki)

- `ProductCard.tsx:77` (badge new/bestseller/sale) dan `:84` (indikator stok menipis) keduanya `absolute top-0 left-0`. Produk dengan badge + stok 1-5 akan menampilkan dua label di posisi yang sama — saling menutupi.

### [E] TIPOGRAFI TERLALU KECIL & KONTRAS RENDAH (risiko sedang, WCAG)

- Banyak teks berukuran 8-10px (`ProductCard.tsx:84` `text-[8px]`, `:77` `text-[10px]`, `:164` `text-[8px]`; WorldSeriesHome `text-[0.58rem]` ≈ 9px). Di bawah rekomendasi keterbacaan (ideal ≥ 12px untuk teks sekunder).
- WorldSeriesHome memakai teks dengan opasitas 40-45% di atas latar gelap (mis. :359 `text-[#f4f1ec]/45`, :322 `/40`) — kemungkinan besar di bawah rasio kontras WCAG AA 4.5:1 untuk teks kecil.
- Status "stok menipis" hanya dibedakan lewat warna merah + `animate-pulse`; label teksnya memang ada (bagus), tapi warna merah dipakai ganda sebagai penanda utama.

### [F] INDIKATOR WARNA-ONLY PADA VARIAN PRODUK (risiko ringan-sedang)

- `ProductCard.tsx:152-175` — swatch warna varian hanya 10px (2.5x2.5), informasi warna disampaikan lewat warna itu sendiri + atribut `title` (tidak terbaca keyboard/screen reader/touch). Nama warna tidak tampil.

### [G] HIERARKI JUDUL & LINK — temuan audit tersimpan

- `src/i18n/locales/desktop.txt` dan `mobile.txt` ternyata adalah dump hasil audit (Lighthouse/DOM) yang salah taruh di folder locale; di dalamnya tercatat "Heading elements are not in a sequentially-descending order" dan masalah "links with the same destination should have the same description" — indikasi hierarki heading dan label link belum rapi (perlu diverifikasi ulang langsung di halaman).

### [H] KERAPIHAN KODE/ASET (risiko rendah, tapi berat untuk build)

- File sisa di root: `tmp_about.tsx`, `rescue_assets.py`, `check_db_status.js`, `product-full.jpeg` — seharusnya tidak di repo root.
- `public/images/` berisi folder ekstrak arsip dengan nama ber-spasi ("Warisan Nusantara-20260211T044846Z-1-001/...") berisi puluhan foto + mp4 mentah; seluruh isi `public/` ikut ter-copy ke dist — memperbesar deploy dan berisiko salah referensi URL.
- `src/i18n/locales/` berisi .txt hasil audit (lihat G) — bisa membingungkan tooling i18n.
- WorldSeriesHome "loader" memuat 6 aset gambar penuh sebelum tampil (dengan safety 5 detik) — di koneksi lambat pengguna menatap layar hitam beberapa detik; progress-nya sudah bagus tapi aset figure/bg belum tentu teroptimasi.

## 4. REKOMENDASI PERBAIKAN (BERPRIORITAS)

### P0 — dampak pengguna langsung, kerja kecil:

1. Perbaiki tumpukan badge di `ProductCard.tsx:77/84` — mis. geser badge stok ke `top-0 right-0` atau gabungkan jadi satu baris. Kriteria: produk dengan badge + stok ≤5 menampilkan keduanya tanpa tindih.
2. Buat Quick View tidak hover-only: tampilkan selalu di mobile (atau via long-press/tap), dan tambahkan `focus-within:opacity-100` untuk keyboard. Terapkan pola yang sama untuk aksi admin di ProductManager/InstagramManager.
3. Tambahkan `role="dialog"` `aria-modal="true"` + handler Escape + focus trap minimal di CartDrawer, QuickViewModal, MobileMenu (komponen ini paling sering dibuka).

### P1 — konsistensi & aksesibilitas:

4. Satukan palet: jadikan token Tailwind sebagai satu-satunya sumber (mis. accent-gold), lalu petakan #c9a227/#B59A62/#D4AF37 ke token itu atau definisikan sebagai shade resmi.
5. Pindahkan copy WorldSeriesHome ke file i18n (id/en/fr/zh) dan translate navLinks di Navbar — pengalaman multi-bahasa tidak konsisten di halaman terpenting (landing).
6. Naikkan ukuran teks minimum ke 12px (badge/label kecil), dan naikkan opasitas teks di WorldSeriesHome ke ≥60-70% atau uji kontras (target WCAG AA 4.5:1 teks kecil, 3:1 teks besar).
7. Tampilkan nama warna varian secara teks (atau aria-label pada swatch), bukan hanya titik warna + title.

### P2 — kebersihan & performa:

8. Pindahkan/kelompokkan aset: pindahkan dump arsip di `public/images` ke luar `public/` (atau bucket Supabase), hapus `tmp_about.tsx` dan file audit .txt di locales/.
9. Optimalkan aset hero World Series (kompresi WebP/AVIF, preload parsial) dan pertimbangkan menampilkan hero lebih dulu tanpa menunggu semua figure — loader 5 detik adalah waktu yang lama untuk first impression.
10. Verifikasi ulang hierarki heading (h1 tunggal per halaman, urutan h2→h3) dan seragamkan deskripsi link yang menuju tujuan sama (temuan audit di desktop.txt).

---

**Catatan batasan**: laporan ini hasil scan statis — belum ada pengujian layar nyata, screen reader, atau Lighthouse ulang. Temuan [G] berasal dari file audit lama di repo dan sebaiknya dikonfirmasi dengan audit ulang setelah perbaikan P0-P1.

**Session ui-ux**: `hermes -c "Audit UI/UX struktur proyek deenha" -p ui-ux` (2026-10-24, 5m 42s, 33 tool calls)
