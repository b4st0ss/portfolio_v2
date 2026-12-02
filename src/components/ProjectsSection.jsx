import { useTranslation } from 'react-i18next';
import { getProjects } from '../data/projects';
import ProjectCard from './ProjectCard';
import './ProjectsSection.css';

export default function ProjectsSection() {
    const { t } = useTranslation();
    return (
        <section className="projects-section" id="portfolio" aria-labelledby="projects-title">
            <div className="projects-heading">
                <div>
                    <p className="projects-eyebrow">02 / Projetos</p>
                    <h2 id="projects-title">Alguns dos meus projetos.</h2>
                </div>
                <div className="projects-heading__aside">
                    <p className="projects-eyebrow">Projetos pessoais</p>
                    <p>Do levantamento de requisitos à experiência final.</p>
                </div>
            </div>
            <div className="projects-list">
                {getProjects(t).map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
            </div>
        </section>
    );
}
