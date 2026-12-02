import { useState } from 'react';

function ArrowIcon({ direction = 'diagonal' }) {
    return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{direction === 'previous' ? <path d="m14 6-6 6 6 6" /> : direction === 'next' ? <path d="m10 6 6 6-6 6" /> : <><path d="M6 18 18 6M6 6h12v12" /></>}</svg>;
}

export default function ProjectCard({ project, index = 0 }) {
    const [imageIndex, setImageIndex] = useState(0);
    const images = (Array.isArray(project.image) ? project.image : [project.image]).filter(Boolean);
    const changeImage = (step) => setImageIndex((current) => (current + step + images.length) % images.length);
    const projectId = `project-${project.id}`;
    return (
        <article className={`project-row${index % 2 ? ' project-row--reverse' : ''}`} aria-labelledby={projectId}>
            <div className={`project-media${project.inProgress ? ' project-media--progress' : ''}`}>
                {project.inProgress ? <span className="nando-wordmark">NandoApp</span> : <>
                    <img src={images[imageIndex]} alt={`${project.title} — captura ${imageIndex + 1} de ${images.length}`} loading="lazy" decoding="async" width="748" height="438" />
                    {images.length > 1 && <div className="project-gallery">
                        <p className="project-gallery__count" aria-live="polite" aria-atomic="true">{String(imageIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</p>
                        <div className="project-gallery__buttons">
                            <button type="button" onClick={() => changeImage(-1)} aria-label={`Captura anterior de ${project.title}`}><ArrowIcon direction="previous" /></button>
                            <button type="button" onClick={() => changeImage(1)} aria-label={`Captura seguinte de ${project.title}`}><ArrowIcon direction="next" /></button>
                        </div>
                    </div>}
                </>}
            </div>
            <div className="project-info">
                <p className="project-eyebrow">{String(index + 1).padStart(2, '0')} / {project.category}</p>
                <h3 id={projectId}>{project.title}<span>.</span></h3>
                <p className="project-description">{project.description}</p>
                {project.tags.length > 0 && <ul className="project-tags" aria-label="Tecnologias">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>}
                {project.inProgress ? <p className="project-status"><span aria-hidden="true" />Em desenvolvimento</p> : <a className="project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`${project.actionLabel}: ${project.title} (abre numa nova janela)`}><span className="project-link__icon"><ArrowIcon /></span><span>{project.actionLabel} <span aria-hidden="true">↗</span></span></a>}
            </div>
        </article>
    );
}
