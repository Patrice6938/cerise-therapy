import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { ArrowRight, Award, Heart, MapPin, Mail, Phone } from "lucide-react";
import aliceApropos from "@/assets/alice-apropos.png";
import aliceDesignBg from "@/assets/alice-design-bg.png";
import parcoursBg from "@/assets/parcours-bg.png";
export default function APropos() {
  return <Layout>
      <SEOHead
        title="Alice Catalot | Praticienne certifiée Cuisine Thérapie© | Cerise Thérapie"
        description="Découvrez le parcours d'Alice Catalot, praticienne certifiée en Cuisine Thérapie© à Vienne (38). Son approche bienveillante du développement personnel par la cuisine."
        canonical="https://cerisetherapie.fr/a-propos"
      />
      {/* Hero */}
      <section className="py-20 lg:py-28 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
                Bonjour, je suis Alice
              </h1>
              <p className="text-xl text-muted-foreground font-body leading-relaxed mb-6">
                Praticienne certifiée en Cuisine Thérapie©, j'accompagne avec douceur 
                et bienveillance tous ceux qui souhaitent explorer leurs émotions 
                à travers l'acte de cuisiner.
              </p>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground font-body">
                <div className="flex items-center gap-2">
                  <Award size={16} className="text-primary" />
                  <span>Certifiée Cuisine Thérapie©</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-primary" />
                  <span>Vienne & Saint-Quentin-Fallavier</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl bg-secondary overflow-hidden shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]">
                <img src={aliceApropos} alt="Alice Catalot - Praticienne certifiée en Cuisine Thérapie" className="w-full h-full object-cover" loading="lazy" />
              </div>
              {/* Badge */}
              <div className="absolute -bottom-6 -left-6 bg-card rounded-xl p-4 shadow-card border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Award size={24} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-foreground">Certifiée</p>
                    <p className="text-sm text-muted-foreground font-body">Cuisine Thérapie©</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section 
        className="py-20 lg:py-28 bg-cover bg-center bg-no-repeat relative" 
        style={{ backgroundImage: `url(${parcoursBg})` }}
      >
        <div className="absolute inset-0 bg-cream/85"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto">
            <div className="p-8 rounded-2xl bg-white/90 backdrop-blur-sm border border-border shadow-card">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8">
                Mon parcours
              </h2>
              
              <div className="space-y-6 text-muted-foreground font-body leading-relaxed">
                <p>
                  La Cuisine Thérapie© est entrée dans ma vie comme une évidence. 
                  Cette méthode unique, créée par Emmanuelle Turquet, m'a permis de découvrir 
                  une nouvelle façon de me connecter à moi-même et aux autres.
                </p>
                <p>
                  Formée et certifiée à cette approche, j'ai fait le choix de transmettre 
                  cette pratique pour accompagner ceux qui cherchent un outil différent, 
                  créatif et bienveillant de développement personnel.
                </p>
                <p>
                  Ce qui me guide ? La conviction profonde que chacun·e porte en soi 
                  des ressources insoupçonnées, et que la cuisine peut devenir un merveilleux 
                  révélateur de ces trésors intérieurs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8">
              Ma philosophie
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-6 rounded-xl bg-card border border-border">
                <Heart size={32} className="text-primary mb-4" />
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  Bienveillance
                </h3>
                <p className="text-muted-foreground font-body">
                  Chaque personne est accueillie là où elle en est, sans attente ni jugement. 
                  L'espace que je crée est un lieu sûr pour s'exprimer librement.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-card border border-border">
                <span className="text-3xl block mb-4">✨</span>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  Authenticité
                </h3>
                <p className="text-muted-foreground font-body">
                  Je crois en la puissance de l'authenticité. Ce qui compte, 
                  ce n'est pas le résultat dans l'assiette, c'est ce qui émerge en vous.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-card border border-border">
                <span className="text-3xl block mb-4">🎨</span>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  Créativité
                </h3>
                <p className="text-muted-foreground font-body">
                  L'improvisation ouvre des portes. Libéré·e des recettes, 
                  vous pouvez laisser parler votre intuition et votre créativité.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-card border border-border">
                <span className="text-3xl block mb-4">🤝</span>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  Accompagnement
                </h3>
                <p className="text-muted-foreground font-body">Je suis là pour vous accompagner avec douceur, pas pour vous diriger. Votre chemin vous appartient, je suis juste témoin de votre exploration.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certification */}
      <section className="py-20 lg:py-28 bg-cover bg-center bg-no-repeat relative" style={{
      backgroundImage: `url(${aliceDesignBg})`
    }}>
        <div className="absolute inset-0 bg-background/70"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto">
            <div className="p-8 rounded-2xl bg-white/90 backdrop-blur-sm border border-border shadow-card">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Award size={32} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                    Praticienne certifiée Cuisine Thérapie©
                  </h3>
                  <p className="text-muted-foreground font-body leading-relaxed">
                    La Cuisine Thérapie© est une méthode de développement personnel 
                    créée par Emmanuelle Turquet en 2013. Elle utilise l'acte de cuisiner 
                    comme outil d'exploration émotionnelle et de connaissance de soi.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 lg:py-28 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 text-white">
            Envie d'échanger ?
          </h2>
          <p className="font-body text-lg opacity-90 mb-8 max-w-xl mx-auto">
            Je serais ravie de répondre à vos questions et de vous accompagner 
            dans cette belle aventure.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button variant="soft" size="lg" asChild>
              <Link to="/contact">
                Me contacter
                <ArrowRight className="ml-2" size={18} />
              </Link>
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center text-sm font-body opacity-80">
            <a href="mailto:alice@cerisetherapie.fr" className="flex items-center gap-2 hover:opacity-100 transition-opacity justify-center">
              <Mail size={16} />
              <span>alice@cerisetherapie.fr</span>
            </a>
            <a href="tel:+33668243205" className="flex items-center gap-2 hover:opacity-100 transition-opacity justify-center">
              <Phone size={16} />
              <span>06 68 24 32 05</span>
            </a>
          </div>
        </div>
      </section>
    </Layout>;
}