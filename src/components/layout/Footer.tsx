import { Link } from "react-router-dom";
import { Instagram, Facebook, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-cream border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-3xl">🍒</span>
              <span className="font-display text-xl font-semibold text-foreground">
                Cerise Thérapie
              </span>
            </Link>
            <p className="text-muted-foreground text-sm font-body leading-relaxed">
              Atelier bien-être par la cuisine émotionnelle. 
              Mieux-être, créativité & assiettes qui parlent.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/cerise.therapie/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61577928954107"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.linkedin.com/company/cerise-th%C3%A9rapie/posts/?feedView=all"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4 text-foreground">
              Explorer
            </h4>
            <ul className="space-y-3 font-body text-sm">
              <li>
                <Link to="/cuisine-therapie" className="text-muted-foreground hover:text-primary transition-colors">
                  La Cuisine Thérapie©
                </Link>
              </li>
              <li>
                <Link to="/ateliers-particuliers" className="text-muted-foreground hover:text-primary transition-colors">
                  Ateliers Particuliers
                </Link>
              </li>
              <li>
                <Link to="/ateliers-entreprises" className="text-muted-foreground hover:text-primary transition-colors">
                  Ateliers Entreprises
                </Link>
              </li>
              <li>
                <Link to="/ateliers-collectivites" className="text-muted-foreground hover:text-primary transition-colors">
                  Ateliers Collectivités
                </Link>
              </li>
              <li>
                <Link to="/a-propos" className="text-muted-foreground hover:text-primary transition-colors">
                  À propos d'Alice
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-muted-foreground hover:text-primary transition-colors">
                  Questions fréquentes
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4 text-foreground">
              Contact
            </h4>
            <ul className="space-y-3 font-body text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail size={16} className="text-primary" />
                <a href="mailto:alice@cerisetherapie.fr" className="hover:text-primary transition-colors">
                  alice@cerisetherapie.fr
                </a>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone size={16} className="text-primary" />
                <a href="tel:+33668243205" className="hover:text-primary transition-colors">
                  06 68 24 32 05
                </a>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin size={16} className="text-primary mt-0.5" />
                <span>Vienne & Saint-Quentin-Fallavier</span>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4 text-foreground">
              Informations
            </h4>
            <ul className="space-y-3 font-body text-sm">
              <li>
                <Link to="/mentions-legales" className="text-muted-foreground hover:text-primary transition-colors">
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link to="/confidentialite" className="text-muted-foreground hover:text-primary transition-colors">
                  Politique de confidentialité
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Réserver un atelier
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground font-body">
            <p>© 2025 Cerise Thérapie – Alice Catalot. Tous droits réservés.</p>
            <p className="text-xs">
              La Cuisine Thérapie© est une méthode créée par Emmanuelle Turquet.
            </p>
          </div>
          <div className="mt-4 text-center">
            <p className="text-xs text-muted-foreground font-body">
              Réalisé par{" "}
              <a
                href="https://www.jeremyai.fr"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors underline"
              >
                Jérémy GONIN
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-muted/50 py-4">
        <p className="container mx-auto px-4 text-xs text-center text-muted-foreground font-body">
          Ces ateliers s'inscrivent dans une démarche de bien-être et de développement personnel. 
          Ils ne remplacent pas un accompagnement médical ou psychologique.
        </p>
      </div>
    </footer>
  );
}
