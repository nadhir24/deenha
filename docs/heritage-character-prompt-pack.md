# Heritage Master Character — Prompt Pack (Training-Set Bootstrap)

> TUJUAN: Expand 1 foto master menjadi training set buat Soul ID,
> lalu 6 chapter stills → MiniMax H3 clips → film scrub 25s 5-chapter.
> TOOL: Seedream 5.0 Pro (primary — face fidelity terbukti 2 ronde,
> micro-feature nge-lock: mole tajam. Nano Banana spread tapi ga lock.)
> Backup: Nano Banana Pro (kalau Seedream drift di angle/profile).
> EARLY WARNING: mole samar / geser / pindah sisi / mole kedua =
> drift tahap awal. Stop sebelum wajah ikut berubah.
> SOURCE FOTO: `grok-image-64721bb9-4e30-4bf7-ab82-68bb46be3d9e.jpg`
> (nama file doang "grok" — generator asli: Seedream 5.0 Pro)
> STATUS: Final v3.2 + log produksi (2026-09-12).
> Pack prompt = v3.2. Batch 1 lolos. Shot 7–8 lolos. Shot 9 tolak.
> Jangan Batch 3. Top-up muka dulu sampai 12 foto.

## Kenapa v3 (baca sekali, jangan skip)

Seedream 5.0 Pro lock identity dari **Image 1 + role clause**, bukan dari deskripsi muka. Teks yang re-sculpt wajah (oval face, almond eyes, rose lips) **lawan** foto. Label etnis (`Southeast Asian woman`) tarik ke rata-rata dataset. Undercap yang "matching skin" DAN "one shade deeper" = model pilih salah satu.

Aturan model:

- Reference > prosa untuk identity. Foto = muka. Teks cuma PIN.
- Setiap image punya 1 role. Image 1 = identity. Jangan biarkan pose/lighting bocor dari ref.
- Satu variabel per run. Jangan campur senyum + lighting + angle.
- Generate dulu 2–3 keeper. Sisanya **Edit**, bukan generate baru.
- Negative clause = penguat, bukan pengganti deskripsi positif lengkap.
- MASTER harus identik antar generate. Ganti 1 sinonim = bobot geser.
- Jangan sebut kiri/kanan buat mole. Foto asli mole di pipi **kanan
  subjek** (kiri foto). Tulis `left cheek` = model tanam mole di
  pipi salah pas angle ganti. Three-quarter arah seberang Image 1
  = mole hilang dari frame = mole baru di pipi yang kelihatan. Skip.
- Jangan suruh model “buktikan” 2 layer. `visible seam` +
  `two separate layers` = band dahi melebar jadi headband.
  Faint edge cukup. Narrow + quiet yang menang.

---

## Budget Kredit (kunci)

```
Kredit tersedia : 507
Biaya / generate: 18
Kapasitas max   : 28 generate
Target spend    : 13-15 generate (234-270 kredit)
Cadangan retry  : sisanya (jangan disentuh sampai muka lock)
Skip dulu       : shot 6, 9 (tolak), 10, 11, 12, 17, 18
```

Rencana spend:

```
Batch 1 generate : 3  (shot 1–3)           = 54
Edit expression  : 2  (shot 4–5)           = 36
Edit variation   : 4  (shot 7, 8, 9, 10)   = 72
Waist-up         : 1  (shot 15)            = 18
Retry / undercap : 3–5                     = 54–90
────────────────────────────────────────
Spend            : 13–15 generate          = 234–270
```

Aturan: stop tiap batch buat audit. Jangan kejar 21 shot sekaligus.
13 bersih > 20 campur drift.

---

# PART 0 — STATUS PRODUKSI + TODO (baca ini dulu)

Update: 12 Sep 2026. Setelah shot 7–8–9.

## Skor & rename file

Rename file di folder project. Jangan biarkan hash Downloads.

Format: `NN-status-ekspresi-indonesia.png`

