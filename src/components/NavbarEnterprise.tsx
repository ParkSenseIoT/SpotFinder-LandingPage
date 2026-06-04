"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronLeft } from "lucide-react";
import Link from "next/link";

export default function NavbarEnterprise() {
    const [mounted, setMounted] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => setMounted(true), []);

    const navLinks = [
        { name: "Plataforma", href: "#about" },
        { name: "Características", href: "#features" },
        { name: "Testimonios", href: "#TestimonialsEnterprise" },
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

                    {/* Logo Animado Enterprise */}
                    <Link href="/enterprise" className="flex items-center gap-2">
                        <motion.span
                            animate={{ filter: ["drop-shadow(0px 0px 2px rgba(1,242,242,0.2))", "drop-shadow(0px 0px 12px rgba(1,242,242,0.9))", "drop-shadow(0px 0px 2px rgba(1,242,242,0.2))"] }}
                            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                            className="text-2xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-spotfinder-text to-spotfinder-cyan"
                        >
                            SpotFinder
                        </motion.span>
                        <span className="bg-spotfinder-cyan/10 border border-spotfinder-cyan/30 text-spotfinder-cyan text-[10px] uppercase font-mono tracking-widest px-2 py-0.5 rounded">
              Enterprise
            </span>
                    </Link>

                    <div className="hidden md:flex items-center space-x-10">
                        {navLinks.map((link) => (
                            <Link key={link.name} href={link.href} className="relative text-sm font-mono tracking-widest text-spotfinder-muted uppercase group">
                                <span className="group-hover:text-spotfinder-cyan transition-colors duration-300">{link.name}</span>
                                <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-spotfinder-cyan transition-all duration-300 group-hover:w-full shadow-[0_0_8px_rgba(1,242,242,0.8)]"></span>
                            </Link>
                        ))}
                    </div>

                    <div className="hidden md:flex items-center space-x-4">
                        {mounted && (
                            <Link href="/" className="relative flex items-center gap-2 overflow-hidden px-6 py-2.5 border border-spotfinder-border hover:border-spotfinder-cyan bg-spotfinder-card text-spotfinder-text font-mono text-sm uppercase tracking-wider group transition-all">
                                <span className="absolute left-0 w-1 h-full bg-spotfinder-cyan transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></span>
                                <ChevronLeft className="w-4 h-4 text-spotfinder-muted group-hover:text-spotfinder-cyan transition-colors relative z-10" />
                                <span className="relative z-10 group-hover:text-spotfinder-cyan transition-colors">Para Conductores</span>
                            </Link>
                        )}
                    </div>

                    <div className="md:hidden flex items-center gap-4">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-spotfinder-text hover:text-spotfinder-cyan transition-colors p-2 bg-spotfinder-card border border-spotfinder-border rounded-md">
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>
        </motion.nav>
    );
}