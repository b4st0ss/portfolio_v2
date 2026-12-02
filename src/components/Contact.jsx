import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function ContactForm() {
    const { t } = useTranslation();
    const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error' | 'invalid_email'

    // Regex for email
    const isValidEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);

        if (formData.get('botcheck')) {
            return;
        }

        const name = formData.get('name')?.trim();
        const email = formData.get('email')?.trim();
        const message = formData.get('message')?.trim();

        if (!name || !email || !message) {
            return;
        }
        if (!isValidEmail(email)) {
            setStatus('invalid_email');
            return;
        }

        setStatus('sending');

        const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
        formData.append("access_key", accessKey);
        formData.append("subject", `Contacto do Portfólio - ${name}`);

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                setStatus('success');
                form.reset();
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    };

    return (
        <div className="border-t border-black/10 pt-10 mt-10">
            <form className="flex flex-col gap-5 w-full" onSubmit={handleSubmit}>

                {/* Honeypot (Anti-Spam) */}
                <input
                    type="checkbox"
                    name="botcheck"
                    className="hidden"
                    style={{ display: 'none' }}
                    tabIndex="-1"
                    autoComplete="off"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="text-xs font-bold text-white uppercase tracking-wider">
                            {t('contact.form.nameLabel')}
                        </label>
                        <input
                            required
                            type="text"
                            id="name"
                            name="name"
                            placeholder={t('contact.form.namePlaceholder')}
                            className="w-full bg-black/10 border border-black/10 rounded-xl px-4 py-3.5 text-white placeholder-white/70 focus:outline-none focus:border-white transition-colors"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-xs font-bold text-white uppercase tracking-wider">
                            {t('contact.form.emailLabel')}
                        </label>
                        <input
                            required
                            type="email"
                            id="email"
                            name="email"
                            placeholder={t('contact.form.emailPlaceholder')}
                            className="w-full bg-black/10 border border-black/10 rounded-xl px-4 py-3.5 text-white placeholder-white/70 focus:outline-none focus:border-white transition-colors"
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-xs font-bold text-white uppercase tracking-wider">
                        {t('contact.form.messageLabel')}
                    </label>
                    <textarea
                        required
                        id="message"
                        name="message"
                        placeholder={t('contact.form.messagePlaceholder')}
                        className="w-full bg-black/10 border border-black/10 rounded-xl px-4 py-3.5 text-white placeholder-white/70 min-h-[140px] resize-none focus:outline-none focus:border-white transition-colors"
                    />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-2">
                    <div className="text-sm font-semibold">
                        {status === 'success' && (
                            <span className="flex items-center gap-2 text-emerald-300">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                {t('contact.form.successMessage')}
                            </span>
                        )}
                        {status === 'invalid_email' && (
                            <span className="flex items-center gap-2 text-amber-300">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                                {t('contact.form.invalidEmail')}
                            </span>
                        )}
                        {status === 'error' && (
                            <span className="flex items-center gap-2 text-rose-300">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>
                                {t('contact.form.errorMessage')}
                            </span>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-black text-white font-bold rounded-xl hover:bg-zinc-900 transition-colors shadow-lg shadow-black/20 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <span>
                            {status === 'sending' ? t('contact.form.sending') : t('contact.form.submit')}
                        </span>
                    </button>
                </div>
            </form>
        </div>
    );
}