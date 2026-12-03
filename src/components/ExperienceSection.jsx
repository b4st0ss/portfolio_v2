import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getExperience } from '../data/experience';
import CertificateCarousel from './CertificateCarousel';

const metadataClass = 'font-mono text-xs leading-[1.5] font-normal tracking-[.035em]';
const issuerKey = (certificate) => certificate.issuer?.trim().toLowerCase() || 'other';

export default function ExperienceSection() {
    const { t } = useTranslation();
    const { studies, certificates } = useMemo(() => getExperience(t), [t]);
    const [activeIssuer, setActiveIssuer] = useState(null);
    const orderedStudies = [...studies].reverse();
    const issuerOptions = useMemo(() => {
        const options = new Map();
        for (const certificate of certificates) {
            const key = issuerKey(certificate);
            if (!options.has(key)) options.set(key, certificate.issuer?.trim() || 'Outros');
        }
        return Array.from(options, ([value, label]) => ({ value, label }));
    }, [certificates]);
    const selectedIssuer = issuerOptions.some(({ value }) => value === activeIssuer) ? activeIssuer : null;
    const filteredCertificates = useMemo(
        () => selectedIssuer === null ? certificates : certificates.filter((certificate) => issuerKey(certificate) === selectedIssuer),
        [certificates, selectedIssuer],
    );

    return (
        <section className="mx-auto w-[calc(100%_-_2_*_var(--spacing-page-gutter))] max-w-[1312px] scroll-mt-6 overflow-hidden rounded-[32px] bg-panel p-16 text-white at-most-1100:p-11 at-most-700:rounded-3xl at-most-700:px-6 at-most-700:py-8" id="experience" aria-labelledby="experience-title">
            <div className="grid grid-cols-[minmax(0,400fr)_minmax(0,754fr)] gap-[30px] at-most-1100:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] at-most-1100:gap-10 at-most-700:grid-cols-[minmax(0,1fr)] at-most-700:gap-9">
                <div>
                    <p className={metadataClass + ' mb-[25px] text-accent uppercase at-most-700:mb-5 at-most-700:text-[11px] at-most-700:leading-[1.6]'}> / Formação &amp; certificações</p>
                    <h2 className="text-[clamp(42px,3.62vw,52px)] leading-[1.1] font-normal tracking-[-.045em]" id="experience-title">O percurso<span className="text-brand">.</span></h2>
                    <span className="mt-[26px] mb-7 block h-[3px] w-12 bg-brand at-most-700:my-[22px]" aria-hidden="true" />
                    <p className="text-base leading-[1.7] text-panel-muted">Engenharia Informática, projetos próprios<br className="at-most-1100:hidden" /> e aprendizagem contínua.</p>
                </div>
                <div>
                    {orderedStudies.map((study) => (
                        <article className="grid grid-cols-[108px_minmax(0,1fr)] gap-[22px] border-t border-panel-border py-[17px] last:border-b at-most-1100:grid-cols-1 at-most-1100:gap-3 at-most-700:py-6" key={study.id}>
                            <p className={metadataClass + ' mt-[7px] text-panel-muted whitespace-nowrap at-most-1100:mt-0'}>{study.period.replace(' - ', ' — ')}</p>
                            <div>
                                <h3 className="text-[25px] leading-[1.25] font-medium tracking-[-.025em] at-most-700:text-[23px]">{study.id === 2 ? 'Engenharia Informática' : study.role}</h3>
                                <p className="my-2 text-sm leading-[1.5] text-accent">{study.id === 2 ? 'Licenciatura · ESTGOH, Politécnico de Coimbra' : study.title}</p>
                                <p className="text-base leading-[1.65] text-panel-muted">{study.description}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
            <div className="mt-12 at-most-700:mt-9" aria-labelledby="certificates-title">
                <div className="mb-7 flex flex-wrap items-center justify-between gap-5 at-most-700:mb-[22px] at-most-700:gap-3">
                    <h3 className="text-[28px] leading-[1.5] font-normal tracking-[-.025em] at-most-700:text-[25px]" id="certificates-title">Certificações</h3>
                    <div className="flex max-w-full flex-wrap gap-2" role="group" aria-label="Filtrar certificados por entidade">
                        {issuerOptions.map(({ value, label }) => (
                            <button
                                key={'issuer-' + value}
                                type="button"
                                aria-pressed={selectedIssuer === value}
                                aria-controls="certificate-track"
                                onClick={() => setActiveIssuer((current) => current === value ? null : value)}
                                className={'inline-flex min-h-11 items-center justify-center rounded-none border px-4 py-2 text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none ' + (
                                    selectedIssuer === value
                                        ? 'border-white bg-white text-panel'
                                        : 'border-panel-border bg-transparent text-panel-muted hover:border-accent hover:text-white'
                                )}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>
                <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
                    {filteredCertificates.length} {filteredCertificates.length === 1 ? 'certificado' : 'certificados'}
                    {selectedIssuer !== null ? ' de ' + issuerOptions.find(({ value }) => value === selectedIssuer)?.label : ' no total'}.
                </p>
                <CertificateCarousel key={selectedIssuer === null ? 'filter-all' : 'issuer-' + selectedIssuer} certificates={filteredCertificates} />
            </div>
        </section>
    );
}
