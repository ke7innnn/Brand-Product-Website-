'use client';

import { motion } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';

export default function ProductShowcase() {
    const { addToCart } = useCart();
    const router = useRouter();

    const handleBuyNow = () => {
        addToCart();
        router.push('/checkout');
    };

    return (
        <section id="shop" className="py-24 bg-[#080808] px-6">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">

                {/* Product Image - Static Frame */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="flex-1 flex justify-center"
                >
                    {/* Updated frame to Sequence 1 Frame 000 as requested */}
                    <div className="relative w-[300px] h-[500px] md:w-[400px] md:h-[600px] bg-gradient-to-b from-blue-500/10 to-transparent rounded-full flex items-center justify-center p-8">
                        <img
                            src="/sequence1/frame_000.png"
                            alt="2cal Product"
                            className="w-full h-full object-contain drop-shadow-[0_0_50px_rgba(255,255,255,0.1)]"
                        />
                    </div>
                </motion.div>

                {/* Details */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="flex-1 text-left"
                >
                    <h2 className="text-5xl font-bold text-white mb-4">2cal ORIGINAL</h2>
                    <div className="flex items-center gap-4 mb-8">
                        <span className="text-3xl text-blue-400 font-light">₹250</span>
                        <span className="text-gray-500 text-sm border border-gray-700 px-2 py-1 rounded">IN STOCK</span>
                    </div>

                    <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                        The standard for clean energy. Meticulously crafted with natural ingredients to deliver a smooth, sustained boost without the crash. Perfect for workouts, workdays, and everything in between.
                    </p>

                    <button
                        onClick={handleBuyNow}
                        className="w-full md:w-auto bg-white text-black font-bold uppercase tracking-widest px-10 py-5 rounded hover:bg-gray-200 transition-transform active:scale-95"
                    >
                        Buy Now
                    </button>
                </motion.div>

            </div>
        </section>
    );
}
