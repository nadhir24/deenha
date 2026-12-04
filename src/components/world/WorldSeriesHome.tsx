import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion, MotionConfig } from 'framer-motion';

// ─── Data ────────────────────────────────────────────────────────────────────

const categories = [
    { label: 'Scarf', count: 16, image: '/images/image-1-m5KMww5a1eHrGa7j.jpg', filterKey: 'Scarves' },
    { label: 'Gaun', count: 3, image: '/images/cat-gaun.jpg', filterKey: 'Dresses' },
    { label: 'Kerudung Instan', count: 3, image: '/images/cat-kerudung.jpg', filterKey: 'Bergo' },
    { label: 'Mukena', count: 2, image: '/images/cat-mukena.jpg', filterKey: 'Pray Set' },
    { label: 'Bingkisan', count: 1, image: '/images/product-silk.jpg', filterKey: 'Hampers' },
];

const worldSeries = [
    { slug: 'hagia-sophia', title: 'Hagia Sophia', subtitle: 'Kubah Istanbul dalam kain.', image: '/images/series-hagia.jpg' },
    { slug: 'cairo', title: 'Cairo Series', subtitle: 'Arsitektur Mesir kuno jadi motif.', image: '/images/series-cairo.jpg' },
    { slug: 'kintsugi', title: 'Kintsugi Japan', subtitle: 'Estetika emas retak Jepang.', image: '/images/series-kintsugi.jpg' },
    { slug: 'alyssum', title: 'Alyssum Flowers', subtitle: 'Bunga kecil yang tak lekang.', image: '/images/series-alyssum.jpg' },
    { slug: 'arabic', title: 'Arabic Series', subtitle: 'Kaligrafi dan geometri Islam.', image: '/images/series-arabic.jpg' },
    { slug: 'keffiyeh', title: 'Keffiyeh Series', subtitle: 'Motif klasik Timur Tengah.', image: '/images/series-keffiyeh.jpg' },
];

const featuredProducts = [
    { id: 'songket-scarves', name: 'Songket Scarves', price: 249000, categoryLabel: 'Warisan', image: '/images/product-songket.jpg', badge: 'WARISAN' },
    { id: 'eliza-premium-voal-scarf', name: 'Eliza Premium Voal Scarf', price: 189000, categoryLabel: 'Scarf', image: '/images/image-1-m5KMww5a1eHrGa7j.jpg' },
    { id: 'luna-silk-scarf-collection', name: 'Luna Silk Scarf Collection', price: 259000, categoryLabel: 'Scarf', image: '/images/product-silk.jpg', badge: 'BARU' },
    { id: 'zahra-elegant-dress', name: 'Zahra Elegant Dress', price: 459000, categoryLabel: 'Gaun', image: '/images/dress-YD0l6pXPkZSqM41l.png' },
    { id: 'fatima-premium-pray-set', name: 'Fatima Premium Pray Set', price: 389000, categoryLabel: 'Mukena', image: '/images/prayset-mnlWv3KxDvf1NbQn.png' },
];

const formatIDR = (n: number) => `Rp ${n.toLocaleString('id-ID')}`;

// ─── Section 01: Hero ────────────────────────────────────────────────────────

