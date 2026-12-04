# Heritage Production — Addendum kie.ai (adaptasi dari workflow Adil/Higgsfield)

> FUNGSI: Pelengkap `heritage-character-prompt-pack.md`. Pack = aturan identitas (mole, undercap, MASTER v3.2). Dokumen ini = cara produksinya di **kie.ai**, plus template yang dipinjam dari tutorial Higgsfield (@adilinthewildtempo, Seedance 2.5 sports ad) dan disesuaikan.
> STATUS: v1 — 9 Nov 2026.
> PENTING: "Soul ID" (training karakter) TIDAK ADA di kie.ai — itu fitur Higgsfield. Di kie.ai konsistensi wajah = **reference-image workflow** (Image 1 identity + edit chain). 12 foto lolos lo dipakai sebagai pustaka referensi, bukan training set.

---

## 0. Aturan platform kie.ai (dari docs.kie.ai/getting-started)

- **Satu API key, satu saldo kredit** untuk semua model. Cek harga terbaru di `kie.ai/pricing` — harga bisa berubah.
- **Media disimpan 14 hari** lalu dihapus otomatis. WAJIB download semua hasil ke `heritage/` saat itu juga. Log (teks/metadata) 2 bulan.
- **Task asynchronous**: kirim request → dapat `taskId` → poll `recordInfo` atau pasang callback. HTTP 200 = task dibuat, BUKAN selesai.
- **Rate limit**: 20 request generate / 10 detik. Lewat itu = code 429, tidak masuk queue.
- Semua error di body (kode 200 tapi `code` != 200) — selalu cek `code`.
- Playground UI (`kie.ai/market` → tiap model → Try it) bagus buat eksperimen; script/API buat produksi.

## 1. Model map — apa dipakai buat apa

| Tugas | Utama | Alternatif | Alasan |
| --- | --- | --- | --- |
| Still wajah / edit identitas | **Seedream 5.0 Pro** (ByteDance) | Seedream 5.0 Flash (lebih murah buat draft) | Face fidelity terbukti di 2 ronde; edit presisi. Flash = multi-reference + layer decomposition |
| 6 stills chapter (motif masuk) | **Nano Banana 2.1 / Nano Banana Pro** (Google) | Seedream 5.0 Pro | Multi-reference + character consistency + 4K. Kalau drift, balik ke Seedream |
| Sheet motif / grafis flat | **GPT Image 2.6** (OpenAI) | — | Flat vector bersih (dipinjam dari tutorial buat logo; cocok buat swatch motif) |
| 5 klip ~5s (first–last frame) | **MiniMax H3** | Kling 4.0 (Keyframe to Video), Vidu Q4 (15 image refs, 4K) | Sesuai pack. Kling = alternatif kalau H3 bermasalah; Vidu Q4 kuat buat konsistensi karakter |
| Klip multi-shot panjang | **Seedance 2.5** (ByteDance) | Kling 4.0 (30s) | Sampai 30 detik, multimodal reference, precise editing — opsional kalau nanti mau 1 file tanpa ffmpeg stitch |
| Caption | **Kimi K3 / K3.1 Pro** (Moonshot) | chat model lain | Sesuai pack. Paling akhir, setelah visual approved |
| Stitch + crossfade | **ffmpeg lokal** | — | Bukan API — jalan di mesin sendiri, gratis |

> Catatan: nama persis model bisa berubah (lihat `kie.ai/market`). Cek `kie.ai/pricing` sebelum run — harga per generate video jauh di atas image.

## 2. Konsep pengganti "Soul ID" — Reference Manifest

Di Higgsfield: train karakter → pakai tiap generate. Di kie.ai: **pilih attach yang sama tiap run**. Disiplinnya:

```
REF MANIFEST — deenha heritage character
Wajah  : 00-tier1-foto-asli-ground-truth.jpg   (Image 1, SELALU, tidak pernah diganti)
Base   : 01-lolos-t2-frontal-netral.png        (base EDIT saja)
Body   : 15-...(waist-up, kalau sudah ada)     (body-proportion, full body only)
Motif  : per chapter (lihat Template B)
```

- Generate baru = Image 1 + MASTER v3.2 + 1 SHOT (aturan pack tetap berlaku, tidak berubah).
- Edit = Image 1 + base edit + prompt EDIT.
- Jangan pernah ganti Image 1 dengan foto lain. Jangan attach Tier 3 sebagai ref.
- 12 foto lolos = pustaka kalibrasi (folder `proof/`), bukan attach massal.

## 3. Template A — Character sheet 3-panel (adaptasi)

