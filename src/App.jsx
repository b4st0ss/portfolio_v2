import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import Preloader from './components/Preloader';
import Signature from './components/Signature';
import profileImg from './assets/perfil.jpg';
import { getExperience } from './data/experience';
import { getProjects} from "./data/projects.js";
import Contact from './components/Contact';
import ProjectCard from './components/ProjectCard';

function App() {
    const [isLoading, setIsLoading] = useState(true);
    const [isLocationHovered, setIsLocationHovered] = useState(false);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('studies');
    const { t } = useTranslation();


    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2600);

        return () => clearTimeout(timer);
    }, []);

    const EXPERIENCE = getExperience(t);
    const PROJECTS = getProjects(t);
    const currentItems = EXPERIENCE[activeTab] || [];


    return (
        <>
            <Preloader isLoading={isLoading} />

            <div className="relative min-h-screen w-full bg-[#FAFAFA] text-[#0F172A] overflow-x-hidden font-sans selection:bg-[#FF5E00] selection:text-black">
                <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
                    <div className="absolute -top-24 right-[-10%] w-[550px] h-[550px] rounded-full bg-[#FF5E00] opacity-55 blur-[130px] mix-blend-multiply" />
                    <div className="absolute top-[25%] right-[15%] w-[480px] h-[480px] rounded-full bg-[#FACC15] opacity-50 blur-[150px] mix-blend-multiply" />
                    <div className="absolute -top-32 -left-20 w-[420px] h-[420px] rounded-full bg-[#FF8A00] opacity-45 blur-[140px] mix-blend-multiply" />
                    <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[500px] rounded-full bg-[#FFB000] opacity-35 blur-[160px] mix-blend-multiply" />
                    <div
                        className="absolute inset-0 opacity-[0.035]"
                        style={{
                            backgroundImage: 'radial-gradient(#000 1px, transparent 1px)',
                            backgroundSize: '24px 24px'
                        }}
                    />
                </div>

                <header className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 py-8 flex items-center justify-between">
                    <Signature className="h-7 md:h-8 w-auto text-black group-hover:opacity-80 transition-opacity" />

                    {/* Nav Links */}
                    <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-700">
                        <a href="#home" className="hover:text-black transition-colors">{t('nav.home')}</a>
                        <a href="#experience" className="hover:text-black transition-colors">{t('nav.experience')}</a>
                        <a href="#portfolio" className="hover:text-black transition-colors">{t('nav.projects')}</a>
                    </nav>

                    <a href="#contact"
                       className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-black text-xs md:text-sm font-bold tracking-tight text-black hover:bg-black hover:text-white transition-all duration-200">

                        <span>{t('nav.contact')}</span>


                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-0 opacity-0 -translate-x-2 group-hover:w-4 group-hover:ml-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2.5">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                        </svg>

                    </a>
                </header>


                <main id="home"
                    className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pt-6 md:pt-14 pb-20 flex flex-col justify-between min-h-[calc(100vh-140px)]">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

                        <div className="lg:col-span-7 xl:col-span-8 flex flex-col justify-center">

                            <h1 className="text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-black tracking-tighter leading-[1.05] text-black">
                                {t('hero.title')}{' '}
                                <br className="hidden md:block" />
                                {t('hero.titleBreak')}
                            </h1>

                            <div className="mt-4 flex items-center gap-2 w-70" onMouseEnter={() => setIsLocationHovered(true)} onMouseLeave={() => setIsLocationHovered(false)}>
                                <svg width="30" height="15" viewBox="0 0 30 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="30" height="20" fill="#F5F5F5" />
                                    <rect width="1876" height="988" transform="translate(-356 -692)" fill="white" />
                                    <path d="M30 0H0V20H30V0Z" fill="#D80027" />
                                    <path d="M11.5219 0V10.3261V20H0V0H11.5219Z" fill="#6DA544" />
                                    <path d="M11.5215 13.75C13.5926 13.75 15.2715 12.0711 15.2715 9.99996C15.2715 7.92885 13.5926 6.24988 11.5215 6.24988C9.45042 6.24988 7.77148 7.92885 7.77148 9.99996C7.77148 12.0711 9.45042 13.75 11.5215 13.75Z" fill="#FFDA44" />
                                    <path d="M9.41211 8.125V10.4689C9.41211 11.6338 10.3565 12.5783 11.5215 12.5783C12.6864 12.5783 13.6309 11.6338 13.6309 10.4689V8.125H9.41211Z" fill="#D80027" />
                                    <path d="M11.5215 11.1719C11.1338 11.1719 10.8184 10.8565 10.8184 10.4688V9.53125H12.2247V10.4688C12.2246 10.8564 11.9091 11.1719 11.5215 11.1719Z" fill="#F0F0F0" />
                                </svg>

                                <span key={isLocationHovered ? 'aveiro' : 'portugal'} className="text-lg md:text-2xl font-bold tracking-tight text-slate-800 animate-[fadeIn_0.4s_ease-in-out]" >
                                    { isLocationHovered ? t('nav.locationHover') : t('nav.basedIn')}
                                </span>
                            </div>

                            <p className="mt-8 text-base md:text-lg text-slate-700 max-w-xl font-medium leading-relaxed">
                                {t('hero.description')}
                            </p>

                            <div className="mt-10 flex flex-wrap items-center gap-4">
                                <a href="https://drive.google.com/file/d/1tHDmuZIOCj3sGz1ijB8OLUcx5cRF9Gfq/view?usp=drive_link"
                                   target="_blank"
                                   rel="noreferrer"
                                   className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-black text-white hover:bg-slate-800 font-bold text-sm tracking-tight transition-all duration-200 shadow-sm">
                                    <span>{t('nav.downloadCV')}</span>
                                </a>
                            </div>
                        </div>


                        <div className="lg:col-span-5 xl:col-span-4 relative flex items-center justify-center mt-12 lg:mt-0">

                            <div className="relative w-[320px] sm:w-[380px] lg:w-[420px] aspect-[4/5] flex items-end justify-center">

                                <img src={profileImg} alt="Diogo Bastos"
                                    className="w-auto h-auto object-contain drop-shadow-2xl relative z-10"/>

                                <div className="absolute bottom-6 -right-2 md:-right-8 flex flex-col gap-3 z-30">
                                    <a href="https://www.linkedin.com/in/diogo-bastos-3928743a7"
                                        className="w-12 h-12 bg-white text-slate-800 flex items-center justify-center rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-slate-100 hover:scale-110 hover:bg-[#FF5E00] hover:border-[#FF5E00] hover:text-white transition transform-gpu duration-200 ease-out will-change-transform">

                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                                            <rect x="2" y="9" width="4" height="12" />
                                            <circle cx="4" cy="4" r="2" />
                                        </svg>
                                    </a>

                                    <a href="https://github.com/b4st0ss"
                                        className="w-12 h-12 bg-white text-slate-800 flex items-center justify-center rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-slate-100 hover:scale-110 hover:bg-[#FF5E00] hover:border-[#FF5E00] hover:text-white transition transform-gpu duration-200 ease-out will-change-transform">

                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                                        </svg>
                                    </a>

                                    <a href="https://instagram.com/diogorbbastos"
                                        className="w-12 h-12 bg-white text-slate-800 flex items-center justify-center rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-slate-100 hover:scale-110 hover:bg-[#FF5E00] hover:border-[#FF5E00] hover:text-white transition transform-gpu duration-200 ease-out will-change-transform">

                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>



                <div id="experience"
                    className="w-full max-w-7xl mx-auto px-6 md:px-12 pb-20">
                    <div className="w-full bg-[#07090E] border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl">

                        <div className="flex justify-center mb-8">
                            <div className="inline-flex bg-zinc-900 border border-white/10 p-1 rounded-full w-full max-w-xs">
                                <button
                                    type="button"
                                    onClick={() => setActiveTab('studies')}
                                    className={`flex-1 py-2 px-5 rounded-full text-xs sm:text-sm font-bold tracking-tight transition-all duration-300 ${
                                        activeTab === 'studies'
                                            ? 'bg-white text-black shadow-md'
                                            : 'text-zinc-400 hover:text-white'
                                    }`}
                                >
                                    {t('tabs.studies')}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setActiveTab('work')}
                                    className={`flex-1 py-2 px-5 rounded-full text-xs sm:text-sm font-bold tracking-tight transition-all duration-300 ${
                                        activeTab === 'work'
                                            ? 'bg-white text-black shadow-md'
                                            : 'text-zinc-400 hover:text-white'
                                    }`}
                                >
                                    {t('tabs.work')}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setActiveTab('certificates')}
                                    className={`flex-1 py-2 px-5 rounded-full text-xs sm:text-sm font-bold tracking-tight transition-all duration-300 ${
                                        activeTab === 'certificates'
                                            ? 'bg-white text-black shadow-md'
                                            : 'text-zinc-400 hover:text-white'
                                    }`}
                                >
                                    {t('tabs.certificates')}
                                </button>
                            </div>
                        </div>

                        <div className="border border-white/10 rounded-2xl p-5 sm:p-8 bg-zinc-950/40">
                            <div className="relative">

                                {currentItems.length > 0 && (
                                    <div className="absolute left-5 top-5 bottom-5 w-px bg-white -translate-x-1/2" />
                                )}

                                {currentItems.length === 0 ? (
                                    <div className="py-10 text-center font-medium text-zinc-500">
                                        {t('experience.emptyMessage')}
                                    </div>
                                ) : (
                                    <div className="space-y-8 sm:space-y-10">
                                        {currentItems.map((item) => (
                                            <div key={item.id} className="relative flex items-start gap-4 sm:gap-6 group">


                                                <div className="relative z-10 flex-shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-zinc-900 border border-white/20 overflow-hidden flex items-center justify-center transition-all duration-300 shadow-lg">
                                                    {item.logo ? (
                                                        <img
                                                            src={item.logo}
                                                            alt={item.title}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    ) : (
                                                        <span className="font-bold text-xs text-zinc-300">
                                                            {item.title ? item.title[0] : '•'}
                                                        </span>
                                                    )}
                                                </div>

                                                <div className="flex-1 pt-0.5">
                                                    <span className="block text-xs font-medium text-zinc-400 tracking-wide">
                                                        {item.period}
                                                    </span>

                                                    <div className="flex items-start justify-between gap-4 mt-0.5">
                                                        <div>
                                                            <h3 className="text-base sm:text-lg font-bold text-white tracking-tight group-hover:text-[#FF5E00] transition-colors">
                                                                {item.title}
                                                            </h3>
                                                            <h4 className="text-xs sm:text-sm font-semibold text-zinc-300 mt-0.5">
                                                                {item.role}
                                                            </h4>
                                                        </div>

                                                        {item.link && (
                                                            <a
                                                                href={item.link}
                                                                target="_blank"
                                                                rel="noreferrer"
                                                                className="shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-zinc-800 border border-white/10 hover:border-[#FF5E00] hover:bg-[#FF5E00] text-zinc-400 hover:text-white transition-all duration-300 mt-1"
                                                                title="View Certificate"
                                                            >
                                                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                                                                    <polyline points="15 3 21 3 21 9"></polyline>
                                                                    <line x1="10" y1="14" x2="21" y2="3"></line>
                                                                </svg>
                                                            </a>
                                                        )}
                                                    </div>

                                                    {item.description && (
                                                        <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-2xl">
                                                            {item.description}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                    </div>
                </div>


                <div id="portfolio" className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pb-20 snap-start">
                    <div className="w-full flex flex-col justify-center">

                        <div className="flex items-end justify-between mb-8">
                            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-black">
                                {t('projects.title')}
                            </h2>
                            <a href="#all-projects" className="text-sm font-semibold text-slate-500 hover:text-[#FF5E00] transition-colors">
                                {t('projects.viewMore')}
                            </a>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
                            {PROJECTS.map((project) => (
                                <ProjectCard key={project.id} project={project} />
                            ))}
                        </div>

                    </div>
                </div>


                <div id="contact" className="w-full max-w-7xl mx-auto px-6 md:px-12 pb-20 snap-start">
                    <div className={`w-full border border-white/10 rounded-3xl p-8 sm:p-10 md:p-12 shadow-xl transition-colors duration-500 ${isFormOpen ? 'bg-[#FF5E00]' : 'bg-[#07090E]'}`}>

                        <div className="flex flex-col md:flex-row justify-between md:items-end gap-8 md:gap-12 cursor-pointer select-none"
                            onClick={() => setIsFormOpen(!isFormOpen)}>

                            <div className="flex flex-col gap-8 w-full md:w-auto">
                                <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white">
                                    {t('contact.title')}
                                </h2>

                                <div className="flex items-center gap-4">
                                    <a href="https://www.linkedin.com/in/diogo-bastos-3928743a7" target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}
                                       className={`w-12 h-12 flex items-center justify-center rounded-full border transition-colors ${isFormOpen ? 'bg-black/10 border-black/10 text-white hover:bg-black' : 'bg-white/5 border-white/10 text-zinc-300 hover:bg-[#FF5E00] hover:border-[#FF5E00] hover:text-white'}`}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                                            <rect x="2" y="9" width="4" height="12" />
                                            <circle cx="4" cy="4" r="2" />
                                        </svg>
                                    </a>

                                    <a href="https://github.com/b4st0ss" target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}
                                       className={`w-12 h-12 flex items-center justify-center rounded-full border transition-colors ${isFormOpen ? 'bg-black/10 border-black/10 text-white hover:bg-black' : 'bg-white/5 border-white/10 text-zinc-300 hover:bg-[#FF5E00] hover:border-[#FF5E00] hover:text-white'}`}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                                        </svg>
                                    </a>

                                    <a href="https://instagram.com/diogorbbastos" target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}
                                       className={`w-12 h-12 flex items-center justify-center rounded-full border transition-colors ${isFormOpen ? 'bg-black/10 border-black/10 text-white hover:bg-black' : 'bg-white/5 border-white/10 text-zinc-300 hover:bg-[#FF5E00] hover:border-[#FF5E00] hover:text-white'}`}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                                        </svg>
                                    </a>
                                </div>
                            </div>

                            <div className="flex-1 flex flex-col items-start md:items-end justify-end w-full pb-2 relative h-full">
                                <p className={`text-base md:text-lg font-medium pr-12 md:text-right transition-colors ${isFormOpen ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}`}>
                                    {isFormOpen ? (
                                        t('contact.closeForm')
                                    ) : (
                                        <>
                                            <span className="block">{t('contact.descLine1')}</span>
                                            <span className="block">{t('contact.descLine2')}</span>
                                        </>
                                    )}
                                </p>

                                <div className={`absolute bottom-2 md:bottom-2 right-0 transition-colors ${isFormOpen ? 'text-white' : 'text-[#FF5E00]'}`}>
                                    {isFormOpen ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <line x1="18" y1="6" x2="6" y2="18"></line>
                                            <line x1="6" y1="6" x2="18" y2="18"></line>
                                        </svg>
                                    ) : (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <line x1="7" y1="7" x2="17" y2="17"></line>
                                            <polyline points="17 7 17 17 7 17"></polyline>
                                        </svg>
                                    )}
                                </div>
                            </div>
                        </div>

                        {isFormOpen && <Contact />}

                    </div>
                </div>


                <footer className="w-full max-w-7xl mx-auto px-6 md:px-12 py-12">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs md:text-sm font-medium text-black">

                        <div className="text-center sm:text-left select-none">
                            © {new Date().getFullYear()} Diogo Bastos. {t('rights')}
                        </div>

                        <div className="text-center sm:text-right">
                            diogorbbastos@gmail.com
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}

export default App;