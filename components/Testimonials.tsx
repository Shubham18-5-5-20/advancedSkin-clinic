"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
    {
        id: 1,
        text: "I got my mole removed between eyelashes… removal was perfect and painless. Highly recommended.",
        author: "Priya S."
    },
    {
        id: 2,
        text: "Hydrafacial and laser treatment gave amazing results in just one sitting. My skin is glowing!",
        author: "Rahul K."
    },
    {
        id: 3,
        text: "Most reasonable and soft-spoken, very humble and genuine advice. Dr. Mittal is a gem.",
        author: "Amit B."
    },
    {
        id: 4,
        text: "The clinic is so clean and the staff is very cooperative. Best experience in Chandigarh.",
        author: "Sneha G."
    }
];

export default function Testimonials() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const index = Math.min(
            Math.floor(latest * testimonials.length),
            testimonials.length - 1
        );
        setActiveIndex(index);
    });

    return (
        <section ref={containerRef} className="relative h-[300vh] bg-white">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
                <div className="container mx-auto px-6 text-center z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="mb-12"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">From Our Patients</h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            Real stories from people who trusted us with their skin and confidence.
                            <br />
                            <span className="text-sm text-primary font-medium">(Scroll to read more)</span>
                        </p>
                    </motion.div>

                    {/* Vertical Carousel Centered */}
                    <div className="h-[400px] relative flex items-center justify-center max-w-2xl mx-auto">
                        <AnimatePresence mode="popLayout" initial={false}>
                            {testimonials.map((t, i) => {
                                // Only show active, prev, next for performance/visuals
                                if (Math.abs(i - activeIndex) > 1 && !(i === 0 && activeIndex === testimonials.length - 1) && !(i === testimonials.length - 1 && activeIndex === 0)) {
                                    // Keep it simple for scroll: just show active and maybe fade others
                                }

                                let y = 0;
                                let scale = 1;
                                let opacity = 1;
                                let zIndex = 10;
                                let blur = "0px";

                                if (i === activeIndex) {
                                    y = 0;
                                    scale = 1;
                                    opacity = 1;
                                    zIndex = 10;
                                    blur = "0px";
                                } else if (i < activeIndex) {
                                    y = -100;
                                    scale = 0.9;
                                    opacity = 0; // Fade out past items
                                    zIndex = 5;
                                    blur = "4px";
                                } else {
                                    y = 100;
                                    scale = 0.9;
                                    opacity = 0; // Fade out future items
                                    zIndex = 5;
                                    blur = "4px";
                                }

                                // Override for smooth transition if needed, but simple opacity switch is cleaner for scroll
                                // Let's try a stack effect
                                const dist = i - activeIndex;
                                if (dist === 0) {
                                    y = 0; scale = 1; opacity = 1; zIndex = 10;
                                } else if (dist > 0) {
                                    y = 50 * dist; scale = 1 - (dist * 0.1); opacity = 1 - (dist * 0.5); zIndex = 10 - dist;
                                } else {
                                    y = -50 * Math.abs(dist); scale = 1 - (Math.abs(dist) * 0.1); opacity = 0; zIndex = 0;
                                }

                                if (opacity <= 0) return null;

                                return (
                                    <motion.div
                                        key={t.id}
                                        layout
                                        initial={{ opacity: 0, y: 100, scale: 0.9 }}
                                        animate={{ opacity, scale, y, zIndex }}
                                        exit={{ opacity: 0, scale: 0.9, y: -100 }}
                                        transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
                                        className="absolute w-full bg-white p-10 rounded-3xl border border-gray-100 shadow-2xl shadow-gray-100/50"
                                    >
                                        <Quote className="text-primary mb-6 mx-auto opacity-50" size={40} />
                                        <p className="text-xl md:text-2xl font-medium text-foreground mb-8 leading-relaxed">
                                            "{t.text}"
                                        </p>
                                        <div className="flex items-center justify-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                                                {t.author[0]}
                                            </div>
                                            <p className="font-bold text-foreground">{t.author}</p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