| Shot  | Status    | Skor | Tier                    | Nama file                                 | Ekspresi muka (ID)                                                                              |
| ----- | --------- | ---- | ----------------------- | ----------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 0     | ANCHOR    | —    | 1                       | `00-tier1-foto-asli-ground-truth.jpg`     | Foto asli. 3/4, netral, mole pipi kanan. Satu-satunya ground truth.                             |
| 1     | LOLOS     | 8    | **2 — anchor generate** | `01-lolos-t2-frontal-netral.png`          | Depan, mata ke kamera, bibir tutup, wajah istirahat. **Satu-satunya base edit.**                |
| 2     | LOLOS     | 7.5  | 3                       | `02-lolos-t3-tiga-perempat-menoleh.png`   | 3/4, kepala menoleh, pandangan agak lewat kamera. Dataset. Bukan ref.                           |
| 3     | LOLOS     | 8    | 3                       | `03-lolos-t3-tiga-perempat-ke-kamera.png` | 3/4, pandangan masuk lensa, bibir agak pout. Paling deket foto asli. Bukan ref.                 |
| 4     | LOLOS     | 8    | 2 expression            | `04-lolos-t2-frontal-datar.png`           | Depan, netral dingin, bibir tutup, mata tenang.                                                 |
| 5     | LOLOS     | 8    | 2 expression            | `05-lolos-t2-senyum-tutup.png`            | Depan, senyum tutup, pipi angkat, mata ikut senyum. Bukan identity ref.                         |
| 6     | SKIP      | —    | —                       | jangan generate                           | Bibir terbuka. Rusak lock bibir.                                                                |
| 7     | LOLOS     | 8    | 2 expression            | `07-lolos-t2-mata-turun.png`              | Depan, mata menunduk, damai, bulu mata kelihatan.                                               |
| 8     | LOLOS     | 8    | 2 expression            | `08-lolos-t2-miring-senyum.png`           | Kepala miring kanan, senyum tutup, ramah.                                                       |
| 9     | **TOLAK** | 6    | buang                   | `09-tolak-lighting-jendela-drift.png`     | Lighting jendela + bg abu. Muka V, bibir tipis, kulit licin. **Jangan attach. Jangan Soul ID.** |
| 10    | SKIP dulu | —    | —                       | jangan generate dulu                      | Studio even. Risiko sama shot 9.                                                                |
| 11–12 | SKIP      | —    | —                       | —                                         | Profile. Model ngarang sisi wajah.                                                              |
| 13–14 | SKIP dulu | —    | —                       | —                                         | High/low angle. Nanti.                                                                          |
| 15    | BELUM     | —    | —                       | —                                         | Waist-up. Setelah muka 12 foto.                                                                 |
| 16–18 | SKIP      | —    | —                       | —                                         | Jalan / full body. Setelah shot 15 lolos.                                                       |

Hitung muka lolos: **7** (1, 2, 3, 4, 5, 7, 8). Target **12–15**. Kurang **5–8**.

Yang boleh jadi ref generate berikutnya: **foto asli (tier 1)** selalu. Shot 1 boleh ikut sebagai base **edit** saja. Selain itu jangan di-attach.

---

## TODO sekarang (urut, jangan loncat)

### A. Rapihin file — kerjakan dulu, 5 menit

- [ ] Pindah 8 foto lolos + foto asli keluar dari Downloads, masuk folder project:
      `heritage/character/soul-id/`
- [ ] Rename pakai tabel di atas.
- [ ] Shot 9 taruh `heritage/character/rejected/` atau hapus. Jangan campur lolos.
- [ ] Foto asli = `00-tier1-foto-asli-ground-truth.jpg`. Jangan overwrite.

### B. Jangan dikerjakan

- [ ] Jangan Batch 3 (profile 11–12).
- [ ] Jangan retry shot 9.
- [ ] Jangan shot 10, 13, 14, 16, 17, 18.
- [ ] Jangan attach shot 7 / 8 / 9 sebagai Image 1.
- [ ] Jangan generate baru tanpa foto asli di slot pertama.

