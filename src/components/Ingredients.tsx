'use client';

import { motion } from 'framer-motion';

const ingredients = [
    { name: 'Natural Caffeine', desc: 'Extracted from Green Tea leaves for stable energy.' },
    { name: 'L-Theanine', desc: 'Promotes focus and prevents the jitters.' },
    { name: 'B-Vitamin Complex', desc: 'Essential for metabolic energy production.' },
    { name: 'Electrolytes', desc: 'Pink Himalayan Salt for optimal hydration.' }
];

export default function Ingredients() {
    return (
        <section id="ingredients" className="py-32 bg-[#0a0a0a] px-6">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="text-4xl md:text-6xl font-bold text-white mb-16 border-b border-white/10 pb-8"
                >
                    WHATS INSIDE
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {ingredients.map((ing, i) => (
                        <motion.div
                            key={ing.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="group"
                        >
                            <h3 className="text-2xl text-white font-medium mb-3 group-hover:text-blue-400 transition-colors">
                                {ing.name}
                            </h3>
                            <p className="text-gray-500 text-lg leading-relaxed border-l-2 border-white/10 pl-6 group-hover:border-blue-500/50 transition-colors">
                                {ing.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
