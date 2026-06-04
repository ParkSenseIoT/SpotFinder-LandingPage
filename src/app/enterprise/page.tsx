import NavbarEnterprise from "@/components/NavbarEnterprise";
import HeroEnterprise from "@/components/HeroEnterprise";
import AboutProductEnterprise from "@/components/AboutProductEnterprise"; // Asegúrate de que el nombre del archivo sea este
import EnterprisePainPoints from "@/components/EnterprisePainPoints";
import EnterpriseFeatures from "@/components/EnterpriseFeatures";
import HowItWorksEnterprise from "@/components/HowItWorksEnterprise";
import TestimonialsEnterprise from "@/components/TestimonialsEnterprise";
import FAQEnterprise from "@/components/FAQEnterprise";
import AboutProduct from "@/components/AboutProduct";
import FooterEnterprise from "@/components/FooterEnterprise";

export default function EnterprisePage() {
    return (
        <main className="min-h-screen bg-spotfinder-bg text-spotfinder-text">
            {/* 1. Navegación Principal */}
            <NavbarEnterprise />

            {/* 2. Hero: Control en tiempo real */}
            <div className="pt-20">
                <HeroEnterprise />

                <AboutProduct />

                {/* 4. Dolores Operativos: ¿Le resulta familiar? */}
                <EnterprisePainPoints />

                {/* 5. Beneficios: Solución integral */}
                <EnterpriseFeatures />

                {/* 6. Cómo Funciona: Transición técnica */}
                <HowItWorksEnterprise />

                {/* 7. Casos de Éxito: Testimonios B2B */}
                <TestimonialsEnterprise />

                {/* 8. About the Product: El cerebro del sistema */}
                <AboutProductEnterprise />

                {/* 9. FAQ Técnico */}
                <FAQEnterprise />
            </div>

            {/* 9. Footer / Formulario de Contacto */}
            <FooterEnterprise />
        </main>
    );
}