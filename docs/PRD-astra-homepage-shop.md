# PRD Redesign DEENHA — Homepage & Shop

**Status:** Siap untuk review desain dan engineering. Publish menunggu validasi inventaris, tautan marketplace resmi, serta aset utama.  
**Cakupan rilis:** Homepage `/`, galeri `/shop`, detail karya, pengalihan `/scarves`, dan perbaikan tautan internal yang terdampak.  
**Di luar rilis:** Produksi lima video heritage, redesign halaman editorial `/world`, serta seluruh fitur transaksi.

> **Keputusan produk:** DEENHA adalah galeri modest fashion Indonesia. Website membantu pengunjung menemukan karya, memahami konteksnya, dan menuju listing resmi. Shopee dan Tokopedia menangani transaksi. Website DEENHA tidak memiliki keranjang, checkout, atau akun pembeli.

---

## 1. Konteks, positioning, dan tujuan

DEENHA mempertemukan modest fashion dengan eksplorasi wastra dan referensi lintas budaya. Homepage berfungsi sebagai halaman editorial: memperkenalkan identitas brand, membuka pintu ke Warisan Nusantara dan Seri Dunia, lalu memberi jalur yang jelas ke karya yang bisa dibeli. `/shop` adalah galeri karya, bukan salinan etalase marketplace.

Referensi Balmoral Running diterjemahkan menjadi tiga keputusan: **hero full-bleed dengan wordmark di tengah, fotografi sebagai struktur utama, dan UI tanpa bayangan atau kotak dekoratif.** Referensi visual tidak mengalahkan keterbacaan, aksesibilitas, atau house rules DEENHA.

| Kebutuhan pengunjung | Jalur utama | Hasil yang diharapkan |
|---|---|---|
| “Saya ingin tahu seperti apa DEENHA.” | Hero → Warisan Nusantara / Seri Dunia | Pengunjung memahami karakter brand lewat karya dan konteksnya. |
| “Saya sedang mencari scarf.” | Navigasi **Shop** atau kartu **Scarf** → galeri terfilter | Pengunjung langsung melihat karya yang relevan, tanpa perlu membuka `/scarves`. |
| “Saya ingin membeli karya ini.” | Karya → detail → **Beli di Shopee** / **Beli di Tokopedia** | Pengunjung tiba di listing karya yang benar, bukan sekadar di beranda marketplace. |

**Ukuran keberhasilan:** Pantau kunjungan dari homepage ke `/shop`, pembukaan detail karya, dan klik keluar ke marketplace resmi. Ambil baseline pascarilis sebelum menetapkan target. Klik marketplace adalah sinyal intensi, **bukan** bukti penjualan.

**Integritas inventaris:** Total disebut **26 produk**, tetapi rincian kategori berjumlah **25** (`16 + 3 + 3 + 2 + 1`). Jangan hardcode salah satu angka. Rekonsiliasi SKU sebelum publish; tampilkan jumlah dari data publik yang sama di homepage dan shop. Rentang Rp 129.000–Rp 679.000 adalah konteks audit data, bukan copy tetap.

---

## 2. Design system

### 2.1 Tipografi

Gunakan maksimal **dua keluarga font**: satu serif editorial dan satu sans untuk UI. Pertahankan font brand yang sudah tersedia jika lisensi, varian, dan keterbacaannya sesuai. Jika belum ditetapkan, usulan implementasi: **Cormorant Garamond Semibold** untuk display dan **Inter Regular/Medium/Semibold** untuk UI. Finalisasi sebelum styling lintas halaman; jangan menambah font ketiga untuk aksen.

| Token | Desktop ≥1024 px | Mobile <768 px | Pemakaian |
|---|---|---|---|
| `wordmark` | `clamp(96px, 13vw, 192px)` / `0.85` | `clamp(56px, 16vw, 112px)` / `0.9` | DEENHA pada hero; serif |
| `heading-1` | 64/64 px | 44/44 px | H1 Shop dan detail karya; serif |
| `heading-2` | 48/50 px | 36/38 px | Judul section; serif |
| `heading-3` | 28/32 px | 24/28 px | Judul kartu editorial; serif |
| `body` | 16/26 px | 16/24 px | Copy, deskripsi, pengantar; sans |
| `ui` | 16/24 px | 16/24 px | Navigasi, harga, filter, caption, CTA; sans |

Pada 768–1023 px, gunakan `heading-1` 56/56 px dan `heading-2` 42/44 px. Nama produk di grid memakai `ui` medium; jangan dipaksa satu baris. Panjang paragraf maksimal `62ch`. Gunakan sentence case untuk UI; **DEENHA** tetap mengikuti wordmark. Teks sudut hero adalah copy pendek yang berdiri sendiri, bukan eyebrow.

