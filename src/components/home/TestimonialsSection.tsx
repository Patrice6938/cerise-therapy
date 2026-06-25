import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "J'ai eu la chance de participer à un atelier de cuisine thérapie, et quelle belle découverte ! J'ai adoré cette approche qui est un vrai moment de reconnexion à soi et à ses émotions. Ce qui m'a particulièrement marqué, c'est le plaisir de faire sans jugement et de se laisser porter par son ressenti. Et ce qui prend forme dans l'assiette est vraiment étonnant : chaque composition révèle quelque chose de soi, de son histoire. Un immense merci à Alice pour son accompagnement bienveillant et tout en douceur. Une très belle expérience pour se reconnecter à soi autrement.",
    author: "Sandra",
    role: "Assistante indépendante",
    placeholder: false,
    featured: true,
  },
  {
    quote: "Je ne peux que recommander cette expérience bienveillante et vitaminée que tu nous proposes, et que j'ai eu la chance de découvrir. Waow, j'ai adoré ! En te souhaitant le meilleur pour cette nouvelle aventure et à une prochaine je l'espère 😊",
    author: "Laure Anaïs",
    role: "Chargée de marketing",
    placeholder: false,
    featured: false,
  },
  {
    quote: "Merci Cerise Thérapie et Alice Catalot pour avoir su créer ce moment de partage qui restera inoubliable ! Tu as su t'adapter au succès époustouflant de ce temps proposé à nos résidents. Toute la maison a été transportée dans les souvenirs d'enfance. Un bel exemple de ce que la cuisine peut faire émerger. Mille merci à toi 🤩",
    author: "Stéphanie Wernert",
    role: "Directrice ESSMS / DAF",
    placeholder: false,
    featured: false,
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-12 md:py-20 lg:py-28 bg-[hsl(120,35%,45%)]">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-8 md:mb-16">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 md:mb-4">
            Vos retours d'expériences
          </h2>
          <p className="text-white/80 font-body text-base md:text-lg">
            Des expériences authentiques partagées avec bienveillance.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`relative p-5 md:p-8 rounded-xl md:rounded-2xl bg-white/95 backdrop-blur-sm hover:shadow-card transition-shadow ${
                testimonial.featured ? "sm:col-span-2 md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <Quote size={24} className="md:w-8 md:h-8 text-[hsl(120,35%,45%)]/30 mb-3 md:mb-4" />
              <blockquote className="font-body text-foreground text-sm md:text-base leading-relaxed mb-4 md:mb-6">
                "{testimonial.quote}"
              </blockquote>
              <footer className="flex items-center gap-2.5 md:gap-3">
                <div className="w-8 md:w-10 h-8 md:h-10 rounded-full bg-[hsl(120,35%,45%)]/20 flex items-center justify-center text-[hsl(120,35%,45%)] font-semibold text-sm md:text-base">
                  {testimonial.author.charAt(0).toUpperCase()}
                </div>
                <div>
                  <cite className="not-italic font-medium text-foreground text-xs md:text-sm block">
                    {testimonial.author}
                  </cite>
                  <span className="text-muted-foreground text-[10px] md:text-xs">
                    {testimonial.role}
                  </span>
                </div>
              </footer>
              {testimonial.placeholder && (
                <div className="absolute top-4 right-4 px-2 py-1 rounded text-xs bg-accent text-accent-foreground font-body">
                  [À VALIDER]
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
