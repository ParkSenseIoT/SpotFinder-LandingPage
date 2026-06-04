"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ServerCrash } from "lucide-react";

const faqs = [
    {
        q: "¿SpotFinder es compatible con mis barreras actuales?",
        a: "Sí. Nuestro módulo Edge IoT es agnóstico. Se integra mediante relés secos al 95% de los sistemas de barreras vehiculares del mercado (Magnetic, FAAC, CAME, etc.) sin necesidad de reemplazar el motor físico."
    },
    {
        q: "¿Qué sucede si hay una caída de Internet?",
        a: "Contamos con arquitectura Offline-First. Las cámaras ALPR procesan las matrículas de forma local (Edge Computing) y el módulo físico guarda en caché las aperturas. Cuando la red se restablece, sincroniza todos los datos con el Dashboard en la nube."
    },
    {
        q: "¿Puedo mantener un modelo híbrido (Tickets físicos + App)?",
        a: "Por supuesto. Especialmente durante la fase de transición, configuramos nuestros tótems para que emitan tickets a los usuarios que aún no tienen la app, mientras que la cámara ALPR levanta la barrera automáticamente para los usuarios registrados."
    },
    {
        q: "¿Quién se encarga del mantenimiento de las cámaras?",
        a: "Bajo nuestro esquema 'Hardware-as-a-Service' (HaaS), SpotFinder asume la garantía, monitoreo remoto y mantenimiento correctivo de las cámaras y sensores. Si un equipo falla, nuestro equipo técnico lo reemplaza sin costo adicional."
    },
    {
        q: "¿Cómo recibimos el dinero de los pagos móviles?",
        a: "Los fondos procesados a través de la app se liquidan semanal o mensualmente (según el acuerdo comercial) directamente en la cuenta bancaria de su empresa, adjuntando un reporte financiero detallado exportable al ERP de su elección."
    }
];

export default function FAQEnterprise() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="faq" className="py-24 px-6 bg-spotfinder-card/10 border-t border-spotfinder-border/50 relative">
            <div className="absolute left-0 bottom-0 w-full h-[1px] bg-gradient-to-r from-transparent via-spotfinder-cyan/30 to-transparent"></div>

            <div className="max-w-4xl mx-auto">
                <div className="flex flex-col md:flex-row items-center md:items-end justify-between mb-16 gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-center md:text-left"
                    >
                        <p className="text-spotfinder-cyan font-mono text-sm tracking-widest uppercase mb-4">Información Técnica</p>
                        <h2 className="text-3xl md:text-4xl font-bold text-spotfinder-text">Preguntas Frecuentes B2B</h2>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-2 bg-spotfinder-card border border-spotfinder-border px-4 py-2 rounded-lg"
                    >
                        <ServerCrash size={16} className="text-spotfinder-cyan" />
                        <span className="text-xs text-spotfinder-muted font-mono">SLA Garantizado: 99.9% Uptime</span>
                    </motion.div>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className={`border rounded-xl overflow-hidden transition-colors duration-300 ${isOpen ? 'border-spotfinder-cyan bg-spotfinder-cyan/5 shadow-[0_0_15px_rgba(1,242,242,0.1)]' : 'border-spotfinder-border bg-spotfinder-card/40 hover:border-spotfinder-cyan/30'}`}
                            >
                                <button
                                    onClick={() => setOpenIndex(isOpen ? null : index)}
                                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                                >
                  <span className={`font-semibold text-base md:text-lg transition-colors pr-8 ${isOpen ? 'text-spotfinder-cyan' : 'text-spotfinder-text'}`}>
                    {faq.q}
                  </span>
                                    <ChevronDown
                                        className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-spotfinder-cyan' : 'text-spotfinder-muted'}`}
                                    />
                                </button>
                                <AnimatePresence>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <div className="px-6 pb-5 text-spotfinder-muted leading-relaxed border-t border-spotfinder-cyan/10 pt-4 mt-2 text-sm md:text-base">
                                                {faq.a}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}