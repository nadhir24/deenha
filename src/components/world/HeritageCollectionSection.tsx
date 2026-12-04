import { Link } from 'react-router-dom';
import TextileVideo from './TextileVideo';
import { heritageShowcase, type ShowcaseCopy } from '../../data/heritageShowcase';
import { worldItemHref, type WorldSeriesItem } from '../../data/worldSeries';
import { trackMarketplaceClick } from '../../lib/analytics';

const emptyCopy: ShowcaseCopy = { tagline: '', filmTitle: '', filmCopy: '', notes: [], spec: [] };

interface HeritageCollectionSectionProps {
    item: WorldSeriesItem;
    index: number;
}

/**
 * Satu section koleksi = pola segmen PRD (prd-world-heritage.md §3.2):
 * A: intro (0–20%), B: scrub film/galeri (20–80%), C: detail + CTA (80–100%).
 * Blok disusun berurutan dengan tinggi mendekati rasio 20/60/20.
 */
const HeritageCollectionSection = ({ item, index }: HeritageCollectionSectionProps) => {
    const copy = heritageShowcase[item.slug] ?? emptyCopy;
    const number = String(index + 1).padStart(2, '0');
    const flip = index % 2 === 1; // taste-skill-ignore: penomoran 01-05 dimandatkan wireframe user-approved

    const track = (marketplace: 'shopee' | 'tokopedia') =>
        trackMarketplaceClick({
            marketplace,
            productName: item.title,
            collection: item.title,
            pageLocation: window.location.pathname,
            worldType: 'heritage',
        });

    return (
        <section id={item.slug} aria-labelledby={`${item.slug}-title`} className="scroll-mt-24">
            {/* Divider editorial antar koleksi (isi: nomor urut + nama koleksi, bukan warna saja) */}
            {index > 0 && (
                <div className="mx-auto flex max-w-[1440px] items-center gap-5 px-5 pt-16 md:px-12 md:pt-24">
                    <span aria-hidden="true" className="inline-block h-2 w-14" style={{ backgroundColor: item.accent }} />
                    <p className="text-xs tracking-[0.02em] text-world-paper/70">
                        {number} / {item.title}
                    </p>
                </div>
            )}

            {/* SEGMENT A: intro (0–20%) */}
            <div className="mx-auto grid min-h-[45dvh] max-w-[1440px] items-center gap-12 px-5 pb-16 pt-20 md:min-h-[64dvh] md:grid-cols-2 md:px-12 md:pb-24">
                <div className={flip ? 'md:order-2' : ''}>
                <div className="flex items-center gap-4">
                    <span aria-hidden="true" className="inline-block h-2 w-10" style={{ backgroundColor: item.accent }} />
                    <p className="text-xs uppercase tracking-[0.16em] text-world-paper/75">{item.eyebrow}</p>
                </div>
                <h2
                    id={`${item.slug}-title`}
                    className="mt-6 max-w-[12ch] font-display text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.9] tracking-[-0.02em]"
                >
                    {item.title}
                </h2>
                {copy.tagline && (
                    <p className="mt-7 max-w-xl text-[1.25rem] leading-[1.6] text-world-paper/90 [text-wrap:pretty]">{copy.tagline}</p>
                )}
                </div>
                {item.image && (
                    <img
                        src={item.image}
                        alt={`Koleksi ${item.title}`}
                        loading="lazy"
                        className={`aspect-[4/5] w-full object-cover ${flip ? 'md:order-1' : ''}`}
                    />
                )}
            </div>

            {/* SEGMENT B: scrub film/galeri (20–80%) */}
            <TextileVideo
                src={item.video}
                poster={item.image}
                gallery={item.gallery}
                label={`Film tekstil ${item.title}`}
                title={copy.filmTitle}
                copy={copy.filmCopy}
                accent={item.accent}
                scrubStart={0.2}
                scrubEnd={0.8}
            />

            {/* SEGMENT C: detail + pembelian (80–100%) */}
            <div className="bg-world-charcoal text-world-paper">
                <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 md:grid-cols-[1.1fr_0.9fr] md:gap-20 md:px-12 md:py-28">
                    <div>
                        <h3 className="font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.05] tracking-[-0.02em]">
                            Detail {item.title}
                        </h3>
                        {copy.notes.length > 0 && (
                            <ul className="mt-8 space-y-4">
                                {copy.notes.map((note) => (
                                    <li key={note} className="flex gap-4 text-base leading-7 text-world-paper/85">
                                        <span
                                            aria-hidden="true"
                                            className="mt-2.5 inline-block h-2 w-2 shrink-0"
                                            style={{ backgroundColor: item.accent }}
                                        />
                                        {note}
                                    </li>
                                ))}
                            </ul>
                        )}
                        {copy.spec.length > 0 && (
                            <dl className="mt-10 grid gap-x-10 gap-y-4 sm:grid-cols-2">
                                {copy.spec.map((row) => (
                                    <div key={row.label}>
                                        <dt className="text-xs uppercase tracking-[0.16em] text-world-paper/70">{row.label}</dt>
                                        <dd className="mt-1 text-base leading-7 text-world-paper/90">{row.value}</dd>
                                    </div>
                                ))}
                            </dl>
                        )}
                    </div>
                    <div className="flex flex-col justify-end">
                        <h3 className="font-display text-[clamp(1.5rem,2.5vw,2.25rem)] leading-[1.1] tracking-[-0.02em]">
                            Miliki {item.title}
                        </h3>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <a
                                href="https://shopee.co.id/deenha"
                                target="_blank"
                                rel="noreferrer"
                                onClick={() => track('shopee')}
                                className="inline-flex min-h-[44px] items-center bg-world-paper px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-world-ink transition-colors hover:bg-world-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-world-paper"
                            >
                                Beli di Shopee
                            </a>
                            <a
                                href="https://www.tokopedia.com/deenha"
                                target="_blank"
                                rel="noreferrer"
                                onClick={() => track('tokopedia')}
                                className="inline-flex min-h-[44px] items-center border border-world-paper/50 px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-world-paper transition-colors hover:border-world-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-world-paper"
                            >
                                Beli di Tokopedia
                            </a>
                        </div>
                        <Link
                            to={worldItemHref(item)}
                            className="mt-6 inline-flex min-h-[44px] items-center text-sm text-world-paper/85 underline underline-offset-8 transition-colors hover:text-world-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-world-paper"
                        >
                            Lihat detail koleksi {item.title}
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeritageCollectionSection;
