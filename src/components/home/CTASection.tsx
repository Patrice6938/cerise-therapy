import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, Mail } from "lucide-react";
export function CTASection() {
  return <section className="py-12 md:py-20 lg:py-28 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Decorative elements - hidden on mobile */}
      <div className="absolute top-10 left-4 md:left-10 text-4xl md:text-6xl opacity-10 hidden sm:block">🍒</div>
      <div className="absolute bottom-10 right-4 md:right-10 text-3xl md:text-4xl opacity-10 hidden sm:block">🍒</div>
      <div className="absolute top-1/2 left-1/4 w-32 md:w-64 h-32 md:h-64 bg-primary-foreground/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-white">
            Prêt·e à découvrir ce que votre assiette a à dire ?
          </h2>
          <p className="font-body text-base md:text-lg lg:text-xl opacity-90 leading-relaxed mb-6 md:mb-8">
            Réservez votre premier atelier et offrez-vous un moment unique 
            de créativité et de reconnexion à vous-même.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button variant="soft" size="xl" asChild>
              <Link to="/contact">
                Réserver maintenant
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
            <Button variant="cherryOutline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground" asChild>
              <Link to="/cuisine-therapie">
                En savoir plus
              </Link>
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center text-xs sm:text-sm font-body opacity-80">
            <a href="tel:+33668243205" className="flex items-center gap-2 justify-center hover:opacity-100 transition-opacity">
              <Phone size={14} className="sm:w-4 sm:h-4" />
              <span>06 68 24 32 05</span>
            </a>
            <a href="mailto:alice@cerisetherapie.fr" className="flex items-center gap-2 justify-center hover:opacity-100 transition-opacity">
              <Mail size={14} className="sm:w-4 sm:h-4" />
              <span>alice@cerisetherapie.fr</span>
            </a>
          </div>
        </div>
      </div>
    </section>;
}