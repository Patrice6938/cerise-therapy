import { Layout } from "@/components/layout/Layout";
import { SEOHead } from "@/components/SEOHead";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Instagram, Facebook, Linkedin, Send, Check, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import contactHeroBg from "@/assets/contact-hero-bg.jpg";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "particulier",
    message: "",
    dietary: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('send-contact-email', {
        body: formData,
      });

      if (error) throw error;
      if (data?.error) throw new Error(data.error);

      setIsSubmitted(true);
    } catch (error) {
      console.error("Error sending message:", error);
      toast({
        title: "Erreur d'envoi",
        description: "Une erreur est survenue. Veuillez réessayer ou me contacter directement par email.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <Layout>
      <SEOHead
        title="Contact | Réservez votre atelier de Cuisine Thérapie© | Cerise Thérapie"
        description="Contactez Alice Catalot pour réserver votre atelier de Cuisine Thérapie© à Vienne (38). Particuliers, entreprises et collectivités."
        canonical="https://cerisetherapie.fr/contact"
      />
      {/* Hero */}
      <section 
        className="py-12 md:py-20 lg:py-28 bg-cover bg-center relative"
        style={{ backgroundImage: `url(${contactHeroBg})` }}
      >
        <div className="absolute inset-0 bg-cream/80" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <span className="text-3xl md:text-4xl mb-4 md:mb-6 block">🍒</span>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 md:mb-6">
              Prenons contact
            </h1>
            <p className="text-base md:text-xl text-muted-foreground font-body leading-relaxed px-2">
              Une question, une envie de réserver un atelier, ou simplement besoin d'en savoir plus ? 
              Je vous réponds avec plaisir.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 md:py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Form */}
            <div>
              <h2 className="font-display text-xl md:text-2xl font-semibold text-foreground mb-4 md:mb-6">
                Envoyez-moi un message
              </h2>

              {isSubmitted ? (
                <div className="p-8 rounded-2xl bg-secondary/50 border border-border text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Check size={32} className="text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    Message envoyé !
                  </h3>
                  <p className="text-muted-foreground font-body">
                    Merci pour votre message. Je vous répondrai dans les plus brefs délais.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="font-body">
                        Votre nom *
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Marie Dupont"
                        className="font-body"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="font-body">
                        Votre email *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="marie@exemple.fr"
                        className="font-body"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="font-body">
                        Téléphone (optionnel)
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="06 12 34 56 78"
                        className="font-body"
                      />
                      <p className="text-xs text-muted-foreground font-body">
                        Pour vous recontacter si besoin
                      </p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject" className="font-body">
                        Je suis intéressé·e par *
                      </Label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="flex h-11 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm font-body ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <option value="particulier">Atelier individuel</option>
                        <option value="collectif">Atelier collectif</option>
                        <option value="entreprise">Atelier entreprise</option>
                        <option value="cadeau">Carte cadeau</option>
                        <option value="autre">Autre question</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="font-body">
                      Votre message *
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Parlez-moi de vos attentes, de vos questions, ou de ce qui vous amène vers la Cuisine Thérapie©..."
                      className="min-h-[150px] font-body"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dietary" className="font-body">
                      Restrictions alimentaires (optionnel)
                    </Label>
                    <Input
                      id="dietary"
                      name="dietary"
                      value={formData.dietary}
                      onChange={handleChange}
                      placeholder="Sans gluten, sans lactose, allergies..."
                      className="font-body"
                    />
                    <p className="text-xs text-muted-foreground font-body">
                      Pour adapter l'atelier à vos besoins
                    </p>
                  </div>

                  <Button type="submit" variant="cherry" size="lg" className="w-full sm:w-auto" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 size={18} className="mr-2 animate-spin" />
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        <Send size={18} className="mr-2" />
                        Envoyer mon message
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-muted-foreground font-body">
                    En envoyant ce formulaire, vous acceptez que vos données soient utilisées 
                    pour vous recontacter. Consultez notre{" "}
                    <a href="/confidentialite" className="text-primary hover:underline">
                      politique de confidentialité
                    </a>.
                  </p>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="lg:pl-8">
              <h2 className="font-display text-2xl font-semibold text-foreground mb-6">
                Autres moyens de contact
              </h2>

              <div className="space-y-6 mb-12">
                <a
                  href="mailto:alice@cerisetherapie.fr"
                  className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-foreground">Email</p>
                    <p className="text-muted-foreground font-body">alice@cerisetherapie.fr</p>
                  </div>
                </a>

                <a
                  href="tel:+33668243205"
                  className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-foreground">Téléphone</p>
                    <p className="text-muted-foreground font-body">06 68 24 32 05</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border">
                  <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-foreground">Localisation</p>
                    <p className="text-muted-foreground font-body">
                      Vienne (38) & Saint-Quentin-Fallavier (38)
                    </p>
                    <p className="text-sm text-muted-foreground font-body mt-1">
                      Ateliers sur site ou à domicile selon les formules
                    </p>
                  </div>
                </div>
              </div>

              {/* Social */}
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-4">
                  Suivez-moi sur les réseaux
                </h3>
                <div className="flex gap-4">
                  <a
                    href="https://www.instagram.com/cerise.therapie/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram size={20} />
                  </a>
                  <a
                    href="https://www.facebook.com/profile.php?id=61577928954107"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                    aria-label="Facebook"
                  >
                    <Facebook size={20} />
                  </a>
                  <a
                    href="https://www.linkedin.com/company/cerise-th%C3%A9rapie/posts/?feedView=all"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={20} />
                  </a>
                </div>
              </div>

              {/* Response time */}
              <div className="mt-8 p-4 rounded-lg bg-accent/50 border border-border">
                <p className="text-sm text-muted-foreground font-body">
                  💬 Je réponds généralement sous 24 à 48h. 
                  En cas d'urgence, n'hésitez pas à m'appeler.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
