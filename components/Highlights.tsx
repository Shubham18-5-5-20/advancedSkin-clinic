"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const highlights = [
    "Expert mole & lesion removal",
    "Acne & acne scars treatment",
    "Hydrafacials & medical facials",
    "Laser treatments (hair / facial)",
    "Trusted, genuine & budget-friendly"
];

export default function Highlights() {
    const { scrollY } = useScroll();
    const height = useTransform(scrollY, [0, 100], [60, 48]);
    const opacity = useTransform(scrollY, [200, 400], [1, 0]);
    const y = useTransform(scrollY, [200, 400], [0, -50]);

    return (
        <motion.div
            style={{ height, opacity, y }}
            className="sticky top-[80px] z-40 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 overflow-hidden hidden md:flex items-center justify-center"
        >
            <div className="flex gap-8 items-center">
                {highlights.map((item, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm font-medium text-muted-foreground whitespace-nowrap">
                        <CheckCircle2 size={16} className="text-primary-foreground/60" />
                        {item}
                    </div>
                ))}
            </div>
        </motion.div>
    );
}
