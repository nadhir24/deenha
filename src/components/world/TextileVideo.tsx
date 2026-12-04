import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';

interface TextileVideoProps {
    /** Sumber video scrubbing; kosongkan bila aset video masih PENDING (fallback galeri yang dipakai). */
    src?: string;
    poster?: string;
    label: string;
    /** Urutan gambar untuk fallback crossfade saat video tidak ada (fallback hierarchy §5.2 tingkat 3). */
    gallery?: string[];
    /** Judul overlay. Tanpa copy bawaan; copy final milik user (heritageShowcase.ts). */
    title?: string;
    copy?: string;
    /** Warna aksen (dipakai untuk bentuk/status, bukan teks kecil). */
    accent?: string;
    /** Jendela scrub terhadap progres scroll section. Default 0.2–0.8 (pola segmen B, 20–80%). */
    scrubStart?: number;
    scrubEnd?: number;
}

const FallbackLayer = ({
    src,
    index,
    count,
    progress,
}: {
    src: string;
    index: number;
    count: number;
    progress: MotionValue<number>;
}) => {
    const opacity = useTransform(progress, (p) => {
        if (count <= 1) return 1;
        const center = index / (count - 1);
        const half = 1 / (count - 1);
        return Math.max(0, 1 - Math.abs(p - center) / half);
    });
    return (
        <motion.img
            src={src}
            alt=""
            aria-hidden="true"
            loading="lazy"
            style={{ opacity }}
            className="absolute inset-0 h-full w-full object-cover"
        />
    );
};

const TextileVideo = ({
    src,
    poster,
    label,
    gallery,
    title,
    copy,
    accent,
    scrubStart = 0.2,
    scrubEnd = 0.8,
}: TextileVideoProps) => {
    const sectionRef = useRef<HTMLElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const reduceMotion = useReducedMotion();
    const [duration, setDuration] = useState(0);
    const [scrubEnabled, setScrubEnabled] = useState(false);
    const [playing, setPlaying] = useState(false);
    const [isDesktop, setIsDesktop] = useState(
        () => typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches,
    );
    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });

    // Progres 0–1 di dalam jendela scrub (segmen B).
    const scrubProgress = useTransform(
        scrollYProgress,
        (p) => Math.min(1, Math.max(0, (p - scrubStart) / (scrubEnd - scrubStart))),
    );

    const layers = (gallery && gallery.length > 0 ? gallery : poster ? [poster] : []).slice(0, 4);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const observer = new IntersectionObserver(([entry]) => {
            // Hanya satu video aktif: pause saat keluar viewport.
            if (!entry.isIntersecting) video.pause();
        }, { threshold: 0.05 });
        observer.observe(video);
        return () => observer.disconnect();
    }, [src]);

    useEffect(() => {
        const query = window.matchMedia('(min-width: 768px)');
        const onChange = () => setIsDesktop(query.matches);
        query.addEventListener('change', onChange);
        return () => query.removeEventListener('change', onChange);
    }, []);

    useMotionValueEvent(scrollYProgress, 'change', (progress) => {
        const video = videoRef.current;
        if (!video || reduceMotion || !scrubEnabled || !duration) return;
        const storyProgress = Math.min(1, Math.max(0, (progress - scrubStart) / (scrubEnd - scrubStart)));
        const nextTime = storyProgress * duration;
        if (Math.abs(video.currentTime - nextTime) > 0.05) video.currentTime = nextTime;
    });

    // Fallback statis: reduced-motion atau mobile (poster/galeri pertama tanpa scrub).
    const staticFallback = reduceMotion || !isDesktop;

    return (
        <section ref={sectionRef} aria-label={label} className="relative min-h-[135dvh] bg-world-ink text-world-paper md:min-h-[190dvh]">
            <div className="sticky top-0 flex min-h-[100dvh] items-center overflow-hidden">
                {src ? (
                    <video
                        ref={videoRef}
                        className="absolute inset-0 h-full w-full object-cover"
                        muted
                        playsInline
                        preload="metadata"
                        poster={poster}
                        src={src}
                        aria-label={label}
                        onLoadedMetadata={(event) => {
                            const video = event.currentTarget;
                            setDuration(video.duration);
                            setScrubEnabled(video.seekable.length > 0 && window.matchMedia('(min-width: 768px)').matches);
                        }}
                    />
                ) : (
                    layers.map((layerSrc, index) =>
                        staticFallback || index === 0 ? (
                            <img
                                key={`${layerSrc}-${index}`}
                                src={layerSrc}
                                alt=""
                                aria-hidden="true"
                                loading={index === 0 ? 'eager' : 'lazy'}
                                className="absolute inset-0 h-full w-full object-cover"
                            />
                        ) : (
                            <FallbackLayer
                                key={`${layerSrc}-${index}`}
                                src={layerSrc}
                                index={index}
                                count={layers.length}
                                progress={scrubProgress}
                            />
                        ),
                    )
                )}
                <div className="absolute inset-0 bg-world-ink/75" />
                <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 md:px-12">
                    {(title || copy) && (
                        <div>
                            {title && (
                                <h3 className="max-w-[14ch] font-display text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.02em]">
                                    {title}
                                </h3>
                            )}
                            {copy && <p className="mt-6 max-w-md text-base leading-7 text-world-paper/90 [text-wrap:pretty]">{copy}</p>}
                        </div>
                    )}
                    {!src && (
                        <p className="mt-8 inline-flex items-center gap-3 text-sm text-world-paper/90">
                            <span
                                aria-hidden="true"
                                className="inline-block h-2.5 w-2.5"
                                style={{ backgroundColor: accent ?? 'var(--world-gold)' }}
                            />
                            Film menyusul
                        </p>
                    )}
                    {src && !scrubEnabled && !reduceMotion && (
                        <button
                            type="button"
                            onClick={() => {
                                const video = videoRef.current;
                                if (!video) return;
                                if (playing) video.pause();
                                else video.play();
                                setPlaying(!playing);
                            }}
                            className="mt-8 min-h-[44px] border border-world-paper/50 px-6 py-3 text-xs uppercase tracking-[0.12em] transition-colors hover:border-world-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-world-paper"
                        >
                            {playing ? 'Jeda film' : 'Putar film'}
                        </button>
                    )}
                </div>
            </div>
        </section>
    );
};

export default TextileVideo;