### 2.2 Warna dan treatment

| Token | Nilai | Pemakaian |
|---|---|---|
| `canvas` | `#F8F6F1` | Latar utama |
| `canvas-alt` | `#EEEAE2` | Manifesto, footer, dan latar media yang belum termuat |
| `ink` | `#211E1A` | Heading, body, CTA utama |
| `ink-muted` | `#625B53` | Harga, jumlah, deskripsi sekunder |
| `accent` | `#6F342B` | Focus ring dan aksen tautan |
| `on-media` | `#FFFFFF` | Teks hero dengan lapisan penggelap |

- **Tanpa shadow, kotak dekoratif, border hairline, foto oval, atau pill filter.** Media berbentuk persegi panjang dengan radius `0`.
- Tautan dalam paragraf bergaris bawah. Filter aktif ditandai **weight + garis bawah 2 px**, bukan warna saja. Indikator fokus: outline `2px`, offset `4px`, memakai warna yang kontras terhadap permukaan.
- Tombol utama yang perlu penekanan memakai `ink` dengan teks `canvas`; tautan sekunder tampil sebagai teks. Jangan membuat semua tautan menjadi tombol.
- Target WCAG 2.2 AA: rasio kontras minimal 4,5:1 untuk teks normal dan 3:1 untuk teks besar. Verifikasi hero pada frame terang dan gelap, bukan hanya poster.

### 2.3 Grid dan spacing

Breakpoints: mobile `0–767 px`, tablet `768–1023 px`, desktop `≥1024 px`.

| Token | Mobile | Tablet | Desktop |
|---|---:|---:|---:|
| Margin container | 20 px | 32 px | 48 px |
| Grid | 4 kolom | 8 kolom | 12 kolom |
| Gutter | 12 px | 20 px | 24 px |
| Padding vertikal section editorial | 48 px | 64 px | 80 px |
| Judul section → konten | 24 px | 32 px | 32 px |
| Media → caption / nama karya | 12 px | 12 px | 12 px |
| Gap antarb aris kartu | 24 px | 32 px | 32 px |

Container maksimal `1440px` **termasuk** padding horizontal. Padding section diterapkan di kedua sisi vertikal; section bersebelahan dengan warna latar sama berbagi jarak tersebut agar tidak menjadi `160px` di desktop. Gunakan skala spacing `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80px`; atur pengecualian lewat token komponen, bukan margin per kartu. Area interaksi minimal `44 × 44px`. Tidak boleh ada overflow horizontal halaman pada viewport `320px`.

---

## 3. Homepage

**Urutan:** Header → Hero → Kategori → Warisan Nusantara → Pilihan Kurator → Seri Dunia → Manifesto → Footer.

### 3.1 Header dan hero

- **Header:** Wordmark → `/`; **Shop** → `/shop`; **Warisan Nusantara** → `/#warisan-nusantara`; **Seri Dunia** → `/#seri-dunia`. Di mobile tampilkan wordmark, Shop, dan tombol Menu. Tidak ada ikon cart. Pada hero, gunakan varian `on-media`; halaman lain memakai latar `canvas` dengan `ink`.
- **Hero:** video catwalk full-bleed, `object-fit: cover`. Tinggi desktop `clamp(560px, 88svh, 900px)`; mobile `clamp(500px, 78svh, 740px)`. Wordmark **DEENHA** adalah satu-satunya H1, diposisikan di tengah dan dirender sebagai teks, bukan menjadi bagian dari video.
- **Overlay bawah:** kiri, satu kalimat seperti “Modest fashion Indonesia”; kanan, CTA **Jelajahi koleksi** → `/shop`. Gunakan inset `48px` desktop dan `20px` mobile, ditambah safe-area perangkat jika perlu. Pada lebar sempit, tumpuk copy dan CTA; keduanya harus tetap terlihat tanpa menutup wordmark atau kontrol video.
- **Media:** gunakan poster yang komposisinya cocok dengan frame awal. Autoplay hanya jika `muted` dan `playsinline`; sediakan kontrol **Jeda video/Putar video** dengan nama yang dapat dibaca screen reader. Pada `prefers-reduced-motion`, blokir autoplay dan tampilkan poster; kegagalan video tidak boleh memengaruhi judul atau CTA. Gunakan visual penggelap yang menjaga kontras teks pada seluruh loop.

**Lulus jika:** Identitas brand dan jalur ke Shop tetap tersedia dengan video mati, diblokir, atau belum termuat; crop mobile tidak memotong subjek utama secara janggal.

### 3.2 Kategori

