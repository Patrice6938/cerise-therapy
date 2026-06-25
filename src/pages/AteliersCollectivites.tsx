import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Building2, Users, Clock, MapPin, Check } from "lucide-react";
import { motion } from "framer-motion";
import atelierCollectifImage from "@/assets/atelier-collectif.jpg";
const publicBenefits = ["Renforcement du lien social", "Accessibilité à tous les publics", "Accompagnement personnalisé", "Animation clé en main"];
const associationBenefits = ["Moments de partage uniques", "Cohésion de groupe", "Activité originale et fédératrice", "Adaptable à vos objectifs"];
export default function AteliersCollectivites() {
  return <Layout>
      <SEOHead
        title="Ateliers Collectivités | Accompagnement par la cuisine | Cerise Thérapie"
        description="Ateliers de Cuisine Thérapie© pour collectivités et associations. Renforcez le lien social et accompagnez vos publics par la cuisine à Vienne (38)."
        canonical="https://cerisetherapie.fr/ateliers-collectivites"
      />
      {/* Hero */}
      <section className="py-12 md:py-20 lg:py-28 bg-cover bg-center relative" style={{
      backgroundImage: `url(${atelierCollectifImage})`
    }}>
        <div className="absolute inset-0 bg-cream/85" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 md:px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-xs md:text-sm font-medium mb-4 md:mb-6">
              <Building2 size={14} className="md:w-4 md:h-4" />
              <span className="font-body">Ateliers pour les collectivités</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 md:mb-6">Quand la magie opère 🍒</h1>
            <p className="text-base md:text-xl text-muted-foreground font-body leading-relaxed px-2">
              Des ateliers où les odeurs, les couleurs et les saveurs réveillent la mémoire. 
              Un espace où chacun existe, se souvient, ressent et se relie aux autres.
            </p>
          </div>
        </div>
      </section>

      {/* EHPAD */}
      <section className="py-12 md:py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs md:text-sm font-medium mb-3 md:mb-4">
                <Building2 size={12} className="md:w-3.5 md:h-3.5" />
                <span className="font-body">EHPAD & Résidences seniors</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 md:mb-6">Souvenirs d'enfance ✨</h2>
              <p className="text-muted-foreground font-body text-sm md:text-base leading-relaxed mb-4 md:mb-6">
                Un atelier prévu pour 6 personnes... et 40 qui se retrouvent autour de la table ! 
                Pendant l'installation, les odeurs et les couleurs ont attiré les premiers regards curieux. 
                Puis les fauteuils se sont rapprochés, les familles sont restées, les soignants se sont assis.
              </p>
              <p className="text-muted-foreground font-body text-sm md:text-base leading-relaxed mb-6 md:mb-8">
                Le thème ? <strong>Souvenirs d'enfance</strong> — les petits-déjeuners d'autrefois, 
                les goûters préparés avec amour, les saveurs qui réveillent la mémoire. 
                Un goûter interactif où chacun peut :
              </p>

              <div className="space-y-2 md:space-y-3 mb-6 md:mb-8">
                {[{
                icon: "👁",
                text: "Utiliser ses 5 sens"
              }, {
                icon: "🍽",
                text: "Goûter librement, sans contrainte"
              }, {
                icon: "🗣",
                text: "Parler... ou simplement se laisser porter"
              }, {
                icon: "🎵",
                text: "Partager, rire, chanter ensemble"
              }].map(benefit => <div key={benefit.text} className="flex items-center gap-2 md:gap-3 text-foreground font-body text-sm md:text-base">
                    <span className="text-lg flex-shrink-0">{benefit.icon}</span>
                    <span>{benefit.text}</span>
                  </div>)}
              </div>

              <p className="text-muted-foreground font-body text-sm md:text-base leading-relaxed mb-4 md:mb-6 italic">
                Et la magie opère : des personnes qui parlent peu se mettent à raconter, 
                des émotions circulent, des regards pétillent, des gestes de tendresse émergent naturellement.
              </p>

              <div className="flex flex-wrap gap-3 md:gap-4 mb-6 md:mb-8 text-xs md:text-sm text-muted-foreground font-body">
                <div className="flex items-center gap-1.5 md:gap-2">
                  <Clock size={14} className="text-primary md:w-4 md:h-4" />
                  <span>Durée adaptée aux résidents</span>
                </div>
                <div className="flex items-center gap-1.5 md:gap-2">
                  <MapPin size={14} className="text-primary md:w-4 md:h-4" />
                  <span>Intervention sur site</span>
                </div>
                <div className="flex items-center gap-1.5 md:gap-2">
                  <span className="text-base">🌾</span>
                  <span>Textures et régimes adaptés</span>
                </div>
              </div>

              <Button variant="cherry" size="lg" className="w-full sm:w-auto" asChild>
                <Link to="/contact">
                  Demander un devis
                  <ArrowRight className="ml-2" size={18} />
                </Link>
              </Button>
            </div>

            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.5
          }} className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
              <div className="aspect-[4/3] rounded-xl md:rounded-2xl bg-secondary overflow-hidden shadow-card hover:shadow-lg transition-shadow duration-300">
                <img alt="Moment de tendresse en atelier - mains qui se tiennent" className="w-full h-full object-cover" src="/lovable-uploads/cerise_therapie_3.jpg" loading="lazy" />
              </div>
              <div className="aspect-[4/3] rounded-xl md:rounded-2xl bg-secondary overflow-hidden shadow-card hover:shadow-lg transition-shadow duration-300">
                <img alt="Atelier de cuisine thérapie avec fruits et interaction" className="w-full h-full object-cover" src="/lovable-uploads/cerise_therapie.jpg" loading="lazy" />
              </div>
              <div className="aspect-[4/3] sm:col-span-2 rounded-xl md:rounded-2xl bg-secondary overflow-hidden shadow-card hover:shadow-lg transition-shadow duration-300">
                <img alt="Collage de vues d'atelier en EHPAD" className="w-full h-full object-cover" src="/lovable-uploads/cerise_therapie_2.jpg" loading="lazy" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Témoignage */}
      <section className="py-10 md:py-16 bg-cream">
        <div className="container mx-auto px-4">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5
        }} className="max-w-2xl mx-auto">
            <Card className="bg-secondary/50 border-border p-6 md:p-8 text-center">
              <CardContent className="p-0">
                <span className="text-3xl md:text-4xl mb-4 block">💬</span>
                <blockquote className="font-display text-lg md:text-xl text-foreground italic mb-4">
                  "Bravo pour t'être adaptée, les yeux ont pétillé… 
                  On a rarement autant de monde conquis !"
                </blockquote>
                <p className="text-muted-foreground font-body text-sm md:text-base">
                  — <strong>Stéphanie Wernert</strong>, responsable animation en EHPAD
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Établissements publics */}
      <section className="py-12 md:py-20 lg:py-28 bg-cream">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="aspect-[4/3] rounded-xl md:rounded-2xl bg-secondary overflow-hidden shadow-card max-w-md mx-auto lg:max-w-none">
                <img alt="Atelier pour les collectivités" className="w-full h-full object-contain" src="/lovable-uploads/cc145c04-4276-45a3-9215-2c3c4fc31811.png" loading="lazy" />
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs md:text-sm font-medium mb-3 md:mb-4">
                <Building2 size={12} className="md:w-3.5 md:h-3.5" />
                <span className="font-body">Établissements publics</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 md:mb-6">
                Pour les mairies et institutions
              </h2>
              <p className="text-muted-foreground font-body text-sm md:text-base leading-relaxed mb-4 md:mb-6">
                Offrez à vos administrés une activité originale et bienveillante. 
                Les ateliers de Cuisine Thérapie© favorisent le lien social et 
                permettent à chacun de s'exprimer librement.
              </p>
              <p className="text-muted-foreground font-body text-sm md:text-base leading-relaxed mb-6 md:mb-8">
                Idéal pour les événements locaux, les journées thématiques, 
                ou les programmes de bien-être pour les habitants.
              </p>

              <div className="space-y-2 md:space-y-3 mb-6 md:mb-8">
                {publicBenefits.map(benefit => <div key={benefit} className="flex items-center gap-2 md:gap-3 text-foreground font-body text-sm md:text-base">
                    <Check size={16} className="text-primary flex-shrink-0 md:w-[18px] md:h-[18px]" />
                    <span>{benefit}</span>
                  </div>)}
              </div>

              <div className="flex flex-wrap gap-3 md:gap-4 mb-6 md:mb-8 text-xs md:text-sm text-muted-foreground font-body">
                <div className="flex items-center gap-1.5 md:gap-2">
                  <Clock size={14} className="text-primary md:w-4 md:h-4" />
                  <span>Durée adaptable selon vos besoins</span>
                </div>
                <div className="flex items-center gap-1.5 md:gap-2">
                  <MapPin size={14} className="text-primary md:w-4 md:h-4" />
                  <span>Intervention sur site</span>
                </div>
                <div className="flex items-center gap-1.5 md:gap-2">
                  <span className="text-base">🌾</span>
                  <span>Adaptations alimentaires possibles</span>
                </div>
              </div>

              <Button variant="cherry" size="lg" className="w-full sm:w-auto" asChild>
                <Link to="/contact">
                  Demander un devis
                  <ArrowRight className="ml-2" size={18} />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Associations */}
      <section className="py-12 md:py-20 lg:py-28 bg-cream">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="aspect-[4/3] rounded-xl md:rounded-2xl bg-secondary overflow-hidden shadow-card max-w-md mx-auto lg:max-w-none">
                <img alt="Atelier pour associations" className="w-full h-full object-contain" src="/lovable-uploads/55121b45-e91f-475a-9310-46080e6d3a9f.jpg" loading="lazy" />
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs md:text-sm font-medium mb-3 md:mb-4">
                <Users size={12} className="md:w-3.5 md:h-3.5" />
                <span className="font-body">Associations</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 md:mb-6">
                Pour vos adhérents
              </h2>
              <p className="text-muted-foreground font-body text-sm md:text-base leading-relaxed mb-4 md:mb-6">
                Proposez une activité originale à vos membres. La Cuisine Thérapie© 
                crée des moments de partage authentiques et renforce la cohésion 
                au sein de votre association.
              </p>
              <p className="text-muted-foreground font-body text-sm md:text-base leading-relaxed mb-6 md:mb-8">
                Que ce soit pour un événement ponctuel ou un cycle d'ateliers, 
                chaque intervention est pensée pour répondre à vos objectifs 
                et aux besoins de vos adhérents.
              </p>

              <div className="space-y-2 md:space-y-3 mb-6 md:mb-8">
                {associationBenefits.map(benefit => <div key={benefit} className="flex items-center gap-2 md:gap-3 text-foreground font-body text-sm md:text-base">
                    <Check size={16} className="text-primary flex-shrink-0 md:w-[18px] md:h-[18px]" />
                    <span>{benefit}</span>
                  </div>)}
              </div>

              <div className="flex flex-wrap gap-3 md:gap-4 mb-6 md:mb-8 text-xs md:text-sm text-muted-foreground font-body">
                <div className="flex items-center gap-1.5 md:gap-2">
                  <Users size={14} className="text-primary md:w-4 md:h-4" />
                  <span>Groupe : à définir ensemble</span>
                </div>
                <div className="flex items-center gap-1.5 md:gap-2">
                  <Clock size={14} className="text-primary md:w-4 md:h-4" />
                  <span>Durée : sur devis</span>
                </div>
              </div>

              <Button variant="cherry" size="lg" className="w-full sm:w-auto" asChild>
                <Link to="/contact">
                  Nous contacter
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
          <div className="max-w-2xl mx-auto text-center">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.5
          }} className="bg-primary text-primary-foreground rounded-xl md:rounded-2xl p-8 md:p-12">
              <span className="text-3xl md:text-4xl mb-4 block">💰</span>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                Tarifs sur devis
              </h2>
              <p className="text-white/90 font-body text-sm md:text-base mb-6 md:mb-8 max-w-lg mx-auto">
                Chaque intervention est unique. Contactez-moi pour échanger sur vos besoins 
                et recevoir une proposition adaptée à votre structure.
              </p>
              <Button variant="soft" size="lg" asChild>
                <Link to="/contact">
                  Demander un devis
                  <ArrowRight className="ml-2" size={18} />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Adaptations */}
      <section className="py-10 md:py-16 bg-cream">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center p-6 md:p-8 rounded-xl md:rounded-2xl bg-secondary/50 border border-border">
            <span className="text-2xl md:text-3xl mb-3 md:mb-4 block">🌾</span>
            <h3 className="font-display text-lg md:text-xl font-semibold text-foreground mb-2 md:mb-3">
              Adaptations alimentaires
            </h3>
            <p className="text-muted-foreground font-body text-sm md:text-base">
              Tous les ateliers peuvent être adaptés aux régimes sans gluten et sans lactose. 
              Merci de le préciser lors de votre demande.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-20 lg:py-28 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6 text-white">
            Un projet pour votre collectivité ? 🍒
          </h2>
          <p className="font-body text-base md:text-lg opacity-90 mb-6 md:mb-8 max-w-xl mx-auto px-2">
            Remettre l'humain au centre, une bouchée, une émotion, une histoire à la fois.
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