'use client';

import { motion } from 'framer-motion';

export default function AboutDrink() {
    return (
        <section className="relative min-h-screen bg-[#111] flex items-center justify-center py-20 px-6">
            <div className="max-w-4xl mx-auto text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter"
                >
                    PURE ENERGY. <br /> ZERO COMPROMISE.
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-lg md:text-2xl text-gray-400 leading-relaxed font-light"
                >
                    2cal is engineered for focused performance.
                    No sugar crash. No jitters. Just clean, sustained
                    momentum to push you through your toughest sets
                    and longest days.
                </motion.p>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <motion.div
                        whileInView={{ opacity: 1, scale: 1 }}
                        initial={{ opacity: 0, scale: 0.9 }}
                        transition={{ delay: 0.3 }}
                        className="p-6 border border-white/10 rounded-xl bg-white/5"
                    >
                        <h3 className="text-3xl font-bold text-white mb-2">2 CALORIES</h3>
                        <p className="text-gray-500">Ultra low calorie formula.</p>
                    </motion.div>
                    <motion.div
                        whileInView={{ opacity: 1, scale: 1 }}
                        initial={{ opacity: 0, scale: 0.9 }}
                        transition={{ delay: 0.4 }}
                        className="p-6 border border-white/10 rounded-xl bg-white/5"
                    >
                        <h3 className="text-3xl font-bold text-white mb-2">0 SUGAR</h3>
                        <p className="text-gray-500">Sweetened naturally.</p>
                    </motion.div>
                    <motion.div
                        whileInView={{ opacity: 1, scale: 1 }}
                        initial={{ opacity: 0, scale: 0.9 }}
                        transition={{ delay: 0.5 }}
                        className="p-6 border border-white/10 rounded-xl bg-white/5"
                    >
                        <h3 className="text-3xl font-bold text-white mb-2">200MG</h3>
                        <p className="text-gray-500">Premium caffeine content.</p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