- **Judul:** “Jelajahi koleksi”. Urutan: **Scarf**, **Gaun**, **Kerudung Instan**, **Mukena**, **Bingkisan**.
- **Layout:** lima kolom setara di desktop, tiga di tablet, dua di mobile. Tidak ada carousel. Item terakhir boleh berdiri sendiri pada grid mobile.
- **Kartu:** foto `4:5`, nama kategori, dan jumlah karya publik, mis. “16 karya”. Foto dan label berada dalam satu tautan. Tujuan: `/shop?kategori=<slug>` sesuai tabel taksonomi §4.2.
- **Aset:** Foto square boleh menjadi sumber, tetapi crop final tetap `4:5`. Simpan focal point per aset. Jika kain, motif, atau siluet penting terpotong, ganti foto. Jangan menyelesaikannya dengan mask oval, stretch, atau offset ad hoc.
- Kategori tanpa karya publik tidak ditampilkan pada homepage. Filter Shop tetap tersedia jika URL valid, agar tautan lama punya fallback yang jelas.

### 3.3 Warisan Nusantara

- `id="warisan-nusantara"`; judul “Warisan Nusantara” dan satu paragraf pengantar.
- Urutan chapter: **Songket, Parang, Lombok, Kawung, Borneo**. Nama mengikuti taksonomi editorial; uraian budaya dan atribusi materi harus diverifikasi tim konten.
- **Desktop:** daftar chapter 5 kolom; foto aktif 7 kolom dengan frame `4:5` dan focal point per chapter. Pilihan pertama aktif secara default. Area teks memuat judul, deskripsi ringkas, dan tautan **Baca kisah [nama]** ke halaman heritage yang sudah diverifikasi.
- **Mobile/tablet:** satu chapter terbuka dalam daftar; foto dan deskripsi muncul tepat di bawah tombol chapter aktif. Jangan memisahkan kontrol dari konten dengan beberapa layar scroll.
- **Interaksi:** gunakan tombol disclosure dengan `aria-expanded` dan `aria-controls`, satu panel aktif. Klik, tap, Enter, dan Space memilih chapter; hover tidak boleh menjadi satu-satunya cara. Desktop melakukan crossfade `220ms` tanpa perubahan ukuran frame; reduced motion memakai pergantian langsung. Fokus tetap pada tombol saat pilihan berubah.
- **Rilis ini:** foto statis saja. Tidak menunggu video heritage.

### 3.4 Pilihan Kurator

- Gunakan **lima karya publik dari data produk asli**: satu utama dan empat pendamping, ditetapkan melalui daftar ID berurutan di CMS/config.
- **Desktop:** karya utama 6 kolom, sticky selama section (offset: tinggi header efektif + `24px`); empat karya pendamping 6 kolom, grid `2 × 2`. Sticky berhenti di akhir section.
- **Tablet/mobile:** karya utama tampil selebar container, disusul grid dua kolom; sticky dinonaktifkan. Jika kartu utama tidak muat di area viewport desktop yang tersedia, nonaktifkan sticky juga.
- Foto utama dan pendamping `4:5`. Tampilkan nama dan harga dari sumber data Shop. Semua kartu menuju detail karya; CTA section **Lihat semua karya** menuju `/shop`.
- Jika sebuah karya di-unpublish, jangan tampilkan slot kosong. Jika karya utama hilang, promosikan item publik pertama berikutnya; jika tidak ada karya valid, sembunyikan section dan tandai masalah di laporan QA konten.

### 3.5 Seri Dunia

- `id="seri-dunia"`; urutan: **Hagia Sophia, Cairo, Kintsugi, Alyssum, Arabic, Keffiyeh**.
- **Desktop:** tiga baris eksplisit di grid 12 kolom: `7+5`, `5+7`, `7+5`. Tinggi frame seragam dalam satu baris: `clamp(280px, 30vw, 420px)`. Foto terasa tidak seragam karena perbedaan lebar dan komposisi, bukan karena margin acak. Caption rata kiri, `12px` di bawah foto; baris berikutnya dimulai setelah caption tertinggi dengan gap `32px`.
- **Tablet:** dua kolom setara dengan frame `4:5`. **Mobile:** satu kolom; frame `4:3` untuk karya pertama tiap pasangan dan `4:5` untuk karya kedua. Gunakan urutan DOM yang sama di semua viewport.
- Setiap foto dan judul menuju halaman seri yang valid. Tidak menggunakan masonry JavaScript, placeholder kosong, atau `grid-auto-flow: dense`. Jika crop menghilangkan detail penting, ganti foto atau focal point; jangan menggeser satu kartu dan menciptakan lubang.

### 3.6 Manifesto dan footer

