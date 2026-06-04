"use client";

import { motion } from "framer-motion";
import { Quote, TrendingDown, Clock, ShieldCheck } from "lucide-react";

const testimonials = [
    {
        name: "Roberto Vargas",
        role: "Gerente de Operaciones",
        company: "Mall Central",
        content: "Redujimos nuestros costos de mantenimiento de cajeros automáticos en un 70%. La fluidez en las salidas durante los fines de semana pico es increíble.",
        metricIcon: TrendingDown,
        metricText: "-70% Costos de Mantenimiento"
    },
    {
        name: "Ana López",
        role: "Directora Administrativa",
        company: "Torre Empresarial",
        content: "Gestionar las plazas de nuestros inquilinos VIP ahora toma un par de clics en el dashboard. El sistema detecta las placas y asigna el lugar al instante.",
        metricIcon: Clock,
        metricText: "Gestión en Tiempo Real"
    },
    {
        name: "Martín Souza",
        role: "Propietario",
        company: "Red de Estacionamientos Sur",
        content: "La analítica predictiva nos permite ajustar tarifas dinámicas según la demanda. El ROI de la instalación de todo el hardware lo recuperamos en solo 8 meses.",
        metricIcon: ShieldCheck,
        metricText: "ROI en 8 Meses"
    }
];

export default function TestimonialsEnterprise() {
    return (
        <section   id="TestimonialsEnterprise" className="py-24 px-6 relative bg-spotfinder-bg border-t border-spotfinder-border/50">

            <div className="max-w-7xl mx-auto">

                <div className="text-center mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-spotfinder-cyan font-mono text-sm tracking-widest uppercase mb-4"
                    >
                        Casos de Éxito
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-spotfinder-text mb-6"
                    >
                        Validado por <span className="text-spotfinder-cyan">líderes de la industria</span>
                    </motion.h2>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {testimonials.map((test, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="bg-spotfinder-card/30 border border-spotfinder-border p-8 rounded-2xl flex flex-col hover:border-spotfinder-cyan/30 transition-colors group"
                        >
                            <Quote className="text-spotfinder-cyan/20 w-12 h-12 mb-6 group-hover:text-spotfinder-cyan/40 transition-colors" />

                            <p className="text-spotfinder-text text-lg leading-relaxed mb-8 flex-grow">
                                "{test.content}"
                            </p>

                            <div className="flex items-center gap-3 bg-spotfinder-bg border border-spotfinder-border p-3 rounded-lg mb-6">
                                <test.metricIcon className="text-spotfinder-cyan w-5 h-5" />
                                <span className="text-sm font-mono text-spotfinder-cyan font-bold">{test.metricText}</span>
                            </div>

                            <div className="border-t border-spotfinder-border/50 pt-4 flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-spotfinder-cyan/10 border border-spotfinder-cyan/30 flex items-center justify-center text-spotfinder-cyan font-bold font-mono text-sm uppercase">
                                    {test.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="text-spotfinder-text font-bold text-sm">{test.name}</p>
                                    <p className="text-spotfinder-muted text-xs">{test.role} • {test.company}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}