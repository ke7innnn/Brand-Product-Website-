'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function HamburgerMenu() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const menuItems = ["Home", "About", "Ingredients", "Shop", "Contact"];

    return (
        <>
            <button
                onClick={toggleMenu}
                className="fixed top-8 right-8 z-50 mix-blend-difference text-white w-12 h-12 flex flex-col justify-center items-end gap-1.5 focus:outline-none"
            >
                <motion.span
                    animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                    className="w-8 h-[2px] bg-white block"
                />
                <motion.span
                    animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                    className="w-6 h-[2px] bg-white block"
                />
                <motion.span
                    animate={isOpen ? { rotate: -45, y: -8, width: '2rem' } : { rotate: 0, y: 0, width: '1rem' }}
                    className="h-[2px] bg-white block"
                />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl flex items-center justify-center"
                    >
                        <div className="flex flex-col gap-8 text-center uppercase font-black text-5xl md:text-7xl">
                            {menuItems.map((item, i) => (
                                <motion.a
                                    key={item}
                                    href={`#${item.toLowerCase()}`}
                                    initial={{ x: 50, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.1 * i, duration: 0.5 }}
                                    onClick={toggleMenu}
                                    className="text-white/50 hover:text-white transition-colors hover:tracking-widest duration-300"
                                >
                                    {item}
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
