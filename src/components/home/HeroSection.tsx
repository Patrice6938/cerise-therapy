import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart } from "lucide-react";
import heroCuisine from "@/assets/hero-cuisine.jpg";
export function HeroSection() {
  return <section className="relative min-h-[85vh] md:min-h-[90vh] flex items-center bg-gradient-hero overflow-hidden">
      {/* Decorative elements - hidden on mobile for cleaner view */}
      <div className="absolute top-20 right-4 md:right-10 text-4xl md:text-6xl opacity-20 hidden sm:block">🍒</div>
      <div className="absolute bottom-20 left-4 md:left-10 text-3xl md:text-4xl opacity-15 hidden sm:block">🍒</div>
      <div className="absolute top-1/3 right-1/4 w-32 md:w-64 h-32 md:h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/4 w-48 md:w-96 h-48 md:h-96 bg-accent/30 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text content */}
          <div className="text-center lg:text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 md:px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-xs md:text-sm font-medium mb-6 md:mb-8">
            <span className="text-base md:text-lg">🍒</span>
            <span className="font-body">Praticienne certifiée Cuisine Thérapie©</span>
          </div>

          {/* H1 */}
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-4 md:mb-6">
            Exprimez vos émotions
            <span className="block text-primary">à travers la cuisine</span>
          </h1>

          {/* Tagline */}
          <p className="text-base md:text-lg lg:text-xl text-muted-foreground font-body leading-relaxed mb-6 md:mb-8 max-w-2xl lg:max-w-none lg:mx-0 mx-auto">
            Mieux-être, créativité & assiettes qui parlent. 
            Découvrez des ateliers de bien-être uniques où la cuisine devient 
            un outil d'expression personnelle, sans recettes imposées ni jugement.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button variant="cherry" size="lg" asChild>
              <Link to="/contact">
                Réserver un atelier
                <ArrowRight className="ml-2" size={18} />
              </Link>
            </Button>
            <Button variant="cherryOutline" size="lg" asChild>
              <Link to="/cuisine-therapie">
                Découvrir la méthode
              </Link>
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-border/50">
            <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-3 sm:gap-6 md:gap-8 text-xs sm:text-sm text-muted-foreground font-body">
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <Heart size={14} className="text-primary flex-shrink-0" />
                <span>Espace bienveillant & sans jugement</span>
              </div>
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <span className="text-base md:text-lg">🌾</span>
                <span>Adaptations contraintes alimentaires</span>
              </div>
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <span className="text-base md:text-lg">📍</span>
                <span>Vienne & Saint-Quentin-Fallavier</span>
              </div>
            </div>
          </div>
          </div>

          {/* Hero Image */}
          <div className="relative hidden lg:block">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/20">
              <img src={heroCuisine} alt="Atelier de cuisine thérapie - préparation conviviale avec des cerises et légumes frais" className="w-full h-auto object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent" />
            </div>
            {/* Floating decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-secondary rounded-full flex items-center justify-center shadow-lg">
              <span className="text-4xl">🍒</span>
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent/50 rounded-full blur-xl" />
          </div>
        </div>
      </div>
    </section>;
}