"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, BarChart3, Video, Users, Settings, LayoutDashboard } from "lucide-react";

export default function HeroEnterprise() {
    return (
        <section className="relative overflow-hidden min-h-screen flex items-center pt-24 pb-12">

            {/* 1. IMAGEN DE FONDO (Infraestructura Corporativa oscura) */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')"
                }}
            />

            {/* 2. OVERLAY OSCURO */}
            <div className="absolute inset-0 bg-spotfinder-bg/90 lg:bg-gradient-to-r lg:from-spotfinder-bg lg:via-spotfinder-bg/90 lg:to-spotfinder-bg/70 backdrop-blur-sm z-0" />

            {/* 3. CONTENIDO PRINCIPAL */}
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center w-full relative z-10">

                {/* COLUMNA IZQUIERDA: TEXTO */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="text-center lg:text-left pt-10"
                >
                    <h1 className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-extrabold text-spotfinder-text leading-tight mb-6 drop-shadow-xl">
                        Control total de su estacionamiento.<br className="hidden xl:block"/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-spotfinder-cyan to-blue-400">Sin tickets, sin fugas.</span>
                    </h1>

                    <p className="text-base sm:text-lg text-spotfinder-muted mb-10 max-w-xl mx-auto lg:mx-0 drop-shadow-md">
                        Convierta su infraestructura en un activo inteligente. Automatice los accesos con lectura de matrículas (ALPR), audite sus ingresos en vivo y reduzca costos operativos desde un panel centralizado.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                        <Link
                            href="#contacto"
                            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-spotfinder-cyan hover:bg-[#00d1d1] text-spotfinder-bg font-bold px-8 py-4 rounded-lg transition-all shadow-[0_0_20px_rgba(1,242,242,0.3)] hover:shadow-[0_0_30px_rgba(1,242,242,0.5)]"
                        >
                            Agendar Demo <ArrowRight size={20} />
                        </Link>
                        <Link
                            href="#about"
                            className="w-full sm:w-auto flex items-center justify-center bg-spotfinder-bg/60 backdrop-blur-md border border-spotfinder-border hover:border-spotfinder-cyan text-spotfinder-cyan font-semibold px-8 py-4 rounded-lg transition-colors"
                        >
                            <BarChart3 size={20} className="mr-2" /> Ver Plataforma
                        </Link>
                    </div>
                </motion.div>

                {/* COLUMNA DERECHA: DASHBOARD B2B HIPERREALISTA */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                    className="relative mx-auto w-full max-w-2xl lg:max-w-none flex flex-col justify-center drop-shadow-[0_30px_50px_rgba(0,0,0,0.8)]"
                >
                    {/* Ventana de SO (macOS dark theme style) */}
                    <div className="w-full bg-[#0a0a0a] rounded-xl border border-white/10 shadow-2xl overflow-hidden flex flex-col h-[520px]">

                        {/* Header de la ventana */}
                        <div className="h-10 bg-[#161616] border-b border-white/5 flex items-center px-4 justify-between shrink-0">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                                <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                            </div>
                            <div className="text-xs font-mono text-gray-500">os.spotfinder.io/dashboard</div>
                            <div className="w-10"></div>
                        </div>

                        {/* Cuerpo del Dashboard */}
                        <div className="flex flex-1 overflow-hidden">

                            {/* Sidebar */}
                            <div className="w-16 border-r border-white/5 bg-[#0f0f0f] flex flex-col items-center py-6 gap-8 shrink-0">
                                <div className="w-10 h-10 bg-spotfinder-cyan/10 text-spotfinder-cyan rounded-xl flex items-center justify-center border border-spotfinder-cyan/20 shadow-[0_0_15px_rgba(1,242,242,0.1)]"><LayoutDashboard size={20} /></div>
                                <div className="text-gray-600 hover:text-gray-300 transition-colors cursor-pointer"><Video size={20} /></div>
                                <div className="text-gray-600 hover:text-gray-300 transition-colors cursor-pointer"><Users size={20} /></div>
                                <div className="text-gray-600 hover:text-gray-300 transition-colors cursor-pointer"><Settings size={20} /></div>
                            </div>

                            {/* Área Principal */}
                            <div className="flex-1 bg-[#0a0a0a] p-4 sm:p-6 flex flex-col gap-6 overflow-hidden">

                                {/* Tarjetas KPI Superiores */}
                                <div className="grid grid-cols-3 gap-4 shrink-0">
                                    <div className="bg-[#161616] border border-white/5 p-4 rounded-xl">
                                        <p className="text-[10px] text-gray-400 uppercase tracking-wider">Ingresos (Hoy)</p>
                                        <p className="text-2xl font-bold text-white mt-1">$12,450</p>
                                        <p className="text-[10px] text-green-400 mt-1 font-mono">+14.2% vs ayer</p>
                                    </div>
                                    <div className="bg-[#161616] border border-white/5 p-4 rounded-xl">
                                        <p className="text-[10px] text-gray-400 uppercase tracking-wider">Ocupación</p>
                                        <div className="flex items-end justify-between mt-1">
                                            <p className="text-2xl font-bold text-white">85%</p>
                                            <p className="text-xs text-gray-500 mb-1">340/400</p>
                                        </div>
                                        <div className="w-full bg-gray-800 h-1.5 mt-2 rounded-full overflow-hidden">
                                            <div className="bg-spotfinder-cyan w-[85%] h-full shadow-[0_0_10px_#01f2f2]"></div>
                                        </div>
                                    </div>
                                    <div className="bg-[#161616] border border-white/5 p-4 rounded-xl">
                                        <p className="text-[10px] text-gray-400 uppercase tracking-wider">Lecturas ALPR</p>
                                        <p className="text-2xl font-bold text-white mt-1">1,204</p>
                                        <p className="text-[10px] text-spotfinder-cyan mt-1 font-mono">99.8% precisión</p>
                                    </div>
                                </div>

                                {/* Contenedor Dividido: Cámara y Tabla */}
                                <div className="flex-1 grid sm:grid-cols-2 gap-5 min-h-0">

                                    {/* Visualizador de Cámara ALPR Realista */}
                                    <div className="bg-[#161616] border border-white/5 rounded-xl flex flex-col overflow-hidden relative">
                                        <div className="px-4 py-2 border-b border-white/5 flex justify-between items-center bg-[#111]">
                                            <span className="text-xs text-gray-300 font-medium flex items-center gap-2"><Video size={14} className="text-spotfinder-cyan"/> CAM-01 ACCESO</span>
                                            <span className="flex items-center gap-2 text-[10px] text-red-400 font-mono"><span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span> REC</span>
                                        </div>
                                        <div className="flex-1 relative bg-black overflow-hidden group">

                                            {/* 1. Imagen de fondo */}
                                            <img
                                                src="/carro-ia.jpg"
                                                alt="Vehículo escaneado"
                                                className="w-full h-full object-cover object-top scale-[1.2] translate-y-[-5%] opacity-80 filter grayscale-[20%] contrast-125 brightness-110"
                                            />

                                            {/* 2. PLACA CREADA CON CSS (Más pequeña y texto ajustado) */}
                                            <div className="absolute top-[58%] left-1/2 -translate-x-1/2 bg-[#ececec] border-[1px] border-gray-400 text-black font-bold font-mono rounded-[2px] shadow-[inset_0_0_4px_rgba(0,0,0,0.3),0_4px_10px_rgba(0,0,0,0.8)] z-10 flex items-center justify-center w-[13%] h-[3.5%]">
                                                <span className="text-[6px] sm:text-[7px] tracking-[0.05em] whitespace-nowrap">XYZ-789</span>
                                            </div>

                                            {/* 3. Bounding Box (Escáner encuadrado exactamente a la placa) */}
                                            <div className="absolute top-[57.25%] left-1/2 -translate-x-1/2 w-[15%] h-[5%] border-[1px] border-spotfinder-cyan bg-spotfinder-cyan/10 shadow-[inset_0_0_15px_rgba(1,242,242,0.4)] overflow-hidden z-20">

                                                {/* Línea de escáner láser animada más fina */}
                                                <motion.div
                                                    animate={{ top: ["0%", "100%", "0%"] }}
                                                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                                    className="absolute left-0 right-0 h-[1.5px] bg-spotfinder-cyan shadow-[0_0_10px_#01f2f2]"
                                                />

                                                {/* Etiqueta flotante adherida al escáner (más pequeña) */}
                                                <span className="absolute -top-5 left-0 bg-spotfinder-cyan text-black text-[7px] font-bold px-1 py-0.5 rounded shadow-lg whitespace-nowrap">
                               ALPR: XYZ-789
                             </span>
                                            </div>

                                            {/* 4. Puntos de Tracking (Matemáticamente exactos a los bordes del recuadro de 15% x 5%) */}
                                            <div className="absolute top-[57.25%] left-[42.5%] w-1.5 h-1.5 bg-spotfinder-cyan rounded-full z-30 -translate-x-1/2 -translate-y-1/2"></div>
                                            <div className="absolute top-[57.25%] right-[42.5%] w-1.5 h-1.5 bg-spotfinder-cyan rounded-full z-30 translate-x-1/2 -translate-y-1/2"></div>
                                            <div className="absolute top-[62.25%] left-[42.5%] w-1.5 h-1.5 bg-spotfinder-cyan rounded-full z-30 -translate-x-1/2 translate-y-1/2"></div>
                                            <div className="absolute top-[62.25%] right-[42.5%] w-1.5 h-1.5 bg-spotfinder-cyan rounded-full z-30 translate-x-1/2 translate-y-1/2"></div>

                                            {/* 5. HUD elements (Retícula apuntando al centro exacto Y=59.75%) */}
                                            <div className="absolute top-[59.75%] left-0 w-full h-[1px] bg-spotfinder-cyan/40 z-0"></div>
                                            <div className="absolute top-0 left-1/2 w-[1px] h-full bg-spotfinder-cyan/40 z-0"></div>
                                        </div>
                                    </div>

                                    {/* Tabla de Datos de Actividad Reciente */}
                                    <div className="bg-[#161616] border border-white/5 rounded-xl flex flex-col overflow-hidden">
                                        <div className="px-4 py-3 border-b border-white/5 bg-[#111]">
                                            <span className="text-xs text-gray-300 font-medium uppercase tracking-wider">Flujo de Vehículos</span>
                                        </div>
                                        <div className="flex-1 overflow-auto">
                                            <table className="w-full text-left border-collapse">
                                                <thead>
                                                <tr className="border-b border-white/5 text-[10px] text-gray-500 uppercase tracking-wider bg-[#141414]">
                                                    <th className="font-normal p-3">Placa</th>
                                                    <th className="font-normal p-3">Hora</th>
                                                    <th className="font-normal p-3">Estado</th>
                                                </tr>
                                                </thead>
                                                <tbody className="text-xs text-gray-300">
                                                <tr className="border-b border-white/5 bg-spotfinder-cyan/5">
                                                    <td className="p-3 font-mono text-spotfinder-cyan">XYZ-789</td>
                                                    <td className="p-3 text-gray-500">18:49:00</td>
                                                    <td className="p-3"><span className="bg-green-500/10 border border-green-500/20 text-green-400 px-2 py-1 rounded text-[10px]">Permitido</span></td>
                                                </tr>
                                                <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                                    <td className="p-3 font-mono">ABC-123</td>
                                                    <td className="p-3 text-gray-500">18:47:12</td>
                                                    <td className="p-3"><span className="bg-green-500/10 border border-green-500/20 text-green-400 px-2 py-1 rounded text-[10px]">Permitido</span></td>
                                                </tr>
                                                <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                                    <td className="p-3 font-mono">DEF-456</td>
                                                    <td className="p-3 text-gray-500">18:45:30</td>
                                                    <td className="p-3"><span className="bg-gray-500/10 border border-gray-500/20 text-gray-400 px-2 py-1 rounded text-[10px]">Salida</span></td>
                                                </tr>
                                                <tr className="hover:bg-white/5 transition-colors">
                                                    <td className="p-3 font-mono">GHI-789</td>
                                                    <td className="p-3 text-gray-500">18:42:05</td>
                                                    <td className="p-3"><span className="bg-red-500/10 border border-red-500/20 text-red-400 px-2 py-1 rounded text-[10px]">Rechazado</span></td>
                                                </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}