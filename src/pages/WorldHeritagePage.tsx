import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import HeritageCollectionSection from '../components/world/HeritageCollectionSection';
import { heritagePageCopy } from '../data/heritageShowcase';
import { heritageItems } from '../data/worldSeries';
import { useSiteSettings } from '../hooks/useSiteSettings';

/**
 * Halaman full showcase /world/heritage, DEENHA World Series.
 * Struktur mengikuti prd-world-heritage.md: Hero → 5 koleksi (Songket → Parang → Lombok →
 * Kawung → Borneo) dengan pola segmen A/B/C → Heritage Index.
 */
const WorldHeritagePage = () => {
    const { settings } = useSiteSettings();
    const items = heritageItems.filter(
        (item) => settings.world_series?.collections?.[item.slug.replace(/-/g, '_')] !== false,
    );

    return (
        <main className="min-h-[100dvh] bg-world-ink text-world-paper">
            <SEOHead
                title="Heritage Textile Worlds"
                description={heritagePageCopy.intro}
                canonicalPath="/world/heritage"
                ogImage={items[0]?.image}
            />

            {/* HERO: Heritage World Intro */}
            <header className="mx-auto max-w-[1440px] px-5 pb-16 pt-32 md:px-12 md:pb-24">
                <nav aria-label="Breadcrumb" className="text-xs tracking-[0.02em] text-world-paper/70">
                    <Link to="/" className="underline underline-offset-8 transition-colors hover:text-world-paper">
                        Home · World Series
                    </Link>
                    <span aria-hidden="true"> · </span>
                    <span>Heritage Textile Worlds</span>
                </nav>
                <div className="mt-10 grid items-end gap-12 lg:grid-cols-[1.15fr_0.85fr]">
                    <div>
                        <h1 className="font-display text-[clamp(2.75rem,7vw,7.5rem)] leading-[0.92] tracking-[-0.02em]">
                            Heritage Textile Worlds
                        </h1>
                        <p className="mt-8 max-w-2xl text-[1.25rem] leading-[1.6] text-world-paper/90 [text-wrap:pretty]">
                            {heritagePageCopy.intro}
                        </p>
                        <a
                            href={`#${items[0]?.slug ?? ''}`}
                            className="mt-8 inline-flex min-h-[44px] items-center bg-world-paper px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-world-ink transition-colors hover:bg-world-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-world-paper"
                        >
                            Jelajahi koleksi
                        </a>
                    </div>
                    {items[0]?.image && (
                        <img
                            src={items[0].image}
                            alt={`Koleksi ${items[0].title}`}
                            className="hidden aspect-[4/5] w-full object-cover opacity-90 md:block"
                        />
                    )}
                </div>

                {/* Heritage Index mini: anchor per koleksi */}
                <nav aria-label="Koleksi heritage" className="mt-10 flex flex-wrap gap-x-10 gap-y-2">
                    {items.map((item, index) => (
                        <a
                            key={item.slug}
                            href={`#${item.slug}`}
                            className="inline-flex min-h-[44px] items-center gap-3 text-sm text-world-paper/85 underline-offset-8 transition-colors hover:text-world-paper hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-world-paper"
                        >
                            <span aria-hidden="true" className="inline-block h-2 w-2" style={{ backgroundColor: item.accent }} />
                            <span>
                                {String(index + 1).padStart(2, '0') /* taste-skill-ignore: penomoran 01-05 dimandatkan wireframe user-approved */} {item.title}
                            </span>
                        </a>
                    ))}
                </nav>
            </header>

            {items.length === 0 ? (
                <div className="mx-auto max-w-[1440px] px-5 pb-24 md:px-12">
                    <div className="border border-world-paper/15 p-10 text-world-paper/75">
                        <p className="font-display text-3xl">Coming soon</p>
                        <p className="mt-4 max-w-md text-sm leading-6">
                            Seri ini belum dibuka. Jelajahi World Series dari beranda.
                        </p>
                        <Link
                            to="/"
                            className="mt-8 inline-flex min-h-[44px] items-center text-xs uppercase tracking-[0.16em] text-world-gold underline underline-offset-8"
                        >
                            Kembali ke beranda
                        </Link>
                    </div>
                </div>
            ) : (
                items.map((item, index) => (
                    <HeritageCollectionSection key={item.slug} item={item} index={index} />
                ))
            )}

            {/* HERITAGE INDEX: penutup */}
            {items.length > 0 && (
                <section aria-labelledby="heritage-index-title" className="bg-world-ink">
                    <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-12 md:py-28">
                        <h2
                            id="heritage-index-title"
                            className="font-display text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.02em]"
                        >
                            {heritagePageCopy.indexHeading}
                        </h2>
                        <p className="mt-5 max-w-md text-base leading-7 text-world-paper/80">{heritagePageCopy.indexNote}</p>
                        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
                            {items.map((item, index) => (
                                <li key={item.slug}>
                                    <a
                                        href={`#${item.slug}`}
                                        className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-world-paper"
                                    >
                                        <img
                                            src={item.image}
                                            alt={`Koleksi ${item.title}`}
                                            loading="lazy"
                                            className="aspect-[4/5] w-full object-cover opacity-85 transition-opacity group-hover:opacity-100"
                                        />
                                        <div className="mt-4 flex items-center gap-3">
                                            <span
                                                aria-hidden="true"
                                                className="inline-block h-2 w-8"
                                                style={{ backgroundColor: item.accent }}
                                            />
                                            <p className="text-sm text-world-paper/85 group-hover:text-world-paper">
                                                {String(index + 1).padStart(2, '0') /* taste-skill-ignore: penomoran 01-05 dimandatkan wireframe user-approved */} {item.title}
                                            </p>
                                        </div>
                                        <p className="sr-only">Kembali ke section {item.title}</p>
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <Link
                            to="/"
                            className="mt-14 inline-flex min-h-[44px] items-center text-xs uppercase tracking-[0.16em] text-world-paper/80 underline underline-offset-8 transition-colors hover:text-world-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-world-paper"
                        >
                            ← Kembali ke World Series
                        </Link>
                    </div>
                </section>
            )}
        </main>
    );
};

export default WorldHeritagePage;
