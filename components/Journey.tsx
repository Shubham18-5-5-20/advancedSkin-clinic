"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Phone, Stethoscope, ClipboardList, Sparkles, Heart } from "lucide-react";

const steps = [
    { icon: Phone, title: "Connect", desc: "Call or WhatsApp us" },
    { icon: Stethoscope, title: "Consult", desc: "In-clinic diagnosis" },
    { icon: ClipboardList, title: "Plan", desc: "Personalised treatment" },
    { icon: Sparkles, title: "Treat", desc: "Procedure with care" },
    { icon: Heart, title: "Care", desc: "Follow-ups & health" },
];

export default function Journey() {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end end"]
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-80%"]);

    return (
        <section ref={targetRef} className="relative h-[300vh] bg-slate-900 text-white">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">Your Journey with Us</h2>

                    <div className="relative">
                        {/* Progress Bar Line */}
                        <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2" />

                        <motion.div style={{ x }} className="flex gap-20 pl-20">
                            {steps.map((step, i) => (
                                <div key={i} className="relative flex flex-col items-center gap-6 min-w-[300px]">
                                    <div className="w-20 h-20 rounded-full bg-slate-800 border border-white/20 flex items-center justify-center text-primary shadow-[0_0_30px_rgba(242,210,189,0.1)]">
                                        <step.icon size={32} />
                                    </div>
                                    <div className="text-center">
                                        <h3 className="text-2xl font-bold mb-2">{step.title}</h3>
                                        <p className="text-white/60">{step.desc}</p>
                                    </div>
                                    <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-primary to-transparent -translate-y-1/2 -z-10 opacity-0" />
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
