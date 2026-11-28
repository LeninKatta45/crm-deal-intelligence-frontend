'use client';

import { motion } from 'framer-motion';
import GlassButton from './GlassButton';
import { ArrowRight, PlayCircle } from 'lucide-react';
import Link from 'next/link';

export default function HeroOverlay() {
    return (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
            <div className="container px-4 z-10 pointer-events-auto">

                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md"
                >
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_10px_#6366f1]" />
                    <span className="text-[10px] uppercase tracking-widest text-indigo-300 font-semibold">v2.0 Available Now</span>
                </motion.div>

                {/* Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/50"
                >
                    Personalize <br />
                    Scale. <span className="text-indigo-400">Convert.</span>
                </motion.h1>

                {/* Subtext */}
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    className="text-lg md:text-xl text-[#888899] mb-12 max-w-xl mx-auto leading-relaxed font-light"
                >
                    The AI agent that researches prospects and writes
                    hyper-personalized outreach. No generic templates. No spam folders.
                </motion.p>

                {/* Actions */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <Link href="/signup">
                        <GlassButton className="min-w-[160px]">
                            Get Started <ArrowRight size={16} />
                        </GlassButton>
                    </Link>
                    <Link href="#demo">
                        <GlassButton variant="ghost" className="min-w-[160px]">
                            <PlayCircle size={16} /> Watch Demo
                        </GlassButton>
                    </Link>
                </motion.div>
            </div>
        </div>
    );
}
