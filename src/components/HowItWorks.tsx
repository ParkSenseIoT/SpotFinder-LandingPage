"use client";

import { motion } from "framer-motion";
import { UserPlus, CarFront, Navigation, CreditCard } from "lucide-react";

const steps = [
    {
        icon: UserPlus,
        title: "Crea tu cuenta",
        description: "Descarga la app y registra la placa de tu vehículo junto con tu método de pago preferido bajo encriptación bancaria."
    },
    {
        icon: CarFront,
        title: "Llega sin detenerte",
        description: "Acércate a la entrada. Las cámaras IoT leen tu placa en milisegundos, validan tu perfil y abren la barrera al instante."
    },
    {
        icon: Navigation,
        title: "Navega a tu lugar",
        description: "La aplicación te muestra un mapa en vivo del recinto y te guía curva a curva hacia el espacio libre más cercano."
    },
    {
        icon: CreditCard,
        title: "Salida y cobro invisible",
        description: "Al salir, la barrera se abre sola. El cargo exacto por tu tiempo de estancia se realiza en segundo plano."
    }
];

export default function HowItWorks() {
    return (
        <section id="como-funciona" className="py-24 bg-spotfinder-card/30 relative overflow-hidden border-t border-spotfinder-border/50">
            <div className="max-w-5xl mx-auto px-6 relative z-10">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <p className="text-spotfinder-cyan font-mono text-sm tracking-widest uppercase mb-4">Proceso Automatizado</p>
                    <h2 className="text-3xl md:text-5xl font-bold text-spotfinder-text mb-6">
                        Sincronización en <span className="text-spotfinder-cyan drop-shadow-[0_0_10px_rgba(1,242,242,0.4)]">4 pasos</span>
                    </h2>
                    <p className="text-lg text-spotfinder-muted max-w-2xl mx-auto">
                        Olvídate de las máquinas de pago y los tickets de papel. Todo el proceso ocurre en segundo plano mientras tú conduces.
                    </p>
                </motion.div>

                {/* Contenedor de la línea de tiempo */}
                <div className="space-y-12 relative before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-[2px] before:bg-gradient-to-b before:from-spotfinder-cyan/10 before:via-spotfinder-cyan/50 before:to-spotfinder-cyan/10">

                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                            className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
                        >
                            {/* Icono Central / Conector */}
                            <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-spotfinder-bg bg-spotfinder-card text-spotfinder-cyan shadow-[0_0_15px_rgba(1,242,242,0.2)] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-all duration-300 group-hover:scale-110 group-hover:bg-spotfinder-cyan group-hover:text-spotfinder-bg">
                                <step.icon size={20} />
                            </div>

                            {/* Tarjeta de Contenido */}
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-spotfinder-bg p-6 md:p-8 rounded-2xl border border-spotfinder-border group-hover:border-spotfinder-cyan/40 transition-colors duration-300 shadow-xl relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-1 h-full bg-spotfinder-border group-hover:bg-spotfinder-cyan transition-colors duration-300"></div>
                                <div className="flex items-center gap-4 mb-3">
                                    <span className="text-spotfinder-cyan/50 font-mono text-xl font-bold group-hover:text-spotfinder-cyan transition-colors">0{index + 1}</span>
                                    <h3 className="font-bold text-xl text-spotfinder-text">{step.title}</h3>
                                </div>
                                <p className="text-spotfinder-muted leading-relaxed">{step.description}</p>
                            </div>
                        </motion.div>
                    ))}

                </div>
            </div>
        </section>
    );
}