const Hero = () => {
    const ref = useRef<HTMLDivElement>(null);
    const reduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

    return (
        <section ref={ref} className="relative w-full h-[calc(100svh-32px)] min-h-[600px] max-h-[1080px] overflow-hidden bg-[#11100F]">
            <motion.video
                autoPlay={!reduceMotion} loop muted playsInline
                poster="/media/hero/hero-poster.jpg"
                style={reduceMotion ? {} : { y }}
                className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
            >
                <source src="/media/hero/hero-catwalk.mp4" type="video/mp4" />
            </motion.video>

            {/* Scrims */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#11100F]/45 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#11100F]/70 via-[#11100F]/25 to-transparent" />

            {/* Content */}
            <div className="relative z-10 max-w-[1440px] mx-auto h-full px-4 md:px-8 lg:px-12 pt-20 pb-8 md:pb-12 flex flex-col justify-between text-[#FAF9F6]">
                <div className="h-6 md:h-10" aria-hidden="true" />

                <div className="my-auto text-center select-none">
                    <h1 className="font-serif font-light text-[44px] md:text-[72px] lg:text-[104px] leading-[0.95] tracking-[0.28em] pl-[0.28em] text-[#FAF9F6]">
                        DEENHA
                    </h1>
                </div>

                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="flex flex-col items-start gap-3">
                        <span className="font-sans font-medium uppercase text-[15px] text-[#FAF9F6]/80">
                            Koleksi 2026
                        </span>
                        <Link to="/shop" className="group inline-flex items-center gap-3 font-sans font-medium uppercase text-[15px] text-[#FAF9F6] pb-1.5 border-b border-[#FAF9F6]/60 hover:border-[#FAF9F6] transition-colors duration-300">
                            <span>Jelajahi Koleksi</span>
                            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                        </Link>
                    </div>
                    <p className="hidden md:block max-w-[300px] lg:max-w-[340px] text-right font-sans text-[15px] lg:text-[15px] leading-[1.6] text-[#FAF9F6]/85">
                        Busana bersahaja dan helaian wastra Nusantara, dirancang untuk keanggunan sehari-hari.
                    </p>
                </div>
            </div>
        </section>
    );
};

// ─── Section 02: Kategori Busana ─────────────────────────────────────────────

const KategoriSection = () => (
    <section className="py-20 md:py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
            <div className="flex items-end justify-between mb-10 lg:mb-14">
                <h2 className="font-serif font-normal text-[28px] md:text-[34px] lg:text-[40px] leading-[1.15] tracking-[-0.015em] text-[#161513] dark:text-[#F4F2ED]">
                    Ragam Busana
                </h2>
                <Link to="/shop" className="font-sans font-medium uppercase text-[15px] text-[#161513] dark:text-[#F4F2ED] pb-1 border-b border-[#161513]/40 dark:border-[#F4F2ED]/40 hover:border-[#161513] transition-colors">
                    Lihat Semua (25)
                </Link>
            </div>

            <div className="flex md:grid md:grid-cols-5 gap-3 md:gap-4 lg:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {categories.map((cat) => (
                    <Link key={cat.filterKey} to={`/shop?category=${encodeURIComponent(cat.filterKey)}`} className="group shrink-0 w-[68vw] sm:w-[44vw] md:w-auto snap-start block">
                        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E8E5DE] dark:bg-[#22201D]">
                            <img src={cat.image} alt={cat.label} loading="lazy" className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]" />
                        </div>
                        <div className="mt-3.5 flex items-baseline justify-between gap-2">
                            <h3 className="font-sans text-[15px] lg:text-[15px] leading-[1.3] text-[#161513] dark:text-[#F4F2ED] group-hover:opacity-65 transition-opacity">
                                {cat.label}
                            </h3>
                            <span className="text-[11px] text-[#8E8980] dark:text-[#6E6961]">
                                {cat.count}
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    </section>
);

// ─── Section 03: Warisan Nusantara ──────────────────────────────────────────

const WarisanSection = () => (
    <section className="py-24 md:py-32 lg:py-44 bg-[#F1EFEA] dark:bg-[#191816]">
        <div className="max-w-[800px] mx-auto px-4 md:px-8 text-center">
            <h2 className="font-serif font-normal text-[28px] md:text-[38px] lg:text-[48px] leading-[1.12] tracking-[-0.02em] text-[#161513] dark:text-[#F4F2ED]">
                Lima Wastra, Satu Cerita
            </h2>
            <p className="mt-6 max-w-[520px] mx-auto text-[15px] lg:text-[17px] leading-[1.65] text-[#625E57] dark:text-[#A19B91]">
                Songket, Parang, Lombok, Kawung, Borneo. Setiap kain membawa asal-usulnya sendiri. Masuk dan temukan ceritanya.
            </p>
            <div className="mt-10">
                <Link to="/world/heritage" className="inline-flex items-center gap-3 text-[13px] font-medium text-[#161513] dark:text-[#F4F2ED] pb-1.5 border-b border-[#161513] dark:border-[#F4F2ED] hover:opacity-65 transition-opacity">
                    <span>Masuk ke Dunia Warisan</span>
                    <span>&rarr;</span>
                </Link>
            </div>
        </div>
    </section>
);

// ─── Section 04: Pilihan Kurator ────────────────────────────────────────────