*Dipinjam dari tutorial: satu kanvas, portrait besar + badan headless depan/belakang, backdrop abu rata. Fungsi: kunci proporsi badan SEKALIGUS wajah, dan jadi "foto full-height" pengganti yang diminta dokumentasi training. Generate 4 opsi, pilih yang wajar (bukan yang paling cantik).*

```
FORMAT:
Three-panel cinematic character sheet, one horizontal 16:9 image on a seamless flat
mid-grey studio backdrop (neutral grey, no gradient, no floor line, no shadows),
soft even diffused studio light, neutral white balance. Three panels side by side at
identical scale:
(1) LEFT — large head-and-shoulders portrait of the woman from Image 1, looking into
    camera, calm neutral expression — the ONLY face and ONLY head on the sheet;
(2) MIDDLE — full-body FRONT view from the base of the neck to the shoes: the top edge
    of the panel cuts through the base of the neck, NO head, NO face, NO hair; figure
    fills the panel height, shoes fully visible with a few centimetres of grey below;
(3) RIGHT — full-body BACK view framed exactly the same way, no head, same scale.
HARD RULE: panels 2 and 3 contain NO head, NO face, NO hair — only the neck at the top
border. This is a framing crop of a complete healthy body.
No captions, labels, panel borders, text or watermark.

IDENTITY (from Image 1): same woman as Image 1 — face in panel 1 only, the single mole
exactly as in Image 1, same cheek, one mole only, do not mirror it. Natural skin
texture and pores, no beautify, no reshaping.

WARDROBE (locked): plain matte beige pashmina wrapped under the chin, soft folds over
shoulders and chest, no pattern, no pin. Undercap: matte cotton, warm nude-beige,
slightly deeper than the pashmina, only a narrow quiet forehead band. Long plain dark
beige abaya (consistent with shot 15/17 wardrobe), simple shoes. No jewellery.
Realistic anatomy, natural head-to-body ratio, no elongated limbs, no warped hands.
```

Mode: **GENERATE** (Image 1 = foto asli). Kalau badan ngaco tapi muka bagus → EDIT per panel, jangan regenerate semua.

## 4. Template B — Motif outfit sheet per chapter

*Satu sheet per kain, front + back, skala sama — supaya motif tidak "ditemukan ulang" tiap generate. Isi 5 sheet: Songket, Parang, Lombok, Kawung, Borneo.*

```
FORMAT:
Product asset sheet of ONE modest-fashion outfit shown twice — FRONT view on the left
half and BACK view on the right half — on a flat mid-grey studio backdrop, soft even
studio light, identical scale, height and lighting in both views, garments on an
invisible mannequin (hollow, keeps its shape, NO body, NO person, NO head).
No text, no labels, no watermark.

GARMENT: plain matte beige pashmina + nude-beige undercap (exactly as locked in the
character spec) + long dress/abaya carrying the [NAMA MOTIF] textile.

MOTIF (mandatory, must be readable in both views): [DESKRIPSI MOTIF per chapter,
dengan HEX warna aksen dari worldSeries.ts:
Songket #B59A62 / Parang #A9654E / Lombok #8A927D / Kawung #718093 / Borneo #27364A]
Realistic woven textile texture, motif scale consistent front to back, the same
pattern placement logic wrapping the body.
```

Mode: **GENERATE** (tanpa Image 1 — ini produk, bukan orang). Simpan sebagai file motif per chapter di `heritage/wardrobe/`.

## 5. Template C — EDIT ganti motif ke karakter (pola CHANGE bernomor)

*Dipinjam dari tutorial "mural" — daftar perubahan bernomor + aturan yang MENIMPA aturan sebelumnya kalau model ngeyel. Ini trik retry-nya: bukan rewrite prompt, tapi tambah rule `supersedes`.*

```
EDIT of the base image [attach: shot 1 / still approved]. Make EXACTLY TWO changes and
keep everything else identical — same person, same face, same mole, same pose, same
camera, same crop, same lighting, same background.

CHANGE 1 — THE TEXTILE: replace the plain beige dress with the [NAMA MOTIF] outfit
from the attached outfit sheet (@motif file): reproduce the motif faithfully on the
body, realistic woven texture, motif wraps the body naturally. Do not redesign it.
CHANGE 2 — THE LIGHT: [opsional, kalau perlu — kalau tidak, hapus baris ini].

RULES: facial identity from Image 1 wins over everything; the single mole exactly as
in Image 1, same cheek, one mole only; undercap band stays narrow and quiet; no text,
no watermark, no extra person.

(KALAU MODEL NGEYEL — tambah baris ini, jangan rewrite:)
MOTIF SIZE (mandatory, supersedes the size above): make the motif [lebih kecil/besar]
— [ukuran eksplisit relatif terhadap badan]. Everything else unchanged.
```

