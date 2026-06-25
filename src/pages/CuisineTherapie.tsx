import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { ArrowRight, Lightbulb, Heart, Palette, MessageCircle } from "lucide-react";
import atelierImage from "@/assets/atelier-cuisine.jpg";
import heroCuisineBg from "@/assets/hero-cuisine.jpg";

const principles = [
  {
    icon: Lightbulb,
    title: "L'improvisation plutôt que la recette",
    description: "Pas de marche à suivre imposée. Vous créez à partir de ce que vous ressentez, laissant émerger des plats uniques qui vous ressemblent.",
  },
  {
    icon: Heart,
    title: "L'émotion au centre",
    description: "La cuisine devient un langage. Chaque geste, chaque choix d'ingrédient, chaque présentation raconte quelque chose de vous.",
  },
  {
    icon: Palette,
    title: "La créativité comme guide",
    description: "Libéré·e des attentes de résultat, vous pouvez explorer, oser, vous surprendre. La créativité ouvre des portes insoupçonnées.",
  },
  {
    icon: MessageCircle,
    title: "L'assiette qui parle",
    description: "Votre création devient un support de réflexion. Ensemble, nous explorons ce qu'elle révèle, dans un dialogue bienveillant.",
  },
];

export default function CuisineTherapie() {
  return (
    <Layout>
      <SEOHead
        title="La Cuisine Thérapie© | Méthode de développement personnel | Cerise Thérapie"
        description="Découvrez la Cuisine Thérapie©, une méthode unique de développement personnel par la cuisine. Explorez vos émotions et votre créativité à travers l'art culinaire."
        canonical="https://cerisetherapie.fr/cuisine-therapie"
      />
      {/* Hero */}
      <section 
        className="py-20 lg:py-28 bg-cover bg-center relative"
        style={{ backgroundImage: `url(${heroCuisineBg})` }}
      >
        <div className="absolute inset-0 bg-cream/85" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-5xl mb-6 block">🍒</span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              La Cuisine Thérapie©
            </h1>
            <p className="text-xl text-muted-foreground font-body leading-relaxed mb-4">
              Une méthode unique de développement personnel 
              qui utilise l'acte de cuisiner comme outil d'exploration émotionnelle.
            </p>
            <p className="text-sm text-muted-foreground font-body">
              Méthode créée par Emmanuelle Turquet en 2013.
            </p>
          </div>
        </div>
      </section>

      {/* What is it */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                Qu'est-ce que la Cuisine Thérapie© ?
              </h2>
              <div className="space-y-4 text-muted-foreground font-body leading-relaxed">
                <p>
                  La Cuisine Thérapie© est une approche innovante qui transforme l'acte de cuisiner 
                  en un véritable outil de mieux-être et de connaissance de soi. 
                  Loin des cours de cuisine traditionnels, elle invite à explorer ses émotions, 
                  ses blocages et ses ressources à travers la création culinaire.
                </p>
                <p>
                  Dans un cadre sécurisant et sans jugement, vous êtes invité·e à improviser, 
                  à laisser parler votre intuition et vos ressentis. Chaque plat créé devient 
                  une "assiette qui parle", support d'une réflexion profonde sur vous-même.
                </p>
                <p>
                  Cette méthode s'adresse à tous, sans aucune compétence culinaire requise. 
                  L'objectif n'est pas de réaliser un plat parfait, mais de vivre une expérience 
                  authentique de reconnexion à soi.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-secondary overflow-hidden shadow-card">
                <img 
                  src={atelierImage} 
                  alt="Atelier de Cuisine Thérapie en action" 
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Les principes fondamentaux
            </h2>
            <p className="text-muted-foreground font-body text-lg">
              Une approche unique qui replace l'humain au cœur de l'expérience culinaire.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {principles.map((principle, index) => (
              <div
                key={principle.title}
                className="p-8 rounded-2xl bg-card border border-border hover:shadow-card transition-shadow"
              >
                <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mb-6">
                  <principle.icon size={24} className="text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {principle.title}
                </h3>
                <p className="text-muted-foreground font-body leading-relaxed">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For whom */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">
              Pour qui ?
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl bg-secondary/50 border border-border">
                <h3 className="font-display text-lg font-semibold text-foreground mb-3">
                  ✓ Pour vous si…
                </h3>
                <ul className="space-y-2 text-muted-foreground font-body text-sm">
                  <li>• Vous cherchez un outil original de développement personnel</li>
                  <li>• Vous souhaitez explorer vos émotions autrement</li>
                  <li>• Vous avez besoin d'un moment de pause et de créativité</li>
                  <li>• Vous traversez une période de transition</li>
                  <li>• Vous voulez (re)trouver du sens et de la connexion</li>
                </ul>
              </div>
              <div className="p-6 rounded-xl bg-accent/50 border border-border">
                <h3 className="font-display text-lg font-semibold text-foreground mb-3">
                  🌾 Adaptations pour toutes contraintes ou choix alimentaires
                </h3>
                <ul className="space-y-2 text-muted-foreground font-body text-sm">
                  <li>• Pas besoin de savoir cuisiner</li>
                  <li>• Pas de "bon" ou "mauvais" résultat</li>
                  <li>• Sans gluten, sans lactose, végétarien, végan…</li>
                  <li>• Tous les profils sont les bienvenus</li>
                </ul>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="mt-8 p-4 rounded-lg bg-muted/50 border border-border">
              <p className="text-xs text-muted-foreground font-body text-center">
                Ces ateliers s'inscrivent dans une démarche de bien-être et de développement personnel. 
                Ils ne remplacent pas un accompagnement médical ou psychologique.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
            Prêt·e à vivre l'expérience ?
          </h2>
          <p className="font-body text-lg opacity-90 mb-8 max-w-xl mx-auto">
            Découvrez les différentes formules d'ateliers et trouvez celle qui vous correspond.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="soft" size="lg" asChild>
              <Link to="/ateliers-particuliers">
                Ateliers Particuliers
                <ArrowRight className="ml-2" size={18} />
              </Link>
            </Button>
            <Button variant="soft" size="lg" asChild>
              <Link to="/ateliers-entreprises">
                Ateliers Entreprises
                <ArrowRight className="ml-2" size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
