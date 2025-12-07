"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function Hero() {
    const { scrollY } = useScroll();

    // Layered card stack motion (depth stack)
    const y1 = useTransform(scrollY, [0, 500], [0, 50]);
    const y2 = useTransform(scrollY, [0, 500], [0, 100]);
    const y3 = useTransform(scrollY, [0, 500], [0, 150]);

    const rotate1 = useTransform(scrollY, [0, 500], [0, -2]);
    const rotate2 = useTransform(scrollY, [0, 500], [0, 2]);

    return (
        <section id="hero" className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-gradient-to-br from-background via-secondary/20 to-primary/10">
            <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Side: Text */}
                <div className="relative z-10 max-w-2xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/50 border border-white/60 backdrop-blur-sm shadow-sm mb-6">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-xs font-medium text-muted-foreground tracking-wide uppercase">Accepting New Patients</span>
                        </div>

                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.1] mb-6 tracking-tight">
                            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70 pb-2">
                                Advanced Care for
                            </span>
                            <span className="block text-primary-foreground/90">
                                Your Skin, Hair & Confidence.
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed font-light">
                            Medical expertise meets modern aesthetic treatments in the heart of Chandigarh.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-12">
                            <MagneticButton>
                                <a
                                    href="#contact"
                                    className="flex items-center justify-center gap-2 px-8 py-4 bg-primary-foreground text-white rounded-full font-semibold text-lg hover:bg-primary-foreground/90 transition-all shadow-xl shadow-primary-foreground/20"
                                >
                                    Book a Consultation
                                    <ArrowRight size={20} />
                                </a>
                            </MagneticButton>

                            <MagneticButton>
                                <a
                                    href="https://wa.me/919855156250"
                                    className="flex items-center justify-center gap-2 px-8 py-4 bg-white text-foreground border border-gray-200 rounded-full font-semibold text-lg hover:bg-gray-50 transition-all hover:border-gray-300"
                                >
                                    <MessageCircle size={20} className="text-green-500" />
                                    WhatsApp for Queries
                                </a>
                            </MagneticButton>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-muted-foreground border-l-2 border-primary/30 pl-4">
                            <p>SCO 250, First & Second Floor – Sector 44C, Chandigarh</p>
                        </div>
                    </motion.div>
                </div>

                {/* Right Side: Stacked Floating Cards */}
                <div className="relative h-[600px] hidden lg:block perspective-1000">
                    {/* Back Card */}
                    <motion.div
                        style={{ y: y3, rotate: -6, scale: 0.9 }}
                        className="absolute top-20 right-20 w-80 h-96 bg-secondary/30 rounded-[2rem] backdrop-blur-sm border border-white/20"
                    />

                    {/* Middle Card */}
                    <motion.div
                        style={{ y: y2, rotate: rotate2, scale: 0.95 }}
                        className="absolute top-10 right-10 w-80 h-96 bg-primary/20 rounded-[2rem] backdrop-blur-md border border-white/30"
                    />

                    {/* Front Main Card */}
                    <motion.div
                        style={{ y: y1, rotate: rotate1 }}
                        className="absolute top-0 right-0 w-96 h-[500px] bg-white rounded-[2.5rem] shadow-2xl shadow-primary/10 border border-white overflow-hidden relative"
                    >
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=800&auto=format&fit=crop')] bg-cover bg-center" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                        <div className="absolute bottom-8 left-8 right-8 text-white">
                            <div className="flex gap-2 mb-3">
                                <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-medium border border-white/20">Skin</span>
                                <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-medium border border-white/20">Hair</span>
                                <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-medium border border-white/20">Aesthetic</span>
                            </div>
                            <div className="flex items-center gap-2 bg-white/90 backdrop-blur-xl p-3 rounded-2xl text-foreground w-fit">
                                <div className="flex -space-x-2">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white" />
                                    ))}
                                </div>
                                <div className="text-xs font-bold">
                                    4.7★ <span className="font-normal text-muted-foreground">(287+ Reviews)</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

function MagneticButton({ children }: { children: React.ReactNode }) {
    return (
        <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
            {children}
        </motion.div>
    );
}