Mode: **EDIT**. Satu masalah per run. Gagal 2x = tinggalkan, lanjut.

## 6. Template D — Shot-plan block buat 5 klip (MiniMax H3)

*Dipinjam dari tutorial: satu prompt = satu block, isi beberapa SHOT dengan anatomi tetap per shot. Untuk mode first–last frame: tulis FIRST FRAME dan LAST FRAME secara eksplisit.*

Format per shot (5 slot, jangan dilompat):

```
SHOT N — [0:0X–0:0Y] — [nama]
[1 · SCENE]         apa yang terlihat, di mana
[2 · PERFORMANCE]   yang bergerak, seberapa besar, kapan (detik)
[3 · CAMERA]        lensa, gerakan (dolly/orbit/static), sudut, fokus
[4 · LIGHT · GRADE] arah cahaya + hex aksen chapter
[5 · AUDIO]         sound minimal (kalau model support audio)
```

Aturan chain antar klip (dari pack, tetap berlaku):

```
Klip N : FIRST FRAME = still chapter N (approved)
         LAST FRAME  = pose/kamera sama, textile+light = chapter N+1
Klip N+1: FIRST FRAME ≈ LAST FRAME klip N  → morph mulus antar look
```

Checklist first/last frame (wajib sebelum submit):

- [ ] Wajah di first frame = orang yang sama (bandingkan dengan `proof/01-mole-anchor-crop.jpg`)
- [ ] Mole satu, sisi benar, di kedua frame
- [ ] Headroom aman di SEMUA frame (kepala tidak kepotong) — kalau ragu, framing lebih longgar
- [ ] Pose identik antara last frame N dan first frame N+1 (hanya textile + light yang berubah)
- [ ] Hex warna chapter tertulis eksplisit di prompt

## 7. Discipline run (dipinjam dari tutorial)

1. **Asset dulu, scene kemudian.** Sheet motif jadi SEBELUM klip. Jangan generate adegan yang asset-nya belum approved.
2. **Tiap prompt di-run beberapa take** (2–4), pilih momen terbaik — jangan berharap take pertama sempurna. Hitung ini di budget.
3. **"MUST BE IN THE FRAME" checklist** di tiap prompt lokasi/scene — daftar eksplisit apa yang wajib kelihatan.
4. **RULES tail** di ekor tiap prompt: `no text, no logos, no watermark, no extra person` + larangan spesifik yang pernah gagal sebelumnya.
5. **Timing cerita**: kalau pose penting, buka dengan wide statis; biarkan timing yang bercerita; match cut di detail yang digenerate (close-up motif antar chapter).
6. **Warna dikunci sebelum generate** (hex per chapter dari `worldSeries.ts`), bukan dikoreksi setelahnya.
7. **Download semua hasil** (retensi kie.ai cuma 14 hari) → simpan ke `heritage/character/`, `heritage/wardrobe/`, `heritage/clips/` + rename sesuai tabel Part 0.

## 8. Budget check (sebelum bab klip!)

Pack lama menghitung dengan asumsi 18 kredit/image. Sebelum masuk bab klip:

- [ ] Buka `kie.ai/pricing`, catat harga: Seedream 5.0 Pro, Nano Banana 2.1/Pro, MiniMax H3, Seedance 2.5
- [ ] Kalibrasi ulang sisa kredit dengan harga aktual (video jauh lebih mahal dari image)
- [ ] Putuskan: 5 klip MiniMax H3 (butuh ffmpeg stitch) VS 1 video Seedance 2.5 (bisa 30s, multi-shot, hemat stitch tapi risiko kontrol lebih rendah)
- [ ] Sisakan cadangan retry minimal 30% dari total budget bab klip

---

## Urutan bab revisi (menggantikan "Tahap Berikutnya" pack)

1. ~~Train Soul ID~~ → **Bikin Ref Manifest + Character sheet (Template A)** — sekali, ~2-3 generate.
2. 5 outfit sheet motif (Template B) — 5 generate, satu per chapter.
3. 6 stills chapter: Image 1 + outfit sheet + Template C → Nano Banana 2.1/Pro (backup Seedream 5.0 Pro). Still approved = first frame klip + poster website.
4. 5 klip MiniMax H3 (Template D, first–last frame chain). Cek harga dulu!
5. ffmpeg stitch + crossfade 6–12 frame → ~25s. (Atau Seedance 2.5 satu file.)
6. Halaman `/world/heritage` — scrub desktop, autoplay mobile.
7. Caption Kimi K3 — setelah semua visual approved. Draft ditulis mesin, final disetujui lo.
