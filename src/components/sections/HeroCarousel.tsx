"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function HeroCarousel({ sliders }: { sliders: any[] }) {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        if (!sliders || sliders.length <= 1) return;
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % sliders.length);
        }, 6000);
        return () => clearInterval(timer);
    }, [sliders]);

    if (!sliders || sliders.length === 0) {
        return (
            <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center text-white overflow-hidden bg-slate-900">
                <div className="relative z-10 text-center">
                    <h1 className="text-5xl font-black mb-6">Build Your Future Investment Here</h1>
                </div>
            </section>
        );
    }

    const nextSlide = () => setCurrent((prev) => (prev + 1) % sliders.length);
    const prevSlide = () => setCurrent((prev) => (prev - 1 + sliders.length) % sliders.length);

    return (
        <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center text-white overflow-hidden group">
            <AnimatePresence mode="wait">
                <motion.div
                    key={current}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0 z-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${sliders[current].imageUrl})` }}
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
                </motion.div>
            </AnimatePresence>

            <div className="relative z-10 container mx-auto px-4 pb-24 text-center flex flex-col items-center">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={current}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex flex-col items-center"
                    >
                        {sliders[current].subtitle && (
                            <span className="inline-block px-4 py-1.5 mb-6 bg-[var(--secondary)]/20 text-[var(--secondary)] border border-[var(--secondary)]/30 backdrop-blur-md font-bold tracking-[0.2em] text-sm uppercase rounded-full">
                                {sliders[current].subtitle}
                            </span>
                        )}
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 font-[var(--font-heading)] drop-shadow-lg tracking-tight leading-tight max-w-5xl">
                            {sliders[current].title || "Build Your Future Investment Here"}
                        </h1>
                        <p className="text-xl md:text-2xl mb-10 text-slate-200 max-w-3xl mx-auto font-light leading-relaxed">
                            {sliders[current].description || "Curating high-yield residential plots and resort properties with over 30 years of industry excellence."}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                href={sliders[current].link || "/projects"}
                                className="px-8 py-4 bg-[var(--primary)] text-white hover:bg-opacity-90 font-bold rounded-xl text-lg transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center"
                            >
                                {sliders[current].buttonText || "Explore Our Projects"} <ArrowRight className="ml-2 w-5 h-5" />
                            </Link>
                            <Link
                                href="/contact"
                                className="px-8 py-4 bg-white/10 backdrop-blur-md text-white hover:bg-white hover:text-slate-900 border border-white/20 font-bold rounded-xl text-lg transition-all flex items-center justify-center"
                            >
                                Speak with an Advisor
                            </Link>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Slider Controls */}
            {sliders.length > 1 && (
                <>
                    <button
                        onClick={prevSlide}
                        className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-slate-900 transition-all opacity-0 group-hover:opacity-100 z-20"
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button
                        onClick={nextSlide}
                        className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-slate-900 transition-all opacity-0 group-hover:opacity-100 z-20"
                    >
                        <ChevronRight className="w-6 h-6" />
                    </button>

                    {/* Dots */}
                    <div className="absolute bottom-28 left-0 right-0 flex justify-center gap-3 z-20">
                        {sliders.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrent(idx)}
                                className={`h-2 rounded-full transition-all duration-300 ${idx === current ? "w-8 bg-[var(--secondary)]" : "w-2 bg-white/50 hover:bg-white"}`}
                            />
                        ))}
                    </div>
                </>
            )}
        </section>
    );
}
