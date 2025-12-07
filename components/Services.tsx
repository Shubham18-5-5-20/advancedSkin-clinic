"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Zap, Droplets } from "lucide-react";

const services = [
    { id: 1, category: "Skin", title: "Acne & Scar Treatment", desc: "Advanced peels and lasers for clear skin." },
    { id: 2, category: "Skin", title: "Pigmentation Removal", desc: "Targeted therapy for dark spots and melasma." },
    { id: 3, category: "Aesthetics", title: "Mole & Tag Removal", desc: "Painless removal from sensitive areas." },
    { id: 4, category: "Aesthetics", title: "Hydrafacial", desc: "Deep cleansing and hydration boost." },
    { id: 5, category: "Hair", title: "Laser Hair Reduction", desc: "Painless, long-term hair removal." },
    { id: 6, category: "Hair", title: "Hair Fall Treatment", desc: "PRP and medical management." },
    { id: 7, category: "Aesthetics", title: "Anti-Ageing", desc: "Botox, fillers, and skin tightening." },
    { id: 8, category: "Skin", title: "Eczema & Allergies", desc: "Medical management for sensitive skin." },
];

const tabs = ["All", "Skin", "Hair", "Aesthetics"];

export default function Services() {
    const [activeTab, setActiveTab] = useState("All");

    const filteredServices = activeTab === "All"
        ? services
        : services.filter(s => s.category === activeTab);

    return (
        <section id="services" className="py-24 bg-muted/30">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-foreground mb-4">Comprehensive Care</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        From medical dermatology to advanced aesthetics, we cover it all.
                    </p>
                </div>

                {/* Tabs */}
                <div className="flex justify-center gap-4 mb-12 flex-wrap">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeTab === tab
                                    ? "bg-foreground text-white shadow-lg scale-105"
                                    : "bg-white text-muted-foreground hover:bg-gray-50"
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <AnimatePresence mode="popLayout">
                        {filteredServices.map((service) => (
                            <motion.div
                                layout
                                key={service.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="glass-card p-6 rounded-3xl hover:shadow-xl transition-all group cursor-pointer relative overflow-hidden"
                            >
                                <div className="w-12 h-12 bg-secondary/30 rounded-2xl flex items-center justify-center mb-4 text-secondary-foreground group-hover:scale-110 transition-transform duration-300">
                                    {service.category === "Skin" && <Droplets size={24} />}
                                    {service.category === "Hair" && <Zap size={24} />}
                                    {service.category === "Aesthetics" && <Sparkles size={24} />}
                                </div>

                                <h3 className="text-lg font-bold text-foreground mb-2">{service.title}</h3>
                                <p className="text-sm text-muted-foreground">{service.desc}</p>

                                {/* Hover Glow */}
                                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/50 to-secondary/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