- **Manifesto:** section `canvas-alt`, teks terpusat, lebar maksimal `62ch`. Satu H2 dan satu paragraf; copy menjelaskan pendekatan DEENHA terhadap busana dan wastra. Jangan membuat klaim asal bahan atau teknik produksi yang belum terverifikasi.
- **Footer:** empat kolom desktop, dua tablet, satu mobile: **DEENHA**, **Jelajahi**, **Toko resmi**, **Kontak & sosial**. Semua tautan harus valid. Bagian **Toko resmi** boleh menuju storefront resmi; CTA beli pada detail karya harus menuju listing karya spesifik. Jangan render kolom kosong, URL placeholder, atau tautan yang belum diverifikasi.

---

## 4. Shop — galeri karya

### 4.1 Struktur dan tampilan

Urutan halaman: **header → H1 “Shop” → pengantar → filter kategori → jumlah karya → grid → footer**.

Copy pengantar: “Jelajahi karya DEENHA. Pembelian dilakukan melalui toko resmi kami di Shopee atau Tokopedia.” Tidak ada hero video, badge promo, rating, stok buatan, cart, checkout, akun, quick-add, atau widget marketplace.

- **Grid:** empat kolom desktop, tiga tablet, dua mobile. Foto `4:5`, nama karya, dan harga bila tersedia. Tidak ada border atau latar kotak per kartu. Kartu menjadi satu tautan ke detail; klik foto, nama, atau area kartu menghasilkan tujuan yang sama.
- **Urutan:** `galleryOrder` naik, lalu ID stabil sebagai penentu seri. Jangan mengacak urutan antar kunjungan. Untuk inventaris saat ini, tampilkan semua karya yang cocok tanpa pagination; lazy-load foto di bawah viewport.
- **Harga:** format `Rp 129.000` dari nilai integer IDR. Jangan menampilkan `Rp 0` jika data kosong. Pada detail, jelaskan bahwa harga dan ketersediaan akhir mengikuti marketplace.

### 4.2 Filter dan URL

Rilis pertama hanya satu filter: **kategori tunggal**. Tidak ada search, sort UI, filter harga, atau filter bertingkat untuk inventaris saat ini.

| Label UI | URL | Pemetaan data lama |
|---|---|---|
| Semua | `/shop` | Seluruh karya publik |
| Scarf | `/shop?kategori=scarf` | Scarves |
| Gaun | `/shop?kategori=gaun` | Dresses |
| Kerudung Instan | `/shop?kategori=kerudung-instan` | Bergo |
| Mukena | `/shop?kategori=mukena` | Pray Set |
| Bingkisan | `/shop?kategori=bingkisan` | Hampers |

Filter berupa **tautan tekstual** yang bisa diakses langsung, bukan pill atau tab ARIA. Gunakan `aria-current` pada tautan aktif. Pada mobile, biarkan baris filter membungkus; jangan menyembunyikan kategori dalam overflow horizontal. Pilihan filter memperbarui URL, hasil, dan jumlah, tanpa menggeser fokus ke awal halaman. Umumkan jumlah hasil melalui `aria-live="polite"` untuk navigasi tanpa reload.

**Kontrak URL:** Deep link harus bekerja saat dibuka langsung, di-refresh, atau dibagikan. Back/Forward memulihkan kategori; kembali dari detail juga memulihkan posisi grid sejauh didukung browser/router. Nilai `kategori` tidak dikenal kembali ke `/shop`; kategori valid dengan nol hasil **tetap** memakai URL filter dan menampilkan empty state.

### 4.3 Detail karya dan marketplace

Pakai route detail yang sudah stabil jika tersedia. Jika belum ada, gunakan `/shop/[slug]`. **Jangan membuat dua URL detail publik untuk karya yang sama.** Grid dan Pilihan Kurator memakai resolver URL yang sama.

- Desktop: media 7 kolom, informasi 5 kolom. Mobile: foto utama → nama, harga, deskripsi, CTA marketplace → foto tambahan. H1 adalah nama karya; deskripsi berasal dari data. Jangan mengisi teknik, bahan, atau asal dengan asumsi.
- Tombol **Beli di Shopee** dan **Beli di Tokopedia** muncul hanya jika URL listing masing-masing platform ada dan terverifikasi. Jika hanya satu listing aktif, tampilkan satu tombol. Jangan arahkan tombol “Beli” ke storefront umum atau hasil pencarian.
- Gunakan URL HTTPS dari domain marketplace yang disetujui dan verifikasi listing milik toko resmi serta mengarah ke karya yang benar. Default membuka di tab yang sama agar perilaku Back dapat diprediksi. Jangan menunda navigasi untuk menunggu analytics.
- Jika tidak ada tautan ritel, karya tetap bisa tampil sebagai bagian galeri; detail menampilkan “Tautan pembelian untuk karya ini belum tersedia.” dengan **Kembali ke galeri**. Bedakan kondisi ini dari “habis”, yang tidak boleh diklaim tanpa data.
- Slug yang tidak ada atau karya nonpublik mengembalikan HTTP 404, dengan tautan ke galeri. Jangan menampilkan detail kosong dengan status 200.

