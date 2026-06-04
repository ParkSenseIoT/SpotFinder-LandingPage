"use client";

import { useState } from "react";
import Link from "next/link";
import { Radar, ArrowRight, Mail, Phone, CheckCircle2 } from "lucide-react";

export default function FooterEnterprise() {
    const currentYear = new Date().getFullYear();
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Aquí iría la lógica para enviar a tu backend o servicio como Resend/Formspree
        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 5000); // Resetea el form tras 5 segundos
    };

    return (
        <footer id="contacto" className="bg-spotfinder-bg border-t border-spotfinder-border pt-24 pb-10 px-6 relative overflow-hidden">
            {/* Luz de fondo sutil */}
            <div className="absolute bottom-0 right-0 w-[600px] h-[300px] bg-blue-500/5 blur-[150px] pointer-events-none -z-10" />

            <div className="max-w-7xl mx-auto">

                {/* Banner CTA B2B transformado en Formulario */}
                <div className="bg-spotfinder-card border border-spotfinder-cyan/30 rounded-3xl overflow-hidden mb-20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col lg:flex-row relative">
                    <div className="absolute inset-0 bg-gradient-to-tr from-spotfinder-cyan/5 via-transparent to-transparent pointer-events-none"></div>

                    {/* Columna Izquierda: Textos */}
                    <div className="lg:w-5/12 p-8 md:p-12 flex flex-col justify-between relative z-10 border-b lg:border-b-0 lg:border-r border-spotfinder-border/50 bg-spotfinder-bg/30">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-spotfinder-text mb-4 leading-tight">
                                ¿Listo para modernizar su operación?
                            </h2>
                            <p className="text-spotfinder-muted text-base mb-8">
                                Deje sus datos y uno de nuestros especialistas en infraestructura IoT se pondrá en contacto para diseñar una propuesta a la medida de su recinto.
                            </p>
                        </div>

                        <div className="space-y-4 text-spotfinder-muted text-sm font-mono mt-8 lg:mt-0">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-spotfinder-card border border-spotfinder-border flex items-center justify-center text-spotfinder-cyan">
                                    <Mail size={14}/>
                                </div>
                                ventas@spotfinder.io
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-spotfinder-card border border-spotfinder-border flex items-center justify-center text-spotfinder-cyan">
                                    <Phone size={14}/>
                                </div>
                                +51 987 654 321
                            </div>
                        </div>
                    </div>

                    {/* Columna Derecha: Formulario */}
                    <div className="lg:w-7/12 p-8 md:p-12 relative z-10">
                        {isSubmitted ? (
                            <div className="h-full flex flex-col items-center justify-center text-center py-10 animate-in fade-in zoom-in duration-500">
                                <CheckCircle2 className="w-16 h-16 text-green-400 mb-4 drop-shadow-[0_0_15px_rgba(74,222,128,0.5)]" />
                                <h3 className="text-2xl font-bold text-spotfinder-text mb-2">¡Solicitud Enviada!</h3>
                                <p className="text-spotfinder-muted">Hemos recibido sus datos. Nuestro equipo se contactará con usted en menos de 24 horas.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5 animate-in fade-in duration-500">
                                <div className="grid md:grid-cols-2 gap-5">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-mono text-spotfinder-muted uppercase tracking-wider">Nombre Completo</label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="Ej. Roberto Vargas"
                                            className="w-full bg-spotfinder-bg border border-spotfinder-border rounded-lg px-4 py-3 text-spotfinder-text placeholder:text-spotfinder-muted/50 focus:outline-none focus:border-spotfinder-cyan focus:ring-1 focus:ring-spotfinder-cyan transition-all"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-mono text-spotfinder-muted uppercase tracking-wider">Empresa</label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="Ej. Mall Central"
                                            className="w-full bg-spotfinder-bg border border-spotfinder-border rounded-lg px-4 py-3 text-spotfinder-text placeholder:text-spotfinder-muted/50 focus:outline-none focus:border-spotfinder-cyan focus:ring-1 focus:ring-spotfinder-cyan transition-all"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-mono text-spotfinder-muted uppercase tracking-wider">Correo Corporativo</label>
                                    <input
                                        type="email"
                                        required
                                        placeholder="roberto@empresa.com"
                                        className="w-full bg-spotfinder-bg border border-spotfinder-border rounded-lg px-4 py-3 text-spotfinder-text placeholder:text-spotfinder-muted/50 focus:outline-none focus:border-spotfinder-cyan focus:ring-1 focus:ring-spotfinder-cyan transition-all"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-mono text-spotfinder-muted uppercase tracking-wider">Detalles de su operación</label>
                                    <textarea
                                        required
                                        rows={3}
                                        placeholder="Cuéntenos sobre su estacionamiento (número de plazas, barreras actuales, etc.)"
                                        className="w-full bg-spotfinder-bg border border-spotfinder-border rounded-lg px-4 py-3 text-spotfinder-text placeholder:text-spotfinder-muted/50 focus:outline-none focus:border-spotfinder-cyan focus:ring-1 focus:ring-spotfinder-cyan transition-all resize-none"
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full flex items-center justify-center gap-2 bg-spotfinder-cyan hover:bg-[#00d1d1] text-spotfinder-bg font-bold px-8 py-4 rounded-xl transition-all shadow-[0_0_15px_rgba(1,242,242,0.2)] hover:shadow-[0_0_25px_rgba(1,242,242,0.5)] hover:-translate-y-0.5 mt-2"
                                >
                                    Agendar Demo Gratuita <ArrowRight size={18} />
                                </button>
                            </form>
                        )}
                    </div>
                </div>

                {/* Links y Copyright */}
                <div className="grid md:grid-cols-4 gap-10 mb-12">
                    <div className="md:col-span-2">
                        <Link href="/enterprise" className="flex items-center gap-2 mb-4">

                            <span className="text-2xl font-bold text-spotfinder-text tracking-wider">SpotFinder <span className="text-spotfinder-cyan/50 font-light text-xl">Enterprise</span></span>
                        </Link>
                        <p className="text-spotfinder-muted max-w-sm mb-6">
                            Soluciones integrales de hardware y software para la gestión automatizada de estacionamientos corporativos y comerciales.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-spotfinder-text font-mono text-sm tracking-widest uppercase mb-6">Plataforma</h4>
                        <ul className="space-y-4">
                            <li><Link href="#about" className="text-spotfinder-muted hover:text-spotfinder-cyan transition-colors">Dashboard IoT</Link></li>
                            <li><Link href="#features" className="text-spotfinder-muted hover:text-spotfinder-cyan transition-colors">Hardware ALPR</Link></li>
                            <li><Link href="/" className="text-spotfinder-muted hover:text-spotfinder-cyan transition-colors">App para Usuarios</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-spotfinder-text font-mono text-sm tracking-widest uppercase mb-6">Recursos</h4>
                        <ul className="space-y-4">
                            <li><Link href="#" className="text-spotfinder-muted hover:text-spotfinder-cyan transition-colors">Casos de Estudio</Link></li>
                            <li><Link href="#" className="text-spotfinder-muted hover:text-spotfinder-cyan transition-colors">Documentación API</Link></li>
                            <li><Link href="#" className="text-spotfinder-muted hover:text-spotfinder-cyan transition-colors">Acuerdo SLA</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-spotfinder-border/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-spotfinder-muted font-mono text-xs text-center md:text-left">
                        © {currentYear} SpotFinder Technologies Inc. Todos los derechos reservados. Lima, Perú.
                    </p>
                    <div className="flex gap-4">
                        <Link href="#" className="text-spotfinder-muted font-mono text-xs hover:text-spotfinder-cyan">Privacidad</Link>
                        <Link href="#" className="text-spotfinder-muted font-mono text-xs hover:text-spotfinder-cyan">Términos Comerciales</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}