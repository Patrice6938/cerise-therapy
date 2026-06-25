import { Layout } from "@/components/layout/Layout";
import { SEOHead } from "@/components/SEOHead";
import { Link } from "react-router-dom";

export default function Confidentialite() {
  return (
    <Layout>
      <SEOHead
        title="Politique de confidentialité | Cerise Thérapie"
        description="Politique de confidentialité et protection des données personnelles du site Cerise Thérapie. Conformité RGPD."
        canonical="https://cerisetherapie.fr/confidentialite"
      />
      {/* Hero */}
      <section className="py-20 lg:py-28 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              Politique de confidentialité
            </h1>
            <p className="text-muted-foreground font-body">
              Dernière mise à jour : janvier 2025
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto prose prose-neutral">
            
            {/* Introduction */}
            <div className="mb-12">
              <p className="text-muted-foreground font-body leading-relaxed">
                Cerise Thérapie, représenté par Alice Catalot, s'engage à protéger votre vie privée. 
                Cette politique de confidentialité explique comment nous collectons, utilisons et 
                protégeons vos données personnelles conformément au Règlement Général sur la 
                Protection des Données (RGPD).
              </p>
            </div>

            {/* Données collectées */}
            <div className="mb-12">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Données collectées
              </h2>
              <div className="space-y-4 text-muted-foreground font-body">
                <p>
                  Nous collectons uniquement les données que vous nous fournissez volontairement 
                  via le formulaire de contact :
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Nom et prénom</li>
                  <li>Adresse email</li>
                  <li>Numéro de téléphone (optionnel)</li>
                  <li>Type d'atelier souhaité</li>
                  <li>Contenu de votre message</li>
                  <li>Restrictions alimentaires éventuelles</li>
                </ul>
              </div>
            </div>

            {/* Finalités */}
            <div className="mb-12">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Finalités du traitement
              </h2>
              <div className="space-y-4 text-muted-foreground font-body">
                <p>Vos données sont utilisées exclusivement pour :</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Répondre à vos demandes de renseignements</li>
                  <li>Organiser et préparer les ateliers auxquels vous participez</li>
                  <li>Adapter les ateliers à vos contraintes alimentaires</li>
                  <li>Vous contacter en cas de besoin lié à votre réservation</li>
                </ul>
              </div>
            </div>

            {/* Base légale */}
            <div className="mb-12">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Base légale
              </h2>
              <p className="text-muted-foreground font-body">
                Le traitement de vos données repose sur votre consentement explicite, 
                manifesté lors de l'envoi du formulaire de contact, ainsi que sur 
                l'exécution de mesures précontractuelles (préparation d'une prestation).
              </p>
            </div>

            {/* Conservation */}
            <div className="mb-12">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Durée de conservation
              </h2>
              <div className="space-y-4 text-muted-foreground font-body">
                <p>
                  Vos données sont conservées pendant une durée de 3 ans à compter de 
                  notre dernier contact, sauf obligation légale de conservation plus longue.
                </p>
                <p>
                  À l'issue de cette période, vos données sont supprimées ou anonymisées.
                </p>
              </div>
            </div>

            {/* Partage */}
            <div className="mb-12">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Partage des données
              </h2>
              <p className="text-muted-foreground font-body">
                Vos données personnelles ne sont jamais vendues, louées ou partagées 
                avec des tiers à des fins commerciales. Elles peuvent être transmises 
                à des prestataires techniques (hébergeur) uniquement dans le cadre 
                du fonctionnement du site.
              </p>
            </div>

            {/* Droits */}
            <div className="mb-12">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Vos droits
              </h2>
              <div className="space-y-4 text-muted-foreground font-body">
                <p>Conformément au RGPD, vous disposez des droits suivants :</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong className="text-foreground">Droit d'accès :</strong> obtenir une copie de vos données</li>
                  <li><strong className="text-foreground">Droit de rectification :</strong> corriger des données inexactes</li>
                  <li><strong className="text-foreground">Droit à l'effacement :</strong> demander la suppression de vos données</li>
                  <li><strong className="text-foreground">Droit à la limitation :</strong> limiter le traitement de vos données</li>
                  <li><strong className="text-foreground">Droit à la portabilité :</strong> recevoir vos données dans un format lisible</li>
                  <li><strong className="text-foreground">Droit d'opposition :</strong> vous opposer à certains traitements</li>
                </ul>
              </div>
            </div>

            {/* Exercer ses droits */}
            <div className="mb-12">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Exercer vos droits
              </h2>
              <div className="space-y-4 text-muted-foreground font-body">
                <p>
                  Pour exercer vos droits ou pour toute question relative à la protection 
                  de vos données, vous pouvez nous contacter :
                </p>
                <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                  <p><strong className="text-foreground">Alice Catalot - Cerise Thérapie</strong></p>
                  <p>Email : <a href="mailto:alice@cerisetherapie.fr" className="text-primary hover:underline">alice@cerisetherapie.fr</a></p>
                </div>
                <p>
                  Nous nous engageons à répondre à votre demande dans un délai d'un mois.
                </p>
                <p>
                  Vous avez également le droit de déposer une réclamation auprès de la CNIL 
                  (Commission Nationale de l'Informatique et des Libertés) : 
                  <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline ml-1">
                    www.cnil.fr
                  </a>
                </p>
              </div>
            </div>

            {/* Cookies */}
            <div className="mb-12">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Cookies
              </h2>
              <p className="text-muted-foreground font-body">
                Ce site n'utilise pas de cookies de suivi ou de publicité. 
                Seuls des cookies techniques essentiels au fonctionnement du site 
                peuvent être déposés sur votre navigateur.
              </p>
            </div>

            {/* Sécurité */}
            <div className="mb-12">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Sécurité
              </h2>
              <p className="text-muted-foreground font-body">
                Nous mettons en œuvre des mesures techniques et organisationnelles 
                appropriées pour protéger vos données contre tout accès non autorisé, 
                modification, divulgation ou destruction. Le site utilise une connexion 
                sécurisée (HTTPS).
              </p>
            </div>

            {/* Modification */}
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Modification de la politique
              </h2>
              <p className="text-muted-foreground font-body">
                Cette politique de confidentialité peut être modifiée à tout moment. 
                Nous vous invitons à la consulter régulièrement. La date de dernière 
                mise à jour est indiquée en haut de cette page.
              </p>
            </div>

            {/* Retour */}
            <div className="mt-12 pt-8 border-t border-border">
              <Link 
                to="/" 
                className="text-primary hover:underline font-body"
              >
                ← Retour à l'accueil
              </Link>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
}
