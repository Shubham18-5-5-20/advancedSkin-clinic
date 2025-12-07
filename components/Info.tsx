"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Clock, Phone } from "lucide-react";

export default function Info() {
    const [showAlert, setShowAlert] = useState(true);

    return (
        <section id="info" className="py-24 bg-white relative">
            <div className="container mx-auto px-6">
                {/* Alert Banner */}
                <AnimatePresence>
                    {showAlert && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="bg-orange-50 border border-orange-100 rounded-xl p-4 mb-12 flex items-start justify-between gap-4"
                        >
                            <p className="text-sm text-orange-800 font-medium">
                                <span className="font-bold">Note:</span> The clinic will be closed on 20th & 21st October for Diwali.
                                For assistance, contact <a href="tel:9915822359" className="underline">99158 22359</a>.
                            </p>
                            <button onClick={() => setShowAlert(false)} className="text-orange-400 hover:text-orange-600">
                                <X size={18} />
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Info Card */}
                    <div className="bg-muted/30 p-8 rounded-3xl border border-gray-100 h-fit">
                        <h2 className="text-3xl font-bold text-foreground mb-8">Visit Us</h2>

                        <div className="space-y-8">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary shadow-sm shrink-0">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-foreground mb-1">Address</h3>
                                    <p className="text-muted-foreground">
                                        SCO 250, First & Second Floor,<br />
                                        Sector 44 C, Near Canara Bank,<br />
                                        Chandigarh – 160043
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-secondary-foreground shadow-sm shrink-0">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-foreground mb-1">Timings</h3>
                                    <p className="text-muted-foreground">
                                        11:00 AM – 7:00 PM<br />
                                        <span className="text-xs text-orange-500 font-medium">Closed on Sundays</span>
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-accent shadow-sm shrink-0">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-foreground mb-1">Contact</h3>
                                    <p className="text-muted-foreground">
                                        Call: <a href="tel:9915822359" className="hover:text-primary transition-colors">99158 22359</a><br />
                                        WhatsApp: <a href="https://wa.me/919855156250" className="hover:text-primary transition-colors">98551 56250</a>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map */}
                    <div className="h-[400px] lg:h-auto rounded-3xl overflow-hidden shadow-lg border border-gray-100 relative group">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.867543210987!2d76.768!3d30.718!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDQzJzA0LjgiTiA3NsKwNDYnMDQuOCJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            className="grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 pointer-events-none border-[16px] border-white/50 rounded-3xl" />
                    </div>
                </div>
            </div>
        </section>
    );
}
