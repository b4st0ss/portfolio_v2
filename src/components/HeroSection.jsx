import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Menu, X } from 'lucide-react';
import Signature from './Signature';
import SocialLinks from './SocialLinks';
import portrait from '../assets/portrait-cutout.webp';

const cvUrl = 'https://drive.google.com/file/d/1jSiZhdy93uT2Hy7YTh3rhyffWYW2zdNe/view?usp=sharing';
const entranceEase = [0.22, 1, 0.36, 1];
const navLinkClass = 'inline-flex min-h-11 items-center gap-3 transition-opacity duration-200 hover:opacity-70 motion-reduce:transition-none at-most-600:justify-between at-most-600:py-1 at-most-600:text-[16px]';

const titleReveal = {
    hidden: { opacity: 0, y: 28 },
    visible: ({ index, reducedMotion }) => ({
        opacity: 1,
        y: 0,
        transition: { duration: reducedMotion ? 0 : 0.8, delay: reducedMotion ? 0 : index * 0.14, ease: entranceEase },
    }),
};

function HeroTitle({ outline = false, ready, reducedMotion }) {
    const Tag = outline ? 'div' : 'h1';
    const animation = ready || reducedMotion ? 'visible' : 'hidden';

    return (
        <Tag
            className={`pointer-events-none absolute inset-0 m-0 text-[length:clamp(72px,min(13cqw,40cqh),400px)] leading-none font-semibold tracking-[-.055em] at-most-600:text-[length:clamp(46px,16.5cqw,86px)] at-most-600:tracking-[-.06em] ${outline ? 'z-3 text-white/40 [-webkit-text-fill-color:transparent] [-webkit-text-stroke:1.6px_currentColor] at-most-600:[-webkit-text-stroke-width:1px]' : 'z-1'}`}
            aria-hidden={outline || undefined}
        >
            <motion.span
                className="absolute top-[20%] left-0 whitespace-nowrap at-most-600:top-auto at-most-600:bottom-[min(clamp(240px,93cqw,360px),75cqh)]"
                variants={titleReveal} custom={{ index: 0, reducedMotion }}
                initial={reducedMotion ? false : 'hidden'} animate={animation}
            >
                FullStack
            </motion.span>
            <motion.span
                className="absolute top-[49%] right-0 whitespace-nowrap at-most-600:top-auto at-most-600:bottom-[min(clamp(120px,57cqw,220px),50cqh)]"
                variants={titleReveal} custom={{ index: 1, reducedMotion }}
                initial={reducedMotion ? false : 'hidden'} animate={animation}
            >
                Developer
            </motion.span>
        </Tag>
    );
}

export default function HeroSection({ ready = true }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const reducedMotion = useReducedMotion();
    const portraitVisible = ready || reducedMotion;

    useEffect(() => {
        if (!menuOpen) return;
        const closeOnEscape = (event) => {
            if (event.key === 'Escape') {
                setMenuOpen(false);
                document.getElementById('menu-toggle')?.focus();
            }
        };
        document.addEventListener('keydown', closeOnEscape);
        return () => document.removeEventListener('keydown', closeOnEscape);
    }, [menuOpen]);

    return (
        <section id="home" className="overflow-x-clip bg-brand text-white" aria-label="Diogo Bastos, Full Stack Developer">
            <div className="grid h-svh min-h-[560px] w-full grid-rows-[auto_minmax(0,1fr)_auto_auto] px-page-gutter at-most-600:min-h-[520px] short-landscape:min-h-0">
                <header className="relative z-5 flex min-h-[110px] items-center justify-between border-b border-white/28 at-most-900:min-h-24 at-most-600:min-h-22 short-landscape:min-h-16">
                    <a className="inline-flex min-h-11 items-center" href="#home" aria-label="Diogo Bastos — início">
                        <Signature className="h-auto w-[170px] text-current at-most-600:w-[145px]" />
                    </a>
                    <button id="menu-toggle" className="hidden size-11 items-center justify-center rounded-full border border-white/35 bg-transparent text-white at-most-600:inline-flex" type="button"
                        aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen}
                        aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}>
                        {menuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                    <nav id="main-nav" className={`flex items-center gap-9 text-[14px] at-most-900:gap-6 at-most-600:absolute at-most-600:top-[calc(100%-1px)] at-most-600:-inset-x-page-gutter at-most-600:flex-col at-most-600:items-stretch at-most-600:gap-1 at-most-600:border-b at-most-600:border-white/30 at-most-600:bg-brand at-most-600:px-page-gutter at-most-600:pt-4 at-most-600:pb-6 ${menuOpen ? 'at-most-600:flex' : 'at-most-600:hidden'}`} aria-label="Navegação principal">
                        <a className={navLinkClass} href="#experience" onClick={() => setMenuOpen(false)}>Percurso</a>
                        <a className={navLinkClass} href="#portfolio" onClick={() => setMenuOpen(false)}>Projetos</a>
                        <a className={navLinkClass} href="#contact" onClick={() => setMenuOpen(false)}>Vamos falar <ArrowUpRight size={16} aria-hidden="true" /></a>
                    </nav>
                </header>

                <div className="flex min-h-0 items-center">
                    <div className="relative isolate h-full min-h-0 w-full [container-type:size] at-most-900:max-h-[640px] at-most-600:max-h-[clamp(360px,100vw,480px)]" data-hero-composition>
                        <HeroTitle ready={ready} reducedMotion={reducedMotion} />
                        <motion.img
                            className="absolute bottom-0 left-1/2 z-2 h-[92%] w-[max(56%,min(100%,65svh))] -translate-x-1/2 object-contain object-bottom at-most-600:w-full at-most-600:max-w-[400px]"
                            src={portrait} width="1281" height="1227"
                            alt="Retrato de Diogo Bastos" fetchPriority="high" decoding="async"
                            initial={reducedMotion ? false : { opacity: 0, y: 36, scale: 0.98 }}
                            animate={portraitVisible ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 36, scale: 0.98 }}
                            transition={{ duration: reducedMotion ? 0 : 0.85, delay: reducedMotion ? 0 : 0.2, ease: entranceEase }}
                        />
                        <HeroTitle outline ready={ready} reducedMotion={reducedMotion} />
                    </div>
                </div>

                <div className="hero-social-row flex min-h-11 items-center gap-5 at-most-600:gap-4 at-most-600:pt-4 at-most-600:pb-3">
                    <SocialLinks compact />
                    <span className="h-6 w-px bg-white/35" aria-hidden="true" />
                    <a className="inline-flex min-h-11 items-center gap-2 text-[13px] underline-offset-5 hover:underline" href={cvUrl} target="_blank" rel="noreferrer">O meu CV <ArrowUpRight size={14} aria-hidden="true" /></a>
                </div>
                <div className="hero-footer flex min-h-[93px] items-center justify-between gap-6 border-t border-white/28 text-[#e3eaff] at-most-900:min-h-20 at-most-600:min-h-[92px] at-most-600:gap-3 short-landscape:min-h-16">
                    <p className="m-0 font-mono text-[12px] at-most-600:max-w-[145px] at-most-600:text-[11px] at-most-600:leading-[1.8]">BASED IN PORTO / {new Date().getFullYear()}</p>
                    <a className="group inline-flex min-h-11 items-center gap-4 text-[13px] at-most-600:max-w-[145px] at-most-600:gap-2 at-most-600:text-[12px]" href="#experience">Um pouco do meu percurso <ArrowDown className="transition-transform duration-200 group-hover:translate-y-1 motion-reduce:transition-none" size={16} aria-hidden="true" /></a>
                </div>
            </div>
        </section>
    );
}
