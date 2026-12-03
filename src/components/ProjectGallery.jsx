import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

const IMAGE_INTERVAL_MS = 2000;

function GallerySequence({ images, title }) {
    const galleryRef = useRef(null);
    const inView = useInView(galleryRef, { amount: 0.1 });
    const reducedMotion = useReducedMotion();
    const [imageIndex, setImageIndex] = useState(0);
    const [pageVisible, setPageVisible] = useState(() => !document.hidden);
    const multipleImages = images.length > 1;
    const playing = multipleImages && inView && pageVisible && !reducedMotion;
    const activeIndex = reducedMotion ? 0 : imageIndex;

    useEffect(() => {
        const updateVisibility = () => setPageVisible(!document.hidden);
        document.addEventListener('visibilitychange', updateVisibility);
        return () => document.removeEventListener('visibilitychange', updateVisibility);
    }, []);

    useEffect(() => {
        if (!playing) return;
        const timer = window.setInterval(() => {
            setImageIndex((current) => (current + 1) % images.length);
        }, IMAGE_INTERVAL_MS);
        return () => window.clearInterval(timer);
    }, [playing, images.length]);

    return (
        <div
            ref={galleryRef}
            className="absolute inset-0"
            role="group"
            aria-label={'Capturas de ' + title}
            data-project-gallery={title}
            data-image-index={activeIndex}
            data-gallery-state={playing ? 'playing' : 'paused'}
        >
            {images.map((src, index) => (
                <img
                    key={src}
                    className={'pointer-events-none absolute inset-0 block size-full object-cover transition-opacity duration-200 ease-linear motion-reduce:transition-none ' + (
                        index === activeIndex ? 'opacity-100' : 'opacity-0'
                    )}
                    src={src}
                    alt={title + ' — captura ' + (index + 1) + ' de ' + images.length}
                    aria-hidden={index !== activeIndex || undefined}
                    loading="lazy"
                    decoding="async"
                    width="748"
                    height="438"
                    draggable={false}
                />
            ))}
        </div>
    );
}

export default function ProjectGallery({ images, title }) {
    if (images.length === 0) return null;
    return <GallerySequence key={JSON.stringify(images)} images={images} title={title} />;
}
