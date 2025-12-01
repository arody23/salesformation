import { Check } from "lucide-react";
import { Card } from "@/components/ui/card";

export const LearningSection = () => {
  const learningPoints = [
    "Comment se positionner en tant qu'influenceur",
    "Attirer les marques sans avoir des millions d'abonnés",
    "Construire une image de marque personnelle forte",
    "Monétiser votre contenu de manière stratégique",
    "Utiliser CollabAfriq pour vos futures collaborations",
  ];

  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-4xl md:text-5xl font-bold">
            Ce Que Vous Allez <span className="text-primary">Apprendre</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Un programme complet pour transformer votre audience en source de revenus
          </p>
        </div>

        <Card className="p-8 md:p-12 bg-card shadow-card border-border/50">
          <div className="grid md:grid-cols-2 gap-6">
            {learningPoints.map((point, index) => (
              <div 
                key={index}
                className="flex items-start gap-4 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Check className="w-5 h-5 text-primary" />
                </div>
                <p className="text-lg text-foreground leading-relaxed">
                  {point}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
};
