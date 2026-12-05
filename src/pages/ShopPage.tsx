import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import { useProducts } from '../hooks/useProducts';

const formatIDR = (n: number) => `Rp ${n.toLocaleString('id-ID')}`;

const categoryFilters = [
    { label: 'Semua', value: '' },
    { label: 'Scarf', value: 'Scarves' },
    { label: 'Gaun', value: 'Dresses' },
    { label: 'Kerudung Instan', value: 'Bergo' },
    { label: 'Mukena', value: 'Pray Set' },
    { label: 'Bingkisan', value: 'Hampers' },
];

const ShopPage = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const { products, loading } = useProducts();
    const activeCategory = searchParams.get('category') || '';
    const activeSeries = searchParams.get('series') || '';

    useEffect(() => { window.scrollTo(0, 0); }, []);

    const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    let filtered = products;
    if (activeCategory) filtered = filtered.filter(p => p.category === activeCategory);
    if (activeSeries) {
        // Link dari section Seri Dunia: /shop?series=hagia-sophia dst.
        filtered = filtered.filter(p => {
            const s = slugify(p.name);
            return s === activeSeries || s.startsWith(`${activeSeries}-`);
        });
    }

    const breadcrumbJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Beranda', item: 'https://www.deenha.com' },
            { '@type': 'ListItem', position: 2, name: 'Galeri', item: 'https://www.deenha.com/shop' },
        ],
    };

    return (
        <main className="min-h-screen bg-[#F9F8F5] dark:bg-[#11100F] pb-24 pt-28 text-[#161513] dark:text-[#F4F2ED]">
            <SEOHead
                title="Galeri Karya - DEENHA"
                description="Galeri karya modest fashion DEENHA. Scarf, gaun, kerudung instan, mukena, dan bingkisan. Temukan karya Anda, beli di marketplace resmi."
                canonicalPath="/shop"
                jsonLd={breadcrumbJsonLd}
            />

            <div className="mx-auto max-w-[1440px] px-4 md:px-8 lg:px-12">

                {/* Header */}
                <div className="mb-12 lg:mb-16">
                    <h1 className="font-serif font-normal text-[32px] md:text-[42px] lg:text-[52px] leading-[1.1] tracking-[-0.02em]">
                        Galeri Karya
                    </h1>
                    <p className="mt-4 max-w-[480px] text-[15px] leading-[1.65] text-[#625E57] dark:text-[#A19B91]">
                        Setiap karya dirancang dengan ketelitian. Temukan yang berbicara kepada Anda, lalu kunjungi marketplace resmi kami untuk berbelanja.
                    </p>
                </div>

                {/* Filter (subtle text links) */}
                <div className="mb-10 flex flex-wrap gap-x-6 gap-y-2 border-b border-[#E4E0D8] dark:border-[#282623] pb-4">
                    {categoryFilters.map((filter) => (
                        <button
                            key={filter.value}
                            onClick={() => setSearchParams(filter.value ? { category: filter.value } : {})}
                            className={`text-[14px] tracking-[0.01em] transition-colors ${
                                activeCategory === filter.value
                                    ? 'text-[#161513] dark:text-[#F4F2ED] font-medium underline underline-offset-[6px] decoration-1'
                                    : 'text-[#8E8980] dark:text-[#6E6961] hover:text-[#161513] dark:hover:text-[#F4F2ED]'
                            }`}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>

                {/* Product Gallery Grid */}
                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-10 lg:gap-x-6 lg:gap-y-14">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="aspect-[3/4] bg-[#E8E5DE] dark:bg-[#22201D] animate-pulse" />
                        ))}
                    </div>
                ) : filtered.length === 0 ? (
                    /* Empty State — elegant */
                    <div className="py-24 text-center">
                        <p className="font-serif text-[22px] md:text-[28px] text-[#161513] dark:text-[#F4F2ED]">
                            Belum ada karya di kategori ini.
                        </p>
                        <button
                            onClick={() => setSearchParams({})}
                            className="mt-6 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#161513] dark:text-[#F4F2ED] pb-1 border-b border-[#161513] dark:border-[#F4F2ED] hover:opacity-65 transition-opacity"
                        >
                            <span>Lihat Semua Karya</span>
                            <span>&rarr;</span>
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-10 lg:gap-x-6 lg:gap-y-14">
                        {filtered.map((product) => (
                            <article key={product.id}>
                                <Link to={`/product/${product.id}`} className="group block">
                                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E8E5DE] dark:bg-[#22201D]">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            loading="lazy"
                                            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                                        />
                                    </div>
                                    <div className="mt-3.5 space-y-1">
                                        <p className="text-[10px] uppercase tracking-[0.14em] text-[#8E8980] dark:text-[#6E6961]">
                                            {product.category === 'Scarves' ? 'Scarf' : product.category === 'Dresses' ? 'Gaun' : product.category === 'Bergo' ? 'Kerudung Instan' : product.category === 'Pray Set' ? 'Mukena' : 'Bingkisan'}
                                        </p>
                                        <h2 className="text-[15px] lg:text-[16px] leading-[1.35] text-[#161513] dark:text-[#F4F2ED] group-hover:opacity-65 transition-opacity">
                                            {product.name}
                                        </h2>
                                        <p className="text-[14px] lg:text-[15px] text-[#625E57] dark:text-[#A19B91]">
                                            {formatIDR(product.price)}
                                        </p>
                                    </div>
                                </Link>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
};

export default ShopPage;
