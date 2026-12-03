// src/components/Preloader.jsx
import { motion, AnimatePresence } from 'framer-motion';
import {signaturePaths} from "../constants/signaturePaths.js";

export default function Preloader({ isLoading, onExitComplete }) {
    return (
        <AnimatePresence onExitComplete={onExitComplete}>
            {isLoading && (
                <motion.div
                    key="preloader"
                    initial={{ opacity: 1 }}
                    exit={{
                        opacity: 0,
                        y: -30,
                        transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] }
                    }}
                    className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-zinc-950 text-white select-none"
                >
                    <div className="flex flex-col items-center">
                        <svg
                            viewBox="0 0 69 13"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-72 sm:w-96 md:w-[460px] h-auto overflow-visible text-white "
                        >
                            {signaturePaths.map((d, index) => (
                                <motion.path
                                    key={index}
                                    d={d}
                                    fill="currentColor"
                                    stroke="currentColor"
                                    strokeWidth="0.2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    initial={{
                                        pathLength: 0,
                                        fillOpacity: 0
                                    }}
                                    animate={{
                                        pathLength: 1,
                                        fillOpacity: 1,
                                        transition: {
                                            pathLength: {
                                                delay: index * 0.12,
                                                duration: 0.7,
                                                ease: "easeInOut"
                                            },
                                            fillOpacity: {
                                                delay: index * 0.12 + 0.35,
                                                duration: 0.4
                                            }
                                        }
                                    }}
                                />
                            ))}
                        </svg>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
