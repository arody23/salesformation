import React from "react";

const testimonials = [
  {
    quote: "J'ai doublé mes partenariats en 2 mois grâce à la méthode expliquée.",
    name: "Aïcha D.",
    role: "Créatrice de contenu - Côte d'Ivoire",
  },
  {
    quote: "Le coaching m'a aidé à structurer mes offres pour les marques.",
    name: "Jean K.",
    role: "Influenceur - Sénégal",
  },
  {
    quote: "L'accès à CollabAfriq m'a mis en relation avec 3 agences en 1 mois.",
    name: "Fatou S.",
    role: "Micro-influenceuse - Mali",
  },
];

export const Testimonials = () => {
  return (
    <section className="py-16 px-4 bg-background/50">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-8">
          <h3 className="text-3xl font-bold">Ils ont transformé leur influence</h3>
          <p className="text-muted-foreground">Témoignages réels de participants qui ont suivi la formation</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="p-6 bg-card rounded-lg shadow-sm">
              <div className="text-lg leading-relaxed text-foreground">“{t.quote}”</div>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">{t.name.split(' ')[0][0]}</div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
