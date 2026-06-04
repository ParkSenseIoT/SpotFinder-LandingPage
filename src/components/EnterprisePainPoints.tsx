"use client";

import { motion } from "framer-motion";
import { Ticket, CarFront, CircleDollarSign, LineChart, Wrench, AlertTriangle } from "lucide-react";
import { Variants } from "framer-motion";
const dolores = [
    { icon: Ticket, title: "Pérdida de tickets y disputas", desc: "Usuarios molestos y tiempo administrativo perdido resolviendo validaciones manuales." },
    { icon: CarFront, title: "Congestión en barreras", desc: "Cuellos de botella en horas pico por sistemas de lectura lentos o fallos en máquinas." },
    { icon: CircleDollarSign, title: "Fugas de capital", desc: "Falta de trazabilidad exacta sobre los ingresos y el tiempo real de estancia." },
    { icon: LineChart, title: "Reportes manuales", desc: "Cierre de caja tedioso y dificultad para proyectar demanda por falta de datos." },
    { icon: Wrench, title: "Mantenimiento costoso", desc: "Reparación constante de dispensadores de tickets de papel y validadores físicos." },
    { icon: AlertTriangle, title: "Emergencias sin alerta", desc: "Incapacidad de responder rápido ante incidentes de vehículos dentro del recinto." },
];

const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: "easeOut"
        } as const // Esto asegura que el tipo sea literal
    }
} satisfies Variants;

export default function EnterprisePainPoints() {
    return (
        <section className="py-24 px-6 bg-spotfinder-bg border-y border-spotfinder-border/50">
            <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-red-400 font-mono text-sm tracking-widest uppercase mb-4"
                    >
                        El Problema Actual
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-spotfinder-text mb-6 leading-tight"
                    >
                        ¿Le resulta familiar alguna de estas <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">situaciones?</span>
                    </motion.h2>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {dolores.map((item, i) => (
                        <motion.div
                            key={i}
                            variants={itemVariants}
                            className="bg-spotfinder-card/30 p-8 rounded-2xl border border-spotfinder-border hover:border-red-500/30 hover:bg-spotfinder-card transition-colors group"
                        >
                            <item.icon className="w-10 h-10 text-spotfinder-muted group-hover:text-red-400 mb-6 transition-colors" />
                            <h3 className="text-xl font-bold text-spotfinder-text mb-3">{item.title}</h3>
                            <p className="text-spotfinder-muted leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}