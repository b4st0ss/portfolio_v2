import { useId, useState } from 'react';
import ContactForm from './Contact';
import Signature from './Signature';
import SocialLinks from './SocialLinks';

const email = 'diogorbbastos@gmail.com';

export default function ContactPanel() {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const formId = useId();

    return (
        <section
            id="contact"
            className="mx-auto w-[calc(100%-2*var(--spacing-page-gutter))] max-w-[1312px] scroll-mt-6 rounded-[32px] bg-panel px-16 pt-16 pb-8 text-white min-[1600px]:max-w-[1440px] at-most-1000:px-10 at-most-1000:pt-12 at-most-640:mb-0 at-most-640:rounded-3xl at-most-640:px-6 at-most-640:pt-9 at-most-640:pb-6 [&_:is(a,button,input,textarea):focus-visible]:outline-2 [&_:is(a,button,input,textarea):focus-visible]:outline-accent [&_:is(a,button,input,textarea):focus-visible]:outline-offset-6"
            aria-labelledby="contact-title"
        >
            <p className="m-0 font-mono text-[12px] leading-[1.5] tracking-[.035em] text-accent uppercase"> / Contacto</p>
            <div className="mt-10 grid grid-cols-[minmax(0,1fr)_230px] items-center gap-12 at-most-1000:grid-cols-[minmax(0,1fr)_190px] at-most-1000:gap-6 at-most-640:mt-8 at-most-640:grid-cols-1 at-most-640:gap-7">
                <div>
                    <h2 id="contact-title" className="m-0 text-[clamp(44px,6.1vw,88px)] leading-[1.04] font-[450] tracking-[-.055em] at-most-640:text-[clamp(40px,10.1vw,64px)]">
                        Vamos criar algo<br /><span className="text-brand">juntos.</span>
                    </h2>
                    <p className="mt-6 mb-0 max-w-[72ch] text-[16px] leading-[1.65] text-panel-muted">
                        Tens uma ideia em mente ou queres apenas dizer olá? Envia-me uma mensagem.
                    </p>
                </div>
                <div className="flex flex-col items-end gap-5 at-most-640:flex-row at-most-640:items-center at-most-640:gap-4">
                    <a
                        className="grid size-[108px] place-items-center rounded-full bg-brand text-white transition-[background,transform] duration-200 ease-[ease] hover:-translate-y-[3px] hover:bg-[#466fff] motion-reduce:transition-none motion-reduce:hover:translate-y-0 at-most-640:size-16 at-most-640:shrink-0"
                        href={`mailto:${email}`}
                        aria-expanded={isFormOpen}
                        aria-controls={formId}
                        aria-label="Enviar email a Diogo Bastos"
                        onClick={() => setIsFormOpen((open) => !open)}
                    >
                        <svg
                            className={`size-10 transition-transform duration-300 ease-in-out
                            at-most-640:size-7 motion-reduce:transition-none
                            ${isFormOpen ? 'rotate-[135deg]' : 'rotate-0'}`}
                            viewBox="0 0 40 40"
                            fill="none"
                            aria-hidden="true"
                        >
                            <path
                                d="M10 30 30 10M10 10h20v20"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </a>

                    <a
                        className="font-mono text-[12px] leading-[1.6] text-panel-muted underline underline-offset-4 transition-colors duration-200 ease-[ease] motion-reduce:transition-none hover:text-white at-most-640:text-[13px] at-most-640:[overflow-wrap:anywhere]"
                        href={`mailto:${email}`}
                    >
                        {email}
                    </a>
                </div>
            </div>
            <div id={formId} hidden={!isFormOpen}>
                <ContactForm />
            </div>
            <footer className="mt-10 grid grid-cols-[1fr_auto_1fr] items-center gap-6 border-t border-panel-border pt-8 at-most-1000:grid-cols-2 at-most-640:mt-7 at-most-640:gap-5 at-most-640:pt-6 at-most-380:grid-cols-1">
                <a className="inline-flex min-h-11 w-fit items-center text-white" href="#home" aria-label="Diogo Bastos — voltar ao início">
                    <Signature className="block h-auto w-[150px] at-most-640:w-[120px]" />
                </a>
                <p className="m-0 text-center font-mono text-[11px] leading-[1.6] text-panel-muted uppercase at-most-1000:col-span-full at-most-1000:row-start-2 at-most-1000:text-left at-most-640:text-[10px] at-most-380:row-start-3">
                    © {new Date().getFullYear()} Diogo Bastos · Based in Porto
                </p>
                <SocialLinks className="justify-self-end text-panel-muted at-most-380:justify-self-start" />
            </footer>
        </section>
    );
}
