import { useTranslation } from 'react-i18next';
import { getProjects } from '../data/projects';
import ProjectCard from './ProjectCard';

const eyebrowClasses = 'font-mono text-xs leading-[1.5] font-normal tracking-[0.035em] uppercase text-accent-deep at-most-480:text-[11px]';

export default function ProjectsSection() {
    const { t } = useTranslation();
    return (
        <section className="projects-section mx-auto w-full max-w-[1440px] scroll-mt-6 px-page-gutter pt-16 pb-20 text-ink at-most-800:py-12" id="portfolio" aria-labelledby="projects-title">
            <div className="projects-heading mb-14 grid grid-cols-[minmax(0,1fr)_320px] items-end gap-12 at-most-1100:grid-cols-[minmax(0,1fr)_240px] at-most-1100:gap-8 at-most-800:mb-9 at-most-800:grid-cols-[minmax(0,1fr)] at-most-800:gap-6">
                <div>
                    <p className={`projects-eyebrow m-0 mb-6 ${eyebrowClasses}`}> / Projetos</p>
                    <h2 className="m-0 text-[length:clamp(38px,4.15vw,60px)] leading-[1.14] font-normal tracking-[-0.045em] at-most-480:text-[38px]" id="projects-title">Alguns dos meus projetos.</h2>
                </div>
                <div className="projects-heading__aside pb-1 at-most-800:max-w-[320px]">
                    <p className={`projects-eyebrow m-0 mb-3 ${eyebrowClasses}`}>Projetos pessoais</p>
                    <p className="m-0 text-sm leading-[1.6] text-[#68717e]">Do levantamento de requisitos ao produto final.</p>
                </div>
            </div>
            <div className="projects-list">
                {getProjects(t).map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
            </div>
        </section>
    );
}
