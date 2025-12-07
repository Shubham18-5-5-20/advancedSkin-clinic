import Image from "next/image";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import About from "@/components/About";
import Services from "@/components/Services";
import Results from "@/components/Results";
import Reviews from "@/components/Reviews";
import Testimonials from "@/components/Testimonials";
import Journey from "@/components/Journey";
import Info from "@/components/Info";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      <Navbar />
      <Hero />
      <Highlights />
      <About />
      <Services />
      <Results />
      <Reviews />
      <Testimonials />
      <Journey />
      <Info />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
