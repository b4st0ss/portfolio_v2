import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

const fieldClassName = 'box-border w-full rounded-xl border border-[#353d4c] bg-card px-4 py-[14px] text-[16px] leading-[1.5] text-white transition-[border-color] duration-200 ease-[ease] motion-reduce:transition-none placeholder:text-[#858fa1] focus:border-accent';
const labelClassName = 'text-[14px] leading-[1.5] text-[#dce1ee]';

export default function ContactForm() {
    const { t } = useTranslation();
    const [status, setStatus] = useState('idle');
    const submitting = useRef(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (submitting.current) return;

        const form = event.currentTarget;
        const formData = new FormData(form);
        if (formData.get('botcheck')) return;

        const name = formData.get('name')?.trim();
        const email = formData.get('email')?.trim();
        const message = formData.get('message')?.trim();
        if (!name || !email || !message) return;
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setStatus('invalid_email');
            return;
        }

        const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
        if (!accessKey) {
            setStatus('error');
            return;
        }

        submitting.current = true;
        setStatus('sending');
        formData.set('name', name);
        formData.set('email', email);
        formData.set('message', message);
        formData.set('access_key', accessKey);
        formData.set('subject', `Contacto do Portfólio - ${name}`);
        formData.set('replyto', email);

        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 15000);
        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData,
                signal: controller.signal,
            });
            const data = await response.json();
            if (response.ok && data.success) {
                setStatus('success');
                form.reset();
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        } finally {
            clearTimeout(timeout);
            submitting.current = false;
        }
    };

    const feedback = {
        success: t('contact.form.successMessage'),
        invalid_email: t('contact.form.invalidEmail'),
        error: t('contact.form.errorMessage'),
    }[status] || '';

    return (
        <div className="mt-8 border-t border-panel-border pt-8">
            <form className="grid gap-6" onSubmit={handleSubmit} aria-busy={status === 'sending'}>
                <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <div className="grid grid-cols-2 gap-6 at-most-640:grid-cols-1">
                    <div className="flex flex-col gap-[10px]">
                        <label className={labelClassName} htmlFor="contact-name">{t('contact.form.nameLabel')}</label>
                        <input className={`${fieldClassName} min-h-[52px]`} required id="contact-name" name="name" type="text" autoComplete="name" maxLength={120} placeholder={t('contact.form.namePlaceholder')} />
                    </div>
                    <div className="flex flex-col gap-[10px]">
                        <label className={labelClassName} htmlFor="contact-email">{t('contact.form.emailLabel')}</label>
                        <input className={`${fieldClassName} min-h-[52px]`} required id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} placeholder={t('contact.form.emailPlaceholder')} />
                    </div>
                </div>
                <div className="flex flex-col gap-[10px]">
                    <label className={labelClassName} htmlFor="contact-message">{t('contact.form.messageLabel')}</label>
                    <textarea className={`${fieldClassName} min-h-[52px] resize-y`} required id="contact-message" name="message" maxLength={5000} placeholder={t('contact.form.messagePlaceholder')} />
                </div>
                <div className="flex items-center justify-between gap-6 at-most-640:flex-col at-most-640:items-stretch at-most-640:gap-4">
                    <p className="m-0 text-[14px] leading-[1.6] text-panel-muted data-[status=success]:text-[#96dfb0] data-[status=error]:text-[#ffb1b8] data-[status=invalid_email]:text-[#ffb1b8]" data-status={status} role="status" aria-live="polite">{feedback}</p>
                    <button className="min-h-12 shrink-0 rounded-full border border-transparent bg-brand px-7 py-[13px] text-[14px] text-white transition-[background] duration-200 ease-[ease] motion-reduce:transition-none hover:bg-[#466fff] disabled:cursor-wait disabled:opacity-60 at-most-640:w-full" type="submit" disabled={status === 'sending'}>
                        {status === 'sending' ? t('contact.form.sending') : t('contact.form.submit')}
                    </button>
                </div>
            </form>
        </div>
    );
}
