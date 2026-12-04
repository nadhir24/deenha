// DRAFT COPY: editorial copy per koleksi untuk halaman /world/heritage.
// Status: DRAFT untuk review user (prd-world-heritage.md §3, §12 keputusan #4).
// Prinsip: bahasa Indonesia jujur tentang produk (motif, visual, cara pakai),
// tanpa frasa puitis kosong, tanpa klaim sejarah baru, tanpa terjemahan Inggris dipaksakan.
// Semua nilai di file ini adalah slot yang bisa langsung diganti user tanpa menyentuh komponen.

export type ShowcaseSpecRow = {
    label: string;
    value: string;
};

export type ShowcaseCopy = {
    /** Tagline singkat di segmen intro (A). */
    tagline: string;
    /** Judul overlay film di segmen scrub (B). */
    filmTitle: string;
    /** Kalimat pendukung overlay film (B). */
    filmCopy: string;
    /** Catatan koleksi di segmen detail + CTA (C). */
    notes: string[];
    /** Spesifikasi produk: hanya tampil bila terisi (material, ukuran, finishing, care).
     *  Belum ada data faktual yang tersedia, jadi dikosongkan: jangan menampilkan field kosong. */
    spec: ShowcaseSpecRow[];
};

export const heritageShowcase: Record<string, ShowcaseCopy> = {
    songket: {
        tagline: 'Motif bunga dan geometris dengan kilau yang bergerak mengikuti lipatan kain.',
        filmTitle: 'Songket dari dekat.',
        filmCopy: 'Dari siluet yang dikenakan ke permukaan kain: motif, lipatan, dan detailnya.',
        notes: [
            'Motif bunga dan geometris khas songket.',
            'Kilau permukaannya paling terlihat saat kain bergerak.',
            'Cukup dikenakan polos agar motifnya menonjol.',
        ],
        spec: [],
    },
    parang: {
        tagline: 'Garis diagonal berulang yang memberi ritme pada jatuh kain.',
        filmTitle: 'Parang dari dekat.',
        filmCopy: 'Kamera menyusuri arah motif — dari siluet ke garis dan permukaan kain.',
        notes: [
            'Motif parang: garis diagonal yang berulang.',
            'Karakter grafis kuat, tetap mudah dipadukan.',
            'Pas untuk tampilan dengan satu motif sebagai fokus.',
        ],
        spec: [],
    },
    lombok: {
        tagline: 'Palet warna bumi dengan motif yang lebih lembut.',
        filmTitle: 'Lombok dari dekat.',
        filmCopy: 'Warna bumi, gerak kain, dan motif halus yang tenang.',
        notes: [
            'Warna bumi yang mudah dipadukan dengan busana harian.',
            'Motif halus dengan ritme yang tenang.',
            'Untuk tampilan yang hangat tanpa banyak detail.',
        ],
        spec: [],
    },
    kawung: {
        tagline: 'Geometri kawung yang simetris, kalem, dan mudah dikenali.',
        filmTitle: 'Kawung dari dekat.',
        filmCopy: 'Bidang pola berulang, lipatan rapi, dan geometri yang terbaca jelas.',
        notes: [
            'Pola geometris berulang yang rapi.',
            'Warna teduh — cocok untuk harian maupun acara.',
            'Motifnya tetap terbaca jelas dari kejauhan.',
        ],
        spec: [],
    },
    borneo: {
        tagline: 'Garis organik dengan warna yang lebih hidup di antara koleksi lain.',
        filmTitle: 'Borneo dari dekat.',
        filmCopy: 'Alur garis, warna yang kuat, dan permukaan kain yang hidup.',
        notes: [
            'Garis mengalir di seluruh permukaan kain.',
            'Palet paling berani di Heritage Textile Worlds.',
            'Bisa jadi satu-satunya fokus pada outfit polos.',
        ],
        spec: [],
    },
};

// Copy halaman (DRAFT — untuk review user).
export const heritagePageCopy = {
    intro: 'Lima koleksi syal DEENHA: Songket, Parang, Lombok, Kawung, dan Borneo. Masing-masing punya motif, tekstur, dan karakter warna yang berbeda. Gulir untuk membacanya satu per satu.',
    indexHeading: 'Lima koleksi',
    indexNote: 'Kembali ke koleksi mana pun, kapan pun.',
};
