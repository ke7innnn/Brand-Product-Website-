'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function CheckoutPage() {
    const { count, addToCart, removeFromCart } = useCart();
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (count === 0) {
            alert("Your cart is empty!");
            return;
        }

        const total = count * 250;
        const subject = encodeURIComponent(`New Order: ${name}`);
        const body = encodeURIComponent(
            `Order Details:
----------------
Name: ${name}
Phone: ${phone}
Address: ${address}

Item: 2cal Original
Quantity: ${count}
Total: ₹${total}

Payment Method: Cash on Delivery`
        );

        window.location.href = `mailto:ke7innn@gmail.com?subject=${subject}&body=${body}`;
    };

    return (
        <main className="min-h-screen bg-[#121212] flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative z-10"
            >
                {/* Left Column: Order Summary */}
                <div className="p-10 flex flex-col justify-between border-r border-white/5 bg-white/5">
                    <div>
                        <Link href="/" className="inline-block text-white/50 hover:text-white transition-colors mb-8 text-sm uppercase tracking-widest">
                            ← Back to Home
                        </Link>
                        <h1 className="text-4xl font-bold text-white mb-2">Checkout</h1>
                        <p className="text-white/40 mb-8">Complete your purchase.</p>

                        <div className="space-y-4">
                            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                                <div className="w-16 h-16 bg-black/50 rounded-lg flex items-center justify-center overflow-hidden">
                                    {/* Updated image to match Shop section */}
                                    {/* Using Sequence 1 Frame 000 */}
                                    <img src="/sequence1/frame_000.png" className="h-full object-cover" alt="2cal Product" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-white font-medium">2cal Original</h3>

                                    {/* Quantity Controls */}
                                    <div className="flex items-center gap-3 mt-2">
                                        <button
                                            onClick={removeFromCart}
                                            className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors pb-0.5"
                                        >
                                            -
                                        </button>
                                        <span className="text-white/60 text-sm font-mono w-4 text-center">{count}</span>
                                        <button
                                            onClick={addToCart}
                                            className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors pb-0.5"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                                <div className="text-white font-mono">₹{count * 250}</div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 pt-8 border-t border-white/10">
                        <div className="flex justify-between items-center text-white/60 mb-2">
                            <span>Subtotal</span>
                            <span>₹{count * 250}</span>
                        </div>
                        <div className="flex justify-between items-center text-white/60 mb-4">
                            <span>Shipping</span>
                            <span>Free</span>
                        </div>
                        <div className="flex justify-between items-center text-2xl font-bold text-white">
                            <span>Total</span>
                            <span>₹{count * 250}</span>
                        </div>
                    </div>
                </div>

                {/* Right Column: Checkout Form */}
                <div className="p-10 flex flex-col justify-center">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                        <div className="space-y-2">
                            <label className="text-sm uppercase tracking-wider text-white/40 font-bold">Details</label>

                            <div className="relative group">
                                <input
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    type="text"
                                    placeholder="Full Name"
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-white/20 focus:border-white/50 focus:bg-black/40 outline-none transition-all"
                                />
                            </div>

                            <div className="relative group">
                                <input
                                    required
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    type="tel"
                                    placeholder="Phone Number"
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-white/20 focus:border-white/50 focus:bg-black/40 outline-none transition-all"
                                />
                            </div>

                            <div className="relative group">
                                <textarea
                                    required
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                    rows={3}
                                    placeholder="Delivery Address"
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-white/20 focus:border-white/50 focus:bg-black/40 outline-none transition-all resize-none"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm uppercase tracking-wider text-white/40 font-bold">Payment</label>
                            <div className="flex items-center gap-3 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-80">
                                    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" />
                                    <path d="M8 12L11 15L16 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <span className="font-medium">Cash on Delivery</span>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={count === 0}
                            className="w-full bg-white text-black font-bold py-5 rounded-xl text-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-[0.98] mt-4"
                        >
                            Complete Order
                        </button>
                    </form>
                </div>
            </motion.div>
        </main>
    );
}
