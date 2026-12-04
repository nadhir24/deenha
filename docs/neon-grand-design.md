# GRAND DESIGN: DEENHA.COM HOMEPAGE
**Art Direction:** Architectural Editorial Luxury (Balmoral Running discipline × Indonesian Modest Heritage).  
**Core Principles:** Zero drop shadows. Zero card boxes. Zero rounded corners (`0px`). Strict vertical fashion photography (`3:4` & `4:5`). Extreme negative space. Dual-theme native (`Light` & `Dark`). Mobile-first (`390px` baseline).

---

## 1. DESIGN SYSTEM (EXACT TOKENS)

### 1.1 Typography Stack
Gunakan **Newsreader** (optical editorial serif, setara ABCArizonaMix) + **Plus Jakarta Sans** (neo-grotesk presisi, optimal untuk bahasa Indonesia) + **JetBrains Mono** (indeks mikro & angka katalog).

```css
/* src/index.css */
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400&family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;1,6..72,300;1,6..72,400&family=Plus+Jakarta+Sans:wght@400;500&display=swap');
```

| Token | Font | Mobile (`390px`) | Tablet (`768px`) | Desktop (`1440px`) | Line Height | Tracking | Tailwind Class |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Wordmark** | Newsreader (300) | `44px` | `72px` | `104px` | `0.95` | `0.28em` | `font-serif font-light text-[44px] md:text-[72px] lg:text-[104px] leading-[0.95] tracking-[0.28em] pl-[0.28em]` |
| **H1 / Section Title** | Newsreader (400) | `28px` | `34px` | `40px` | `1.15` | `-0.015em` | `font-serif font-normal text-[28px] md:text-[34px] lg:text-[40px] leading-[1.15] tracking-[-0.015em]` |
| **H2 / Editorial Statement** | Newsreader (300) | `24px` | `30px` | `36px` | `1.3` | `-0.01em` | `font-serif font-light text-[24px] md:text-[30px] lg:text-[36px] leading-[1.3] tracking-[-0.01em]` |
| **H3 / Product & Series** | Plus Jakarta Sans (400) | `14px` | `15px` | `16px` | `1.4` | `-0.005em` | `font-sans font-normal text-[14px] md:text-[15px] lg:text-[16px] leading-[1.4] tracking-[-0.005em]` |
| **Body Copy** | Plus Jakarta Sans (400) | `14px` | `14px` | `15px` | `1.65` | `0em` | `font-sans font-normal text-[14px] lg:text-[15px] leading-[1.65]` |
| **Price / Meta** | Plus Jakarta Sans (400) | `13px` | `13px` | `14px` | `1.4` | `0.01em` | `font-sans text-[13px] lg:text-[14px] leading-[1.4] tracking-[0.01em]` |
| **Eyebrow / Nav / CTA** | Plus Jakarta Sans (500) | `11px` | `11px` | `11px` | `1.0` | `0.16em` | `font-sans font-medium uppercase text-[11px] leading-none tracking-[0.16em]` |
| **Micro Index (`01`, `16`)** | JetBrains Mono (400) | `10px` | `11px` | `11px` | `1.0` | `0.08em` | `font-mono text-[10px] md:text-[11px] leading-none tracking-[0.08em]` |

### 1.2 Color Palette (Exact Hex)

| Role | Light Mode | Dark Mode | Tailwind Class |
| :--- | :--- | :--- | :--- |
| **Canvas (Primary BG)** | `#F9F8F5` (Warm Alabaster) | `#11100F` (Obsidian Ink) | `bg-[#F9F8F5] dark:bg-[#11100F]` |
| **Surface (Subtle Band)** | `#F1EFEA` (Raw Linen) | `#191816` (Charcoal Clay) | `bg-[#F1EFEA] dark:bg-[#191816]` |
| **Image Placeholder** | `#E8E5DE` | `#22201D` | `bg-[#E8E5DE] dark:bg-[#22201D]` |
| **Text Primary** | `#161513` | `#F4F2ED` | `text-[#161513] dark:text-[#F4F2ED]` |
| **Text Secondary** | `#625E57` | `#A19B91` | `text-[#625E57] dark:text-[#A19B91]` |
| **Text Muted / Index** | `#8E8980` | `#6E6961` | `text-[#8E8980] dark:text-[#6E6961]` |
| **Hairline Border (1px)** | `#E4E0D8` | `#282623` | `border-[#E4E0D8] dark:border-[#282623]` |
| **On-Media White** | `#FAF9F6` | `#FAF9F6` | `text-[#FAF9F6]` |
| **Scrim Bottom (Hero/Tile)** | `rgba(17,16,15,0.62)` → `0` | `rgba(17,16,15,0.68)` → `0` | `bg-gradient-to-t from-[#11100F]/65 via-[#11100F]/20 to-transparent` |
| **Scrim Top (Navbar safety)** | `rgba(17,16,15,0.42)` → `0` | `rgba(17,16,15,0.42)` → `0` | `bg-gradient-to-b from-[#11100F]/45 to-transparent` |

**Heritage Accents (5 Warisan Nusantara):**
- **Songket:** `#B59A62`
- **Parang:** `#A9654E`
- **Lombok:** `#8A927D`
- **Kawung:** `#718093`
- **Borneo:** `#27364A`

### 1.3 Spacing, Grid & Radius System
- **Border Radius:** `0px` (`rounded-none`) untuk semua gambar, tombol, input, dan kontainer. `9999px` (`rounded-full`) **hanya** untuk swatch titik warna (`6px × 6px`).
- **Max Container Width:** `1440px` (`max-w-[1440px] mx-auto`).
- **Outer Horizontal Padding:**
  - `390px`: `16px` (`px-4`)
  - `768px`: `32px` (`md:px-8`)
  - `1440px`: `48px` (`lg:px-12`)
- **Section Vertical Rhythm (Strict Scale):**
  - Standard section padding: `py-20` (`80px`) mobile → `md:py-24` (`96px`) tablet → `lg:py-36` (`144px`) desktop.
  - Header-to-content gap: `mb-10` (`40px`) mobile → `lg:mb-16` (`64px`) desktop.
  - Grid gutter: `gap-x-3 gap-y-8` (`12px/32px`) mobile → `md:gap-x-5 md:gap-y-10` (`20px/40px`) tablet → `lg:gap-x-6 lg:gap-y-12` (`24px/48px`) desktop.

```js
// tailwind.config.js (extend)
fontFamily: {
  serif: ['Newsreader', 'Georgia', 'serif'],
  sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
  mono: ['"JetBrains Mono"', 'monospace'],
},
transitionTimingFunction: {
  editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
}
```

---

## 2. GLOBAL CHROME: ANNOUNCEMENT BAR + SMART NAVBAR

