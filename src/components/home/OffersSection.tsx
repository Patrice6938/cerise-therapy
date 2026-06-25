import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { User, Users, Building2, ArrowRight } from "lucide-react";
import { Suspense, lazy } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

const Cherry3D = lazy(() => import("@/components/3d/Cherry3D").then(m => ({ default: m.Cherry3D })));

const offers = [
  {
    icon: User,
    title: "Ateliers individuels",
    description: "Un moment privilégié, sur rendez-vous, pour explorer vos émotions en toute intimité à travers la création culinaire.",
    audience: "Pour vous ressourcer, prendre du recul, vous (re)connecter à vous-même.",
    cta: "Réserver une séance",
    link: "/ateliers-particuliers",
    accent: true,
  },
  {
    icon: Users,
    title: "Ateliers collectifs",
    description: "Partagez un moment convivial en petit groupe. Créez, échangez et repartez avec de nouvelles perspectives.",
    audience: "Entre ami·es, en famille ou entre inconnu·es bienveillant·es.",
    cta: "Voir les dates",
    link: "/ateliers-particuliers",
    accent: false,
  },
  {
    icon: Building2,
    title: "Ateliers entreprises",
    description: "Cohésion d'équipe, QVCT et team building autour d'une expérience culinaire originale et fédératrice.",
    audience: "Pour les RH, managers et équipes souhaitant innover.",
    cta: "Demander un devis",
    link: "/ateliers-entreprises",
    accent: true,
  },
];

export function OffersSection() {
  const isMobile = useIsMobile();
  
  return (
    <section className="py-20 lg:py-28 bg-cream">
      <div className="container mx-auto px-4">
        {/* Header with 3D Cherry */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          {/* 3D Cherry - Hidden on mobile for performance */}
          {!isMobile && (
            <div className="mb-8">
              <Suspense fallback={
                <div className="w-full h-[300px] flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-primary/20 animate-pulse" />
                </div>
              }>
                <Cherry3D />
              </Suspense>
            </div>
          )}
          
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Trouvez l'atelier qui vous correspond
          </h2>
          <p className="text-muted-foreground font-body text-lg leading-relaxed">
            Que vous soyez seul·e, en groupe ou en entreprise, 
            il existe un format adapté à vos besoins.
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {offers.map((offer, index) => (
            <div
              key={offer.title}
              className={`
                relative p-8 rounded-2xl transition-all duration-300 hover:-translate-y-1
                ${offer.accent 
                  ? "bg-primary text-primary-foreground shadow-button cherry-glow" 
                  : "bg-card border border-border hover:border-primary/30 hover:shadow-card"
                }
              `}
            >
              <div className={`
                w-14 h-14 rounded-xl flex items-center justify-center mb-6
                ${offer.accent 
                  ? "bg-primary-foreground/20" 
                  : "bg-secondary"
                }
              `}>
                <offer.icon size={24} className={offer.accent ? "text-primary-foreground" : "text-primary"} />
              </div>
              
              <h3 className={`font-display text-xl font-semibold mb-3 ${offer.accent ? "" : "text-foreground"}`}>
                {offer.title}
              </h3>
              
              <p className={`font-body leading-relaxed mb-4 ${offer.accent ? "text-primary-foreground/90" : "text-muted-foreground"}`}>
                {offer.description}
              </p>
              
              <p className={`text-sm font-body mb-6 ${offer.accent ? "text-primary-foreground/80" : "text-muted-foreground/80"}`}>
                {offer.audience}
              </p>

              <Button 
                variant={offer.accent ? "soft" : "cherry"} 
                className="w-full"
                asChild
              >
                <Link to={offer.link}>
                  {offer.cta}
                  <ArrowRight className="ml-2" size={16} />
                </Link>
              </Button>
            </div>
          ))}
        </div>

        {/* Gift Card Banner */}
        <div className="mt-16 p-8 md:p-12 rounded-2xl bg-gradient-to-r from-secondary via-accent to-secondary border border-border text-center">
          <span className="text-4xl mb-4 block">🎁</span>
          <h3 className="font-display text-2xl font-semibold text-foreground mb-3">
            Offrez un moment de bien-être
          </h3>
          <p className="text-muted-foreground font-body mb-6 max-w-xl mx-auto">
            La carte cadeau Cerise Thérapie, une idée originale pour faire plaisir 
            à vos proches avec une expérience unique.
          </p>
          <Button variant="cherry" asChild>
            <Link to="/contact">
              Offrir un atelier
              {/* [À VALIDER : modalités carte cadeau] */}
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
