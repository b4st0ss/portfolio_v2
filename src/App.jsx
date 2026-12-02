import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Menu, X } from 'lucide-react';
import Preloader from './components/Preloader';
import Signature from './components/Signature';
import SocialLinks from './components/SocialLinks';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import ContactPanel from './components/ContactPanel';
import portrait from './assets/portrait-cutout.webp';

const cvUrl = 'https://drive.google.com/file/d/1tHDmuZIOCj3sGz1ijB8OLUcx5cRF9Gfq/view?usp=drive_link';

function shouldShowIntro() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try { return !sessionStorage.getItem('portfolio-v2-intro'); }
    catch { return true; }
}

function HeroTitle({ outline = false }) {
    const Tag = outline ? 'div' : 'h1';
    return (
        <Tag className={`hero-title${outline ? ' hero-title--outline' : ''}`} aria-hidden={outline || undefined}>
            <span className="hero-title__first">FullStack</span>
            <span className="hero-title__second">Developer</span>
        </Tag>
    );
}

export default function App() {
    const [isLoading, setIsLoading] = useState(shouldShowIntro);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        if (!isLoading) return;
        const previousOverflow = document.documentElement.style.overflow;
        document.documentElement.style.overflow = 'hidden';
        const timer = window.setTimeout(() => {
            setIsLoading(false);
            try { sessionStorage.setItem('portfolio-v2-intro', 'seen'); } catch { /* Storage is optional. */ }
        }, 1700);
        return () => {
            window.clearTimeout(timer);
            document.documentElement.style.overflow = previousOverflow;
        };
    }, [isLoading]);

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
        <>
            <a className="skip-link" href="#experience">Saltar para o conteúdo</a>
            <Preloader isLoading={isLoading} />
            <main inert={isLoading || undefined}>
                <section id="home" className="hero" aria-label="Diogo Bastos, Full Stack Developer">
                    <div className="hero-shell">
                        <header className="hero-header">
                            <a className="brand-link" href="#home" aria-label="Diogo Bastos — início">
                                <Signature className="brand-signature" />
                            </a>
                            <button id="menu-toggle" className="menu-toggle" type="button"
                                aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen}
                                aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}>
                                {menuOpen ? <X size={22} /> : <Menu size={22} />}
                            </button>
                            <nav id="main-nav" className={`hero-nav${menuOpen ? ' is-open' : ''}`} aria-label="Navegação principal">
                                <a href="#experience" onClick={() => setMenuOpen(false)}>Percurso</a>
                                <a href="#portfolio" onClick={() => setMenuOpen(false)}>Projetos</a>
                                <a href="#contact" onClick={() => setMenuOpen(false)}>Vamos falar <ArrowUpRight size={16} aria-hidden="true" /></a>
                            </nav>
                        </header>

                        <div className="hero-composition">
                            <HeroTitle />
                            <img className="hero-portrait" src={portrait} width="1281" height="1227"
                                alt="Retrato de Diogo Bastos" fetchPriority="high" decoding="async" />
                            <HeroTitle outline />
                        </div>

                        <div className="hero-social-row">
                            <SocialLinks />
                            <span className="hero-social-divider" aria-hidden="true" />
                            <a className="hero-cv-link" href={cvUrl} target="_blank" rel="noreferrer">O meu CV <ArrowUpRight size={14} aria-hidden="true" /></a>
                        </div>
                        <div className="hero-footer">
                            <p>BASED IN PORTUGAL / {new Date().getFullYear()}</p>
                            <a href="#experience">Um pouco do meu percurso <ArrowDown size={16} aria-hidden="true" /></a>
                        </div>
                    </div>
                </section>
                <div className="page-content">
                    <ExperienceSection />
                    <ProjectsSection />
                    <ContactPanel />
                </div>
            </main>
        </>
    );
}
