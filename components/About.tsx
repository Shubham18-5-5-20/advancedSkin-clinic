"use client";

import { motion } from "framer-motion";
import { User2 } from "lucide-react";

export default function About() {
    return (
        <section id="about" className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
                {/* Left: Text Content */}
                <div className="space-y-8">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                            Genuine Care, <br />
                            <span className="text-primary-foreground/80">Lasting Results.</span>
                        </h2>
                        <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                            <p>
                                At Advanced Skin & Medicine Clinic, we believe in ethical, science-backed dermatology.
                                No unnecessary treatments, no hard-selling—just honest advice and effective solutions tailored to your skin.
                            </p>
                            <p>
                                Whether it's precise mole removal or advanced laser therapy, our focus remains on
                                patient safety and comfort.
                            </p>
                        </div>
                    </motion.div>
                </div>

                {/* Right: Doctor Cards */}
                <div className="grid sm:grid-cols-2 gap-6">
                    <DoctorCard
                        name="Dr. Mittal"
                        role="Senior Dermatologist"
                        specialty="Diagnosis & Medical Dermatology"
                        tag="Most Genuine Doctor"
                        delay={0.2}
                    />
                    <DoctorCard
                        name="Dr. Monica"
                        role="Aesthetic Physician"
                        specialty="Mole Removal & Hydrafacials"
                        tag="Precision Expert"
                        delay={0.4}
                    />
                </div>
            </div>
        </section>
    );
}

function DoctorCard({ name, role, specialty, tag, delay }: { name: string, role: string, specialty: string, tag: string, delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay }}
            whileHover={{ rotateY: 5, rotateX: -5, scale: 1.02 }}
            className="glass-card p-6 rounded-3xl relative group cursor-default perspective-1000"
        >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

            <div className="w-16 h-16 bg-gray-100 rounded-full mb-4 flex items-center justify-center text-gray-400">
                <User2 size={32} />
            </div>

            <div className="inline-block px-3 py-1 bg-secondary/50 text-secondary-foreground text-xs font-bold rounded-full mb-3">
                {tag}
            </div>

            <h3 className="text-xl font-bold text-foreground mb-1">{name}</h3>
            <p className="text-sm font-medium text-primary-foreground/80 mb-2">{role}</p>
            <p className="text-sm text-muted-foreground">{specialty}</p>
        </motion.div>
    );
}