### Keputusan Arsitektur (Menjawab Review #1 & #2)
1. **Zero Double Brand Name:** Saat di homepage (`/`) dan `scrollY < 120`, wordmark `DEENHA` di navbar di-hide (`opacity-0 pointer-events-none`). Begitu user scroll melewati `120px` (atau di halaman selain `/`), wordmark muncul halus (`opacity-100`) sementara bar berubah dari transparan menjadi solid dengan garis bawah `1px`.
2. **Tinggi Presisi:**
   - `AnnouncementBar`: `32px` (`h-8`), fixed/sticky di `top-0`, z-index `50`.
   - `Navbar`: `64px` (`h-16`) di desktop, `56px` (`h-14`) di mobile, posisi `top-8` (`32px`) saat AnnouncementBar aktif, atau `top-0` jika AnnouncementBar scroll out (Rekomendasi: AnnouncementBar ikut scroll out agar viewport tetap lega, Navbar `fixed top-0` setelah lewat 32px, atau AnnouncementBar statis di atas Hero dan Navbar `sticky top-0` — **Gunakan: AnnouncementBar statis `h-8` di atas, Navbar `fixed` dengan `top: scrolled ? 0 : 32px`**).

### Kode Siap Pakai (Navbar)
```tsx
// State: const isScrolled = scrollY > 80;
// Di homepage: showLogo = isScrolled; Di halaman lain: showLogo = true;
<header
  className={[
    "fixed left-0 right-0 z-40 h-14 lg:h-16 transition-all duration-500 ease-editorial",
    isScrolled
      ? "top-0 bg-[#F9F8F5]/95 dark:bg-[#11100F]/95 backdrop-blur-md border-b border-[#E4E0D8] dark:border-[#282623] text-[#161513] dark:text-[#F4F2ED]"
      : "top-8 bg-transparent border-b border-transparent text-[#FAF9F6]",
  ].join(" ")}
>
  <div className="max-w-[1440px] mx-auto h-full px-4 md:px-8 lg:px-12 grid grid-cols-3 items-center">
    {/* Kiri: Navigasi Minimal (Desktop) / Menu Trigger (Mobile) */}
    <nav className="flex items-center gap-7">
      <button aria-label="Buka Menu" className="lg:hidden font-sans font-medium uppercase text-[11px] tracking-[0.16em]">
        Menu
      </button>
      <div className="hidden lg:flex items-center gap-8">
        <Link to="/shop" className="font-sans font-medium uppercase text-[11px] tracking-[0.16em] hover:opacity-60 transition-opacity">Belanja</Link>
        <Link to="/world/heritage" className="font-sans font-medium uppercase text-[11px] tracking-[0.16em] hover:opacity-60 transition-opacity">Warisan</Link>
        <Link to="/scarves" className="font-sans font-medium uppercase text-[11px] tracking-[0.16em] hover:opacity-60 transition-opacity">Scarf</Link>
        <Link to="/journal" className="font-sans font-medium uppercase text-[11px] tracking-[0.16em] hover:opacity-60 transition-opacity">Jurnal</Link>
      </div>
    </nav>

    {/* Tengah: Wordmark (Hilang di top homepage agar tidak dobel dengan Hero) */}
    <div className="flex justify-center">
      <Link
        to="/"
        aria-hidden={!showLogo}
        tabIndex={showLogo ? 0 : -1}
        className={[
          "font-serif font-light text-[20px] lg:text-[22px] tracking-[0.26em] pl-[0.26em] transition-all duration-500 ease-editorial",
          showLogo ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1 pointer-events-none",
        ].join(" ")}
      >
        DEENHA
      </Link>
    </div>

    {/* Kanan: Utilitas Minimal (Search, Wishlist, Theme/Lang di Drawer/Dropdown) */}
    <div className="flex items-center justify-end gap-5 lg:gap-7">
      <button onClick={openSearch} className="font-sans font-medium uppercase text-[11px] tracking-[0.16em] hover:opacity-60 transition-opacity">
        Cari
      </button>
      <Link to="/wishlist" className="hidden md:inline-block font-sans font-medium uppercase text-[11px] tracking-[0.16em] hover:opacity-60 transition-opacity">
        Simpan ({wishlistCount})
      </Link>
      <button onClick={toggleTheme} aria-label="Ganti Tema" className="w-4 h-4 flex items-center justify-center hover:opacity-60 transition-opacity">
        {/* Sun / Moon 14px strokeWidth={1.25} */}
      </button>
    </div>
  </div>
</header>
```

---

## 3. SECTION-BY-SECTION GRAND DESIGN

Urutan ritme visual dirancang agar **tidak pernah terjadi dua layout serupa berturut-turut**:
1. **Hero** (Full-bleed Cinema Video)
2. **Kategori** (5-Kolom Uniform Architectural Strip)
3. **Warisan Nusantara** (Interactive Editorial Split + Color-Reactive Canvas)
4. **Pilihan Kurator** (1+4 Sticky Asymmetric Product Catalog)
5. **Seri Dunia** (Satu-satunya "Uneven Photographs" Gallery Wall)
6. **Manifesto** (Centered Typographic Breath)
7. **Footer** (4-Kolom Architectural Grid)

---

### SECTION 01: HERO (BALMORAL CINEMA)

