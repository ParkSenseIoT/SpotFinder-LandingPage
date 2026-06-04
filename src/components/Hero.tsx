"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Play, QrCode, MapPin, Navigation, CarFront } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative overflow-hidden min-h-screen flex items-center pt-20 pb-12">

            {/* 1. IMAGEN DE FONDO MÁS VISIBLE */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=2070&auto=format&fit=crop')"
                }}
            />

            {/* 2. OVERLAY MEJORADO (Más transparente a la derecha para revelar la imagen) */}
            <div className="absolute inset-0 bg-spotfinder-bg/50 lg:bg-gradient-to-r lg:from-spotfinder-bg/95 lg:via-spotfinder-bg/70 lg:to-spotfinder-bg/10 backdrop-blur-[2px] z-0" />

            {/* 3. CONTENIDO PRINCIPAL */}
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center w-full relative z-10">

                {/* COLUMNA DE TEXTO */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="text-center lg:text-left"
                >
                    {/* ETIQUETA ELIMINADA */}

                    <h1 className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-extrabold text-spotfinder-text leading-tight mb-4 drop-shadow-xl">
                        Estaciona sin colas, sin tickets y paga desde tu móvil
                    </h1>

                    <p className="text-base sm:text-lg text-spotfinder-muted mb-8 max-w-xl mx-auto lg:mx-0 drop-shadow-md">
                        SpotFinder convierte tu teléfono en tu llave maestra. Olvídate de buscar efectivo o perder tickets. El sistema te guía directamente a un espacio libre.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                        <Link
                            href="#descargar"
                            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-spotfinder-cyan hover:bg-[#00d1d1] text-spotfinder-bg font-bold px-8 py-4 rounded-lg transition-colors shadow-[0_0_20px_rgba(1,242,242,0.3)] hover:shadow-[0_0_30px_rgba(1,242,242,0.6)]"
                        >
                            <Play size={20} className="fill-current" />
                            Descargar App
                        </Link>
                        <Link
                            href="#beneficios"
                            className="w-full sm:w-auto flex items-center justify-center bg-spotfinder-bg/80 backdrop-blur-md border border-spotfinder-border hover:border-spotfinder-cyan text-spotfinder-cyan font-semibold px-8 py-4 rounded-lg transition-colors"
                        >
                            Conocer más
                        </Link>
                    </div>

                    <div className="mt-8 flex justify-center lg:justify-start hidden sm:flex">
                        <p className="text-sm text-spotfinder-muted flex items-center gap-2 bg-spotfinder-bg/80 border border-spotfinder-border backdrop-blur-md px-4 py-2 rounded-full">
                            <QrCode size={16} className="text-spotfinder-cyan" /> Escanea para descargar (V.2026)
                        </p>
                    </div>
                </motion.div>

                {/* COLUMNA VISUAL / MOCKUP EXPLÍCITO */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                    className="relative mx-auto w-full flex justify-center lg:justify-end"
                >
                    {/* Contenedor del celular con anchos controlados para evitar superposición */}
                    <div className="relative w-[280px] sm:w-[320px] h-[580px] bg-spotfinder-bg/70 backdrop-blur-xl border border-spotfinder-cyan/30 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_0_20px_rgba(1,242,242,0.1)] overflow-hidden flex flex-col items-center">

                        {/* Notch del teléfono */}
                        <div className="w-32 h-6 bg-spotfinder-bg border-b border-x border-spotfinder-cyan/30 rounded-b-3xl absolute top-0 z-30 shadow-md"></div>

                        {/* UI de la App (Mapa de Estacionamiento Claro) */}
                        <div className="w-full h-full relative p-5 pt-14 flex flex-col z-20">

                            {/* Header App */}
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-xl bg-spotfinder-cyan/10 border border-spotfinder-cyan/30 flex items-center justify-center shrink-0">
                                    <MapPin className="text-spotfinder-cyan w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="text-spotfinder-text font-bold text-sm leading-tight">Plaza Central</h3>
                                    <p className="text-xs text-spotfinder-cyan font-mono">Nivel 2 • 1 Espacio Libre</p>
                                </div>
                            </div>

                            {/* Mapa de Cajones de Estacionamiento (Top-Down View) */}
                            <div className="flex-1 w-full bg-spotfinder-card/80 rounded-2xl border border-spotfinder-border relative p-3 flex flex-col gap-2">

                                {/* Fila Superior de Estacionamientos */}
                                <div className="flex justify-between w-full h-24">
                                    {/* Cajón Ocupado */}
                                    <div className="w-[45%] h-full border-2 border-dashed border-spotfinder-border rounded-lg flex items-center justify-center bg-red-500/5 relative overflow-hidden">
                                        <CarFront className="text-red-500/40 w-10 h-10" />
                                    </div>

                                    {/* Cajón Libre (Destacado) */}
                                    <div className="w-[45%] h-full border-2 border-solid border-spotfinder-cyan bg-spotfinder-cyan/10 rounded-lg flex items-center justify-center relative shadow-[0_0_15px_rgba(1,242,242,0.2)]">
                                        <span className="text-spotfinder-cyan font-bold text-sm font-mono animate-pulse">LIBRE</span>
                                        <span className="absolute top-2 right-2 flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-spotfinder-cyan opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-spotfinder-cyan"></span>
                    </span>
                                    </div>
                                </div>

                                {/* Carril de circulación */}
                                <div className="w-full h-10 flex items-center justify-center relative">
                                    <div className="w-full border-t-2 border-dashed border-spotfinder-muted/20"></div>
                                    {/* Indicador de navegación simulado */}
                                    <motion.div
                                        animate={{ x: [-50, 50, -50] }}
                                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                        className="absolute w-4 h-4 bg-spotfinder-cyan rounded-full shadow-[0_0_10px_rgba(1,242,242,0.8)] border-2 border-spotfinder-bg"
                                    />
                                </div>

                                {/* Fila Inferior de Estacionamientos */}
                                <div className="flex justify-between w-full h-24">
                                    {/* Cajón Ocupado */}
                                    <div className="w-[45%] h-full border-2 border-dashed border-spotfinder-border rounded-lg flex items-center justify-center bg-red-500/5">
                                        <CarFront className="text-red-500/40 w-10 h-10" />
                                    </div>
                                    {/* Cajón Ocupado */}
                                    <div className="w-[45%] h-full border-2 border-dashed border-spotfinder-border rounded-lg flex items-center justify-center bg-red-500/5">
                                        <CarFront className="text-red-500/40 w-10 h-10" />
                                    </div>
                                </div>

                            </div>

                            {/* Botón de Acción Inferior de la App */}
                            <div className="mt-4 bg-spotfinder-card border border-spotfinder-cyan/30 p-4 rounded-2xl">
                                <div className="flex justify-between items-center mb-3">
                                    <div>
                                        <p className="text-[10px] text-spotfinder-muted font-mono uppercase tracking-wider">Tu lugar asignado</p>
                                        <p className="text-spotfinder-text font-bold text-lg">Cajón A-42</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-spotfinder-cyan font-bold text-lg">15m</p>
                                        <p className="text-[10px] text-spotfinder-muted font-mono">Distancia</p>
                                    </div>
                                </div>
                                <button className="w-full bg-spotfinder-cyan text-spotfinder-bg font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-[#00d1d1] transition-colors">
                                    <Navigation size={18} className="fill-current" /> Iniciar Ruta
                                </button>
                            </div>

                        </div>
                    </div>

                </motion.div>

            </div>
        </section>
    );
}