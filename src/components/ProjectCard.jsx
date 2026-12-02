import { useState, useEffect, useRef } from 'react';

export default function ProjectCard({ project }) {
    const [imgIndex, setImgIndex] = useState(0);
    const intervalRef = useRef(null);


    const images = Array.isArray(project.image) ? project.image : [project.image];
    const handleMouseEnter = () => {
        if (images.length > 1) {
            intervalRef.current = setInterval(() => {
                setImgIndex((prev) => (prev + 1) % images.length);
            }, 1800);
        }
    };
    const handleMouseLeave = () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setImgIndex(0);
    };
    useEffect(() => {
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, []);

    return (
        <div
            className="group bg-white rounded-3xl border border-black/5 overflow-hidden shadow-xl shadow-black/[0.03] hover:shadow-2xl hover:shadow-black/[0.05] transition-all duration-300 flex flex-col"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >

            <div className="w-full aspect-[16/10] overflow-hidden bg-[#07090E] relative">

                <div
                    className="flex w-full h-full transition-transform duration-1000"
                    style={{
                        transform: `translateX(-${imgIndex * 100}%)`,
                        transitionTimingFunction: 'cubic-bezier(0.25, 1, 0.5, 1)' // Curva de aceleração natural
                    }}
                >
                    {images.map((img, idx) => (
                        <div
                            key={idx}
                            className="w-full h-full flex-shrink-0 relative"
                        >
                            <img
                                src={img}
                                alt={`${project.title} - img ${idx + 1}`}
                                className="w-full h-full object-cover transform group-hover:scale-[1.03] transition-transform duration-[2000ms] ease-out"
                            />
                        </div>
                    ))}
                </div>

                {images.length > 1 && (
                    <div className="absolute bottom-4 right-4 z-20 flex gap-1.5 bg-black/30 backdrop-blur-[2px] px-2 py-1 rounded-full">
                        {images.map((_, idx) => (
                            <span
                                key={idx}
                                className={`h-1.5 rounded-full transition-all duration-500 ${
                                    idx === imgIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/40'
                                }`}
                            />
                        ))}
                    </div>
                )}
            </div>

            <div className="p-6 sm:p-8 flex flex-col flex-1 relative z-20 bg-white">
                <div className="flex items-center justify-between gap-4 mb-4">
                    <h3 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 truncate">
                        {project.title}
                    </h3>
                    <a
                        href={project.link}
                        target={project.link === '/' ? '_self' : '_blank'}
                        rel="noreferrer"
                        className="shrink-0 flex items-center gap-2 px-4 py-2 rounded-full border border-black text-sm font-bold text-black hover:bg-[#FF5E00] hover:border-[#FF5E00] hover:text-white transition-colors duration-300"
                    >
                        Discover
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-0.5 transition-transform">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </a>
                </div>

                <p className="text-sm md:text-base text-slate-600 leading-relaxed mb-8 flex-1">
                    {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map((tag, index) => (
                        <span key={index} className="bg-slate-100 border border-slate-200 text-slate-700 px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}