import { Layout } from "@/components/layout/Layout";
import { SEOHead } from "@/components/SEOHead";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const faqParticuliers = [
  {
    question: "Ai-je besoin de savoir cuisiner pour participer ?",
    answer: "Absolument pas ! La Cuisine Thérapie© ne requiert aucune compétence culinaire. L'objectif n'est pas de réaliser un plat parfait, mais de vivre une expérience d'expression et de créativité. Vous êtes guidé·e à chaque étape, dans un cadre bienveillant et sans jugement.",
  },
  {
    question: "Comment se déroule un atelier individuel ?",
    answer: "L'atelier commence par un temps d'accueil et d'échange pour comprendre où vous en êtes. Ensuite, vous êtes invité·e à créer librement, en improvisant à partir des ingrédients disponibles. Enfin, nous prenons un temps pour observer et échanger sur votre création, cette 'assiette qui parle'. L'atelier dure environ 2 heures.",
  },
  {
    question: "Les ateliers sont-ils adaptés aux régimes sans gluten ou sans lactose ?",
    answer: "Oui ! Tous les ateliers peuvent être adaptés aux restrictions alimentaires (sans gluten, sans lactose, allergies...). Merci de le préciser lors de votre réservation afin que je puisse préparer les ingrédients adaptés.",
  },
  {
    question: "Où se déroulent les ateliers ?",
    answer: "Les ateliers se déroulent à Vienne ou Saint-Quentin-Fallavier (38). Selon la formule, ils peuvent avoir lieu dans un espace dédié ou à domicile. Les détails vous seront communiqués lors de la réservation.",
  },
];

const faqEntreprises = [
  {
    question: "Quels sont les bénéfices pour mon équipe ?",
    answer: "La Cuisine Thérapie© en entreprise favorise la cohésion d'équipe, améliore la communication, stimule la créativité et contribue au bien-être au travail (QVCT). C'est une expérience originale qui crée des souvenirs partagés et renforce les liens entre collaborateurs.",
  },
  {
    question: "Combien de personnes peuvent participer ?",
    answer: "Les ateliers entreprises peuvent accueillir de 4 à 12 personnes. Pour les grands groupes, des solutions sur-mesure peuvent être envisagées. Contactez-moi pour discuter de vos besoins spécifiques.",
  },
  {
    question: "L'atelier peut-il avoir lieu dans nos locaux ?",
    answer: "Oui, je peux intervenir dans vos locaux si vous disposez d'un espace adapté (cuisine ou espace avec point d'eau). Je peux également vous proposer des lieux partenaires dans la région de Vienne / Saint-Quentin-Fallavier.",
  },
  {
    question: "Quel est le tarif pour une intervention entreprise ?",
    answer: "Chaque intervention est unique et les tarifs dépendent du format choisi (durée, nombre de participants, lieu...). Je vous invite à me contacter pour recevoir un devis personnalisé adapté à vos besoins et à votre budget.",
  },
];

export default function FAQ() {
  return (
    <Layout>
      <SEOHead
        title="Questions fréquentes sur la Cuisine Thérapie© | Cerise Thérapie"
        description="Retrouvez les réponses aux questions les plus fréquentes sur les ateliers de Cuisine Thérapie© pour particuliers et entreprises à Vienne (38)."
        canonical="https://cerisetherapie.fr/faq"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [...faqParticuliers, ...faqEntreprises].map((item) => ({
              "@type": "Question",
              "name": item.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": item.answer,
              },
            })),
          }),
        }}
      />
      {/* Hero */}
      <section className="py-20 lg:py-28 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              Questions fréquentes
            </h1>
            <p className="text-xl text-muted-foreground font-body leading-relaxed">
              Tout ce que vous avez besoin de savoir sur les ateliers de Cuisine Thérapie©.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Particuliers */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8">
              Pour les particuliers
            </h2>

            <Accordion type="single" collapsible className="space-y-4">
              {faqParticuliers.map((item, index) => (
                <AccordionItem
                  key={index}
                  value={`particulier-${index}`}
                  className="border border-border rounded-xl px-6 data-[state=open]:bg-card"
                >
                  <AccordionTrigger className="text-left font-display font-semibold text-foreground hover:no-underline py-6">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground font-body leading-relaxed pb-6">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="mt-8 text-center">
              <Button variant="cherryOutline" asChild>
                <Link to="/ateliers-particuliers">
                  Découvrir les ateliers particuliers
                  <ArrowRight className="ml-2" size={16} />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Entreprises */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8">
              Pour les entreprises
            </h2>

            <Accordion type="single" collapsible className="space-y-4">
              {faqEntreprises.map((item, index) => (
                <AccordionItem
                  key={index}
                  value={`entreprise-${index}`}
                  className="border border-border rounded-xl px-6 data-[state=open]:bg-card"
                >
                  <AccordionTrigger className="text-left font-display font-semibold text-foreground hover:no-underline py-6">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground font-body leading-relaxed pb-6">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="mt-8 text-center">
              <Button variant="cherryOutline" asChild>
                <Link to="/ateliers-entreprises">
                  Découvrir les ateliers entreprises
                  <ArrowRight className="ml-2" size={16} />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
            Vous avez d'autres questions ?
          </h2>
          <p className="font-body text-lg opacity-90 mb-8 max-w-xl mx-auto">
            N'hésitez pas à me contacter, je serai ravie de vous répondre personnellement.
          </p>
          <Button variant="soft" size="lg" asChild>
            <Link to="/contact">
              Me contacter
              <ArrowRight className="ml-2" size={18} />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
