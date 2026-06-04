"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Star, ThumbsUp, ThumbsDown, MoreVertical, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
    {
        id: 1,
        name: "Carlos M.",
        date: "12 de Agosto de 2026",
        content: "Literalmente me salvó 15 minutos en el mall hoy. Entré, vi en la app dónde había sitio y me estacioné directo. La barrera se abrió sola. Brutal.",
        rating: 5,
        version: "2.0.1",
        helpful: 42,
    },
    {
        id: 2,
        name: "Laura S.",
        date: "28 de Julio de 2026",
        content: "Amo no tener que lidiar con los tickets de papel. Simplemente salgo con mi auto y me llega el recibo digital al celular. Cobro exacto y sin fallas.",
        rating: 5,
        version: "2.0.0",
        helpful: 18,
    },
    {
        id: 3,
        name: "Roberto F.",
        date: "15 de Julio de 2026",
        content: "Funciona perfecto. Añadí el auto de mi esposa también y podemos gestionar todo desde una misma cuenta. Muy tecnológica, aunque la primera vez dudé.",
        rating: 4,
        version: "1.9.8",
        helpful: 5,
    },
    {
        id: 4,
        name: "Elena R.",
        date: "02 de Junio de 2026",
        content: "La app es súper intuitiva y rápida. La barrera me detectó rapidísimo, casi sin tener que frenar el coche. Excelente integración IoT.",
        rating: 5,
        version: "1.9.5",
        helpful: 27,
    },
    {
        id: 5,
        name: "Martín D.",
        date: "18 de Mayo de 2026",
        content: "La función de mapa en vivo es una locura. Ves exactamente qué cajón está en verde antes de siquiera doblar en el pasillo. Muy recomendada.",
        rating: 5,
        version: "1.9.5",
        helpful: 34,
    },
    {
        id: 6,
        name: "Sofía T.",
        date: "04 de Mayo de 2026",
        content: "Tuve un problema vinculando mi tarjeta al principio, pero el soporte me ayudó en 5 minutos. Desde entonces, entrar y salir del edificio es un placer.",
        rating: 4,
        version: "1.9.2",
        helpful: 12,
    },
    {
        id: 7,
        name: "Diego V.",
        date: "22 de Abril de 2026",
        content: "El botón SOS me dio mucha tranquilidad cuando se me bajó la batería en el nivel -3. Presioné en la app y el guardia llegó en minutos. Gran sistema.",
        rating: 5,
        version: "1.9.0",
        helpful: 56,
    },
    {
        id: 8,
        name: "Valeria N.",
        date: "10 de Abril de 2026",
        content: "Cero fricción. Adiós a buscar monedas o hacer cola en el cajero automático del centro comercial. El futuro ya está aquí.",
        rating: 5,
        version: "1.9.0",
        helpful: 89,
    }
];

