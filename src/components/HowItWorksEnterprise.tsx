"use client";

import { motion } from "framer-motion";
import { Search, Wifi, Users, LineChart } from "lucide-react";

const steps = [
    {
        icon: Search,
        title: "Auditoría e Instalación",
        desc: "Nuestros ingenieros colocan cámaras ALPR y sensores Edge IoT compatibles con el 95% de las barreras actuales. Todo sin detener su operatividad."
    },
    {
        icon: Wifi,
        title: "Conexión a la Nube",
        desc: "Sincronizamos el hardware físico con su Dashboard administrativo mediante protocolos encriptados, asegurando que los datos fluyan en tiempo real."
    },
    {
        icon: Users,
        title: "Onboarding Híbrido",
        desc: "Sus usuarios comienzan a descargar la app. Mantenemos lectores QR en sus tótems actuales para garantizar una transición suave de papel a digital."
    },
    {
        icon: LineChart,
        title: "Operación Basada en Datos",
        desc: "El sistema toma el control. Usted monitorea la salud del hardware, analiza picos de ocupación y optimiza la rentabilidad desde su panel."
    }
];

export default function HowItWorksEnterprise() {
    return (
        <section className="py-24 bg-spotfinder-card/20 relative overflow-hidden border-t border-spotfinder-border/50">
            <div className="max-w-6xl mx-auto px-6 relative z-10">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <p className="text-spotfinder-cyan font-mono text-sm tracking-widest uppercase mb-4">Despliegue Técnico</p>
                    <h2 className="text-3xl md:text-5xl font-bold text-spotfinder-text mb-6">
                        Transición en <span className="text-transparent bg-clip-text bg-gradient-to-r from-spotfinder-text to-spotfinder-cyan">4 pasos simples</span>
                    </h2>
                    <p className="text-lg text-spotfinder-muted max-w-2xl mx-auto">
                        Actualizar su infraestructura no tiene por qué ser un dolor de cabeza. Nuestro equipo se encarga del proceso de principio a fin.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                            className="relative bg-spotfinder-bg p-6 rounded-2xl border border-spotfinder-border hover:border-spotfinder-cyan/50 transition-colors group flex flex-col h-full"
                        >
                            {/* Número de fondo tipo marca de agua */}
                            <div className="absolute -top-4 -right-2 text-8xl font-bold font-mono text-spotfinder-card opacity-50 pointer-events-none transition-all group-hover:text-spotfinder-cyan/10">
                                0{index + 1}
                            </div>

                            <div className="w-12 h-12 rounded-xl bg-spotfinder-card border border-spotfinder-border flex items-center justify-center text-spotfinder-cyan mb-6 relative z-10 group-hover:bg-spotfinder-cyan group-hover:text-spotfinder-bg transition-all shadow-[0_0_15px_rgba(1,242,242,0.1)] group-hover:shadow-[0_0_20px_rgba(1,242,242,0.4)]">
                                <step.icon size={24} />
                            </div>

                            <h3 className="font-bold text-xl text-spotfinder-text mb-3 relative z-10">{step.title}</h3>
                            <p className="text-spotfinder-muted text-sm leading-relaxed relative z-10 flex-grow">{step.desc}</p>

                            {/* Conector visual (solo visible en escritorio entre tarjetas) */}
                            {index < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-12 -right-3 w-6 border-t-2 border-dashed border-spotfinder-border z-0"></div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}