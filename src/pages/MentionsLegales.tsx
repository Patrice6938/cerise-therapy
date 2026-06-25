import { Layout } from "@/components/layout/Layout";
import { SEOHead } from "@/components/SEOHead";

export default function MentionsLegales() {
  return (
    <Layout>
      <SEOHead
        title="Mentions légales | Cerise Thérapie"
        description="Mentions légales du site Cerise Thérapie. Informations sur l'éditeur, l'hébergeur et la propriété intellectuelle."
        canonical="https://cerisetherapie.fr/mentions-legales"
      />
      {/* Hero */}
      <section className="py-20 lg:py-28 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              Mentions légales
            </h1>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto prose prose-neutral">
            
            {/* Éditeur */}
            <div className="mb-12">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Éditeur du site
              </h2>
              <div className="space-y-2 text-muted-foreground font-body">
                <p><strong className="text-foreground">Cerise Thérapie</strong></p>
                <p>Alice Catalot - Praticienne certifiée en Cuisine Thérapie©</p>
                <p>Vienne & Saint-Quentin-Fallavier (38)</p>
                <p>Email : <a href="mailto:alice@cerisetherapie.fr" className="text-primary hover:underline">alice@cerisetherapie.fr</a></p>
                <p>Téléphone : <a href="tel:+33668243205" className="text-primary hover:underline">06 68 24 32 05</a></p>
                <p className="text-sm italic mt-4">
                  SIRET : [En cours d'immatriculation]
                </p>
              </div>
            </div>

            {/* Hébergeur */}
            <div className="mb-12">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Hébergeur
              </h2>
              <div className="space-y-2 text-muted-foreground font-body">
                <p><strong className="text-foreground">Cloudflare, Inc.</strong></p>
                <p>101 Townsend St</p>
                <p>San Francisco, CA 94107</p>
                <p>États-Unis</p>
                <p>Site web : <a href="https://www.cloudflare.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">www.cloudflare.com</a></p>
              </div>
            </div>

            {/* Propriété intellectuelle */}
            <div className="mb-12">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Propriété intellectuelle
              </h2>
              <div className="space-y-4 text-muted-foreground font-body">
                <p>
                  L'ensemble du contenu de ce site (textes, images, graphismes, logo, icônes, etc.) 
                  est la propriété exclusive de Cerise Thérapie, à l'exception des éléments 
                  expressément mentionnés comme appartenant à des tiers.
                </p>
                <p>
                  Toute reproduction, distribution, modification, adaptation, retransmission 
                  ou publication de ces éléments est strictement interdite sans l'accord 
                  préalable écrit de Cerise Thérapie.
                </p>
                <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                  <p className="font-medium text-foreground mb-2">
                    Note importante concernant la Cuisine Thérapie©
                  </p>
                  <p className="text-sm">
                    "Cuisine Thérapie©" est une marque déposée et une méthode créée par 
                    Emmanuelle Turquet. L'utilisation de ce terme sur ce site s'inscrit 
                    dans le cadre de la certification obtenue par Alice Catalot, 
                    praticienne certifiée en Cuisine Thérapie©.
                  </p>
                </div>
              </div>
            </div>

            {/* Responsabilité */}
            <div className="mb-12">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Limitation de responsabilité
              </h2>
              <div className="space-y-4 text-muted-foreground font-body">
                <p>
                  Les informations contenues sur ce site sont aussi précises que possible 
                  et le site est périodiquement mis à jour, mais peut toutefois contenir 
                  des inexactitudes, des omissions ou des lacunes.
                </p>
                <p>
                  Les ateliers de Cuisine Thérapie© s'inscrivent dans une démarche de 
                  bien-être et de développement personnel. Ils ne remplacent en aucun cas 
                  un accompagnement médical ou psychologique.
                </p>
              </div>
            </div>

            {/* Crédits */}
            <div className="mb-12">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Crédits
              </h2>
              <div className="space-y-2 text-muted-foreground font-body">
                <p>
                  <strong className="text-foreground">Conception et développement :</strong>{" "}
                  <a href="https://www.jeremyai.fr" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    Jérémy GONIN
                  </a>
                </p>
                <p>
                  <strong className="text-foreground">Photographies :</strong> Cerise Thérapie
                </p>
              </div>
            </div>

            {/* Droit applicable */}
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Droit applicable
              </h2>
              <p className="text-muted-foreground font-body">
                Le présent site et ses mentions légales sont soumis au droit français. 
                En cas de litige, les tribunaux français seront seuls compétents.
              </p>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
}