* **Tinggi:** `h-[calc(100svh-32px)] min-h-[600px] max-h-[1080px]` (tepat 1 layar penuh di bawah AnnouncementBar `32px`).
* **Media:** `hero-catwalk.mp4` (`object-cover object-center`, autoplay, loop, muted, playsInline, poster frame resolusi tinggi).
* **Scrim Proteksi (Review #4):** Dua lapis gradient tipis:
  - Top scrim `h-32` (`from-[#11100F]/45 to-transparent`) agar link navbar putih terbaca.
  - Bottom scrim `h-56` (`from-[#11100F]/65 via-[#11100F]/20 to-transparent`) agar metadata bawah terbaca.
* **Anti-Tabrakan Mobile (Review #3):** Menggunakan `flex flex-col justify-between` dengan `pt-24 pb-8 md:pb-12` (bukan `absolute` bertumpuk). `DEENHA` selalu terkunci di slot tengah (`my-auto`), blok bawah hanya merender label musim + CTA pada `390px` (deskripsi kanan bawah tampil mulai `md:` / `768px` ke atas).
* **Copy Final (ID):**
  - Wordmark: `DEENHA`
  - Kiri Bawah (Eyebrow): `KOLEKSI 2026`
  - Kiri Bawah (CTA): `Jelajahi Koleksi` → `/shop`
  - Kanan Bawah (`md+`): `Busana bersahaja dan helaian wastra Nusantara, dirancang untuk keanggunan sehari-hari.`

```tsx
<section className="relative w-full h-[calc(100svh-32px)] min-h-[600px] max-h-[1080px] overflow-hidden bg-[#11100F]">
  {/* Full-bleed Catwalk Video */}
  <video
    autoPlay
    loop
    muted
    playsInline
    poster="/media/hero-catwalk-poster.jpg"
    className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
  >
    <source src="/videos/hero-catwalk.mp4" type="video/mp4" />
  </video>

  {/* Dual Legibility Scrims (Zero Muddy Midtone) */}
  <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#11100F]/45 to-transparent" />
  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#11100F]/70 via-[#11100F]/25 to-transparent" />

  {/* Content Safe Grid */}
  <div className="relative z-10 max-w-[1440px] mx-auto h-full px-4 md:px-8 lg:px-12 pt-20 pb-8 md:pb-12 flex flex-col justify-between text-[#FAF9F6]">
    {/* Top Spacer to keep wordmark optically centered */}
    <div className="h-6 md:h-10" aria-hidden="true" />

    {/* Center Brand Wordmark */}
    <div className="my-auto text-center select-none">
      <h1 className="font-serif font-light text-[44px] md:text-[72px] lg:text-[104px] leading-[0.95] tracking-[0.28em] pl-[0.28em] text-[#FAF9F6]">
        DEENHA
      </h1>
    </div>

    {/* Bottom Editorial Corners */}
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
      {/* Kiri Bawah */}
      <div className="flex flex-col items-start gap-3">
        <span className="font-sans font-medium uppercase text-[11px] leading-none tracking-[0.16em] text-[#FAF9F6]/80">
          Koleksi 2026
        </span>
        <Link
          to="/shop"
          className="group inline-flex items-center gap-3 font-sans font-medium uppercase text-[11px] leading-none tracking-[0.16em] text-[#FAF9F6] pb-1.5 border-b border-[#FAF9F6]/60 hover:border-[#FAF9F6] transition-colors duration-300"
        >
          <span>Jelajahi Koleksi</span>
          <span className="inline-block transition-transform duration-300 ease-editorial group-hover:translate-x-1">→</span>
        </Link>
      </div>

      {/* Kanan Bawah (Hidden on 390px to prevent crowding) */}
      <p className="hidden md:block max-w-[300px] lg:max-w-[340px] text-right font-sans font-normal text-[13px] lg:text-[14px] leading-[1.6] text-[#FAF9F6]/85">
        Busana bersahaja dan helaian wastra Nusantara, dirancang untuk keanggunan sehari-hari.
      </p>
    </div>
  </div>
</section>
```

---

### SECTION 02: KATEGORI BUSANA (5-COLUMN ARCHITECTURAL STRIP)

* **Alasan Layout:** Menggantikan square crop (`1:1`) yang memotong siluet busana dengan rasio vertikal **`4:5`** (`aspect-[4/5]`). Teks diletakkan **di bawah foto** (gaya Balmoral murni — tidak menutupi kain dan tidak butuh scrim berat), plus angka jumlah produk dinamis dari `products.ts` dalam font monospace.
* **Penamaan Editorial (Review #10):**
  1. `Scarf` (`16`) → `/shop?category=Scarves` — Foto: `image-1`
  2. `Gaun` (`03`) → `/shop?category=Dresses` — Foto: `dress-YD0l6pXPkZSqM41l`
  3. `Kerudung Instan` (`03`) → `/shop?category=Bergo` — Foto: `bergo-A1aPwKX8JgfWab9g`
  4. `Mukena` (`02`) → `/shop?category=Pray%20Set` — Foto: `prayset-mnlWv3KxDvf1NbQn`
  5. `Bingkisan` (`01`) → `/shop?category=Hampers` — Foto: Hampers editorial photo
* **Responsive Behavior:**
  - `390px`: Horizontal snap rail (`flex overflow-x-auto snap-x snap-mandatory gap-3 -mx-4 px-4`) dengan lebar tiap kartu `w-[68vw]` (`265px`) sehingga item ke-2 mengintip sebagai affordance swipe.
  - `768px`: Horizontal rail `w-[38vw]` atau 5-col grid (`md:grid md:grid-cols-5 md:gap-4`). Gunakan `md:grid md:grid-cols-5` agar seluruh 5 kategori langsung terbaca sekaligus.
  - `1440px`: `lg:grid-cols-5 lg:gap-6` (masing-masing kolom `249.6px × 312px`).

```tsx
<section className="py-20 md:py-24 lg:py-32 border-b border-[#E4E0D8] dark:border-[#282623]">
  <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
    {/* Section Header */}
    <div className="flex items-end justify-between mb-10 lg:mb-14">
      <div>
        <p className="font-sans font-medium uppercase text-[11px] leading-none tracking-[0.16em] text-[#8E8980] dark:text-[#6E6961] mb-3">
          Kategori
        </p>
        <h2 className="font-serif font-normal text-[28px] md:text-[34px] lg:text-[40px] leading-[1.15] tracking-[-0.015em] text-[#161513] dark:text-[#F4F2ED]">
          Ragam Busana
        </h2>
      </div>
      <Link
        to="/shop"
        className="font-sans font-medium uppercase text-[11px] leading-none tracking-[0.16em] text-[#161513] dark:text-[#F4F2ED] pb-1 border-b border-[#161513]/40 dark:border-[#F4F2ED]/40 hover:border-[#161513] dark:hover:border-[#F4F2ED] transition-colors"
      >
        Lihat Semua ({totalProducts})
      </Link>
    </div>

    {/* 5-Category Strip: Swipe Rail on 390px, 5-Col Grid on 768px+ */}
    <div className="flex md:grid md:grid-cols-5 gap-3 md:gap-4 lg:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {categories.map((cat) => (
        <Link
          key={cat.filterKey}
          to={`/shop?category=${encodeURIComponent(cat.filterKey)}`}
          className="group shrink-0 w-[68vw] sm:w-[44vw] md:w-auto snap-start block"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E8E5DE] dark:bg-[#22201D]">
            <img
              src={cat.image}
              alt={cat.label}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
            />
          </div>
          <div className="mt-3.5 flex items-baseline justify-between gap-2">
            <h3 className="font-sans font-normal text-[14px] lg:text-[15px] leading-[1.3] text-[#161513] dark:text-[#F4F2ED] group-hover:opacity-65 transition-opacity">
              {cat.label}
            </h3>
            <span className="font-mono text-[10px] md:text-[11px] tracking-[0.08em] text-[#8E8980] dark:text-[#6E6961]">
              {String(cat.count).padStart(2, "0")}
            </span>
          </div>
        </Link>
      ))}
    </div>
  </div>
</section>
```

---

### SECTION 03: WARISAN NUSANTARA (HERITAGE TEXTILE WORLDS)

* **Alasan Positioning (Review #9):** Inilah diferensiator mutlak DEENHA. Ditempatkan di *surface band* (`bg-[#F1EFEA] dark:bg-[#191816]`) untuk menciptakan jeda tonal tanpa kotak/shadow.
* **Struktur (Asymmetric 12-Col Interactive Editorial Split):**
  - **Kiri (`lg:col-span-6`):** Header `Warisan Nusantara` + daftar 5 chapter interaktif (`Songket`, `Parang`, `Lombok`, `Kawung`, `Borneo`). Saat di-hover (desktop) atau di-tap (mobile), chapter menjadi aktif: muncul garis aksen `2px` dan titik warna `6px` menggunakan **exact hex heritage** (`#B59A62`, `#A9654E`, `#8A927D`, `#718093`, `#27364A`), deskripsi singkat 1 kalimat terbuka halus, dan foto di kanan melakukan crossfade.
  - **Kanan (`lg:col-span-5 lg:col-start-8`):** Satu bingkai vertikal besar `aspect-[3/4]` yang menampilkan foto asli dari folder `Warisan Nusantara/{chapter}`, dengan bar tipis `3px` di tepi bawah berwarna hex wastra aktif.
* **Copy Final (ID):**
  - Eyebrow: `WARISAN NUSANTARA`
  - Heading: `Lima Wastra, Satu Cerita`
  - Chapters:
    - `01` **Songket** (`#B59A62`) — *Palembang* — "Kilau benang emas yang merayakan keagungan tradisi Sumatra."
    - `02` **Parang** (`#A9654E`) — *Keraton Jawa* — "Garis diagonal tegas sebagai lambang keteguhan dan kesinambungan."
    - `03` **Lombok** (`#8A927D`) — *Nusa Tenggara* — "Tenun bumi Sasak dalam palet hijau teduh dan ritme geometris."
    - `04` **Kawung** (`#718093`) — *Yogyakarta* — "Simetri kelopak aren yang menandai kejernihan budi dan keseimbangan."
    - `05` **Borneo** (`#27364A`) — *Kalimantan* — "Sulur hutan dan ukiran sungai dalam biru malam yang dalam."
  - CTA Bawah: `Masuk ke Dunia Warisan` → `/world/heritage`

```tsx
// State: const [activeIndex, setActiveIndex] = useState(0);
// const active = heritageChapters[activeIndex];
<section className="py-20 md:py-24 lg:py-36 bg-[#F1EFEA] dark:bg-[#191816]">
  <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-6 items-start">
      
      {/* Kiri: Editorial Index (6 cols) */}
      <div className="lg:col-span-6 flex flex-col justify-between">
        <div className="mb-10 lg:mb-14">
          <p className="font-sans font-medium uppercase text-[11px] leading-none tracking-[0.16em] text-[#8E8980] dark:text-[#6E6961] mb-3">
            Warisan Nusantara
          </p>
          <h2 className="font-serif font-normal text-[28px] md:text-[34px] lg:text-[40px] leading-[1.15] tracking-[-0.015em] text-[#161513] dark:text-[#F4F2ED]">
            Lima Wastra, Satu Cerita
          </h2>
        </div>

        {/* Mobile Preview Image (Tampil di atas daftar pada 390px-768px agar visual langsung terasa) */}
        <div className="lg:hidden mb-8">
          <Link to={`/world/heritage/${active.slug}`} className="block relative aspect-[4/5] w-full overflow-hidden bg-[#E8E5DE] dark:bg-[#22201D]">
            <img
              key={active.slug}
              src={active.image}
              alt={active.name}
              className="w-full h-full object-cover object-center transition-opacity duration-500"
            />
            <span
              className="absolute bottom-0 left-0 right-0 h-[3px] transition-colors duration-500"
              style={{ backgroundColor: active.hex }}
            />
          </Link>
        </div>

        {/* 5-Chapter Interactive List */}
        <div className="border-t border-[#E4E0D8] dark:border-[#282623]">
          {heritageChapters.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={item.slug}
                onMouseEnter={() => setActiveIndex(idx)}
                className="border-b border-[#E4E0D8] dark:border-[#282623]"
              >
                <div className="py-5 lg:py-6 flex items-start justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="text-left flex items-baseline gap-4 lg:gap-6 flex-1 group"
                  >
                    <span className="font-mono text-[10px] md:text-[11px] tracking-[0.08em] text-[#8E8980] dark:text-[#6E6961]">
                      0{idx + 1}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <span
                          className={[
                            "font-serif text-[22px] md:text-[26px] lg:text-[28px] leading-[1.15] transition-colors duration-300",
                            isActive
                              ? "text-[#161513] dark:text-[#F4F2ED]"
                              : "text-[#8E8980] dark:text-[#6E6961] group-hover:text-[#161513] dark:group-hover:text-[#F4F2ED]",
                          ].join(" ")}
                        >
                          {item.name}
                        </span>
                        <span
                          className="w-1.5 h-1.5 rounded-full transition-transform duration-300"
                          style={{
                            backgroundColor: item.hex,
                            transform: isActive ? "scale(1.25)" : "scale(0.8)",
                            opacity: isActive ? 1 : 0.45,
                          }}
                        />
                      </div>

                      {/* Expanding Editorial Note */}
                      <div
                        className={[
                          "grid transition-all duration-500 ease-editorial",
                          isActive ? "grid-rows-[1fr] opacity-100 mt-2" : "grid-rows-[0fr] opacity-0 mt-0",
                        ].join(" ")}
                      >
                        <p className="overflow-hidden font-sans text-[13px] lg:text-[14px] leading-[1.6] text-[#625E57] dark:text-[#A19B91] max-w-[440px]">
                          {item.excerpt}
                        </p>
                      </div>
                    </div>
                  </button>

                  {/* Right Origin + Direct Chapter Link */}
                  <div className="flex items-center gap-4 pt-1 shrink-0">
                    <span className="hidden sm:inline font-sans uppercase text-[10px] tracking-[0.14em] text-[#8E8980] dark:text-[#6E6961]">
                      {item.origin}
                    </span>
                    <Link
                      to={`/world/heritage/${item.slug}`}
                      aria-label={`Jelajahi bab ${item.name}`}
                      className={[
                        "font-sans text-[14px] transition-all duration-300",
                        isActive
                          ? "opacity-100 translate-x-0 text-[#161513] dark:text-[#F4F2ED]"
                          : "opacity-30 -translate-x-1 text-[#8E8980]",
                      ].join(" ")}
                    >
                      →
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer CTA */}
        <div className="mt-10">
          <Link
            to="/world/heritage"
            className="inline-flex items-center gap-3 font-sans font-medium uppercase text-[11px] leading-none tracking-[0.16em] text-[#161513] dark:text-[#F4F2ED] pb-1.5 border-b border-[#161513] dark:border-[#F4F2ED] hover:opacity-65 transition-opacity"
          >
            <span>Masuk ke Dunia Warisan</span>
            <span>→</span>
          </Link>
        </div>
      </div>

      {/* Kanan: Tall 3:4 Editorial Portrait (Desktop Only, Sticky) */}
      <div className="hidden lg:block lg:col-span-5 lg:col-start-8 sticky top-28">
        <Link
          to={`/world/heritage/${active.slug}`}
          className="group block relative aspect-[3/4] w-full overflow-hidden bg-[#E8E5DE] dark:bg-[#22201D]"
        >
          {heritageChapters.map((item, idx) => (
            <img
              key={item.slug}
              src={item.image}
              alt={item.name}
              className={[
                "absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-editorial group-hover:scale-[1.03]",
                idx === activeIndex ? "opacity-100 scale-100" : "opacity-0 scale-[1.04] pointer-events-none",
              ].join(" ")}
            />
          ))}
          {/* Exact Heritage Color Hairline Indicator */}
          <div
            className="absolute bottom-0 left-0 right-0 h-[3px] transition-colors duration-500"
            style={{ backgroundColor: active.hex }}
          />
        </Link>
        <div className="mt-3.5 flex items-center justify-between font-mono text-[11px] tracking-[0.08em] text-[#8E8980] dark:text-[#6E6961]">
          <span>BAB 0{activeIndex + 1} / 05</span>
          <span className="uppercase">{active.name} — {active.origin}</span>
        </div>
      </div>

    </div>
  </div>
</section>
```

---

### SECTION 04: PILIHAN KURATOR (FEATURED PRODUCTS — 5 REAL PRODUCTS)

* **Alasan Layout (Review #5 & #6):** Menghindari *double gallery wall* dengan menggunakan **1+4 Sticky Architectural Catalog Grid**. Semua foto menggunakan rasio vertikal fashion **`3:4`** (`aspect-[3/4]`), nol card border, nol shadow, metadata rapi di bawah foto.
* **5 Produk Data Asli (`src/data/products.ts`):**
  1. **Lead Sticky (`col-span-5`):** `Songket Scarves` — `Rp 249.000` · *Scarves / Warisan* (Badge: `WARISAN`)
  2. **Grid 1:** `Eliza Premium Voal Scarf` — `Rp 189.000` · *Scarves*
  3. **Grid 2:** `Luna Silk Scarf Collection` — `Rp 259.000` · *Scarves* (Badge: `BARU`)
  4. **Grid 3:** `Zahra Elegant Dress` — `Rp 459.000` · *Gaun*
  5. **Grid 4:** `Fatima Premium Pray Set` — `Rp 389.000` · *Mukena*
* **Responsive Behavior:**
  - `390px`: 1 Lead card full-width (`aspect-[3/4]`) + 4 produk di bawahnya dalam `grid-cols-2 gap-x-3 gap-y-8`.
  - `768px`: 1 Lead card full-width (`aspect-[4/5]` max-w-md atau `grid-cols-12`: Lead `col-span-5` sticky + 2×2 `col-span-7`). Mulai `lg:` (`1024px+`) aktifkan sticky split `5 + 7`, pada `768px` gunakan `md:grid-cols-2` agar tiap kartu tetap lapang.

```tsx
<section className="py-20 md:py-24 lg:py-36">
  <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
    {/* Header */}
    <div className="flex items-end justify-between mb-10 lg:mb-16">
      <div>
        <p className="font-sans font-medium uppercase text-[11px] leading-none tracking-[0.16em] text-[#8E8980] dark:text-[#6E6961] mb-3">
          Pilihan Kurator
        </p>
        <h2 className="font-serif font-normal text-[28px] md:text-[34px] lg:text-[40px] leading-[1.15] tracking-[-0.015em] text-[#161513] dark:text-[#F4F2ED]">
          Karya Utama Musim Ini
        </h2>
      </div>
      <Link
        to="/shop"
        className="font-sans font-medium uppercase text-[11px] leading-none tracking-[0.16em] text-[#161513] dark:text-[#F4F2ED] pb-1 border-b border-[#161513]/40 dark:border-[#F4F2ED]/40 hover:border-[#161513] dark:hover:border-[#F4F2ED] transition-colors"
      >
        Katalog Lengkap
      </Link>
    </div>

    {/* 1 + 4 Editorial Catalog Layout */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-6 items-start">
      
      {/* Lead Featured Product (Sticky on Desktop) */}
      <article className="lg:col-span-5 lg:sticky lg:top-28">
        <Link to={`/product/${leadProduct.id}`} className="group block">
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E8E5DE] dark:bg-[#22201D]">
            <img
              src={leadProduct.image}
              alt={leadProduct.name}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
            />
            {leadProduct.badge && (
              <span className="absolute top-3 left-3 bg-[#F9F8F5]/90 dark:bg-[#11100F]/90 px-2.5 py-1 font-sans font-medium uppercase text-[10px] leading-none tracking-[0.14em] text-[#161513] dark:text-[#F4F2ED]">
                {leadProduct.badge}
              </span>
            )}
          </div>
          <div className="mt-4 flex items-baseline justify-between gap-4">
            <div>
              <p className="font-sans uppercase text-[10px] tracking-[0.14em] text-[#8E8980] dark:text-[#6E6961] mb-1">
                {leadProduct.categoryLabel}
              </p>
              <h3 className="font-sans font-normal text-[15px] lg:text-[16px] leading-[1.4] text-[#161513] dark:text-[#F4F2ED] group-hover:opacity-65 transition-opacity">
                {leadProduct.name}
              </h3>
            </div>
            <span className="font-sans text-[14px] text-[#625E57] dark:text-[#A19B91] shrink-0">
              {formatIDR(leadProduct.price)}
            </span>
          </div>
        </Link>
      </article>

      {/* Supporting 2x2 Grid (4 Real Products) */}
      <div className="lg:col-span-7 grid grid-cols-2 gap-x-3 gap-y-8 md:gap-x-5 md:gap-y-10 lg:gap-x-6 lg:gap-y-12">
        {supportingProducts.map((product) => (
          <article key={product.id}>
            <Link to={`/product/${product.id}`} className="group block">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E8E5DE] dark:bg-[#22201D]">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                />
                {product.badge && (
                  <span className="absolute top-2.5 left-2.5 bg-[#F9F8F5]/90 dark:bg-[#11100F]/90 px-2 py-1 font-sans font-medium uppercase text-[10px] leading-none tracking-[0.14em] text-[#161513] dark:text-[#F4F2ED]">
                    {product.badge}
                  </span>
                )}
              </div>
              <div className="mt-3 space-y-1">
                <h3 className="font-sans font-normal text-[13px] md:text-[15px] lg:text-[16px] leading-[1.35] text-[#161513] dark:text-[#F4F2ED] line-clamp-1 group-hover:opacity-65 transition-opacity">
                  {product.name}
                </h3>
                <p className="font-sans text-[12px] md:text-[13px] lg:text-[14px] text-[#625E57] dark:text-[#A19B91]">
                  {formatIDR(product.price)}
                </p>
              </div>
            </Link>
          </article>
        ))}
      </div>

    </div>
  </div>
</section>
```

---

### SECTION 05: SERI DUNIA (WORLD SERIES — THE SINGLE GALLERY WALL)

* **Alasan Layout:** Inilah **satu-satunya** *uneven-photographs gallery wall* di homepage (memenuhi direction tanpa redundansi). Menggunakan grid 12 kolom dengan ritme offset vertikal presisi (`lg:mt-28`, `lg:-mt-16`, `lg:mt-20`) dan variasi 3 rasio vertikal/editorial (`3:4`, `4:5`, `2:3`) agar terasa seperti dinding pameran galeri foto.
* **6 Seri Asli (dari folder foto series):**
  1. `Hagia Sophia` — `col-span-5`, `aspect-[3/4]`, offset `0px`
  2. `Cairo Series` — `col-span-4 col-start-8`, `aspect-[4/5]`, offset `lg:mt-28` (`112px`)
  3. `Kintsugi Japan` — `col-span-4 col-start-2`, `aspect-[2/3]`, offset `lg:mt-16` (`64px`)
  4. `Alyssum Flowers` — `col-span-5 col-start-7`, `aspect-[4/5]`, offset `lg:-mt-12` (`-48px`)
  5. `Arabic` — `col-span-4 col-start-1`, `aspect-[4/5]`, offset `lg:mt-20` (`80px`)
  6. `Keffiyeh` — `col-span-5 col-start-7`, `aspect-[3/4]`, offset `lg:mt-8` (`32px`)
* **Responsive Behavior:**
  - `390px`: Staggered 2-kolom editorial ringan (`grid-cols-2 gap-x-3 gap-y-10`) di mana kolom genap diberi offset halus `mt-8` (`32px`) — tetap terasa *uneven gallery* tanpa merusak keterbacaan di layar sempit!
  - `768px`: `md:grid-cols-2 md:gap-x-8 md:gap-y-14` dengan offset kolom genap `md:mt-16`.
  - `1440px`: Full 12-col gallery wall sesuai koordinat di atas.

```tsx
// Layout coordinates per index (6 series)
const gallerySpecs = [
  { col: "lg:col-span-5 lg:col-start-1 lg:mt-0", aspect: "aspect-[3/4]" },
  { col: "lg:col-span-4 lg:col-start-8 lg:mt-28", aspect: "aspect-[4/5]" },
  { col: "lg:col-span-4 lg:col-start-2 lg:mt-16", aspect: "aspect-[2/3]" },
  { col: "lg:col-span-5 lg:col-start-7 lg:-mt-10", aspect: "aspect-[4/5]" },
  { col: "lg:col-span-4 lg:col-start-1 lg:mt-20", aspect: "aspect-[4/5]" },
  { col: "lg:col-span-5 lg:col-start-7 lg:mt-6", aspect: "aspect-[3/4]" },
];

<section className="py-20 md:py-24 lg:py-36 border-t border-[#E4E0D8] dark:border-[#282623]">
  <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
    {/* Centered Minimal Header */}
    <div className="max-w-[540px] mb-14 lg:mb-24">
      <p className="font-sans font-medium uppercase text-[11px] leading-none tracking-[0.16em] text-[#8E8980] dark:text-[#6E6961] mb-3">
        Seri Dunia
      </p>
      <h2 className="font-serif font-normal text-[28px] md:text-[34px] lg:text-[40px] leading-[1.15] tracking-[-0.015em] text-[#161513] dark:text-[#F4F2ED]">
        Terinspirasi dari Penjuru Peradaban
      </h2>
    </div>

    {/* Gallery Wall: 2-Col Light Stagger on Mobile/Tablet, 12-Col Architectural Scatter on Desktop */}
    <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-3 gap-y-10 md:gap-x-8 md:gap-y-14 lg:gap-x-6 lg:gap-y-0 items-start">
      {worldSeriesList.slice(0, 6).map((series, idx) => {
        const spec = gallerySpecs[idx];
        const mobileOffset = idx % 2 === 1 ? "mt-8 md:mt-16 lg:mt-0" : "";
        return (
          <motion.article
            key={series.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className={`${mobileOffset} ${spec.col}`}
          >
            <Link to={`/shop?series=${encodeURIComponent(series.slug)}`} className="group block">
              <div className={`relative w-full overflow-hidden bg-[#E8E5DE] dark:bg-[#22201D] ${spec.aspect}`}>
                <img
                  src={series.coverImage}
                  alt={series.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3.5 flex items-baseline justify-between gap-2">
                <h3 className="font-serif font-normal text-[17px] md:text-[20px] lg:text-[22px] leading-[1.2] text-[#161513] dark:text-[#F4F2ED] group-hover:opacity-65 transition-opacity">
                  {series.title}
                </h3>
                <span className="font-mono text-[10px] tracking-[0.08em] text-[#8E8980] dark:text-[#6E6961]">
                  0{idx + 1}
                </span>
              </div>
              <p className="mt-1 font-sans text-[12px] lg:text-[13px] text-[#625E57] dark:text-[#A19B91]">
                {series.subtitle}
              </p>
            </Link>
          </motion.article>
        );
      })}
    </div>
  </div>
</section>
```

---

### SECTION 06: MANIFESTO / BRAND STORY

* **Fungsi:** Jeda tipografi yang tenang sebelum footer. Satu pernyataan tunggal dengan lebar baca ideal (`max-w-[740px]`), ruang napas ekstrem (`py-24 lg:py-44`).
* **Copy Final (ID):**
  - Eyebrow: `TENTANG DEENHA`
  - Statement: `Kami percaya kesahajaan tidak pernah kehilangan daya. Setiap helai DEENHA lahir dari pertemuan wastra Nusantara, material pilihan, dan potongan yang tenang—dirancang untuk menemani langkah perempuan Indonesia lintas generasi.`
  - CTA: `Baca Kisah Kami` → `/about`

```tsx
<section className="py-24 md:py-32 lg:py-44 bg-[#F1EFEA] dark:bg-[#191816]">
  <div className="max-w-[760px] mx-auto px-4 md:px-8 text-center">
    <p className="font-sans font-medium uppercase text-[11px] leading-none tracking-[0.16em] text-[#8E8980] dark:text-[#6E6961] mb-6 lg:mb-8">
      Tentang DEENHA
    </p>
    <blockquote className="font-serif font-light text-[22px] md:text-[30px] lg:text-[36px] leading-[1.35] tracking-[-0.01em] text-[#161513] dark:text-[#F4F2ED]">
      Kami percaya kesahajaan tidak pernah kehilangan daya. Setiap helai DEENHA lahir dari pertemuan wastra Nusantara, material pilihan, dan potongan yang tenang—dirancang untuk menemani langkah perempuan Indonesia lintas generasi.
    </blockquote>
    <div className="mt-10 lg:mt-12">
      <Link
        to="/about"
        className="inline-flex items-center gap-3 font-sans font-medium uppercase text-[11px] leading-none tracking-[0.16em] text-[#161513] dark:text-[#F4F2ED] pb-1.5 border-b border-[#161513] dark:border-[#F4F2ED] hover:opacity-65 transition-opacity"
      >
        <span>Baca Kisah Kami</span>
        <span>→</span>
      </Link>
    </div>
  </div>
</section>
```

---

### SECTION 07: SHARED 4-COLUMN ARCHITECTURAL FOOTER

* **Struktur:** 4 kolom presisi di desktop (`lg:grid-cols-12` → `4 + 2 + 3 + 3`), 2 kolom di tablet (`md:grid-cols-2`), stack rapi di mobile. Input newsletter hanya memakai `border-b` (zero box). Menyertakan switcher bahasa (`ID / EN / FR / ZH`) yang sudah ada di stack `react-i18next`.

```tsx
<footer className="pt-16 pb-10 lg:pt-24 lg:pb-12 border-t border-[#E4E0D8] dark:border-[#282623] bg-[#F9F8F5] dark:bg-[#11100F]">
  <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-12 md:gap-x-8 lg:gap-x-6 pb-16 lg:pb-24">
      
      {/* Col 1: Brand & Newsletter (4 cols) */}
      <div className="lg:col-span-4 lg:pr-8">
        <p className="font-serif font-light text-[22px] tracking-[0.26em] text-[#161513] dark:text-[#F4F2ED] mb-4">
          DEENHA
        </p>
        <p className="font-sans text-[13px] leading-[1.65] text-[#625E57] dark:text-[#A19B91] mb-6 max-w-[300px]">
          Dapatkan kabar peluncuran koleksi terbaru dan edisi terbatas wastra langsung di surel Anda.
        </p>
        <form className="flex items-end gap-3 border-b border-[#161513]/40 dark:border-[#F4F2ED]/40 focus-within:border-[#161513] dark:focus-within:border-[#F4F2ED] pb-2 max-w-[320px] transition-colors">
          <input
            type="email"
            placeholder="Alamat surel Anda"
            aria-label="Alamat surel"
            className="w-full bg-transparent text-[13px] text-[#161513] dark:text-[#F4F2ED] placeholder:text-[#8E8980] focus:outline-none"
          />
          <button
            type="submit"
            className="font-sans font-medium uppercase text-[11px] tracking-[0.16em] text-[#161513] dark:text-[#F4F2ED] hover:opacity-60 transition-opacity shrink-0"
          >
            Daftar
          </button>
        </form>
      </div>

      {/* Col 2: Belanja (2 cols) */}
      <div className="lg:col-span-2 lg:col-start-6">
        <h3 className="font-sans font-medium uppercase text-[11px] tracking-[0.16em] text-[#8E8980] dark:text-[#6E6961] mb-5">
          Belanja
        </h3>
        <ul className="space-y-3 font-sans text-[13px] text-[#161513] dark:text-[#F4F2ED]">
          <li><Link to="/shop" className="hover:opacity-60 transition-opacity">Semua Produk</Link></li>
          <li><Link to="/scarves" className="hover:opacity-60 transition-opacity">Scarf & Kerudung</Link></li>
          <li><Link to="/shop?category=Dresses" className="hover:opacity-60 transition-opacity">Gaun</Link></li>
          <li><Link to="/shop?category=Pray%20Set" className="hover:opacity-60 transition-opacity">Mukena</Link></li>
          <li><Link to="/shop?category=Hampers" className="hover:opacity-60 transition-opacity">Bingkisan</Link></li>
        </ul>
      </div>

      {/* Col 3: Dunia DEENHA (2 cols) */}
      <div className="lg:col-span-2">
        <h3 className="font-sans font-medium uppercase text-[11px] tracking-[0.16em] text-[#8E8980] dark:text-[#6E6961] mb-5">
          Eksplorasi
        </h3>
        <ul className="space-y-3 font-sans text-[13px] text-[#161513] dark:text-[#F4F2ED]">
          <li><Link to="/world/heritage" className="hover:opacity-60 transition-opacity">Warisan Nusantara</Link></li>
          <li><Link to="/journal" className="hover:opacity-60 transition-opacity">Jurnal</Link></li>
          <li><Link to="/about" className="hover:opacity-60 transition-opacity">Tentang Kami</Link></li>
          <li><Link to="/wishlist" className="hover:opacity-60 transition-opacity">Daftar Simpan</Link></li>
        </ul>
      </div>

      {/* Col 4: Layanan Pelanggan (3 cols) */}
      <div className="lg:col-span-3">
        <h3 className="font-sans font-medium uppercase text-[11px] tracking-[0.16em] text-[#8E8980] dark:text-[#6E6961] mb-5">
          Layanan
        </h3>
        <ul className="space-y-3 font-sans text-[13px] text-[#161513] dark:text-[#F4F2ED]">
          <li><Link to="/contact" className="hover:opacity-60 transition-opacity">Hubungi Kami</Link></li>
          <li><Link to="/shipping" className="hover:opacity-60 transition-opacity">Pengiriman</Link></li>
          <li><Link to="/returns" className="hover:opacity-60 transition-opacity">Pengembalian</Link></li>
          <li><Link to="/size-guide" className="hover:opacity-60 transition-opacity">Panduan Ukuran</Link></li>
          <li><Link to="/faq" className="hover:opacity-60 transition-opacity">Pertanyaan Umum</Link></li>
        </ul>
      </div>
    </div>

    {/* Bottom Meta Strip: Copyright + 4-Language Switcher */}
    <div className="pt-8 border-t border-[#E4E0D8] dark:border-[#282623] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <p className="font-mono text-[11px] tracking-[0.06em] text-[#8E8980] dark:text-[#6E6961]">
        © {new Date().getFullYear()} DEENHA. SELURUH HAK CIPTA DILINDUNGI.
      </p>
      <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.08em]">
        {["ID", "EN", "FR", "ZH"].map((lang) => (
          <button
            key={lang}
            onClick={() => i18n.changeLanguage(lang.toLowerCase())}
            className={
              i18n.language.toUpperCase() === lang
                ? "text-[#161513] dark:text-[#F4F2ED] underline underline-offset-4"
                : "text-[#8E8980] dark:text-[#6E6961] hover:text-[#161513] dark:hover:text-[#F4F2ED] transition-colors"
            }
          >
            {lang}
          </button>
        ))}
      </div>
    </div>
  </div>
</footer>
```

---

## 4. RESPONSIVE MATRIX (EXACT BREAKPOINTS)

| Section | `390px` (Mobile Primary) | `768px` (Tablet) | `1440px` (Desktop Editorial) |
| :--- | :--- | :--- | :--- |
| **Container Padding** | `16px` (`px-4`) | `32px` (`px-8`) | `48px` (`px-12`), max `1440px` |
| **Navbar** | `56px` tinggi. `Menu` (kiri), Logo saat scroll (tengah), `Cari` + Theme (kanan). | `56px` tinggi. Tambah `Simpan (0)` di kanan. | `64px` tinggi. 4 link penuh di kiri, logo tengah (muncul > `80px`), 3 utilitas kanan. |
| **01. Hero** | `DEENHA` `44px`. Kiri bawah: `Koleksi 2026` + CTA. Deskripsi kanan disembunyikan (`hidden`). | `DEENHA` `72px`. Kedua sudut bawah aktif (`flex-row justify-between`). | `DEENHA` `104px`, tracking `0.28em`. Margin bawah `48px`. |
| **02. Kategori** | Horizontal snap rail (`w-[68vw]`, `gap-3`). 5 item `4:5`. | 5-kolom grid seragam (`grid-cols-5 gap-4`). | 5-kolom grid seragam (`grid-cols-5 gap-6`), kartu `249px × 312px`. |
| **03. Warisan** | 1 kolom. Foto `4:5` tampil di **atas** daftar 5 wastra (tap item → ganti foto + buka narasi). | Sama dengan mobile, padding `py-24`. | 12-kolom split (`6` daftar kiri + `5` foto `3:4` sticky kanan). Hover langsung crossfade. |
| **04. Produk Utama** | 1 Lead full-width (`3:4`) + 4 produk di bawah dalam `grid-cols-2 gap-x-3 gap-y-8`. | 1 Lead full-width + 2×2 grid (`gap-x-5 gap-y-10`). | `5-col` Lead sticky kiri (`top-28`) + `7-col` 2×2 grid kanan (`gap-x-6 gap-y-12`). |
| **05. Seri Dunia** | `grid-cols-2 gap-x-3 gap-y-10`, item genap offset `mt-8` (`32px`). | `grid-cols-2 gap-x-8 gap-y-14`, item genap offset `mt-16` (`64px`). | 12-kolom asymmetric gallery wall dengan 6 koordinat offset unik (`-40px` s.d. `+112px`). |
| **06. Brand Story** | `py-24`, serif `22px`, `px-4`. | `py-32`, serif `30px`, `max-w-[760px]`. | `py-44`, serif `36px`, `leading-[1.35]`. |
| **07. Footer** | 1 kolom stack, `gap-y-12`. | `grid-cols-2 gap-x-8`. | 12-kolom (`4 + 2 + 2 + 3`), bottom strip horizontal. |

---

## 5. INTERACTION & MOTION SPECIFICATION

1. **Global Easing Curve:** `cubic-bezier(0.22, 1, 0.36, 1)` (Quintic Ease-Out — mulai responsif, berhenti sehalus sutra). Jangan pernah memakai `bounce` atau `spring` memantul.
2. **Navbar Scroll Morph:**
   - Trigger: `window.scrollY > 80`.
   - Transisi: `duration-500 ease-editorial`. Background berubah `transparent` → `bg-[#F9F8F5]/95 backdrop-blur-md`; `top-8` → `top-0`; Wordmark `opacity-0 -translate-y-1` → `opacity-100 translate-y-0`.
3. **Image Hover (All Cards & Gallery):**
   - Container: `overflow-hidden`.
   - Image: `transition-transform duration-700 ease-editorial group-hover:scale-[1.03]` (untuk produk/editorial besar) atau `scale-[1.04]` (untuk kartu kecil). Zero perubahan brightness/filter agar warna kain tetap akurat.
4. **Heritage Chapter Crossfade:**
   - Kelima gambar pre-mounted dengan `absolute inset-0` (hindari flicker reload jaringan saat hover cepat).
   - Aktif: `opacity-100 scale-100`, Non-aktif: `opacity-0 scale-[1.04]`. Durasi `700ms`.
   - Aksen garis `3px` di tepi bawah berubah warna sesuai hex wastra (`transition-colors duration-500`).
5. **Scroll Reveal (Gallery Wall & Manifesto):**
   - Framer Motion `initial={{ opacity: 0, y: 24 }}` → `whileInView={{ opacity: 1, y: 0 }}`, `viewport={{ once: true, margin: "-80px" }}`, `duration: 0.75`.
   - Hormati `prefers-reduced-motion`: bungkus `<MotionConfig reducedMotion="user">` di root `App.tsx`.
6. **CTA Micro-Interaction:**
   - Panah `→` bergeser `translate-x-1` (`4px`) selama `300ms`. Border bawah beralih dari `40%` opacity ke `100%` opacity.

---

## 6. CHECKLIST VERIFIKASI IMPLEMENTASI
- [x] **Tanpa dobel brand name:** Wordmark navbar `opacity-0` di puncak homepage, tampil hanya saat scroll `> 80px`.
- [x] **Navbar terbaca di semua posisi:** Scrim atas `45%` di hero, solid surface + hairline `1px` saat scroll.
- [x] **Hero aman di `390px`:** Flex vertical layout (`justify-between`), deskripsi kanan disembunyikan di mobile.
- [x] **Tanpa double gallery wall:** Urutan tegas: Video → 5-Col Uniform Strip → Heritage Split → 1+4 Sticky Catalog → Single Gallery Wall → Manifesto.
- [x] **Rasio vertikal fashion:** `4:5` untuk kategori, `3:4` untuk produk & heritage, `3:4` / `4:5` / `2:3` untuk gallery wall. Nol rasio `16:9`.
- [x] **Warisan Nusantara terangkat:** Punya panggung khusus di Section 03 lengkap dengan 5 kode hex akurat (`#B59A62`, `#A9654E`, `#8A927D`, `#718093`, `#27364A`).
- [x] **Copy Indonesia editorial & natural:** `Koleksi 2026`, `Kerudung Instan`, `Mukena`, `Bingkisan`, `Lima Wastra, Satu Cerita`, `Pilihan Kurator`.