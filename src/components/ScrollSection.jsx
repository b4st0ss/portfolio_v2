import { motion, useReducedMotion } from 'framer-motion';

export default function ScrollSection({ children, name, className = '' }) {
    const reduceMotion = useReducedMotion();

    return (
        <div
            className={`flex min-h-svh flex-col justify-center py-[clamp(48px,6svh,96px)] at-most-700:py-12 ${className}`}
            data-scroll-section={name}
        >
            <motion.div
                className="w-full"
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some', margin: '0px 0px -24px 0px' }}
                transition={reduceMotion
                    ? { duration: 0 }
                    : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
                {children}
            </motion.div>
        </div>
    );
}
