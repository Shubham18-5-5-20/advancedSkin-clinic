"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
    "Most genuine doctor in tricity.",
    "Hydrafacial results that actually show.",
    "Laser treatments that are effective and cost-friendly.",
    "Very kind, soft-spoken and cooperative staff.",
    "Best clinic for mole removal.",
    "Honest advice, no unnecessary medicines."
];

export default function Reviews() {
    return (
        <section className="py-24 bg-gradient-to-br from-primary/5 via-white to-secondary/5 relative overflow-hidden">
            {/* Animated Gradient Background */}
            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.5)_50%,transparent_75%)] bg-[length:250%_250%] animate-gradient-xy opacity-30 pointer-events-none" />

            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-foreground mb-4">Why People Love Us</h2>
                    <div className="flex items-center justify-center gap-2 text-yellow-500">
                        {[1, 2, 3, 4, 5].map(i => <Star key={i} size={24} fill="currentColor" />)}
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reviews.map((review, index) => (
                        <ReviewBubble key={index} text={review} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function ReviewBubble({ text, index }: { text: string, index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-white p-6 rounded-2xl rounded-bl-none shadow-sm border border-gray-100 relative"
        >
            <p className="text-foreground font-medium">"{text}"</p>
            <div className="absolute -bottom-2 left-0 w-4 h-4 bg-white border-b border-l border-gray-100 transform rotate-45" />
        </motion.div>
    );
}