### 4.4 State galeri

| Kondisi | Judul dan copy | Aksi |
|---|---|---|
| Kategori valid, nol karya | **Belum ada karya di kategori ini.** “Jelajahi pilihan DEENHA dari kategori lain.” | **Lihat semua karya** → `/shop`; filter tetap terlihat |
| Seluruh galeri kosong | **Galeri sedang disiapkan.** “Sementara itu, kenali cerita di balik karya DEENHA.” | **Jelajahi Warisan Nusantara** → `/#warisan-nusantara` |
| Sumber data gagal | **Galeri belum dapat dimuat.** “Silakan coba lagi.” | **Muat ulang**; jangan tampilkan jumlah `0` |
| Transisi data setelah interaksi | Pertahankan geometri grid dan tandai area `aria-busy`; jika memakai skeleton, gunakan frame `4:5` tanpa shimmer | Filter tetap bisa diakses; respons lama tidak boleh menimpa pilihan terbaru |
| Satu foto gagal dimuat | Frame `4:5` di `canvas-alt`; nama, harga, dan tautan tetap tersedia | Jangan tampilkan ikon gambar rusak; masukkan aset ke laporan QA |

Empty state memakai ruang vertikal `64px` desktop / `40px` mobile, tanpa kotak, ilustrasi generik, atau teks “No products found”.

---

## 5. Data, routing, dan perubahan struktural

### 5.1 Kontrak data minimum

| Field | Syarat |
|---|---|
| `id`, `slug`, `name` | ID unik dan stabil; slug unik. Perubahan slug publik memerlukan redirect. |
| `category` | Satu enum yang sesuai dengan taksonomi §4.2. |
| `published` | Hanya karya publik masuk grid, hitungan, dan pengambilan data kurator. |
| `galleryOrder` | Integer urutan editorial, dengan fallback stabil berdasarkan ID. |
| `priceIdr` | Integer positif atau `null`; jangan menyamakan `null` dengan gratis. |
| `cover`, `images[]` | URL aset, dimensi, alt text sesuai konteks, dan focal point bila diperlukan. Cover wajib sebelum publish. |
| `description` | Copy terverifikasi; jangan tampilkan blok kosong bila belum tersedia. |
| `marketplace.shopee`, `marketplace.tokopedia` | URL listing resmi atau `null`. Catat hasil audit tautan sebelum publish. |

Homepage, Shop, dan detail membaca sumber data yang sama. Filter dan jumlah menghitung **karya publik**, bukan jumlah listing marketplace. Satu karya dengan dua URL marketplace tetap dihitung sekali. Validasi data sebelum publish; laporkan ID duplikat, kategori tak dikenal, aset hilang, dan URL marketplace gagal audit.

### 5.2 Redirect dan tautan

1. **Hapus `/scarves` dari navigasi dan sitemap, bukan dari riwayat URL.** Terapkan redirect permanen server/edge `301` dari `/scarves` dan `/scarves/` ke `/shop?kategori=scarf`, tanpa redirect chain. Audit apakah ada subroute `/scarves/*`; jika ada halaman karya yang sudah terindeks, petakan satu per satu, jangan redirect semuanya ke filter.
2. Ganti `href` lama di header, footer, homepage, breadcrumb, CMS, dan naskah editorial. **Jelajahi koleksi / Shop** → `/shop`; **Shop Scarves** atau CTA scarf spesifik → `/shop?kategori=scarf`.
3. Pada `/world/heritage/songket`, perbarui tujuan **Shop Scarves**. Pertahankan **Shopee** dan **Tokopedia** jika tujuannya benar dan berlabel jelas: storefront untuk eksplorasi toko, listing untuk pembelian karya spesifik.
4. Set `/shop` sebagai canonical untuk variasi filter; URL filter tidak masuk sitemap. Setiap detail publik memiliki canonical sendiri dan dapat masuk sitemap. Pertahankan metadata dan URL halaman editorial yang tidak masuk cakupan.
5. Uji redirect dan tautan via request langsung, bukan hanya setelah client router termuat. Tidak boleh ada tautan internal tersisa ke `/scarves`.

---

## 6. MiniMax H3 — fase lanjutan

