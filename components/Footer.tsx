import { Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-white py-16 border-t border-white/10">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-2">
                        <h3 className="text-2xl font-bold mb-6">Advanced Skin & Medicine Clinic</h3>
                        <p className="text-slate-400 max-w-sm mb-6">
                            A trusted name in dermatology and aesthetic medicine in Chandigarh.
                            Ethical, effective, and patient-centric care.
                        </p>
                        <div className="flex gap-4">
                            <SocialIcon icon={Instagram} />
                            <SocialIcon icon={Facebook} />
                            <SocialIcon icon={Twitter} />
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6 text-primary">Quick Links</h4>
                        <ul className="space-y-4 text-slate-400">
                            <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                            <li><a href="#services" className="hover:text-white transition-colors">Treatments</a></li>
                            <li><a href="#results" className="hover:text-white transition-colors">Real Results</a></li>
                            <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6 text-primary">Legal</h4>
                        <ul className="space-y-4 text-slate-400">
                            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Disclaimer</a></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 text-center text-slate-500 text-sm">
                    © {new Date().getFullYear()} Advanced Skin & Medicine Clinic. All rights reserved.
                </div>
            </div>
        </footer>
    );
}

function SocialIcon({ icon: Icon }: { icon: any }) {
    return (
        <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
            <Icon size={20} />
        </a>
    );
}
