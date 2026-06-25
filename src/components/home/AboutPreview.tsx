import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Award, Heart, ArrowRight } from "lucide-react";
import alicePortrait from "@/assets/alice-portrait.jpg";

export function AboutPreview() {
  return (
    <section className="py-12 md:py-20 lg:py-28 bg-cream">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-xl md:rounded-2xl bg-secondary overflow-hidden shadow-card max-w-sm mx-auto lg:max-w-none">
              <img
                src={alicePortrait}
                alt="Alice Catalot - Praticienne certifiée en Cuisine Thérapie"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-2 md:-bottom-6 md:-right-6 bg-card rounded-lg md:rounded-xl p-3 md:p-4 shadow-card border border-border">
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-10 md:w-12 h-10 md:h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Award size={20} className="md:w-6 md:h-6 text-primary" />
                </div>
                <div>
                  <p className="font-display font-semibold text-foreground text-sm md:text-base">Certifiée</p>
                  <p className="text-xs md:text-sm text-muted-foreground font-body">Cuisine Thérapie©</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:pl-8 text-center lg:text-left">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 md:mb-6">
              Rencontrez Alice Catalot
            </h2>
            <p className="text-muted-foreground font-body text-base md:text-lg leading-relaxed mb-4 md:mb-6">
              Praticienne certifiée en Cuisine Thérapie©, Alice accompagne avec douceur 
              et bienveillance tous ceux qui souhaitent explorer leurs émotions 
              à travers l'acte de cuisiner.
            </p>
            <p className="text-muted-foreground font-body text-sm md:text-base leading-relaxed mb-6 md:mb-8">
              Son approche ? Créer un espace sécurisé où chacun·e peut s'exprimer librement, 
              sans performance ni jugement. Que ce soit pour un moment de ressourcement personnel, 
              une expérience en groupe ou une intervention en entreprise, Alice adapte ses ateliers 
              à vos besoins avec authenticité.
            </p>

            <div className="flex flex-wrap gap-3 md:gap-4 mb-6 md:mb-8 justify-center lg:justify-start">
              <div className="flex items-center gap-2 text-xs md:text-sm font-body text-muted-foreground">
                <Heart size={14} className="text-primary" />
                <span>Approche bienveillante</span>
              </div>
              <div className="flex items-center gap-2 text-xs md:text-sm font-body text-muted-foreground">
                <span className="text-base md:text-lg">🌾</span>
                <span>Adaptations alimentaires</span>
              </div>
            </div>

            <Button variant="cherryOutline" size="lg" className="w-full sm:w-auto" asChild>
              <Link to="/a-propos">
                Découvrir mon parcours
                <ArrowRight className="ml-2" size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
