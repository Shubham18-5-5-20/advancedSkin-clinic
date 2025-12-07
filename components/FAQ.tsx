"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
    { q: "Are treatments safe for sensitive skin?", a: "Yes, we specialize in sensitive skin care. All treatments are customized and patch-tested to ensure safety and comfort." },
    { q: "How many sessions will I need?", a: "It depends on the condition. For laser hair reduction, usually 6-8 sessions. For hydrafacials, you see results in just one session." },
    { q: "Is mole removal painful?", a: "Not at all. We use local anesthesia, so the procedure is virtually painless and quick." },
    { q: "Are results permanent?", a: "Treatments like mole removal are permanent. Laser reduction offers long-term reduction. Maintenance sessions may be needed for some skin conditions." }
];

export default function FAQ() {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    return (
        <section className="py-24 bg-muted/20">
            <div className="container mx-auto px-6 max-w-3xl">
                <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Common Questions</h2>

                <div className="space-y-4">
                    {faqs.map((faq, i) => (
                        <motion.div
                            key={i}
                            layout
                            onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                            className="bg-white rounded-2xl p-6 cursor-pointer shadow-sm hover:shadow-md transition-shadow overflow-hidden"
                        >
                            <motion.div layout className="flex justify-between items-center gap-4">
                                <h3 className="text-lg font-bold text-foreground">{faq.q}</h3>
                                <motion.div
                                    animate={{ rotate: activeIndex === i ? 45 : 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <Plus className="text-primary" />
                                </motion.div>
                            </motion.div>

                            <AnimatePresence>
                                {activeIndex === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                    >
                                        <p className="pt-4 text-muted-foreground leading-relaxed">
                                            {faq.a}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
