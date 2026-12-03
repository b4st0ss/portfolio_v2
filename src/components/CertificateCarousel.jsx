import { useId } from 'react';
import useCertificateCarousel from '../hooks/useCertificateCarousel';

const metadataClass = 'font-mono text-xs leading-[1.5] font-normal tracking-[.035em]';
const groupClass = 'm-0 flex shrink-0 list-none items-stretch gap-5 p-0';

function CertificateCard({ certificate, duplicate = false }) {
    return (
        <a
            className="flex min-h-[220px] w-[min(316px,100cqw)] shrink-0 flex-col rounded-none border border-panel-border bg-card p-6 text-white no-underline transition-[border-color,background] duration-200 ease-[ease] hover:border-[#6075ba] hover:bg-[#171d2a] focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-accent motion-reduce:transition-none at-most-700:w-[min(280px,100cqw)] at-most-700:p-[22px]"
            href={certificate.link}
            target="_blank"
            rel="noreferrer"
            draggable={false}
            tabIndex={duplicate ? -1 : undefined}
            aria-label={`Ver certificado: ${certificate.title} (abre numa nova janela)`}
        >
            <div className={`${metadataClass} flex justify-between gap-5 text-panel-muted uppercase`}>
                <span className="tracking-[.1em] text-accent">{certificate.issuer}</span>
                <span className="shrink-0">{certificate.period}</span>
            </div>
            <h4 className="mt-[29px] mb-[25px] min-h-[59px] text-[21px] leading-[1.4] font-medium tracking-[-.02em] wrap-break-word at-most-700:mt-[22px] at-most-700:mb-4 at-most-700:text-xl at-most-700:leading-[1.35]">{certificate.title}</h4>
            <div className="mt-auto flex items-center justify-between gap-3 border-t border-panel-border pt-[18px] text-[13px] leading-[1.5] text-accent">
                <span className="min-w-0 font-mono text-[11px] leading-[1.5] wrap-anywhere font-normal tracking-[.035em] text-panel-muted uppercase">{certificate.category || 'Certificação'}</span>
                <span className="shrink-0">Certificado <span aria-hidden="true">↗</span></span>
            </div>
        </a>
    );
}

export default function CertificateCarousel({ certificates }) {
    const instructionId = useId();
    const { viewportRef, groupRef, loop, overflowing, dragging, paused, handlers } = useCertificateCarousel(certificates.length);

    if (certificates.length === 0) {
        return <p className="text-sm text-panel-muted" role="status">Não existem certificados para este filtro.</p>;
    }

    const renderCards = (duplicate = false) => certificates.map((certificate) => (
        <li className="flex shrink-0" key={certificate.id}>
            <CertificateCard certificate={certificate} duplicate={duplicate} />
        </li>
    ));

    return (
        <>
            <p id={instructionId} className="sr-only">Passe o rato sobre os certificados para pausar. Arraste na horizontal ou use as setas do teclado para explorar; selecione um certificado para o abrir.</p>
            <div
                ref={viewportRef}
                className={`-my-2 w-full overflow-x-auto overscroll-x-contain scroll-auto py-2 outline-offset-2 [container-type:inline-size] [scroll-padding-inline:8px] [scrollbar-width:none] [touch-action:pan-y_pinch-zoom] [&::-webkit-scrollbar]:hidden ${overflowing ? 'select-none' : ''} ${dragging ? 'cursor-grabbing' : overflowing ? 'cursor-grab' : 'cursor-auto'}`}
                role="region"
                aria-label="Certificados"
                aria-roledescription="carrossel"
                aria-describedby={instructionId}
                tabIndex={overflowing ? 0 : undefined}
                data-carousel-state={dragging ? 'dragging' : paused ? 'paused' : loop ? 'playing' : 'static'}
                {...handlers}
            >
                <div className="flex w-max items-stretch gap-5" id="certificate-track">
                    {loop && <ul className={groupClass} aria-hidden="true">{renderCards(true)}</ul>}
                    <ul ref={groupRef} className={groupClass} aria-label="Lista de certificados">{renderCards()}</ul>
                    {loop && <ul className={groupClass} aria-hidden="true">{renderCards(true)}</ul>}
                </div>
            </div>
        </>
    );
}
