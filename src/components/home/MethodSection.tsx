import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sparkles, Heart, Users, ArrowRight } from "lucide-react";
import methodBg from "@/assets/method-bg.jpg";

const features = [
  {
    icon: Sparkles,
    title: "Improvisation culinaire",
    description: "Pas de recettes imposées. Vous créez librement, guidé·e par vos envies et vos émotions du moment.",
  },
  {
    icon: Heart,
    title: "Expression émotionnelle",
    description: "La cuisine devient un langage. Vos assiettes racontent ce que les mots peinent parfois à exprimer.",
  },
  {
    icon: Users,
    title: "Sans performance ni jugement",
    description: "Un espace sécurisé où il n'y a ni bon ni mauvais résultat. Juste votre expression authentique.",
  },
];

export function MethodSection() {
  return (
    <section className="py-12 md:py-20 lg:py-28 relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${methodBg})` }}
      />
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-background/85" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-10 md:mb-16">
          <span className="inline-block text-3xl md:text-4xl mb-3 md:mb-4">🍒</span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 md:mb-4">
            Qu'est-ce que la Cuisine Thérapie© ?
          </h2>
          <p className="text-muted-foreground font-body text-base md:text-lg leading-relaxed px-2">
            Une méthode unique créée par Emmanuelle Turquet en 2013, 
            qui utilise l'acte de cuisiner comme outil de développement personnel 
            et d'exploration émotionnelle.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 mb-8 md:mb-12">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-5 md:p-8 rounded-xl md:rounded-2xl bg-card/90 backdrop-blur-sm border border-border hover:border-primary/30 hover:shadow-card transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 md:w-14 h-12 md:h-14 rounded-lg md:rounded-xl bg-secondary flex items-center justify-center mb-4 md:mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <feature.icon size={20} className="md:w-6 md:h-6" />
              </div>
              <h3 className="font-display text-lg md:text-xl font-semibold text-foreground mb-2 md:mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground font-body text-sm md:text-base leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button variant="cherryOutline" size="lg" asChild>
            <Link to="/cuisine-therapie">
              En savoir plus sur la méthode
              <ArrowRight className="ml-2" size={18} />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
