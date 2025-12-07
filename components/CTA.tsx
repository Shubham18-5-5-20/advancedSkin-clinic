"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function CTA() {
    return (
        <section className="py-32 relative overflow-hidden bg-gradient-to-br from-primary/20 via-white to-secondary/20">
            {/* Diagonal Cut Top */}
            <div className="absolute top-0 left-0 w-full h-24 bg-white" style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 0)" }} />

            <div className="container mx-auto px-6 relative z-10 text-center">
                <div className="max-w-3xl mx-auto">
                    {/* Orbiting Dot Animation */}
                    <div className="relative inline-block mb-8">
                        <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-primary/30 w-[120%] h-[120%] -top-[10%] -left-[10%]" />
                        <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                            Ready to start your <br />
                            <span className="text-primary-foreground/80">skin journey?</span>
                        </h2>
                    </div>

                    <p className="text-xl text-muted-foreground mb-12">
                        From acne to anti-ageing to moles and laser, we offer personalised treatments for real results.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="#contact"
                            className="px-8 py-4 bg-primary-foreground text-white rounded-full font-bold text-lg shadow-xl shadow-primary-foreground/20 flex items-center justify-center gap-2"
                        >
                            Book Consultation <ArrowRight size={20} />
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="https://wa.me/919855156250"
                            className="px-8 py-4 bg-white text-foreground border border-gray-200 rounded-full font-bold text-lg hover:bg-gray-50 flex items-center justify-center gap-2"
                        >
                            <MessageCircle size={20} className="text-green-500" />
                            Message on WhatsApp
                        </motion.a>
                    </div>
                </div>
            </div>
        </section>
    );
}
