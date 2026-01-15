'use client';

import { motion } from 'framer-motion';

export default function ComingSoon() {
    return (
        <footer className="h-[50vh] flex items-center justify-center bg-black overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent z-10" />

            <motion.div
                initial={{ opacity: 0, letterSpacing: '0em' }}
                whileInView={{ opacity: 0.5, letterSpacing: '0.2em' }}
                transition={{ duration: 1.5 }}
                className="text-[12vw] font-black text-white whitespace-nowrap opacity-20 select-none"
            >
                COMING SOON
            </motion.div>

            <p className="absolute bottom-8 text-xs text-gray-700 z-20">© 2024 2cal Energy. All rights reserved.</p>
        </footer>
    );
}
