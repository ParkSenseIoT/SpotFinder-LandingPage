import type { Metadata } from "next";
import { Space_Grotesk, Fira_Code } from "next/font/google";
import "./globals.css";

// Fuentes más tecnológicas y menos genéricas
const spaceGrotesk = Space_Grotesk({
    subsets: ["latin"],
    variable: "--font-space-grotesk",
});

const firaCode = Fira_Code({
    subsets: ["latin"],
    variable: "--font-fira-code",
});

export const metadata: Metadata = {
    title: "SpotFinder | IoT Parking",
    description: "Encuentra estacionamiento en segundos y paga sin estrés.",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="es" className="dark scroll-smooth">
        <body className={`${spaceGrotesk.variable} ${firaCode.variable} font-sans bg-spotfinder-bg text-spotfinder-text antialiased`}>
        {children}
        </body>
        </html>
    );
}