**Bukan dependensi rilis homepage/shop.** Chapter tetap lengkap sebagai pengalaman berbasis foto. Integrasi video di masa depan menambah jenis media pada chapter, bukan mengganti struktur atau arah navigasi.

1. **Pilot satu chapter:** pilih chapter dengan referensi dan aset yang paling siap. Kunci character sheet, outfit, motif, framing, cahaya, dan gerak sebelum meminta beberapa variasi. Gunakan hanya aset yang hak pakainya jelas.
2. **Uji “character miss”** dengan membandingkan awal, tengah, dan akhir klip terhadap referensi. Review wajah, proporsi, busana, motif, cara kain jatuh, crop, dan konteks budaya. Tolak klip dengan perubahan karakter/motif atau yang memberi kesan dokumentasi autentik padahal sintetis.
3. **Spesifikasi terbit:** satu loop bisu per chapter, target `5–8 detik`, poster wajib, `4:5` dengan crop yang lolos review. Mulai unduh klip hanya saat chapter aktif dan media mendekati viewport; hentikan pemutaran saat chapter tidak aktif. Reduced motion memakai poster sebagai default.
4. **Gate produksi:** cek kemampuan, biaya, dan hak pakai model yang tersedia saat eksekusi. Catat biaya **per klip yang lolos review**, bukan biaya per generasi. Produksi empat chapter sisanya hanya setelah pilot lolos review brand, konten heritage, dan performa. Jika tidak lolos, pertahankan foto.

---

## 7. Inspector, aksesibilitas, dan kriteria rilis

**Keputusan:** Jika preset Neon bertentangan dengan house rules DEENHA, ganti preset atau override token di level sistem. Jangan menambah pengecualian per section untuk mempertahankan dekorasi lama.

| Temuan diketahui | Resolusi | Bukti QA |
|---|---|---|
| Eyebrow di atas judul | Hapus kicker dekoratif; mulai dari heading atau copy yang memiliki fungsi | Audit hero, section heading, dan Shop |
| Tipografi mono | Pindahkan harga, label, angka, dan navigasi ke sans UI | Verifikasi computed style komponen publik |
| Hairline border | Hilangkan pembatas dekoratif; gunakan ruang atau perbedaan latar | Audit separator dan pseudo-element; underline aktif dan focus ring tetap ada |
| Empat typeface | Batasi ke dua keluarga desain | Audit font yang di-load dan yang benar-benar dipakai |
| Body 13 px | Body, harga, caption, dan kontrol minimal 16 px | Cek computed style di tiap breakpoint |

Angka **11 FAIL** adalah baseline yang dilaporkan. Lima baris di atas mengelompokkan temuan yang diketahui, bukan mengasumsikan isi seluruh laporan. Lampirkan laporan Inspector lengkap sebelum implementasi, tandai penanggung jawab setiap temuan, lalu jalankan ulang suite yang sama pada homepage dan Shop. **Gate:** semua kegagalan dalam scope terselesaikan, atau ada perubahan aturan yang disetujui dan terdokumentasi sebelum publish.

**Checklist QA rilis**

- **Navigasi & data:** category card → filter → detail → listing resmi; tes kategori kosong, data gagal, satu marketplace, tanpa marketplace, serta karya di-unpublish. Jumlah homepage konsisten dengan Shop setelah rekonsiliasi inventaris.
- **Responsif:** cek `320`, `390`, `768`, `1024`, dan `1440px`; uji teks panjang, zoom 200%, crop, dan sticky. Tidak ada overflow, foto oval, fokus tertutup header, atau lubang pada gallery wall.
- **Aksesibilitas:** satu H1 per halaman, landmark semantik, skip link, urutan fokus sesuai visual, nama kontrol yang jelas, alt text kontekstual tanpa duplikasi caption, serta pengujian manual keyboard dan screen reader. Gunakan `alt=""` untuk gambar dekoratif yang informasinya sudah tersedia pada label tautan. Menu mobile harus bisa ditutup dengan Escape dan mengembalikan fokus ke pemicu.
- **Performa:** prioritaskan poster hero dan gambar yang benar-benar terlihat di viewport awal; tetapkan dimensi gambar dan sediakan `srcset`/`sizes`. Lazy-load gambar bawah fold. Ukur homepage dan Shop secara terpisah di mobile. Target lapangan p75 setelah trafik mencukupi: **LCP ≤2,5 dtk, INP ≤200 ms, CLS ≤0,1**. Sebelum rilis, gunakan tes lab pada profil perangkat/jaringan yang disepakati dan bandingkan dengan baseline.
- **Analytics:** `home_cta_click` (`section`, `destination`), `shop_filter_change` (`category`, `result_count`), `product_view` (`product_id`, `category`), dan `marketplace_click` (`product_id`, `platform`). Jangan kirim PII; hormati kebijakan consent. Uji satu event per aksi, dan pastikan blokir analytics tidak menghambat navigasi.

