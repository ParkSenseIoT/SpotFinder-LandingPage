"use client";

import { motion } from "framer-motion";
import { Activity, LayoutDashboard, ShieldAlert, Users, TrendingUp } from "lucide-react";

export default function AboutProduct() {
    return (
        <section id="about" className="py-24 relative overflow-hidden bg-spotfinder-card/30 border-y border-spotfinder-border/50">
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center w-full relative z-10">

                {/* Columna de Texto: Descripción del Producto */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <p className="text-spotfinder-cyan font-mono text-sm tracking-widest uppercase mb-4 flex items-center gap-2">
                        <LayoutDashboard size={16} /> Sobre el Producto
                    </p>
                    <h2 className="text-3xl md:text-5xl font-bold text-spotfinder-text mb-6 leading-tight">
                        El cerebro detrás de <br /> su infraestructura.
                    </h2>
                    <p className="text-spotfinder-muted text-lg mb-8 leading-relaxed">
                        SpotFinder Enterprise no es solo un software; es una torre de control. Conectamos los sensores IoT, las cámaras ALPR y las barreras físicas directamente a un Dashboard en la nube accesible desde cualquier lugar.
                    </p>

                    <div className="space-y-6">
                        {[
                            { icon: Activity, title: "Monitoreo en Vivo", desc: "Vea exactamente qué cajones están ocupados y el tiempo promedio de estancia." },
                            { icon: TrendingUp, title: "Analítica de Ingresos", desc: "Reportes automatizados de pagos procesados desde la app de los conductores." },
                            { icon: ShieldAlert, title: "Alertas Preventivas", desc: "Reciba notificaciones si una cámara falla o si hay un incidente de seguridad (Botón SOS)." },
                        ].map((item, index) => (
                            <div key={index} className="flex gap-4 items-start group">
                                <div className="w-12 h-12 rounded-lg bg-spotfinder-bg border border-spotfinder-border flex items-center justify-center shrink-0 group-hover:border-spotfinder-cyan transition-colors">
                                    <item.icon className="text-spotfinder-cyan" size={20} />
                                </div>
                                <div>
                                    <h4 className="text-spotfinder-text font-bold text-lg">{item.title}</h4>
                                    <p className="text-spotfinder-muted text-sm mt-1">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Columna Visual: MOCKUP DEL DASHBOARD */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="relative w-full"
                >
                    {/* Contenedor principal del Dashboard */}
                    <div className="w-full aspect-[4/3] bg-[#0B1110] border border-spotfinder-cyan/30 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6),inset_0_0_30px_rgba(1,242,242,0.05)] overflow-hidden flex">

                        {/* Sidebar del Dashboard */}
                        <div className="w-16 sm:w-48 h-full bg-spotfinder-bg border-r border-spotfinder-border p-4 flex flex-col gap-6">
                            <div className="w-8 h-8 rounded bg-spotfinder-cyan/20 border border-spotfinder-cyan flex items-center justify-center mb-4">
                                <span className="text-spotfinder-cyan font-bold text-xs">SF</span>
                            </div>
                            <div className="w-full h-8 bg-spotfinder-cyan/10 rounded border border-spotfinder-cyan/50 hidden sm:flex items-center px-3 text-spotfinder-cyan text-xs font-mono">Overview</div>
                            <div className="w-full h-8 bg-transparent hover:bg-spotfinder-card rounded hidden sm:flex items-center px-3 text-spotfinder-muted text-xs">Analytics</div>
                            <div className="w-full h-8 bg-transparent hover:bg-spotfinder-card rounded hidden sm:flex items-center px-3 text-spotfinder-muted text-xs">Hardware</div>
                            <div className="w-full h-8 bg-transparent hover:bg-spotfinder-card rounded hidden sm:flex items-center px-3 text-spotfinder-muted text-xs">Settings</div>
                        </div>

                        {/* Main Content del Dashboard */}
                        <div className="flex-1 p-6 flex flex-col gap-6">

                            {/* Header Top */}
                            <div className="flex justify-between items-center border-b border-spotfinder-border pb-4">
                                <h3 className="text-spotfinder-text font-bold text-lg">Plaza Central</h3>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_#22c55e]"></div>
                                    <span className="text-xs text-spotfinder-muted font-mono">Sistema Online</span>
                                </div>
                            </div>

                            {/* KPIs Cards */}
                            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                                <div className="bg-spotfinder-bg border border-spotfinder-border p-4 rounded-xl">
                                    <p className="text-[10px] text-spotfinder-muted uppercase tracking-wider mb-1">Ocupación</p>
                                    <p className="text-2xl font-bold text-spotfinder-text">84<span className="text-spotfinder-cyan text-sm">%</span></p>
                                </div>
                                <div className="bg-spotfinder-bg border border-spotfinder-cyan/40 shadow-[0_0_15px_rgba(1,242,242,0.1)] p-4 rounded-xl relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-16 h-16 bg-spotfinder-cyan/10 rounded-full blur-xl"></div>
                                    <p className="text-[10px] text-spotfinder-muted uppercase tracking-wider mb-1">Ingresos Hoy</p>
                                    <p className="text-2xl font-bold text-spotfinder-cyan">$4,250</p>
                                </div>
                                <div className="hidden lg:block bg-spotfinder-bg border border-spotfinder-border p-4 rounded-xl">
                                    <p className="text-[10px] text-spotfinder-muted uppercase tracking-wider mb-1">Cámaras Activas</p>
                                    <p className="text-2xl font-bold text-spotfinder-text">24<span className="text-spotfinder-muted text-sm">/24</span></p>
                                </div>
                            </div>

                            {/* Chart Simulado */}
                            <div className="flex-1 bg-spotfinder-bg border border-spotfinder-border rounded-xl p-4 flex flex-col justify-end relative">
                                <p className="absolute top-4 left-4 text-xs font-mono text-spotfinder-muted">Tráfico en Tiempo Real</p>

                                {/* Barras del gráfico generadas por CSS */}
                                <div className="flex items-end justify-between h-24 gap-2 px-2">
                                    {[40, 60, 45, 80, 50, 90, 70, 100].map((height, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ height: 0 }}
                                            whileInView={{ height: `${height}%` }}
                                            transition={{ duration: 0.8, delay: i * 0.1 }}
                                            className={`w-full rounded-t-sm ${i === 7 ? 'bg-spotfinder-cyan shadow-[0_0_10px_rgba(1,242,242,0.5)]' : 'bg-spotfinder-border'}`}
                                        ></motion.div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}