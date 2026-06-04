"use client";

import Link from "next/link";
import { Radar, Play, ArrowUpRight } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-spotfinder-bg border-t border-spotfinder-border pt-20 pb-10 px-6 relative overflow-hidden">
            {/* Luz de fondo sutil */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[200px] bg-spotfinder-cyan/5 blur-[100px] pointer-events-none -z-10" />

            <div className="max-w-7xl mx-auto">
                {/* Banner CTA */}
                <div className="bg-spotfinder-card border border-spotfinder-border rounded-3xl p-8 md:p-12 text-center flex flex-col items-center mb-20 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-tr from-spotfinder-cyan/10 to-transparent"></div>
                    <h2 className="text-3xl md:text-5xl font-bold text-spotfinder-text mb-6 relative z-10">
                        ¿Listo para el futuro del <br className="hidden md:block"/>estacionamiento?
                    </h2>
                    <button className="relative z-10 flex items-center gap-2 bg-spotfinder-cyan hover:bg-[#00d1d1] text-spotfinder-bg font-bold px-8 py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(1,242,242,0.3)] hover:-translate-y-1">
                        <Play size={20} className="fill-current" /> Descargar la App Ahora
                    </button>
                </div>

                {/* Links y Copyright */}
                <div className="grid md:grid-cols-4 gap-10 mb-12">
                    <div className="md:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-4">

                            <span className="text-2xl font-bold text-spotfinder-text tracking-wider">SpotFinder</span>
                        </Link>
                        <p className="text-spotfinder-muted max-w-sm mb-6">
                            El sistema inteligente IoT que convierte los estacionamientos tradicionales en ecosistemas 100% digitales y sin fricción.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-spotfinder-text font-mono text-sm tracking-widest uppercase mb-6">Plataforma</h4>
                        <ul className="space-y-4">
                            <li><Link href="#" className="text-spotfinder-muted hover:text-spotfinder-cyan transition-colors">App Conductores</Link></li>
                            <li><Link href="/enterprise" className="text-spotfinder-muted hover:text-spotfinder-cyan transition-colors flex items-center gap-1">Para Empresas <ArrowUpRight size={14}/></Link></li>
                            <li><Link href="#" className="text-spotfinder-muted hover:text-spotfinder-cyan transition-colors">Ver Mapa en Vivo</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-spotfinder-text font-mono text-sm tracking-widest uppercase mb-6">Legal</h4>
                        <ul className="space-y-4">
                            <li><Link href="#" className="text-spotfinder-muted hover:text-spotfinder-cyan transition-colors">Términos de Servicio</Link></li>
                            <li><Link href="#" className="text-spotfinder-muted hover:text-spotfinder-cyan transition-colors">Política de Privacidad</Link></li>
                            <li><Link href="#" className="text-spotfinder-muted hover:text-spotfinder-cyan transition-colors">Seguridad de Datos</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-spotfinder-border/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-spotfinder-muted font-mono text-xs">
                        © 2026 SpotFinder Technologies Inc. Todos los derechos reservados.
                    </p>
                    <p className="text-spotfinder-muted font-mono text-xs flex items-center gap-1">
                        Status del Sistema: <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_5px_#22c55e]"></span> 100% Operativo
                    </p>
                </div>
            </div>
        </footer>
    );
}