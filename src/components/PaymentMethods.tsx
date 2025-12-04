import React from "react";

const IconWrapper = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center gap-3 p-3 bg-card rounded-md shadow-sm">
    {children}
  </div>
);

export const PaymentMethods = () => {
  return (
    <div className="mt-6">
      <h4 className="text-sm font-semibold text-foreground mb-3">Méthodes de paiement</h4>
      <div className="flex flex-wrap items-center gap-3">
        <IconWrapper>
          <div className="w-10 h-10 rounded-full bg-[#ff7a00] flex items-center justify-center text-white font-bold">OM</div>
          <div>
            <div className="text-sm font-medium">Orange Money</div>
            <div className="text-xs text-muted-foreground">Priorisé pour l'Afrique</div>
          </div>
        </IconWrapper>

        <IconWrapper>
          <div className="w-10 h-10 rounded-full bg-[#ffde00] flex items-center justify-center text-black font-bold">MTN</div>
          <div>
            <div className="text-sm font-medium">MTN Mobile Money</div>
            <div className="text-xs text-muted-foreground">Accepté dans plusieurs pays</div>
          </div>
        </IconWrapper>

        <IconWrapper>
          <svg width="48" height="28" viewBox="0 0 48 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="48" height="28" rx="4" fill="#1A1F71" />
            <text x="8" y="19" fill="white" fontSize="12" fontWeight="700">VISA</text>
          </svg>
          <div className="ml-2">
            <div className="text-sm font-medium">Cartes (Visa, Mastercard)</div>
            <div className="text-xs text-muted-foreground">Paiement sécurisé</div>
          </div>
        </IconWrapper>
      </div>

      <div className="mt-3 text-xs text-muted-foreground">Tous les paiements sont gérés via une plateforme sécurisée. Si vous préférez, contactez-nous pour un paiement manuel mobile money.</div>
    </div>
  );
};

export default PaymentMethods;
