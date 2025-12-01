import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, Star } from "lucide-react";

interface PricingTier {
  name: string;
  price: string;
  popular?: boolean;
  features: string[];
  ctaText: string;
  ctaLink: string;
}

export const PricingSection = () => {
  const tiers: PricingTier[] = [
    {
      name: "Essentiel",
      price: "19$",
      features: [
        "Accès à la formation complète (vidéo)",
        "Accès au groupe privé WhatsApp",
        "Certificat de participation",
      ],
      ctaText: "Je choisis Essentiel",
      ctaLink: "https://my.moneyfusion.net/692e0344e53614941fabb88a",
    },
    {
      name: "Standard",
      price: "39$",
      popular: true,
      features: [
        "Tout dans Essentiel",
        "Accès anticipé à CollabAfriq Bêta",
        "Appel de coaching de 15 min",
        "Pack bonus : 3 modèles de proposition de partenariat",
      ],
      ctaText: "Je choisis Standard",
      ctaLink: "https://my.moneyfusion.net/692e05f1e53614941fabcd6d",
    },
    {
      name: "Premium",
      price: "69$",
      features: [
        "Tout dans Standard",
        "Accès à un mini-programme \"Personal Branding\"",
        "Audit de profil (Instagram ou TikTok)",
        "Coaching privé de 45 min",
      ],
      ctaText: "Je choisis Premium",
      ctaLink: "https://my.moneyfusion.net/692e0715e53614941fabd401",
    },
  ];

  return (
    <section id="pricing" className="py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Choisissez Votre <span className="text-primary">Forfait</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Des offres adaptées à tous les niveaux pour démarrer votre aventure d'influenceur rentable
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <Card
              key={index}
              className={`relative p-8 transition-all duration-300 hover:scale-105 ${
                tier.popular
                  ? "bg-gradient-to-br from-card to-primary/5 border-primary shadow-card"
                  : "bg-card border-border/50 hover:border-primary/30"
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-primary text-white text-sm font-bold shadow-glow">
                    <Star className="w-4 h-4 fill-current" />
                    Populaire
                  </div>
                </div>
              )}

              <div className="space-y-6">
                {/* Header */}
                <div className="text-center space-y-2 pt-4">
                  <h3 className="text-2xl font-bold text-foreground">{tier.name}</h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-black text-primary">{tier.price}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-4 py-6">
                  {tier.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-sm text-foreground leading-relaxed">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <Button
                  variant={tier.popular ? "popular" : "default"}
                  size="lg"
                  className="w-full"
                  onClick={() => window.location.href = tier.ctaLink}
                >
                  {tier.ctaText}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
