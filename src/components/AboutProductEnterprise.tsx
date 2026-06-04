"use client";

import { motion } from "framer-motion";

export default function AboutProductEnterprise() {
    return (
        <section id="about" className="py-24 bg-spotfinder-bg border-y border-spotfinder-border/50">
            <div className="max-w-7xl mx-auto px-6">

                {/* Encabezado */}
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl font-bold text-spotfinder-text mb-6"
                    >
                        Conozca el ecosistema <span className="text-spotfinder-cyan">SpotFinder</span>
                    </motion.h2>
                    <p className="text-spotfinder-muted text-lg max-w-2xl mx-auto">
                        Vea nuestra tecnología en acción. Descubra cómo integramos hardware IoT y software en la nube para automatizar estacionamientos de alto flujo.
                    </p>
                </div>

                {/* Contenedor del Video (Responsivo) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="max-w-5xl mx-auto rounded-3xl overflow-hidden border border-spotfinder-border shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                >
                    <div className="relative pt-[56.25%]"> {/* Aspect ratio 16:9 */}
                        <iframe
                            className="absolute top-0 left-0 w-full h-full"
                            src="https://www.youtube.com/embed/YFuKMlNJYNA"
                            title="Demo SpotFinder Enterprise"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}