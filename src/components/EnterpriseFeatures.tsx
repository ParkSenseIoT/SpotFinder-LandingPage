"use client";

import { motion } from "framer-motion";
import { Eye, DoorOpen, SmartphoneNfc, FileSpreadsheet, Activity, Headset, Leaf } from "lucide-react";
import { Variants } from "framer-motion";
const beneficios = [
    { icon: Eye, title: "Visibilidad total", desc: "Mapa térmico en tiempo real de los espacios libres, ocupados y reservados." },
    { icon: DoorOpen, title: "Acceso automático", desc: "Reconocimiento de matrículas (ALPR) con latencia < 2 segundos para apertura." },
    { icon: SmartphoneNfc, title: "Pagos digitales", desc: "Cobros automatizados directamente a la app, eliminando el manejo de efectivo." },
    { icon: FileSpreadsheet, title: "Reportes financieros", desc: "Exportación de KPIs, ingresos diarios, y pronósticos de demanda con IA." },
    { icon: Activity, title: "Salud del sistema", desc: "Monitoreo del estado de las barreras y sensores. Alertas preventivas." },
    { icon: Headset, title: "Atención integrada", desc: "Intercomunicador digital y botón SOS en la app conectado a su caseta." },
    { icon: Leaf, title: "Operación sustentable", desc: "Elimine al 100% el uso de papel térmico (tickets) y reduzca emisiones de autos.", highlight: true },
];


const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: "easeInOut" as const
        }
    }
};
export default function EnterpriseFeatures() {
    return (
        <section id="features" className="py-24 px-6 relative bg-spotfinder-bg">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-spotfinder-cyan/5 blur-[150px] pointer-events-none -z-10" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-spotfinder-cyan font-mono text-sm tracking-widest uppercase mb-4"
                    >
                        La Solución Operativa
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-spotfinder-text mb-6 leading-tight"
                    >
                        Digitalizamos cada rincón de su <span className="text-spotfinder-cyan drop-shadow-[0_0_10px_rgba(1,242,242,0.3)]">estacionamiento</span>
                    </motion.h2>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                >
                    {beneficios.map((item, i) => (
                        <motion.div
                            key={i}
                            variants={itemVariants}
                            className={`h-full p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden group ${
                                item.highlight
                                    ? 'bg-spotfinder-cyan/10 border-spotfinder-cyan shadow-[0_0_20px_rgba(1,242,242,0.15)] hover:shadow-[0_0_30px_rgba(1,242,242,0.3)] hover:-translate-y-1'
                                    : 'bg-spotfinder-card/50 border-spotfinder-border hover:border-spotfinder-cyan/40 hover:bg-spotfinder-card hover:-translate-y-1'
                            }`}
                        >
                            {item.highlight && (
                                <div className="absolute inset-0 bg-gradient-to-tr from-spotfinder-cyan/5 to-transparent pointer-events-none"></div>
                            )}
                            <item.icon className={`w-8 h-8 mb-5 ${item.highlight ? 'text-spotfinder-cyan' : 'text-spotfinder-muted group-hover:text-spotfinder-cyan transition-colors'}`} />
                            <h3 className="text-lg font-bold text-spotfinder-text mb-3">{item.title}</h3>
                            <p className="text-sm text-spotfinder-muted leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}