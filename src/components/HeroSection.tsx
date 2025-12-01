import { Button } from "@/components/ui/button";

export const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center px-4 py-20 overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
      
      <div className="container mx-auto max-w-5xl relative z-10">
        <div className="text-center space-y-8 animate-in fade-in slide-in-from-bottom-10 duration-1000">
          {/* Main title with gradient */}
          <h1 className="text-5xl md:text-7xl font-black leading-tight">
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              Monétisez Votre Audience
            </span>
            <br />
            <span className="text-foreground">
              & Devenez un Influenceur Rentable
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Apprenez comment décrocher des partenariats, attirer les marques et vous 
            positionner comme une perle aux yeux des agences. En bonus : accès exclusif 
            à <span className="text-primary font-semibold">CollabAfriq Bêta</span>, 
            la première marketplace d'influence en Afrique.
          </p>

          {/* CTA Button */}
          <div className="pt-6">
            <Button 
              variant="hero" 
              size="xl"
              onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Découvrir les Forfaits
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