### C. Top-up 5 foto muka — Batch 2b (ini kerjaan berikutnya)

Tiap run: Image 1 = foto asli. Base edit = shot 1 (`01-lolos-t2-frontal-netral.png`). MASTER v3.2. 3:4. Satu variabel.

Setelah tiap foto: audit 10 detik (mole sisi, bibir, rahang, undercap sempit). Gagal 1 = buang, jangan lanjut chain.

**C1 — senyum kecil** (lebih kecil dari shot 5)

Nama file kalau lolos: `21-lolos-senyum-kecil.png`

```
SHOT: same framing as the base image. Very slight closed-lip smile, smaller than a full smile, lips closed, eyes calm.
CHANGE: expression only. Smile smaller than shot 5.
PRESERVE: identity, mole, hijab, undercap, camera angle, crop, lighting, background.
```

**C2 — miring kiri** (lawan shot 8)

Nama file kalau lolos: `22-lolos-miring-kiri.png`

```
SHOT: same framing as the base image. Slight head tilt left, lips closed, calm eyes.
CHANGE: head tilt only. Tilt to the left, not right.
PRESERVE: identity, mole, hijab, undercap, lighting, background.
```

**C3 — crop lebih dekat**

Nama file kalau lolos: `23-lolos-crop-dekat.png`

```
SHOT: same person, same expression as the base image. Tighter crop, face larger in frame, still shoulders-up, 3:4.
CHANGE: crop only.
PRESERVE: identity, mole, closed lips, hijab, undercap, lighting.
```

**C4 — geser 5 derajat**

Nama file kalau lolos: `24-lolos-geser-lima-derajat.png`

```
SHOT: same person. Face turned about 5 degrees, still almost frontal, gaze into lens, lips closed.
CHANGE: head turn 5 degrees only.
PRESERVE: identity, mole, hijab, undercap, lighting, background. Mole stays on the same cheek as Image 1.
```

**C5 — pandangan lewat kiri, bibir tetap tutup**

Nama file kalau lolos: `25-lolos-pandangan-kiri-bibir-tutup.png`

```
SHOT: same framing as the base image. Gaze directed past camera left, lips fully closed, calm face.
CHANGE: gaze only. Lips stay closed.
PRESERVE: identity, mole, lip shape, hijab, undercap, camera, crop, lighting.
```

Kalau 5 ini lolos: muka = 12. **Stop generate muka.** Cukup.

Kalau ada yang gagal: jangan ganti MASTER. Coba ulang **satu** shot itu, foto asli + shot 1. Gagal 2 kali = skip shot itu, lanjut nomor berikutnya.

### D. Setelah muka 12 — baru badan

- [ ] Shot 15 waist-up. GENERATE. Foto asli + MASTER + shot 15 dari Part 2.
- [ ] Audit: kepala-badan wajar, tangan sederhana, muka masih orang yang sama.
- [ ] Lolos = `15-lolos-t3-setengah-badan.png`. Otomatis Tier 3. Boleh jadi body-ref nanti.
- [ ] Full body 17–18: jangan, sampai shot 15 lolos.

### E. Setelah dataset cukup — jangan dikerjakan malam ini

- [ ] Train Soul ID pakai foto **lolos saja** (bukan foto asli doang, bukan shot 9).
- [ ] Baru 6 stills chapter (motif Songket → Parang → Lombok → Kawung → Borneo).
- [ ] Baru MiniMax H3.

---

# PART 1 — MASTER PROMPT

Satu blok. Paste utuh tiap generate **dan** tiap edit. Jangan ubah antar run.
Aspect **3:4 portrait di UI**, jangan cuma di teks.

Urutan paste:

1. Attach Image 1 = foto master (Tier 1). Selalu pertama.
2. Paste MASTER.
3. Paste 1 SHOT dari Part 2 (termasuk baris CHANGE / PRESERVE).
4. Kalau edit: attach keeper sebagai Image yang di-edit, Image 1 tetap identity ref.

