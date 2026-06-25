import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { ArrowRight, User, Users, Clock, MapPin, Check, Sparkles, Heart } from "lucide-react";
import { motion } from "framer-motion";
import atelierIndividuelImage from "@/assets/atelier-individuel.jpg";
import atelierCollectifImage from "@/assets/atelier-collectif.jpg";
const individualBenefits = ["Un moment rien que pour vous", "Exploration approfondie de vos émotions", "Accompagnement personnalisé", "Rythme adapté à vos besoins"];
const collectiveBenefits = ["Partage et convivialité", "Énergie du groupe", "Échanges enrichissants", "Moments de connexion authentique"];
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15
    }
  }
};
const cardVariants = {
  hidden: {
    opacity: 0,
    y: 30
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94] as const
    }
  }
};
export default function AteliersParticuliers() {
  return <Layout>
      <SEOHead
        title="Ateliers pour Particuliers | Séances individuelles et collectives | Cerise Thérapie"
        description="Ateliers de Cuisine Thérapie© pour particuliers à Vienne (38). Séances individuelles ou en petit groupe pour explorer vos émotions par la cuisine."
        canonical="https://cerisetherapie.fr/ateliers-particuliers"
      />
      {/* Hero */}
      <section 
        className="py-12 md:py-20 lg:py-28 bg-cover bg-center relative"
        style={{ backgroundImage: `url(${atelierIndividuelImage})` }}
      >
        <div className="absolute inset-0 bg-cream/85" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 md:px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-xs md:text-sm font-medium mb-4 md:mb-6">
              <User size={14} className="md:w-4 md:h-4" />
              <span className="font-body">Ateliers pour les particuliers</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 md:mb-6">
              Votre moment de reconnexion
            </h1>
            <p className="text-base md:text-xl text-muted-foreground font-body leading-relaxed px-2">
              Offrez-vous un espace de créativité et d'exploration émotionnelle, 
              seul·e ou en petit groupe, dans un cadre bienveillant et sans jugement.
            </p>
          </div>
        </div>
      </section>

      {/* Individual */}
      <section className="py-12 md:py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs md:text-sm font-medium mb-3 md:mb-4">
                <User size={12} className="md:w-3.5 md:h-3.5" />
                <span className="font-body">Séance individuelle</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 md:mb-6">
                L'atelier individuel
              </h2>
              <p className="text-muted-foreground font-body text-sm md:text-base leading-relaxed mb-4 md:mb-6">
                Un moment privilégié, sur rendez-vous, pour explorer vos émotions 
                en toute intimité. Dans cet espace sécurisé, vous créez librement, 
                guidé·e par vos envies du moment et accompagné·e avec douceur par Alice.
              </p>
              <p className="text-muted-foreground font-body text-sm md:text-base leading-relaxed mb-6 md:mb-8">
                Idéal pour prendre du recul, traverser une période de questionnement, 
                ou simplement vous offrir un moment de ressourcement profond.
              </p>

              <div className="space-y-2 md:space-y-3 mb-6 md:mb-8">
                {individualBenefits.map(benefit => <div key={benefit} className="flex items-center gap-2 md:gap-3 text-foreground font-body text-sm md:text-base">
                    <Check size={16} className="text-primary flex-shrink-0 md:w-[18px] md:h-[18px]" />
                    <span>{benefit}</span>
                  </div>)}
              </div>

              <div className="flex flex-wrap gap-3 md:gap-4 mb-6 md:mb-8 text-xs md:text-sm text-muted-foreground font-body">
                <div className="flex items-center gap-1.5 md:gap-2">
                  <Clock size={14} className="text-primary md:w-4 md:h-4" />
                  <span>1h / 1h30 en présentiel ou 45min en visio</span>
                </div>
                <div className="flex items-center gap-1.5 md:gap-2">
                  <MapPin size={14} className="text-primary md:w-4 md:h-4" />
                  <span>Vienne ou Saint-Quentin-Fallavier</span>
                </div>
                <div className="flex items-center gap-1.5 md:gap-2">
                  <span className="text-base">🌾</span>
                  <span>Adaptations alimentaires possibles</span>
                </div>
              </div>

              <Button variant="cherry" size="lg" className="w-full sm:w-auto" asChild>
                <Link to="/contact">
                  Réserver une séance individuelle
                  <ArrowRight className="ml-2" size={18} />
                </Link>
              </Button>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-xl md:rounded-2xl bg-secondary overflow-hidden shadow-card max-w-md mx-auto lg:max-w-none">
                <img src={atelierIndividuelImage} alt="Atelier individuel de Cuisine Thérapie" className="w-full h-full object-cover" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collective */}
      <section className="py-12 md:py-20 lg:py-28 bg-cream">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="aspect-[4/3] rounded-xl md:rounded-2xl bg-secondary overflow-hidden shadow-card max-w-md mx-auto lg:max-w-none">
                <img src={atelierCollectifImage} alt="Atelier collectif de Cuisine Thérapie" className="w-full h-full object-cover" loading="lazy" />
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs md:text-sm font-medium mb-3 md:mb-4">
                <Users size={12} className="md:w-3.5 md:h-3.5" />
                <span className="font-body">Séance collective</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 md:mb-6">
                Les ateliers collectifs
              </h2>
              <p className="text-muted-foreground font-body text-sm md:text-base leading-relaxed mb-4 md:mb-6">
                Partagez un moment convivial en petit groupe. L'énergie collective 
                enrichit l'expérience : selon le format, vous créez ensemble une assiette 
                commune ou chacun·e la sienne. Les échanges ouvrent de nouvelles perspectives.
              </p>
              <p className="text-muted-foreground font-body text-sm md:text-base leading-relaxed mb-6 md:mb-8">
                Entre ami·es, en famille, ou entre participant·es qui se découvrent, 
                ces ateliers sont l'occasion de vivre ensemble une expérience 
                unique de créativité et de partage authentique.
              </p>

              <div className="space-y-2 md:space-y-3 mb-6 md:mb-8">
                {collectiveBenefits.map(benefit => <div key={benefit} className="flex items-center gap-2 md:gap-3 text-foreground font-body text-sm md:text-base">
                    <Check size={16} className="text-primary flex-shrink-0 md:w-[18px] md:h-[18px]" />
                    <span>{benefit}</span>
                  </div>)}
              </div>

              <div className="flex flex-wrap gap-3 md:gap-4 mb-6 md:mb-8 text-xs md:text-sm text-muted-foreground font-body">
                <div className="flex items-center gap-1.5 md:gap-2">
                  <Users size={14} className="text-primary md:w-4 md:h-4" />
                  <span>Petit groupe : A définir ensemble</span>
                </div>
                <div className="flex items-center gap-1.5 md:gap-2">
                  <Clock size={14} className="text-primary md:w-4 md:h-4" />
                  <span>Durée : sur devis</span>
                </div>
              </div>

              <Button variant="cherry" size="lg" className="w-full sm:w-auto" asChild>
                <Link to="/contact">
                  Voir les prochaines dates
                  <ArrowRight className="ml-2" size={18} />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Tarifs */}
      <section className="py-12 md:py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-12">
            <span className="text-3xl md:text-4xl mb-4 block">💰</span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 md:mb-4">
              Nos tarifs
            </h2>
            <p className="text-muted-foreground font-body text-sm md:text-base max-w-xl mx-auto">
              Des formules adaptées à vos besoins, en individuel ou en groupe
            </p>
          </div>

          <motion.div className="grid md:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{
          once: true,
          margin: "-100px"
        }}>
            {/* Carte Individuel */}
            <motion.div variants={cardVariants} whileHover={{
            y: -8,
            boxShadow: "0 20px 40px -15px hsl(var(--primary) / 0.15)"
          }} transition={{
            duration: 0.3,
            ease: "easeOut"
          }} className="bg-card border border-border rounded-xl md:rounded-2xl p-5 md:p-6 flex flex-col">
              <div className="flex items-center gap-2 mb-3 md:mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <User size={20} className="text-primary" />
                </div>
                <h3 className="font-display text-lg md:text-xl font-semibold text-foreground">Individuel</h3>
              </div>
              <p className="text-muted-foreground font-body text-xs md:text-sm mb-4">En présentiel ou visio</p>
              <div className="space-y-2 mb-6 flex-grow">
                <div className="flex justify-between items-center font-body text-sm">
                  <span className="text-foreground">1h</span>
                  <span className="font-semibold text-foreground">65€</span>
                </div>
                <div className="flex justify-between items-center font-body text-sm">
                  <span className="text-foreground">1h30</span>
                  <span className="font-semibold text-foreground">75€</span>
                </div>
                <div className="flex justify-between items-center font-body text-sm">
                  <span className="text-muted-foreground">45min visio</span>
                  <span className="font-semibold text-foreground">50€</span>
                </div>
              </div>
              <Button variant="cherry" size="sm" className="w-full" asChild>
                <Link to="/contact">
                  Réserver
                  <ArrowRight className="ml-2" size={16} />
                </Link>
              </Button>
            </motion.div>

            {/* Carte Découverte (mise en avant) */}
            <motion.div variants={cardVariants} whileHover={{
            y: -8,
            boxShadow: "0 20px 40px -15px hsl(var(--primary) / 0.3)"
          }} transition={{
            duration: 0.3,
            ease: "easeOut"
          }} className="bg-primary text-primary-foreground rounded-xl md:rounded-2xl p-5 md:p-6 flex flex-col relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-cherry-dark text-white text-xs font-medium px-3 py-1 rounded-full font-body">
                  Populaire
                </span>
              </div>
              <div className="flex items-center gap-2 mb-3 md:mb-4 mt-2">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Sparkles size={20} className="text-white" />
                </div>
                <h3 className="font-display text-lg md:text-xl font-semibold text-white">Découverte</h3>
              </div>
              <p className="text-white/80 font-body text-xs md:text-sm mb-4">1h30 • 3 personnes max</p>
              <div className="flex-grow flex items-center justify-center mb-6">
                <div className="text-center">
                  <span className="text-3xl md:text-4xl font-bold text-white font-display">55€</span>
                  <span className="text-white/80 font-body text-sm">/personne</span>
                </div>
              </div>
              <Button variant="soft" size="sm" className="w-full" asChild>
                <Link to="/contact">
                  Réserver
                  <ArrowRight className="ml-2" size={16} />
                </Link>
              </Button>
            </motion.div>

            {/* Carte Famille */}
            <motion.div variants={cardVariants} whileHover={{
            y: -8,
            boxShadow: "0 20px 40px -15px hsl(var(--primary) / 0.15)"
          }} transition={{
            duration: 0.3,
            ease: "easeOut"
          }} className="bg-card border border-border rounded-xl md:rounded-2xl p-5 md:p-6 flex flex-col">
              <div className="flex items-center gap-2 mb-3 md:mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Heart size={20} className="text-primary" />
                </div>
                <h3 className="font-display text-lg md:text-xl font-semibold text-foreground">Famille</h3>
              </div>
              <p className="text-muted-foreground font-body text-xs md:text-sm mb-4">1h30 • Duo parent/enfant</p>
              <div className="space-y-2 mb-6 flex-grow">
                <div className="flex justify-between items-center font-body text-sm">
                  <span className="text-foreground">Duo</span>
                  <span className="font-semibold text-foreground">90€</span>
                </div>
                <div className="flex justify-between items-center font-body text-sm">
                  <span className="text-muted-foreground">Enfant supplémentaire</span>
                  <span className="font-semibold text-foreground">+15€</span>
                </div>
                <div className="flex justify-between items-center font-body text-sm">
                  <span className="text-muted-foreground">Adulte supplémentaire</span>
                  <span className="font-semibold text-foreground">+20€</span>
                </div>
              </div>
              <Button variant="cherry" size="sm" className="w-full" asChild>
                <Link to="/contact">
                  Réserver
                  <ArrowRight className="ml-2" size={16} />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Adaptations */}
      <section className="py-10 md:py-16 bg-cream">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center p-6 md:p-8 rounded-xl md:rounded-2xl bg-secondary/50 border border-border">
            <span className="text-2xl md:text-3xl mb-3 md:mb-4 block">🌾</span>
            <h3 className="font-display text-lg md:text-xl font-semibold text-foreground mb-2 md:mb-3">Adaptations alimentaires</h3>
            <p className="text-muted-foreground font-body text-sm md:text-base">
              Tous les ateliers peuvent être adaptés aux régimes sans gluten et sans lactose. 
              Merci de le préciser lors de votre réservation.
            </p>
          </div>
        </div>
      </section>

      {/* Gift Card */}
      <section className="py-12 md:py-20 lg:py-28 bg-cream">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-4xl md:text-5xl mb-4 md:mb-6 block">🎁</span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 md:mb-6">
              Offrez un moment unique
            </h2>
            <p className="text-muted-foreground font-body text-base md:text-lg leading-relaxed mb-6 md:mb-8 px-2">
              La carte cadeau Cerise Thérapie, une idée originale pour faire découvrir 
              la Cuisine Thérapie© à vos proches. Un présent qui a du sens.
            </p>
            <Button variant="cherry" size="lg" className="w-full sm:w-auto" asChild>
              <Link to="/contact">
                Offrir un atelier
                <ArrowRight className="ml-2" size={18} />
              </Link>
            </Button>
            
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-20 lg:py-28 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6 text-white">
            Une question ? Envie de réserver ?
          </h2>
          <p className="font-body text-base md:text-lg opacity-90 mb-6 md:mb-8 max-w-xl mx-auto px-2">
            Contactez Alice pour échanger sur vos besoins et trouver la formule qui vous correspond.
          </p>
          <Button variant="soft" size="lg" className="w-full sm:w-auto" asChild>
            <Link to="/contact">
              Me contacter
              <ArrowRight className="ml-2" size={18} />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>;
}