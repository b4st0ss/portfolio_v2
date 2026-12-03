import { useEffect, useState } from 'react';
import Preloader from './components/Preloader';
import HeroSection from './components/HeroSection';
import ScrollSection from './components/ScrollSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import ContactPanel from './components/ContactPanel';
import useHeroScroll from './hooks/useHeroScroll';

function shouldShowIntro() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try { return !sessionStorage.getItem('portfolio-v2-intro'); }
    catch { return true; }
}

export default function App() {
    const [isLoading, setIsLoading] = useState(shouldShowIntro);
    const [introFinished, setIntroFinished] = useState(!isLoading);

    useHeroScroll(introFinished);

    useEffect(() => {
        if (introFinished) return;
        const previousOverflow = document.documentElement.style.overflow;
        document.documentElement.style.overflow = 'hidden';
        return () => { document.documentElement.style.overflow = previousOverflow; };
    }, [introFinished]);

    useEffect(() => {
        if (!isLoading) return;
        const timer = window.setTimeout(() => {
            setIsLoading(false);
            try { sessionStorage.setItem('portfolio-v2-intro', 'seen'); } catch { /* Storage is optional. */ }
        }, 1700);
        return () => window.clearTimeout(timer);
    }, [isLoading]);

    return (
        <>
            <a className="fixed top-4 left-4 z-100 -translate-y-[180%] rounded-lg bg-white px-5 py-3.5 text-ink focus:translate-y-0" href="#experience">Saltar para o conteúdo</a>
            <Preloader isLoading={isLoading} onExitComplete={() => setIntroFinished(true)} />
            <main inert={!introFinished || undefined}>
                <HeroSection ready={introFinished} />
                <div data-scroll-content>
                    <ScrollSection name="experience">
                        <ExperienceSection />
                    </ScrollSection>
                    <ScrollSection name="portfolio">
                        <ProjectsSection />
                    </ScrollSection>
                    <ScrollSection name="contact">
                        <ContactPanel />
                    </ScrollSection>
                </div>
            </main>
        </>
    );
}
