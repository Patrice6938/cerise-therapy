import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <section className="py-20 lg:py-28 bg-gradient-hero min-h-[70vh] flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <span className="text-6xl mb-6 block">🍒</span>
            <h1 className="font-display text-6xl md:text-8xl font-bold text-primary mb-4">
              404
            </h1>
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-foreground mb-4">
              Page introuvable
            </h2>
            <p className="text-lg text-muted-foreground font-body leading-relaxed mb-8">
              Oups ! La page que vous recherchez semble avoir disparu de la cuisine... 
              Pas d'inquiétude, retournons ensemble vers un endroit plus savoureux !
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="cherry" size="lg" asChild>
                <Link to="/">
                  <Home className="mr-2" size={18} />
                  Retour à l'accueil
                </Link>
              </Button>
              <Button variant="cherryOutline" size="lg" onClick={() => window.history.back()}>
                <ArrowLeft className="mr-2" size={18} />
                Page précédente
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