```
FORMAT:
Editorial photoreal portrait, 3:4, single person, no text.

IMAGE 1 ROLE:
Image 1 is the only identity ground truth and has highest priority.
Use Image 1 for: face structure, apparent age, skin tone, eye shape and distance, brows, nose, lips, jawline, natural asymmetry, the single mole exactly as it appears in Image 1, hijab-to-face boundary, beige pashmina wrap, and nude undercap band.
Ignore from Image 1: pose, expression, gaze, camera angle, crop, lighting, and background — unless the SHOT line restates them.

PIN (do not change):
Same person as Image 1.
Same single mole as Image 1, same cheek, same size, same placement. One mole only. Do not add a mole on the other cheek. Do not mirror the mole.
Keep lip fullness and jawline from Image 1.
Do not beautify, slim, reshape, whiten, enlarge eyes, add makeup, or perfect symmetry.
Natural pores and skin texture.

WARDROBE (locked for this training set):
Plain matte beige pashmina, wrapped under the chin, soft folds over shoulders and chest, no pattern, no pin.
Undercap: matte cotton, warm nude-beige, slightly deeper than the pashmina, never pink/mauve/purple/grey/dark brown.
Only a narrow forehead band, quiet, not a focal point. A faint edge where the two fabrics meet is enough. Do not widen the band. Do not make the undercap a second hijab.

CHANGE ONLY:
Follow the SHOT line. Everything else stays locked to Image 1.
```

```
NEGATIVE:
different person, identity drift, missing or moved mole, extra moles, mole on both cheeks, mirrored mole, mole on the wrong cheek, beautified face, V-shaped face, thin lips, enlarged eyes, plastic skin, heavy makeup, missing undercap, wide undercap band, prominent undercap, pink undercap, dark brown undercap, patterned hijab, extra person, text, watermark, deformed hands
```

## Dual-ref undercap (wajib kalau band masih ngeyel setelah 2 generate)

Jangan nambah kalimat warna. Promote ke Image 2.

Attach: Image 1 = master (wajah). Image 2 = crop Shopee, **hanya** area band undercap di dahi. Tambah baris ini setelah MASTER:

```
Image 2 is wardrobe reference ONLY for undercap color, width, and forehead placement.
Do not copy or blend any facial features, pose, or lighting from Image 2.
If Image 1 and Image 2 conflict, Image 1 wins on the face.
```

## Dual-ref body (wajib sebelum full body)

Attach: Image 1 = master (wajah). Image 2 = waist-up approved (shot 15). Tambah:

```
Image 2 is body-proportion reference ONLY. Use it for torso length, shoulder width, and standing stance.
Do not copy or blend the face from Image 2.
Image 1 has highest priority for facial identity.
```

Tanpa Image 2 body, full body = kepala ngecil. Jangan generate 17–18.

---

# PART 2 — SHOT PROMPTS

Paste MASTER + 1 SHOT. Catatan audit (italic) BUKAN bagian prompt — jangan ikut paste.

Satu variabel per run. Mode tertulis di tiap shot: **GENERATE** atau **EDIT**.

## Batch 1 — Anchor Stability (3 generate + 2 edit)

Stabilitas dulu. Lanjut Batch 2 hanya kalau ≥2 dari 3 generate konsisten (mole + mata + undercap).
Gagal 2 beruntun = stop, re-anchor ke Image 1 saja, jangan lanjut.

### GENERATE (fresh, Image 1 only)

1.

```
SHOT: straight-on front portrait, eye-level, shoulders up, dark studio background.
CHANGE: camera facing and background only.
PRESERVE: identity, mole, closed relaxed lips, beige pashmina, nude undercap band.
Do not copy lighting or crop from Image 1 if they fight this SHOT.
```

2. **SKIP.** Arah seberang Image 1. Mole hilang dari frame, model tanam mole baru di pipi yang kelihatan. Sudah terjadi di v3. Jangan generate sampai ada frontal approved. Kalau tetap dipaksa (hasil Tier 3 max):

