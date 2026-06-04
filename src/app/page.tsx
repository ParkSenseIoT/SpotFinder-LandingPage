import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function ConductoresPage() {
    return (
        <main className="min-h-screen bg-spotfinder-bg text-spotfinder-text">
            <Navbar />
            <div className="pt-20">
                <Hero />
                <Features />
                <HowItWorks />
                <Testimonials />
                <FAQ />
            </div>
            <Footer />
        </main>
    );
}