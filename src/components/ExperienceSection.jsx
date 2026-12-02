import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getExperience } from '../data/experience';
import './ExperienceSection.css';

function CertificateCard({ certificate, duplicate = false }) {
    const category = certificate.title.startsWith('CCNA') ? 'Redes' : certificate.title.startsWith('Python') ? 'Python' : 'Linux';
    const contents = (
        <>
            <div className="certificate-card__meta"><span>Cisco</span><span>{certificate.period}</span></div>
            <h4>{certificate.title}</h4>
            <div className="certificate-card__footer"><span>{category}</span><span>Certificado <span aria-hidden="true">↗</span></span></div>
        </>
    );
    return (
        <a className="certificate-card" href={certificate.link} target="_blank" rel="noreferrer" tabIndex={duplicate ? -1 : undefined} aria-label={`Ver certificado: ${certificate.title} (abre numa nova janela)`}>{contents}</a>
    );
}

export default function ExperienceSection() {
    const { t } = useTranslation();
    const { studies, certificates } = getExperience(t);
    const [paused, setPaused] = useState(false);
    const orderedStudies = [...studies].reverse();

    return (
        <section className="experience-panel" id="experience" aria-labelledby="experience-title">
            <div className="experience-top">
                <div className="experience-intro">
                    <p className="experience-eyebrow">01 / Formação &amp; certificações</p>
                    <h2 id="experience-title">O percurso<span>.</span></h2>
                    <span className="experience-rule" aria-hidden="true" />
                    <p className="experience-intro__copy">Engenharia Informática, projetos próprios<br className="experience-desktop-break" /> e aprendizagem contínua.</p>
                </div>
                <div className="education-list">
                    {orderedStudies.map((study) => (
                        <article className="education-row" key={study.id}>
                            <p className="education-period">{study.period.replace(' - ', ' — ')}</p>
                            <div>
                                <h3>{study.id === 2 ? 'Engenharia Informática' : study.role}</h3>
                                <p className="education-organization">{study.id === 2 ? 'Licenciatura · ESTGOH, Politécnico de Coimbra' : study.title}</p>
                                <p className="education-description">{study.description}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
            <div className="certificates-section" aria-labelledby="certificates-title">
                <div className="certificates-heading">
                    <h3 id="certificates-title">Certificações</h3>
                    <div className="certificates-heading__aside">
                        <span className="certificates-count">5 certificados · Cisco</span>
                        <button className="certificate-pause" type="button" onClick={() => setPaused(!paused)} aria-pressed={paused} aria-controls="certificate-track">
                            <span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span> {paused ? 'Retomar' : 'Pausar'}
                        </button>
                    </div>
                </div>
                <div className={`certificates-marquee${paused ? ' is-paused' : ''}`}>
                    <div className="certificate-track" id="certificate-track">
                        <ul className="certificate-group" aria-label="Certificados Cisco">
                            {certificates.map((certificate) => <li key={certificate.id}><CertificateCard certificate={certificate} /></li>)}
                        </ul>
                        <div className="certificate-group certificate-group--duplicate" aria-hidden="true">
                            {certificates.map((certificate) => <CertificateCard key={certificate.id} certificate={certificate} duplicate />)}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
