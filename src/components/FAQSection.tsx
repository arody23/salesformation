import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const FAQSection = () => {
  const faqs = [
    {
      question: "La formation est-elle en ligne ?",
      answer: "Oui, la formation est 100% en ligne et accessible immédiatement après votre achat. Vous pouvez suivre les modules à votre rythme, où que vous soyez.",
    },
    {
      question: "Peut-on payer par Mobile Money ?",
      answer: "Oui, nous acceptons les paiements par Mobile Money pour les participants en Afrique. Contactez-nous après avoir choisi votre forfait pour obtenir les instructions de paiement.",
    },
    {
      question: "Est-ce adapté aux débutants ?",
      answer: "Absolument ! Cette formation est conçue pour tous les niveaux, que vous soyez débutant ou que vous ayez déjà une petite audience. Nous partons des bases pour vous amener vers la monétisation.",
    },
    {
      question: "Quand vais-je recevoir mes accès ?",
      answer: "Vos accès à la formation et au groupe WhatsApp vous sont envoyés immédiatement après confirmation de votre paiement, généralement dans les 24 heures maximum.",
    },
    {
      question: "Qu'est-ce que CollabAfriq Bêta ?",
      answer: "CollabAfriq est la première marketplace d'influence en Afrique, qui met en relation les influenceurs et les marques. En tant que participant au forfait Standard ou Premium, vous obtenez un accès anticipé à la version bêta de la plateforme.",
    },
    {
      question: "Les coachings sont-ils individuels ?",
      answer: "Oui, tous les coachings inclus dans les forfaits Standard et Premium sont des sessions individuelles personnalisées selon votre profil et vos objectifs.",
    },
  ];

  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-4xl md:text-5xl font-bold">
            Questions <span className="text-primary">Fréquentes</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Tout ce que vous devez savoir avant de commencer
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-card border border-border/50 rounded-lg px-6 hover:border-primary/30 transition-colors"
            >
              <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary transition-colors py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
