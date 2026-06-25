import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
const navLinks = [{
  href: "/",
  label: "Accueil"
}, {
  href: "/cuisine-therapie",
  label: "La Cuisine Thérapie©"
}, {
  href: "/ateliers-particuliers",
  label: "Particuliers"
}, {
  href: "/ateliers-entreprises",
  label: "Entreprises"
}, {
  href: "/ateliers-collectivites",
  label: "Collectivités"
}, {
  href: "/a-propos",
  label: "À propos"
}, {
  href: "/faq",
  label: "FAQ"
}, {
  href: "/contact",
  label: "Contact"
}];
export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  return <header className="fixed top-2 left-2 right-2 md:top-4 md:left-4 md:right-4 z-50">
      <div className="container mx-auto px-3 md:px-6 bg-background/90 backdrop-blur-md rounded-xl md:rounded-2xl shadow-lg shadow-primary/5 border border-border/50">
        <div className="flex items-center justify-between h-14 md:h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1.5 md:gap-2 group">
            <span className="text-2xl md:text-3xl group-hover:animate-float">🍒</span>
            <div className="flex flex-col">
              <span className="font-display text-base md:text-xl font-semibold text-foreground">
                Cerise Thérapie
              </span>
              <span className="text-[10px] md:text-xs text-muted-foreground font-body hidden sm:block">
                Libérer vos émotions  
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => <Link key={link.href} to={link.href} className={cn("px-4 py-2 rounded-lg text-sm font-medium transition-colors font-body", location.pathname === link.href ? "bg-secondary text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted")}>
                {link.label}
              </Link>)}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button variant="cherry" asChild>
              <Link to="/contact">Réserver un atelier</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden p-2 text-foreground" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Menu">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && <nav className="lg:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-2">
              {navLinks.map(link => <Link key={link.href} to={link.href} onClick={() => setIsMenuOpen(false)} className={cn("px-4 py-3 rounded-lg text-sm font-medium transition-colors font-body", location.pathname === link.href ? "bg-secondary text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted")}>
                  {link.label}
                </Link>)}
              <div className="pt-4 mt-2 border-t border-border">
                <Button variant="cherry" className="w-full" asChild>
                  <Link to="/contact" onClick={() => setIsMenuOpen(false)}>
                    Réserver un atelier
                  </Link>
                </Button>
              </div>
            </div>
          </nav>}
      </div>
    </header>;
}