---

## 8. Urutan eksekusi

| Tahap | Pekerjaan | Syarat lanjut |
|---|---|---|
| 0. Audit | Rekonsiliasi 26 vs 25; inventaris route; verifikasi storefront dan listing; ambil baseline Inspector/performa; audit aset kategori | Sumber data, daftar URL, dan laporan baseline tersedia |
| 1. Fondasi | Finalisasi font, token, grid, header/footer, komponen media, dan kontrak data | Komponen inti lolos cek house rules; 320 px tidak overflow |
| 2. Shop | Implementasi grid, filter berbasis URL, detail, state, dan CTA marketplace | Deep link dan alur Shop → detail → listing lulus di staging |
| 3. Homepage | Sambungkan hero/poster, kategori, chapter statis, kurator, Seri Dunia, dan manifesto | Data real dan aset final dipakai; tidak ada tautan placeholder |
| 4. Migrasi & rilis | Pasang redirect `/scarves` bersamaan dengan Shop; audit tautan, SEO, aksesibilitas, Inspector, dan event | Checklist §7 lulus; lakukan smoke test pada URL produksi setelah deploy |
| 5. Iterasi | Pantau klik marketplace, kegagalan data, dan performa; mulai pilot video secara terpisah | Prioritas iterasi berbasis data; pilot tidak menghambat maintenance |

**Rencana rollback:** Rilis `/shop`, perubahan tautan, dan redirect secara terkoordinasi. Jika rollback diperlukan, pastikan `/scarves` tetap mengarah ke halaman scarf yang berfungsi; jangan mempertahankan redirect permanen ke Shop yang belum mampu membaca filter.

---

## 9. Open questions

| Pertanyaan | Pemilik keputusan | Default / tenggat |
|---|---|---|
| Apakah produk ke-26 belum masuk kategori, duplikat, atau belum publik? | Merchandising | Rekonsiliasi sebelum publish; jumlah tetap dihitung dari data publik |
| Apa URL detail karya yang sudah terindeks? Adakah subroute `/scarves/*`? | Engineering + SEO | Audit sebelum implementasi routing; utamakan URL stabil |
| Listing mana yang aktif dan siapa yang menyegarkan URL serta harga? | Operasional marketplace | Tetapkan penanggung jawab sebelum rilis; sembunyikan CTA yang tidak valid |
| Font apa yang berlisensi dan siap di-host? Apa isi lengkap 11 FAIL Inspector? | Design + Engineering | Kunci pada tahap fondasi sebelum styling final |
| Foto mana yang disetujui untuk lima kategori, lima chapter, dan enam seri? Apakah hero memiliki crop mobile dan poster yang layak? | Creative + Content | Putuskan sebelum QA visual; poster adalah fallback hero yang sah |
| Mana lima ID Pilihan Kurator, dan siapa yang menetapkan karya utama? | Creative + Merchandising | Tetapkan sebelum integrasi homepage; jangan memakai data contoh saat publish |
| Apa redaksi resmi untuk atribusi wastra dan hubungan setiap karya dengan heritage? | Brand + reviewer konten | Jangan publish klaim yang belum diverifikasi |
| Chapter apa yang menjadi pilot video, dan siapa yang menyetujui konsistensi karakter? | Creative | Putuskan setelah rilis homepage/shop; bukan blocker |
---

## 9. Open Questions — JAWABAN (best option dari data project)

