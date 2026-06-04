"use client";

import { motion, Variants } from "framer-motion";
import { Zap, Map, SmartphoneNfc, ShieldCheck } from "lucide-react";

const features = [
    {
        icon: Zap,
        title: "Acceso sin contacto",
        description: "Nuestras cámaras ALPR leen tu placa en milisegundos. La barrera se abre automáticamente al llegar y al salir, sin bajar la ventana.",
    },
    {
        icon: Map,
        title: "Mapa de ocupación",
        description: "Visualiza en tiempo real los espacios disponibles. Olvídate de dar vueltas interminables buscando un lugar libre.",
    },
    {
        icon: SmartphoneNfc,
        title: "Pagos invisibles",
        description: "Vincula tu método de pago una sola vez. El cobro exacto se realiza automáticamente en tu celular al abandonar el recinto.",
    },
    {
        icon: ShieldCheck,
        title: "Seguridad y Control",
        description: "Recibe notificaciones en vivo sobre tu vehículo y utiliza el botón SOS para emergencias directas con la caseta de control.",
    }
];

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.2 }
    }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: "easeInOut"
        } as const
    }
};

export default function Features() {
    return (
        <section id="beneficios" className="py-24 px-6 relative border-t border-spotfinder-border/50">
            {/* Luz de fondo sutil */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-spotfinder-cyan/5 blur-[100px] pointer-events-none -z-10" />

            <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="text-spotfinder-cyan font-mono text-sm tracking-widest uppercase mb-4"
                    >
                        Ventajas del Sistema
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="text-4xl md:text-5xl font-bold text-spotfinder-text mb-6"
                    >
                        Estacionar nunca fue tan <span className="text-transparent bg-clip-text bg-gradient-to-r from-spotfinder-text to-spotfinder-cyan">fluido</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-spotfinder-muted"
                    >
                        Digitalizamos cada aspecto de la infraestructura para que recuperes tu tiempo y reduzcas el estrés al volante.
                    </motion.p>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid md:grid-cols-2 gap-6 lg:gap-8"
                >
                    {features.map((feat, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            className="group bg-spotfinder-card/50 backdrop-blur-sm p-8 rounded-3xl border border-spotfinder-border hover:border-spotfinder-cyan/50 hover:bg-spotfinder-card transition-all duration-500 shadow-lg hover:shadow-[0_10px_30px_rgba(1,242,242,0.1)] hover:-translate-y-1"
                        >
                            <div className="w-14 h-14 rounded-xl bg-spotfinder-bg border border-spotfinder-border flex items-center justify-center mb-6 group-hover:border-spotfinder-cyan/50 group-hover:bg-spotfinder-cyan/10 transition-colors duration-500 relative overflow-hidden">
                                <div className="absolute inset-0 bg-spotfinder-cyan/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
                                <feat.icon className="text-spotfinder-muted group-hover:text-spotfinder-cyan transition-colors duration-500 relative z-10" size={28} />
                            </div>
                            <h3 className="text-2xl font-bold text-spotfinder-text mb-3">{feat.title}</h3>
                            <p className="text-spotfinder-muted leading-relaxed">
                                {feat.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}