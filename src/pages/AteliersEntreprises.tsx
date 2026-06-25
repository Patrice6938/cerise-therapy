import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { ArrowRight, Building2, Users, Target, Heart, Check, Briefcase } from "lucide-react";
import atelierEntrepriseHero from "@/assets/atelier-entreprise-hero.jpg";
import atelierEntrepriseBg from "@/assets/atelier-entreprise-bg.jpg";
const benefits = [{
  title: "Cohésion d'équipe renforcée",
  description: "Créez des liens authentiques entre collaborateurs dans un cadre original et détendu."
}, {
  title: "Communication améliorée",
  description: "La création culinaire ouvre de nouveaux espaces de dialogue et de compréhension mutuelle."
}, {
  title: "Bien-être au travail",
  description: "Offrez à vos équipes un moment de ressourcement qui nourrit leur équilibre."
}, {
  title: "Créativité stimulée",
  description: "L'improvisation culinaire développe la capacité à innover et à sortir du cadre."
}];
const formats = [{
  icon: Users,
  title: "Team Building",
  description: "Une demi-journée ou journée complète pour renforcer les liens d'équipe autour d'une expérience créative et fédératrice.",
  ideal: "Idéal pour : séminaires, journées d'équipe, intégration de nouveaux collaborateurs."
}, {
  icon: Heart,
  title: "Ateliers QVCT",
  description: "Sessions régulières ou ponctuelles pour améliorer la qualité de vie au travail et prévenir les risques psychosociaux.",
  ideal: "Idéal pour : programmes bien-être, prévention RPS, accompagnement du changement."
}, {
  icon: Target,
  title: "Sur-mesure",
  description: "Un format entièrement personnalisé selon vos objectifs, votre culture d'entreprise et vos contraintes.",
  ideal: "Idéal pour : besoins spécifiques, événements d'entreprise, comités de direction."
}];
export default function AteliersEntreprises() {
  return <Layout>
      <SEOHead
        title="Ateliers Entreprises | Team building et QVCT par la cuisine | Cerise Thérapie"
        description="Renforcez la cohésion d'équipe avec nos ateliers de Cuisine Thérapie© en entreprise. Team building original, QVCT et bien-être au travail à Vienne (38)."
        canonical="https://cerisetherapie.fr/ateliers-entreprises"
      />
      {/* Hero */}
      <section 
        className="py-12 md:py-20 lg:py-28 bg-cover bg-center relative"
        style={{ backgroundImage: `url(${atelierEntrepriseHero})` }}
      >
        <div className="absolute inset-0 bg-cream/85" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 md:px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-xs md:text-sm font-medium mb-4 md:mb-6">
              <Building2 size={14} className="md:w-4 md:h-4" />
              <span className="font-body">Ateliers pour les entreprises</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 md:mb-6">
              Fédérez vos équipes autrement
            </h1>
            <p className="text-base md:text-xl text-muted-foreground font-body leading-relaxed px-2">
              Team building, QVCT, cohésion : la Cuisine Thérapie© offre une expérience 
              unique pour renforcer les liens et le bien-être au sein de vos équipes.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-12 md:py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center mb-10 md:mb-16">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 md:mb-4">
              Les bénéfices pour votre entreprise
            </h2>
            <p className="text-muted-foreground font-body text-base md:text-lg px-2">
              Bien plus qu'un team building classique, une expérience qui laisse des traces durables.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 md:gap-8">
            {benefits.map(benefit => <div key={benefit.title} className="p-5 md:p-8 rounded-xl md:rounded-2xl bg-card border border-border hover:shadow-card transition-shadow">
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="w-8 md:w-10 h-8 md:h-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                    <Check size={16} className="text-primary md:w-5 md:h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg md:text-xl font-semibold text-foreground mb-1.5 md:mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-muted-foreground font-body text-sm md:text-base leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>)}
          </div>
        </div>
      </section>

      {/* Formats */}
      <section className="py-12 md:py-20 lg:py-28 relative bg-cover bg-center" style={{
      backgroundImage: `url(${atelierEntrepriseBg})`
    }}>
        <div className="absolute inset-0 bg-cream/85" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl mx-auto text-center mb-10 md:mb-16">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 md:mb-4">
              Nos formats d'intervention
            </h2>
            <p className="text-muted-foreground font-body text-base md:text-lg px-2">
              Des ateliers adaptés à vos objectifs et à vos contraintes.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            {formats.map(format => <div key={format.title} className="p-5 md:p-8 rounded-xl md:rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-card transition-all">
                <div className="w-12 md:w-14 h-12 md:h-14 rounded-lg md:rounded-xl bg-secondary flex items-center justify-center mb-4 md:mb-6">
                  <format.icon size={20} className="text-primary md:w-6 md:h-6" />
                </div>
                <h3 className="font-display text-lg md:text-xl font-semibold text-foreground mb-2 md:mb-3">
                  {format.title}
                </h3>
                <p className="text-muted-foreground font-body text-sm md:text-base leading-relaxed mb-3 md:mb-4">
                  {format.description}
                </p>
                <p className="text-xs md:text-sm text-primary font-body font-medium">
                  {format.ideal}
                </p>
              </div>)}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-12 md:py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-8 md:mb-12 text-center">
              Comment ça se passe ?
            </h2>

            <div className="space-y-5 md:space-y-8">
              {[{
              step: "1",
              title: "Échange préalable",
              description: "Nous discutons de vos objectifs, de votre contexte et de vos attentes pour concevoir l'atelier idéal."
            }, {
              step: "2",
              title: "Proposition sur-mesure",
              description: "Je vous adresse une proposition adaptée (format, durée, lieu, tarif) avec un déroulé détaillé."
            }, {
              step: "3",
              title: "L'atelier",
              description: "Vos équipes vivent une expérience unique de création culinaire et de partage, encadrée avec bienveillance."
            }, {
              step: "4",
              title: "Debriefing",
              description: "Si souhaité, un temps de restitution pour ancrer les prises de conscience et les enseignements collectifs."
            }].map(item => <div key={item.step} className="flex gap-4 md:gap-6">
                  <div className="w-10 md:w-12 h-10 md:h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-display text-lg md:text-xl font-bold flex-shrink-0">
                    {item.step}
                  </div>
                  <div className="pt-1 md:pt-2">
                    <h3 className="font-display text-base md:text-lg font-semibold text-foreground mb-1 md:mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground font-body text-sm md:text-base leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>)}
            </div>
          </div>
        </div>
      </section>

      {/* Practical info */}
      <section className="py-10 md:py-16 bg-cream">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-3 gap-4 md:gap-6">
            <div className="p-4 md:p-6 rounded-lg md:rounded-xl bg-card border border-border text-center">
              <Briefcase size={28} className="text-primary mx-auto mb-3 md:mb-4 md:w-8 md:h-8" />
              <h3 className="font-display text-base md:text-lg font-semibold text-foreground mb-1.5 md:mb-2">
                Lieu
              </h3>
              <p className="text-muted-foreground font-body text-xs md:text-sm">
                Dans vos locaux ou dans un lieu adapté à Vienne / Saint-Quentin-Fallavier
              </p>
            </div>
            <div className="p-4 md:p-6 rounded-lg md:rounded-xl bg-card border border-border text-center">
              <Users size={28} className="text-primary mx-auto mb-3 md:mb-4 md:w-8 md:h-8" />
              <h3 className="font-display text-base md:text-lg font-semibold text-foreground mb-1.5 md:mb-2">
                Participants
              </h3>
              <p className="text-muted-foreground font-body text-xs md:text-sm">
                De 4 à 12 personnes par atelier
              </p>
            </div>
            <div className="p-4 md:p-6 rounded-lg md:rounded-xl bg-card border border-border text-center">
              <span className="text-2xl md:text-3xl block mb-1.5 md:mb-2">🌾</span>
              <h3 className="font-display text-base md:text-lg font-semibold text-foreground mb-1.5 md:mb-2">
                Adaptations
              </h3>
              <p className="text-muted-foreground font-body text-xs md:text-sm">
                Recettes sans gluten / sans lactose disponibles sur demande
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-20 lg:py-28 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6 text-white">
            Prêt·e à innover pour vos équipes ?
          </h2>
          <p className="font-body text-base md:text-lg opacity-90 mb-6 md:mb-8 max-w-xl mx-auto px-2">
            Demandez un devis personnalisé et découvrez comment la Cuisine Thérapie© 
            peut transformer la dynamique de vos équipes.
          </p>
          <Button variant="soft" size="lg" className="w-full sm:w-auto" asChild>
            <Link to="/contact">
              Demander un devis
              <ArrowRight className="ml-2" size={18} />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>;
}