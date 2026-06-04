"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
    const [mounted, setMounted] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => setMounted(true), []);

    const navLinks = [
        { name: "Solución", href: "#solucion" },
        { name: "Beneficios", href: "#beneficios" },
        { name: "FAQ", href: "#faq" },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="fixed top-0 w-full z-50 bg-spotfinder-bg/80 backdrop-blur-xl border-b border-spotfinder-border/50 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">

                    {/* Logo Animado (Texto com Efeito Glow) */}
                    <Link href="/" className="flex items-center">
                        <motion.span
                            animate={{
                                filter: [
                                    "drop-shadow(0px 0px 2px rgba(1,242,242,0.2))",
                                    "drop-shadow(0px 0px 12px rgba(1,242,242,0.9))",
                                    "drop-shadow(0px 0px 2px rgba(1,242,242,0.2))"
                                ]
                            }}
                            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                            className="text-2xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-spotfinder-text to-spotfinder-cyan"
                        >
                            SpotFinder
                        </motion.span>
                    </Link>

                    {/* Enlaces de Escritorio */}
                    <div className="hidden md:flex items-center space-x-10">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="relative text-sm font-mono tracking-widest text-spotfinder-muted uppercase group"
                            >
                <span className="group-hover:text-spotfinder-cyan transition-colors duration-300">
                  {link.name}
                </span>
                                {/* Línea de neón animada al hacer hover */}
                                <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-spotfinder-cyan transition-all duration-300 group-hover:w-full shadow-[0_0_8px_rgba(1,242,242,0.8)]"></span>
                            </Link>
                        ))}
                    </div>

                    {/* CTA Desktop */}
                    <div className="hidden md:flex items-center space-x-4">
                        {mounted && (
                            <Link
                                href="/enterprise"
                                className="relative flex items-center gap-2 overflow-hidden px-6 py-2.5 border border-spotfinder-border hover:border-spotfinder-cyan bg-spotfinder-card text-spotfinder-text font-mono text-sm uppercase tracking-wider group transition-all"
                            >
                                {/* Barra lateral cian que se desliza */}
                                <span className="absolute left-0 w-1 h-full bg-spotfinder-cyan transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></span>
                                <span className="relative z-10 group-hover:text-spotfinder-cyan transition-colors">Para empresas</span>
                                <ChevronRight className="w-4 h-4 text-spotfinder-muted group-hover:text-spotfinder-cyan transition-colors relative z-10" />
                            </Link>
                        )}
                    </div>

                    {/* Botón Menú Móvil */}
                    <div className="md:hidden flex items-center gap-4">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-spotfinder-text hover:text-spotfinder-cyan transition-colors p-2 bg-spotfinder-card border border-spotfinder-border rounded-md"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Menú Móvil Desplegable */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-spotfinder-bg border-b border-spotfinder-cyan/30 shadow-[0_10px_30px_rgba(1,242,242,0.1)]"
                    >
                        <div className="px-4 pt-4 pb-6 flex flex-col space-y-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center px-4 py-3 text-spotfinder-muted hover:text-spotfinder-cyan hover:bg-spotfinder-cyan/5 font-mono uppercase tracking-widest text-sm rounded-lg transition-colors border-l-2 border-transparent hover:border-spotfinder-cyan"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="pt-4 mt-2 border-t border-spotfinder-border">
                                <Link
                                    href="/enterprise"
                                    className="flex items-center justify-center gap-2 w-full border border-spotfinder-cyan/50 bg-spotfinder-cyan/10 text-spotfinder-cyan font-mono text-sm uppercase tracking-widest px-6 py-3 rounded-lg hover:bg-spotfinder-cyan hover:text-spotfinder-bg transition-colors shadow-[0_0_15px_rgba(1,242,242,0.2)]"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Para empresas <ChevronRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}