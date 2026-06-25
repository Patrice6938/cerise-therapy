import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { MethodSection } from "@/components/home/MethodSection";
import { OffersSection } from "@/components/home/OffersSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { AboutPreview } from "@/components/home/AboutPreview";
import { CTASection } from "@/components/home/CTASection";
import { SEOHead } from "@/components/SEOHead";

const Index = () => {
  return (
    <Layout>
      <SEOHead
        title="Cerise Thérapie | Ateliers de Cuisine Thérapie© à Vienne"
        description="Découvrez la Cuisine Thérapie© avec Alice Catalot. Ateliers de développement personnel par la cuisine pour particuliers, entreprises et collectivités à Vienne (38)."
        canonical="https://cerisetherapie.fr/"
      />
      <HeroSection />
      <MethodSection />
      <OffersSection />
      <AboutPreview />
      <TestimonialsSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