```
SHOT: three-quarter view, face turned so the mole cheek from Image 1 stays visible, gaze into lens, shoulders up, dark studio background.
CHANGE: camera angle only. Keep the mole on the same cheek as Image 1. The other cheek stays clean.
PRESERVE: identity, mole laterality, closed lips, beige pashmina, undercap band, 3:4 crop.
Do not copy pose or background from Image 1. Do not mirror the mole.
```

3. Arah yang sama dengan Image 1 (pipi bermole tetap kelihatan):

```
SHOT: three-quarter view matching Image 1 direction, mole cheek still visible, gaze into lens, shoulders up, dark studio background.
CHANGE: camera angle and head turn only. Keep the mole on the same cheek as Image 1. The other cheek stays clean.
PRESERVE: identity, mole laterality, closed lips, beige pashmina, undercap band, 3:4 crop.
Do not copy pose or background from Image 1. Do not mirror the mole.
```

Stop. Audit 10 detik. Lolos ≥2? Baru edit.

### EDIT (attach keeper shot 1 sebagai base, Image 1 tetap identity)

4.

```
SHOT: same framing as the base image. Neutral expression, relaxed lips closed, calm eyes.
CHANGE: expression only.
PRESERVE: identity, mole, hijab, undercap, camera angle, crop, lighting, background.
```

5.

```
SHOT: same framing as the base image. Soft closed-lip smile, slight cheek lift, warm eyes.
CHANGE: expression only. Lips stay closed.
PRESERVE: identity, mole, hijab, undercap, camera angle, crop, lighting, background.
```

## Batch 2 — Controlled Variations (edit, kumulatif ~162 kredit)

Edit dari 1 keeper Batch 1. Jangan generate baru.
Target akhir Batch 2: 6–8 foto terbaik terkumpul.

6. **SKIP.** Bibir terbuka = identity lock pecah. Kalau adegan final benar-benar butuh: edit keeper, `CHANGE: mouth only, lips barely parted, keep exact lip shape`. Bukan generate.

7.

```
SHOT: same framing as the base image. Eyes lowered downward, serene, lashes visible.
CHANGE: gaze and eyelid position only.
PRESERVE: identity, mole, closed lips, hijab, undercap, camera, crop, lighting.
```

8.

```
SHOT: same framing as the base image. Slight head tilt right, gentle closed-lip smile.
CHANGE: head tilt and expression only.
PRESERVE: identity, mole, hijab, undercap, lighting, background.
```

9.

```
SHOT: same person and crop. Soft diffused window light from left, light grey background, airy minimal.
CHANGE: lighting and background only.
PRESERVE: identity, mole, expression, hijab, undercap, camera height.
```

10.

```
SHOT: same person and crop. Bright even studio softbox, warm ivory background, clean e-commerce portrait.
CHANGE: lighting and background only.
PRESERVE: identity, mole, expression, hijab, undercap, camera height.
```

## Batch 3 — Risiko Terukur (skip profile dulu)

Profile + angle ekstrem = drift tertinggi. Jangan paksakan.
Kalau frontal/three-quarter Batch 1–2 sudah drift, skip seluruh batch ini kecuali shot 15.

11–12. **SKIP sampai dual identity siap.** Butuh 1 frontal approved + 1 three-quarter approved sebagai Image 1 + Image 2 identity. Hasil profile **Tier 3 max**, sebersih apa pun. Kalau tetap generate:

11.

```
SHOT: left profile, looking straight ahead, clean jawline silhouette, shoulders up, dark background.
CHANGE: camera to true left profile only.
PRESERVE: identity as far as a profile allows. Image 1 has one mole on the subject's right cheek only. Do not invent a mole on the visible left cheek. Beige pashmina, undercap.
Do not invent a new side-face structure.
```

12.

```
SHOT: right profile, looking straight ahead, clean jawline silhouette, shoulders up, dark background.
CHANGE: camera to true right profile only.
PRESERVE: identity as far as a profile allows. The Image 1 mole sits on the subject's right cheek — keep it there if visible, do not add another. Beige pashmina, undercap.
Do not invent a new side-face structure.
```

