import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import ProjectGallery from './ProjectGallery';

const eyebrowClasses = 'm-0 mb-6 font-mono text-xs leading-[1.5] font-normal tracking-[0.035em] uppercase text-accent-deep at-most-1100:mb-[18px] at-most-480:text-[11px]';

function ArrowIcon() {
    return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M6 6h12v12" /></svg>;
}

export default function ProjectCard({ project, index = 0 }) {
    const articleRef = useRef(null);
    const [focused, setFocused] = useState(false);
    const reducedMotion = useReducedMotion();
    const images = (Array.isArray(project.image) ? project.image : [project.image]).filter(Boolean);
    const projectId = 'project-' + project.id;
    const reverse = index % 2 !== 0;
    const { scrollYProgress } = useScroll({
        target: articleRef,
        offset: ['start end', 'end start'],
    });
    const opacity = useTransform(scrollYProgress, [0, 0.12, 0.88, 1], [0, 1, 1, 0]);
    const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [72, 0, 0, -72]);
    const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.96, 1, 1, 0.96]);

    return (
        <motion.article
            ref={articleRef}
            className={'project-row mb-[52px] grid items-center gap-[72px] border-b border-[#d9dde5] pb-10 last:mb-0 at-most-1100:gap-10 at-most-800:mb-9 at-most-800:grid-cols-[minmax(0,1fr)] at-most-800:gap-7 at-most-800:pb-9 ' + (reverse ? 'project-row--reverse grid-cols-[minmax(0,1fr)_minmax(0,1.52fr)]' : 'grid-cols-[minmax(0,1.52fr)_minmax(0,1fr)]')}
            aria-labelledby={projectId}
            data-project-reveal="scroll"
            style={reducedMotion || focused ? { opacity: 1, y: 0, scale: 1 } : { opacity, y, scale }}
            onFocusCapture={(event) => setFocused(event.target.matches(':focus-visible'))}
            onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
            }}
        >
            <div className={'project-media relative aspect-[748/438] w-full min-w-0 ' + (project.inProgress ? 'project-media--progress flex items-center justify-center overflow-visible rounded-none border-4 border-t-0 border-brand bg-[#f0f4ff]' : 'overflow-hidden bg-[#f5f7fb]') + (reverse ? ' col-start-2 row-start-1 at-most-800:col-auto at-most-800:row-auto' : '')}>
                {project.inProgress && (
                    <div className="absolute -inset-x-1 top-[2px] z-1 flex -translate-y-1/2 items-center">
                        <span className="h-1 w-6 shrink-0 bg-brand at-most-480:w-4" aria-hidden="true" />
                        <span className="project-status shrink-0 px-3 text-[16px] leading-[1.4] font-bold whitespace-nowrap text-brand at-most-480:text-[13px]">Em desenvolvimento</span>
                        <span className="h-1 min-w-0 flex-1 bg-brand" aria-hidden="true" />
                    </div>
                )}
                {project.inProgress
                    ? <span className="nando-wordmark text-[length:clamp(36px,4.45vw,64px)] leading-none font-semibold tracking-[-0.035em] text-brand at-most-800:text-[length:clamp(36px,7.5vw,56px)]">{project.title}</span>
                    : <ProjectGallery images={images} title={project.title} />
                }
            </div>
            <div className={'project-info min-w-0' + (reverse ? ' col-start-1 row-start-1 at-most-800:col-auto at-most-800:row-auto' : '')}>
                <p className={'project-eyebrow ' + eyebrowClasses}>{String(index + 1).padStart(2, '0')} / {project.category}</p>
                <h3 className="m-0 mb-[27px] text-[length:clamp(42px,4.2vw,60px)] leading-[1.08] font-normal tracking-[-0.04em] at-most-1100:mb-5 at-most-1100:text-[44px] at-most-480:text-[40px]" id={projectId}>{project.title}<span className="text-brand">.</span></h3>
                <p className="project-description m-0 mb-7 text-lg leading-[1.7] text-muted at-most-1100:text-base at-most-800:mb-[22px]">{project.description}</p>
                {project.tags.length > 0 && <ul className="project-tags m-0 mb-8 flex list-none flex-wrap gap-2 p-0 at-most-800:mb-6" aria-label="Tecnologias">{project.tags.map((tag) => <li className="rounded-[100px] border border-[#d9dde5] px-[10px] py-[7px] font-mono text-xs leading-[1.3] text-[#68717e]" key={tag}>{tag}</li>)}</ul>}
                {!project.inProgress && <a className="project-link group/link inline-flex items-center gap-[14px] text-sm leading-[1.5] text-[#3a4555] no-underline focus-visible:rounded focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-[6px]" href={project.link} target="_blank" rel="noreferrer" aria-label={project.actionLabel + ': ' + project.title + ' (abre numa nova janela)'}><span className="project-link__icon inline-flex size-10 items-center justify-center rounded-full border border-brand text-brand transition-colors duration-200 ease-[ease] group-hover/link:bg-brand group-hover/link:text-white motion-reduce:transition-none"><ArrowIcon /></span><span className="group-hover/link:underline group-hover/link:underline-offset-4">{project.actionLabel} <span aria-hidden="true">↗</span></span></a>
                }
            </div>
        </motion.article>
    );
}