export default function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(1); // 1 para derecha, -1 para izquierda

    // Pasar al siguiente testimonio
    const nextTestimonial = () => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    // Pasar al testimonio anterior
    const prevTestimonial = () => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
    };

    // Auto-play del carrusel cada 5 segundos
    useEffect(() => {
        const timer = setInterval(() => {
            nextTestimonial();
        }, 5000);
        return () => clearInterval(timer);
    }, [currentIndex]);

    // Variantes de animación con tipado correcto
    const variants: Variants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 300 : -300,
            opacity: 0,
            scale: 0.9,
        }),
        center: {
            x: 0,
            opacity: 1,
            scale: 1,
            transition: { duration: 0.5, ease: "easeOut" } as const
        },
        exit: (direction: number) => ({
            x: direction < 0 ? 300 : -300,
            opacity: 0,
            scale: 0.9,
            transition: { duration: 0.5, ease: "easeIn" } as const
        })
    };

    // Calculamos los índices visibles (mostramos 1 en móvil, 2 o 3 en pantallas grandes visualmente simulados)
    // Para hacerlo perfecto en móvil y escritorio, mostraremos 1 tarjeta centrada grande que parezca la app store
    const activeTestimonial = testimonials[currentIndex];

    return (
        <section className="py-24 px-6 relative border-t border-spotfinder-border/50 bg-spotfinder-bg overflow-hidden">

            {/* Brillo de fondo sutil */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-spotfinder-cyan/5 blur-[120px] pointer-events-none -z-10" />

            <div className="max-w-4xl mx-auto relative z-10">
                <div className="text-center mb-12">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-spotfinder-cyan font-mono text-sm tracking-widest uppercase mb-4"
                    >
                        Reseñas Destacadas
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-spotfinder-text mb-6"
                    >
                        Calificación General: <span className="text-spotfinder-cyan">4.9</span>
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="flex justify-center gap-1 text-spotfinder-cyan drop-shadow-[0_0_8px_rgba(1,242,242,0.6)] mb-2"
                    >
                        {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={28} />)}
                    </motion.div>
                    <p className="text-spotfinder-muted font-mono text-sm">Basado en 1,230 opiniones en Google Play</p>
                </div>

                {/* Carrusel de Testimonios */}
                <div className="relative h-[380px] sm:h-[320px] md:h-[280px] w-full flex items-center justify-center">

                    <AnimatePresence custom={direction} mode="popLayout">
                        <motion.div
                            key={currentIndex}
                            custom={direction}
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            className="absolute w-full max-w-2xl bg-spotfinder-card/80 backdrop-blur-xl border border-spotfinder-border p-6 md:p-8 rounded-[2rem] shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
                        >
                            {/* Header estilo Play Store */}
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-4">
                                    {/* Avatar con la inicial */}
                                    <div className="w-12 h-12 rounded-full bg-spotfinder-cyan/10 border border-spotfinder-cyan/30 flex items-center justify-center text-spotfinder-cyan font-bold text-xl uppercase">
                                        {activeTestimonial.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="text-spotfinder-text font-bold text-lg leading-tight">{activeTestimonial.name}</p>
                                        <p className="text-spotfinder-muted text-xs font-mono">{activeTestimonial.date}</p>
                                    </div>
                                </div>
                                <button className="text-spotfinder-muted hover:text-spotfinder-cyan transition-colors">
                                    <MoreVertical size={20} />
                                </button>
                            </div>

                            {/* Estrellas y versión */}
                            <div className="flex items-center gap-3 mb-4">
                                <div className="flex gap-1 text-spotfinder-cyan">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            size={14}
                                            fill={i < activeTestimonial.rating ? "currentColor" : "none"}
                                            className={i < activeTestimonial.rating ? "text-spotfinder-cyan" : "text-spotfinder-border"}
                                        />
                                    ))}
                                </div>
                                <span className="text-spotfinder-muted text-xs font-mono bg-spotfinder-bg px-2 py-0.5 rounded-md border border-spotfinder-border">
                  v{activeTestimonial.version}
                </span>
                            </div>

                            {/* Contenido de la reseña */}
                            <p className="text-spotfinder-text/90 text-base md:text-lg leading-relaxed mb-6">
                                "{activeTestimonial.content}"
                            </p>

                            {/* Footer interactivo estilo Play Store */}
                            <div className="flex items-center justify-between border-t border-spotfinder-border/50 pt-4">
                                <p className="text-spotfinder-muted text-xs">
                                    A {activeTestimonial.helpful} personas les resultó útil
                                </p>
                                <div className="flex items-center gap-4 text-spotfinder-muted">
                                    <p className="text-xs hidden sm:block">¿Te resultó útil?</p>
                                    <button className="hover:text-spotfinder-cyan transition-colors"><ThumbsUp size={16} /></button>
                                    <button className="hover:text-spotfinder-cyan transition-colors"><ThumbsDown size={16} /></button>
                                </div>
                            </div>

                        </motion.div>
                    </AnimatePresence>

                </div>

                {/* Controles del Carrusel (Flechas y Puntos) */}
                <div className="flex items-center justify-center gap-6 mt-8">
                    <button
                        onClick={prevTestimonial}
                        className="w-10 h-10 rounded-full bg-spotfinder-card border border-spotfinder-border flex items-center justify-center text-spotfinder-cyan hover:bg-spotfinder-cyan/10 hover:border-spotfinder-cyan transition-all"
                    >
                        <ChevronLeft size={20} />
                    </button>

                    {/* Indicadores de puntos */}
                    <div className="flex gap-2">
                        {testimonials.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => {
                                    setDirection(i > currentIndex ? 1 : -1);
                                    setCurrentIndex(i);
                                }}
                                className={`h-2 rounded-full transition-all duration-300 ${
                                    i === currentIndex ? "w-6 bg-spotfinder-cyan shadow-[0_0_8px_rgba(1,242,242,0.8)]" : "w-2 bg-spotfinder-border hover:bg-spotfinder-muted"
                                }`}
                            />
                        ))}
                    </div>

                    <button
                        onClick={nextTestimonial}
                        className="w-10 h-10 rounded-full bg-spotfinder-card border border-spotfinder-border flex items-center justify-center text-spotfinder-cyan hover:bg-spotfinder-cyan/10 hover:border-spotfinder-cyan transition-all"
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>

            </div>
        </section>
    );
}