13.

```
SHOT: camera 5–8 degrees above eye level, face still fully visible, no facial distortion, shoulders up.
CHANGE: camera height only.
PRESERVE: identity, mole, hijab, undercap, expression.
```

14.

```
SHOT: camera 5–8 degrees below eye level, chin raised naturally, no jaw distortion, no heroic exaggeration, shoulders up.
CHANGE: camera height only.
PRESERVE: identity, mole, hijab, undercap, expression.
```

15. **GENERATE** (butuh tubuh baru, bukan edit crop wajah):

```
SHOT: waist-up, arms relaxed at sides, plain dark top under hijab, dark background, eye-level.
CHANGE: framing to waist-up and arm placement only.
PRESERVE: identity, mole, beige pashmina, undercap, realistic anatomy.
No jewelry. Hands simple if visible.
```

_Shot 15 lolos = Image 2 body-proportion untuk Batch 4. Tanpa ini, jangan full body._

## Batch 4 — Dataset Tambahan (opsional, max 3, hanya kalau needed)

Hanya generate yang benar-benar dibutuhkan. Sisa kredit = retry + Soul ID stills.

16. EDIT dari shot 15:

```
SHOT: waist-up, subtle walking-inspired pose, shoulders relaxed, hijab edge showing only slight controlled movement, face sharply focused, natural anatomy.
CHANGE: pose only. Face stays sharp.
PRESERVE: identity, mole, hijab, undercap, realistic proportions.
```

17–18. **SKIP tanpa Image 2 body-proportion (shot 15 approved).** Hasil otomatis Tier 3. Wajah mengecil = identity loss. Anatomi lolos baru masuk Soul ID.

17. GENERATE, Image 1 face + Image 2 body:

```
SHOT: FULL BODY, standing straight facing camera, simple long beige abaya, same hijab drape to chest, plain warm-grey studio background, full height visible head to feet, realistic head-to-body ratio, natural anatomy, both feet fully visible.
CHANGE: framing to full body and adding the abaya.
PRESERVE: facial identity from Image 1, body proportions from Image 2.
No elongated limbs, no warped hands, no fashion-model exaggeration.
```

18. GENERATE, Image 1 face + Image 2 body:

```
SHOT: FULL BODY, three-quarter stance, one step forward, same beige abaya, soft window light, plain background, full height visible, realistic head-to-body ratio, natural anatomy.
CHANGE: stance and lighting only.
PRESERVE: facial identity from Image 1, body proportions from Image 2.
No elongated limbs, no warped hands.
```

## Shot cadangan (kredit retry, bukan budget utama)

- Lighting backup, edit dari shot 9 atau 10:
  `CHANGE: lighting only. Warm golden-hour side light.` /
  `CHANGE: lighting only. Dramatic single-source light from right.`
  Dataset only. Tidak pernah jadi anchor.
- Seated, hanya kalau adegan final butuh:
  `SHOT: seated three-quarter, hands resting on lap, hands simple with no jewelry, neutral background.`
  Tangan berisiko. Tolak kalau jari aneh.

---

# PART 3 — AUDIT WORKFLOW

## Sistem reference 3 tier

```
TIER 1 — ANCHOR: foto asli. Satu-satunya ground truth.
TIER 2 — SECONDARY: approved render yang lolos audit TANPA catatan.
  Syarat: mole posisi/ukuran identik, mata/hidung/bibir identik,
  usia visual sama. Ragu sedikit = turun ke Tier 3.
TIER 3 — DATASET-ONLY: lolos audit umum tapi ada catatan kecil.
  Masuk Soul ID training set, TIDAK PERNAH jadi reference generate.
  Full body OTOMATIS Tier 3.
  Profile OTOMATIS Tier 3.
  Angle >30° dari front: mole OTOMATIS Tier 3 max.
```

## Aturan chain

