const socials = [
    { name: 'Instagram', href: 'https://instagram.com/diogorbbastos', icon: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none" /></> },
    { name: 'GitHub', href: 'https://github.com/b4st0ss', icon: <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.5m12 5v-3.4a3 3 0 0 0-.8-2.3c2.6-.3 5.3-1.3 5.3-6A4.7 4.7 0 0 0 18.2 6a4.4 4.4 0 0 0-.1-3.7s-1-.3-3.8 1.4a13 13 0 0 0-6.6 0C4.9 2 3.9 2.3 3.9 2.3A4.4 4.4 0 0 0 3.8 6a4.7 4.7 0 0 0-1.3 3.8c0 4.7 2.7 5.7 5.3 6a3 3 0 0 0-.8 2.3v3.4" /> },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/diogo-bastos-3928743a7', icon: <><rect x="3" y="9" width="4" height="12" /><path d="M11 21V9h4v2a4 4 0 0 1 7 3v7h-4v-7a1.5 1.5 0 0 0-3 0v7" /><circle cx="5" cy="4" r="2" /></> },
];

export default function SocialLinks({ className = '', compact = false }) {
    return (
        <div className={`flex items-center ${compact ? 'gap-[5px]' : 'gap-2'} ${className}`}>
            {socials.map(({ name, href, icon }) => (
                <a className={`flex shrink-0 items-center justify-center rounded-full border border-white/30 transition-colors duration-200 hover:border-white hover:bg-white hover:text-brand motion-reduce:transition-none ${compact ? 'size-[38px] at-most-600:size-11' : 'size-11'}`} key={name} href={href} target="_blank" rel="noreferrer" aria-label={`Diogo Bastos no ${name} (abre numa nova janela)`}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg>
                </a>
            ))}
        </div>
    );
}