const PilihanKurator = () => {
    const lead = featuredProducts[0];
    const supporting = featuredProducts.slice(1);

    return (
        <section className="py-20 md:py-24 lg:py-36">
            <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
                <div className="flex items-end justify-between mb-10 lg:mb-16">
                    <div>
                                                <h2 className="font-serif font-normal text-[28px] md:text-[34px] lg:text-[40px] leading-[1.15] tracking-[-0.015em] text-[#161513] dark:text-[#F4F2ED]">
                            Karya Utama Musim Ini
                        </h2>
                    </div>
                    <Link to="/shop" className="font-sans font-medium uppercase text-[15px] text-[#161513] dark:text-[#F4F2ED] pb-1 border-b border-[#161513]/40 hover:border-[#161513] transition-colors">
                        Katalog Lengkap
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-6 items-start">
                    {/* Lead */}
                    <article className="lg:col-span-5 lg:sticky lg:top-28">
                        <Link to={`/product/${lead.id}`} className="group block">
                            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E8E5DE]">
                                <img src={lead.image} alt={lead.name} loading="lazy" className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
                                {lead.badge && <span className="absolute top-3 left-3 bg-[#F9F8F5]/90 px-2.5 py-1 font-sans font-medium uppercase text-[10px] leading-none tracking-[0.14em] text-[#161513]">{lead.badge}</span>}
                            </div>
                            <div className="mt-4 flex items-baseline justify-between gap-4">
                                <div>
                                    <p className="text-[15px] text-[#625E57] dark:text-[#A19B91] mb-1">{lead.categoryLabel}</p>
                                    <h3 className="font-sans text-[15px] lg:text-[16px] leading-[1.4] text-[#161513] dark:text-[#F4F2ED] group-hover:opacity-65 transition-opacity">{lead.name}</h3>
                                </div>
                                <span className="font-sans text-[15px] text-[#625E57] dark:text-[#A19B91] shrink-0">{formatIDR(lead.price)}</span>
                            </div>
                        </Link>
                    </article>

                    {/* Supporting 2x2 */}
                    <div className="lg:col-span-7 grid grid-cols-2 gap-x-3 gap-y-8 md:gap-x-5 md:gap-y-10 lg:gap-x-6 lg:gap-y-12">
                        {supporting.map((product) => (
                            <article key={product.id}>
                                <Link to={`/product/${product.id}`} className="group block">
                                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E8E5DE]">
                                        <img src={product.image} alt={product.name} loading="lazy" className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]" />
                                        {product.badge && <span className="absolute top-2.5 left-2.5 bg-[#F9F8F5]/90 px-2 py-1 font-sans font-medium uppercase text-[10px] leading-none tracking-[0.14em] text-[#161513]">{product.badge}</span>}
                                    </div>
                                    <div className="mt-3 space-y-1">
                                        <h3 className="font-sans text-[15px] md:text-[15px] lg:text-[16px] leading-[1.35] text-[#161513] dark:text-[#F4F2ED] line-clamp-1 group-hover:opacity-65 transition-opacity">{product.name}</h3>
                                        <p className="font-sans text-[12px] md:text-[15px] lg:text-[15px] text-[#625E57] dark:text-[#A19B91]">{formatIDR(product.price)}</p>
                                    </div>
                                </Link>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

// ─── Section 05: Seri Dunia (Gallery Wall) ─────────────────────────────────

const SeriDunia = () => (
    <section className="py-20 md:py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
            <div className="mb-10 lg:mb-14">
                <h2 className="font-serif font-normal text-[28px] md:text-[34px] lg:text-[40px] leading-[1.15] tracking-[-0.015em] text-[#161513] dark:text-[#F4F2ED]">
                    Seri Dunia
                </h2>
                <p className="mt-3 max-w-[480px] text-[15px] leading-[1.65] text-[#625E57] dark:text-[#A19B91]">
                    Terinspirasi dari penjuru peradaban.
                </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 lg:gap-x-5 lg:gap-y-10">
                {worldSeries.map((series) => (
                    <Link key={series.slug} to={`/shop?series=${encodeURIComponent(series.slug)}`} className="group block">
                        <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E8E5DE] dark:bg-[#22201D]">
                            <img
                                src={series.image}
                                alt={series.title}
                                loading="lazy"
                                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                            />
                        </div>
                        <div className="mt-3">
                            <h3 className="text-[15px] lg:text-[16px] leading-[1.35] text-[#161513] dark:text-[#F4F2ED] group-hover:opacity-65 transition-opacity">
                                {series.title}
                            </h3>
                            <p className="mt-0.5 text-[13px] lg:text-[14px] text-[#625E57] dark:text-[#A19B91]">
                                {series.subtitle}
                            </p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    </section>
);

// ─── Section 06: Manifesto ─────────────────────────────────────────────────

const Manifesto = () => (
    <section className="py-24 md:py-32 lg:py-44 bg-[#F1EFEA] dark:bg-[#191816]">
        <div className="max-w-[760px] mx-auto px-4 md:px-8 text-center">
                        <blockquote className="font-serif font-light text-[22px] md:text-[30px] lg:text-[36px] leading-[1.35] tracking-[-0.01em] text-[#161513] dark:text-[#F4F2ED]">
                Kami percaya kesahajaan tidak pernah kehilangan daya. Setiap helai DEENHA lahir dari pertemuan wastra Nusantara, material pilihan, dan potongan yang tenang, dirancang untuk menemani langkah perempuan Indonesia lintas generasi.
            </blockquote>
            <div className="mt-10 lg:mt-12">
                <Link to="/about" className="inline-flex items-center gap-3 font-sans font-medium uppercase text-[15px] text-[#161513] dark:text-[#F4F2ED] pb-1.5 border-b border-[#161513] hover:opacity-65 transition-opacity">
                    <span>Baca Kisah Kami</span><span>&rarr;</span>
                </Link>
            </div>
        </div>
    </section>
);

// ─── Main Component ─────────────────────────────────────────────────────────

const WorldSeriesHome = () => {
    useEffect(() => { window.scrollTo(0, 0); }, []);

    return (
        <MotionConfig reducedMotion="user">
            <div className="min-h-screen bg-[#F9F8F5] dark:bg-[#11100F]">
                <Hero />
                <KategoriSection />
                <WarisanSection />
                <PilihanKurator />
                <SeriDunia />
                <Manifesto />
            </div>
        </MotionConfig>
    );
};

export default WorldSeriesHome;