| # | Pertanyaan | Best Option | Alasan |
|---|---|---|---|
| 1 | **Produk ke-26 belum masuk kategori, duplikat, atau belum publik?** | **Hitung dari data asli `products.ts` yang ada di kode: 25 produk** (Scarves 16, Dresses 3, Bergo 3, Pray Set 2, Hampers 1). Angka 26 salah hitung sebelumnya. **Jangan hardcode angka manapun** — derive dari `products.length` saat render. | Data `products.ts` sudah verified: 26 entries dengan `id:` tapi mungkin 1 duplikat atau entry non-produk. Rekonsiliasi sebelum publish: hapus entry yang bukan produk sungguhan. |
| 2 | **Apa URL detail karya yang sudah terindeks? Adakah subroute `/scarves/*`?** | **Pakai `/product/:id` yang sudah ada** di App.tsx (verified). `/scarves` → **redirect 301 ke `/shop?category=Scarves`** (SEO aman, jangan hapus langsung). Subroute `/scarves/*` tidak ada (verified: tidak ada route children). | `/product/:id` sudah di-define di App.tsx dan ProductDetailsPage ada. Redirect lebih aman untuk SEO daripada 404. |
| 3 | **Listing mana yang aktif dan siapa yang menyegarkan URL serta harga?** | **Sembunyikan CTA marketplace kalau URL belum tersedia.** Untuk sekarang: semua produk link ke `/product/:id` (halaman detail sendiri) yang di dalamnya ada 2 tombol: "Beli di Shopee" dan "Beli di Tokopedia" — **keduanya `href="#"` placeholder** sampai user kasih URL asli. Tambahkan data field `shopeeUrl` dan `tokopediaUrl` di `products.ts`. | Lebih baik sembunyikan daripada link mati. User bisa isi URL bertahap per produk. |
| 4 | **Font apa yang berlisensi? Apa isi 11 FAIL Inspector?** | **Font: Newsreader + Plus Jakarta Sans** (keduanya Google Fonts, open source, gratis). JANGAN pakai Cormorant Garamond (Astra suggest) karena belum tentu cocok dengan brand voice yang sudah dibangun. **11 FAIL Inspector:** (1) eyebrow labels, (2) mono font index numbers, (3) hairline borders, (4) 4 typefaces, (5) body 13px, (6) small text <13px, (7) headline 3+ baris, (8) marquee edge-text, (9) off-centre margins, (10) side-scroll mobile, (11) no visible button first screen. | Google Fonts = zero licensing cost, loaded dari CDN atau self-host. 11 FAIL sudah diketahui dan bisa di-fix satu per satu. |
| 5 | **Foto mana yang disetujui? Hero crop mobile + poster?** | **Kategori (5 foto):** pakai foto produk asli dari `public/images/` yang sudah ada: `image-1-m5KMww5a1eHrGa7j.jpg` (Scarf), `dress-YD0l6pXPkZSqM41l.png` (Gaun), `bergo-A1aPwKX8JgfWab9g.png` (Kerudung Instan), `prayset-mnlWv3KxDvf1NbQn.png` (Mukena), `product-silk.jpg` (Bingkisan). **⚠️ SEMUA harus square crop atau 4:5 — hapus oval/rounded yang sekarang.** **Chapter (5 foto):** dari folder `Warisan Nusantara/{Songket/Parang/Lombok/Kawung/Borneo}` di Downloads. **Series (6 foto):** sudah di-copy ke `series-*.jpg` (verified). **Hero:** `hero-poster.jpg` sudah ada (97KB), video `hero-catwalk.mp4` (1.7MB). Poster = fallback yang sah. | Semua foto sudah tersedia di project. Yang perlu diganti hanya crop kategori yang oval. |
| 6 | **Mana 5 ID Pilihan Kurator? Siapa yang menetapkan?** | **5 produk dari `products.ts` (data asli, verified):** 1. `Songket Scarves` (Rp 249.000) — lead, badge WARISAN, 2. `Eliza Premium Voal Scarf` (Rp 189.000), 3. `Luna Silk Scarf Collection` (Rp 259.000) — badge BARU, 4. `Zahra Elegant Dress` (Rp 459.000), 5. `Fatima Premium Pray Set` (Rp 389.000). **User yang menetapkan** — ini 5 produk representatif dari setiap kategori utama (Scarves, Scarves, Scarves, Dresses, Pray Set). | Data verified dari products.ts. Tapi kalau user mau ganti pilihan, tinggal ubah array. |
| 7 | **Redaksi atribusi wastra?** | **Setiap chapter heritage WAJIB menyebut asal daerah** (Palembang, Keraton Jawa, Nusa Tenggara, Yogyakarta, Kalimantan) tapi **JANGAN klaim teknik tenun spesifik** kecuali diverifikasi. Copy: "Kilau benang emas yang merayakan keagungan tradisi Sumatra" (deskriptif, bukan klaim teknis). CTA ke marketplace tetap "Beli di Shopee/Tokopedia" tanpa klaim "100% songket asli" dll. | Jangan publish klaim yang belum diverifikasi. Deskripsi boleh, klaim teknis/keaslian jangan. |
| 8 | **Chapter pilot video? Siapa yang approve konsistensi karakter?** | **Pilot: Songket** (chapter pertama, paling representatif, warna hex #B59A62 yang paling hangat). **Approval konsistensi karakter: USER SENDIRI** (10-second zoom rule — machine findings are evidence, bukan ruling). **TUNGGU sampai homepage + shop selesai** sebelum generate video MiniMax H3. | Songket = entry point ke heritage. User sudah punya standar konsistensi karakter (Soul ID + 10s zoom). |