1. Generate selalu attach Tier 1 dulu. Tier 2 boleh nambah MAKSIMAL 1,
   dan cuma kalau Tier 2 itu di-generate ≤5 langkah dari Tier 1.
2. Re-anchor tiap 5 generate: balik ke Tier 1 saja.
3. Approved baru → klasifikasi Tier 2 atau 3 DULU sebelum dipakai.
4. Approved ≠ reference-worthy. Layak dataset belum tentu layak anchor.
5. Angle >30 derajat dari front (three-quarter jauh, profile):
   mole OTOMATIS Tier 3 max, sebersih apa pun wajahnya. Lock mole
   cuma reliable di angle depan — di angle miring model selalu
   nerjemahin ulang koordinatnya.
6. Jangan attach pose/wardrobe ref yang mukanya lebih besar di frame
   daripada Image 1. Seedream blend ke muka yang lebih dominan.
7. Edit 1 masalah per run. Jangan rewrite MASTER setelah gagal.
   Cek dulu: Image 1 ke-upload pertama? Role clause ke-paste?

## Audit checklist (per foto, ~10 detik)

Tolak kalau gagal 1:

- [ ] Tahi lalat di pipi yang SAMA dengan foto asli (pipi kanan subjek, kiri foto)? Pipi seberang harus bersih. Samar / geser / pindah sisi / mole kedua = **stop batch**.
- [ ] Jarak mata + sayap hidung sama kayak foto asli?
- [ ] Bibir bentuknya sama, bukan lebih penuh / lebih tipis?
- [ ] Hijab tetap beige polos, drape bawah dagu?
- [ ] Undercap nude beige, sedikit lebih dalam dari pashmina, band dahi sempit, tepi samar cukup, ga jadi fokus / ga jadi headband?
- [ ] Skin masih bertekstur (bukan plastik)?
- [ ] Full body: proporsi kepala-badan wajar, abaya nutup, ga ada jari aneh?

Tolak kalau ada 1 pun (negative drift):

- [ ] Usia visual bergeser?
- [ ] Wajah makin V-shaped?
- [ ] Mata membesar?
- [ ] Skin tone bergeser?
- [ ] Garis batas hijab-wajah berubah?
- [ ] Mole pindah / berubah ukuran / mole kedua muncul?
- [ ] Asimetri hilang (terlalu simetris = beautify)?
- [ ] Makeup baru muncul?

## Target final (tier > angka)

```
Target utama   : 12-15 foto wajah sangat konsisten
Target tambahan: 2-3 waist-up
Full body      : opsional, dataset-only, bukan anchor
13 bersih > 20 campur drift.
```

Kalau approved <12: top-up micro-variation netral dari shot terbaik
(geser angle 5 derajat, ubah intensitas senyum, crop beda) lewat **Edit**.
Jangan kejar variety ekstrem baru.

---

## Tahap Berikutnya (setelah set approved)

1. Train Soul ID (pakai foto approved, bukan foto asli doang).
2. Nano Banana Pro: 6 stills (opening + 4 handoff + end frame).
   Still approved = first frame klip + poster website (1 artefak, 3 fungsi).
   Motif heritage (Songket, Parang, Lombok, Kawung, Borneo) masuk DI SINI —
   fase training set hijab tetap polos.
3. MiniMax H3: 5 klip × ~5s, first-last frame mode.
   Last frame klip N ≈ first frame klip N+1 (pose/kamera sama,
   cuma textile + light berubah) → morph antar look.
4. ffmpeg stitch + crossfade 6-12 frame → 1 file ~25s.
5. Halaman `/world/heritage` baru: scrub desktop, autoplay mobile.
6. Caption Kimi K3 — hanya setelah visual approved.

## Urutan Chapter (default, kunci sebelum generate klip)

Songket → Parang → Lombok → Kawung → Borneo.
Aksen per chapter (dari `src/data/worldSeries.ts`):
Songket `#B59A62`, Parang `#A9654E`, Lombok `#8A927D`,
Kawung `#718093`, Borneo `#27364A`.
