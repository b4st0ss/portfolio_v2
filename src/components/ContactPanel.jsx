import { useId, useState } from 'react';
import ContactForm from './Contact';
import Signature from './Signature';
import SocialLinks from './SocialLinks';
import './ContactPanel.css';

const email = 'diogorbbastos@gmail.com';

export default function ContactPanel() {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const formId = useId();

    return (
        <section id="contact" className="contact-panel" aria-labelledby="contact-title">
            <p className="contact-panel__eyebrow">03 / O próximo passo</p>
            <div className="contact-panel__invitation">
                <div>
                    <h2 id="contact-title">Vamos criar algo<br /><span>juntos.</span></h2>
                    <p className="contact-panel__description">
                        Tens uma ideia em mente ou queres apenas dizer olá? Envia-me uma mensagem.
                    </p>
                </div>
                <div className="contact-panel__action">
                    <a className="contact-panel__email-circle" href={`mailto:${email}`} aria-label="Enviar email a Diogo Bastos">
                        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
                            <path d="M10 30 30 10M10 10h20v20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </a>
                    <a className="contact-panel__email" href={`mailto:${email}`}>{email}</a>
                </div>
            </div>
            <div className="contact-panel__message-row">
                <svg className="contact-panel__scribble" viewBox="0 0 330 28" fill="none" aria-hidden="true">
                    <path d="M3 19C83 3 214 2 326 13M21 25C98 12 193 10 270 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
                <button
                    className="contact-panel__form-toggle"
                    type="button"
                    aria-expanded={isFormOpen}
                    aria-controls={formId}
                    onClick={() => setIsFormOpen((open) => !open)}
                >
                    {isFormOpen ? 'Fechar formulário' : 'Escrever mensagem'}
                    <span aria-hidden="true">{isFormOpen ? '−' : '+'}</span>
                </button>
            </div>
            <div id={formId} className="contact-panel__form" hidden={!isFormOpen}>
                <ContactForm />
            </div>
            <footer className="contact-panel__footer">
                <a className="contact-panel__signature" href="#home" aria-label="Diogo Bastos — voltar ao início">
                    <Signature className="contact-panel__signature-image" />
                </a>
                <p>© {new Date().getFullYear()} Diogo Bastos · Based in Portugal</p>
                <SocialLinks className="contact-panel__socials" />
            </footer>
        </section>
    );
}
