'use client';

import { motion } from 'framer-motion';

export default function FeedbackForm() {
    return (
        <section className="py-24 bg-[#121212] border-t border-white/5">
            <div className="max-w-2xl mx-auto px-6 text-center">
                <motion.h3
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-3xl text-white font-semibold mb-4"
                >
                    We value your feedback.
                </motion.h3>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-gray-400 mb-8"
                >
                    Have ideas? Want to be a brand ambassador? Reach out.
                </motion.p>

                <div className="flex flex-col md:flex-row gap-4 justify-center">
                    <a
                        href="mailto:ke7innn@gmail.com?subject=Feedback for 2cal"
                        className="bg-white text-black font-medium px-8 py-4 rounded-lg hover:bg-gray-200 transition-colors w-full md:w-auto"
                    >
                        Send Feedback to ke7innn@gmail.com
                    </a>
                </div>
            </div>
        </section>
    );
}
