import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, Star } from "lucide-react";
import ParticipantCounter, { incrementParticipantCount } from "@/components/ParticipantCounter";

interface PricingTier {
  name: string;
  price: string;
  popular?: boolean;
  features: string[];
  ctaText: string;
  ctaLink: string;
  color?: string;
}

export const PricingSection = () => {
  const getGradientStyle = (tierName: string) => {
    switch (tierName) {
      case "Essentiel":
        return "from-[#6366F1] to-[#8B5CF6]";
      case "Standard":
        return "from-[#F59E0B] to-[#D97706]";
      case "Premium":
        return "from-[#10B981] to-[#059669]";
      default:
        return "from-primary to-primary";
    }
  };

  const getTierColor = (tierName: string) => {
    switch (tierName) {
      case "Essentiel":
        return "#6366F1";
      case "Standard":
        return "#F59E0B";
      case "Premium":
        return "#10B981";
      default:
        return "#000";
    }
  };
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

  const handlePurchase = (link: string) => {
    try {
      // increment local counter to reflect a purchase click (persisted)
      incrementParticipantCount(1);
    } catch {}
    // redirect to external payment link
    window.location.href = link;
  };

  return (
    <section id="pricing" className="py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center space-y-4 mb-6">
          <h2 className="text-4xl md:text-5xl font-bold">
            Choisissez Votre <span className="text-primary">Forfait</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Des offres adaptées à tous les niveaux pour démarrer votre aventure d'influenceur rentable
          </p>
        </div>

        <div className="mb-8 flex items-center justify-center">
          <ParticipantCounter />
        </div>

        <div className="mb-8 text-center">
          <div className="inline-block px-4 py-2 bg-primary/5 text-primary rounded-full text-sm font-semibold">Garantie 30 jours satisfait ou remboursé</div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <Card
              key={index}
              className={`relative p-8 transition-all duration-300 hover:scale-105 border-2 ${
                tier.popular
                  ? `bg-gradient-to-br ${getGradientStyle(tier.name)} shadow-lg`
                  : `bg-gradient-to-br ${getGradientStyle(tier.name)}`
              }`}
              style={{ 
                animationDelay: `${index * 150}ms`,
                borderColor: getTierColor(tier.name) + "40"
              }}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div 
                    className="flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm font-bold shadow-lg"
                    style={{ backgroundColor: getTierColor(tier.name) }}
                  >
                    <Star className="w-4 h-4 fill-current" />
                    Populaire
                  </div>
                </div>
              )}

              <div className="space-y-6">
                {/* Header */}
                <div className="text-center space-y-2 pt-4">
                  <h3 className="text-2xl font-bold text-white">{tier.name}</h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-black text-white">{tier.price}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-4 py-6">
                  {tier.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-white/20 flex items-center justify-center mt-0.5">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-sm text-white/90 leading-relaxed">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Access & payment info */}
                <div className="mt-4 text-sm text-white/80 bg-white/10 p-3 rounded-md">
                  <div><strong>Accès :</strong> Accès immédiat aux contenus après paiement.</div>
                  <div className="mt-1"><strong>Support :</strong> Groupe privé + support par message.</div>
                </div>

                {/* CTA */}
                <div className="mt-6">
                  <Button
                    size="lg"
                    className="w-full font-bold text-base shadow-lg hover:shadow-xl transition-all"
                    style={{
                      backgroundColor: getTierColor(tier.name),
                      color: "#fff",
                      borderColor: getTierColor(tier.name)
                    }}
                    onClick={() => handlePurchase(tier.ctaLink)}
                  >
                    {tier.ctaText}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
