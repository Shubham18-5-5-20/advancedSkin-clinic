"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GripVertical } from "lucide-react";

export default function Results() {
    return (
        <section id="results" className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-foreground mb-4">Visible, Real Results</h2>
                    <p className="text-muted-foreground">See the difference our treatments make.</p>
                </div>

                {/* Before/After Slider */}
                <div className="max-w-4xl mx-auto mb-20">
                    <BeforeAfterSlider />
                </div>

                {/* Patient Stories */}
                <div className="grid md:grid-cols-3 gap-8">
                    <StoryCard
                        title="Mole Removal"
                        quote="Pain minimal, perfect and quick. Looks great in 2 mins!"
                        delay={0.1}
                    />
                    <StoryCard
                        title="Hydrafacial"
                        quote="Happy in one session. My skin feels so fresh and hydrated."
                        delay={0.2}
                    />
                    <StoryCard
                        title="Laser Treatment"
                        quote="Cost-effective and effective in one sitting. Highly recommended."
                        delay={0.3}
                    />
                </div>
            </div>
        </section>
    );
}

function BeforeAfterSlider() {
    const [sliderPosition, setSliderPosition] = useState(50);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
        const percentage = (x / rect.width) * 100;
        setSliderPosition(percentage);
    };

    const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
        const percentage = (x / rect.width) * 100;
        setSliderPosition(percentage);
    };

    return (
        <div
            ref={containerRef}
            className="relative w-full aspect-video rounded-3xl overflow-hidden cursor-ew-resize select-none shadow-2xl"
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
        >
            {/* After Image (Background) */}
            <div className="absolute inset-0 bg-gray-200">
                <img
                    src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1000&auto=format&fit=crop"
                    alt="After"
                    className="w-full h-full object-cover"
                />
                <span className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-foreground">AFTER</span>
            </div>

            {/* Before Image (Foreground, Clipped) */}
            <div
                className="absolute inset-0 bg-gray-300 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
                <img
                    src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1000&auto=format&fit=crop"
                    alt="Before"
                    className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-foreground">BEFORE</span>
            </div>

            {/* Slider Handle */}
            <div
                className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-10"
                style={{ left: `${sliderPosition}%` }}
            >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-primary">
                    <GripVertical size={20} />
                </div>
            </div>
        </div>
    );
}

function StoryCard({ title, quote, delay }: { title: string, quote: string, delay: number }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay }}
            className="bg-muted/50 p-8 rounded-3xl border border-white/50"
        >
            <h4 className="text-lg font-bold text-foreground mb-3">{title}</h4>
            <p className="text-muted-foreground italic">"{quote}"</p>
        </motion.div>
    );
}
