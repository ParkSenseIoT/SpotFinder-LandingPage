"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
    {
        q: "¿Qué pasa si mi celular se queda sin batería?",
        a: "¡No hay problema! El acceso y salida funcionan mediante cámaras que leen tu placa (ALPR). El sistema registrará tu salida y hará el cobro en la nube automáticamente, sin necesidad de que abras la app."
    },
    {
        q: "¿Es seguro vincular mi tarjeta?",
        a: "Totalmente. Utilizamos pasarelas de pago certificadas con PCI-DSS Nivel 1. SpotFinder no almacena los datos sensibles de tu tarjeta, solo un token cifrado para autorizar pagos."
    },
    {
        q: "¿Dónde puedo usar SpotFinder?",
        a: "Puedes verificar los recintos asociados (malls, oficinas, aeropuertos) directamente en el mapa interactivo dentro de la aplicación. Agregamos nuevos recintos cada mes."
    },
    {
        q: "¿Puedo pedir factura electrónica?",
        a: "Sí, en la sección de tu perfil puedes configurar tus datos fiscales. Tras cada cobro, la factura electrónica (XML/PDF) se generará y enviará a tu correo automáticamente."
    },
    {
        q: "¿Qué ocurre si la cámara está sucia o no lee mi placa?",
        a: "Puedes generar un código QR dinámico desde la app y escanearlo en el tótem de la barrera. Como plan C, tienes un botón SOS en la app para hablar con la caseta de control al instante."
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="faq" className="py-24 px-6 bg-spotfinder-card/20 border-t border-spotfinder-border/50">
            <div className="max-w-3xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-spotfinder-text mb-4">Preguntas Frecuentes</h2>
                    <p className="text-spotfinder-muted text-lg">Todo lo que necesitas saber sobre nuestra tecnología.</p>
                </motion.div>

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
                                className={`border rounded-xl overflow-hidden transition-colors duration-300 ${isOpen ? 'border-spotfinder-cyan bg-spotfinder-cyan/5 shadow-[0_0_15px_rgba(1,242,242,0.1)]' : 'border-spotfinder-border bg-spotfinder-card/50 hover:border-spotfinder-cyan/30'}`}
                            >
                                <button
                                    onClick={() => setOpenIndex(isOpen ? null : index)}
                                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                                >
                  <span className={`font-semibold text-base md:text-lg transition-colors ${isOpen ? 'text-spotfinder-cyan' : 'text-spotfinder-text'}`}>
                    {faq.q}
                  </span>
                                    <ChevronDown
                                        className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180 text-spotfinder-cyan' : 'text-spotfinder-muted'}`}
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
                                            <div className="px-6 pb-5 text-spotfinder-muted leading-relaxed border-t border-spotfinder-cyan/10 pt-4 mt-2">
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