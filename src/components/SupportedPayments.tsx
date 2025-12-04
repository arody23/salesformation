'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaymentNetwork {
  name: string;
  code: string;
  color: string;
  textColor?: string;
  logo?: React.ReactNode;
}

interface RegionPayments {
  region: string;
  countries: string;
  networks: PaymentNetwork[];
}

// SVG Logos for payment networks
const PaymentLogos = {
  orangeMoney: (
    <img 
      src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Orange_logo.svg/1200px-Orange_logo.svg.png"
      alt="Orange Money"
      className="w-10 h-10 object-contain"
    />
  ),
  wave: (
    <img 
      src="https://www.wave.com/img/logo.svg"
      alt="Wave"
      className="w-10 h-10 object-contain"
    />
  ),
  airtel: (
    <svg viewBox="0 0 100 100" className="w-10 h-10">
      <rect fill="#e60000" width="100" height="100" rx="8"/>
      <text x="50" y="65" fontSize="28" fontWeight="bold" fill="white" textAnchor="middle" fontFamily="Arial">A</text>
    </svg>
  ),
  mtn: (
    <svg viewBox="0 0 100 100" className="w-10 h-10">
      <rect fill="#ffde00" width="100" height="100" rx="8"/>
      <circle cx="50" cy="40" r="15" fill="#e60000"/>
      <text x="50" y="70" fontSize="16" fontWeight="900" fill="#e60000" textAnchor="middle" fontFamily="Arial">MTN</text>
    </svg>
  ),
  moov: (
    <svg viewBox="0 0 100 100" className="w-10 h-10">
      <rect fill="#0066cc" width="100" height="100" rx="8"/>
      <text x="50" y="65" fontSize="24" fontWeight="bold" fill="white" textAnchor="middle" fontFamily="Arial">M✓</text>
    </svg>
  ),
  vodafone: (
    <svg viewBox="0 0 100 100" className="w-10 h-10">
      <rect fill="#ff0000" width="100" height="100" rx="8"/>
      <circle cx="35" cy="45" r="12" fill="white"/>
      <circle cx="50" cy="45" r="12" fill="white"/>
      <circle cx="65" cy="45" r="12" fill="white"/>
    </svg>
  ),
  mPesa: (
    <svg viewBox="0 0 100 100" className="w-10 h-10">
      <rect fill="#ff0000" width="100" height="100" rx="8"/>
      <text x="50" y="60" fontSize="24" fontWeight="bold" fill="white" textAnchor="middle" fontFamily="Arial">m</text>
      <text x="70" y="60" fontSize="16" fontWeight="bold" fill="#00aa00" textAnchor="middle" fontFamily="Arial">Pesa</text>
    </svg>
  ),
  flutterwave: (
    <img 
      src="https://raw.githubusercontent.com/flutterwave/flutterwave-public-assets/master/logos/fwv3_tbg.svg"
      alt="Flutterwave"
      className="w-10 h-10 object-contain"
    />
  ),
  paystack: (
    <img 
      src="https://res.cloudinary.com/paystack/image/upload/v1540217682/Paystack-Mark-White-Twitter.png"
      alt="Paystack"
      className="w-10 h-10 object-contain"
    />
  ),
  jumia: (
    <img 
      src="https://www.jumia.com.ng/assets/images/jumia-logo-mobile.svg"
      alt="Jumia Pay"
      className="w-10 h-10 object-contain"
    />
  ),
};

export const SupportedPayments = () => {
  const [activeRegion, setActiveRegion] = useState(0);
  const [scrollIndex, setScrollIndex] = useState(0);

  const regions: RegionPayments[] = [
    {
      region: "🇨🇩 RDC & Afrique Centrale",
      countries: "République Démocratique du Congo, Congo-Brazzaville, Gabon, Burundi",
      networks: [
        { name: "Orange Money", code: "OM", color: "#ff7a00", logo: PaymentLogos.orangeMoney },
        { name: "Airtel Money", code: "Airtel", color: "#e60000", logo: PaymentLogos.airtel },
        { name: "Vodacom M-Pesa", code: "Vodacom", color: "#ff0000", logo: PaymentLogos.vodafone },
        { name: "MTN Mobile Money", code: "MTN", color: "#ffde00", textColor: "#000", logo: PaymentLogos.mtn },
        { name: "Moov Money", code: "Moov", color: "#0066cc", logo: PaymentLogos.moov },
        { name: "Tigo Money", code: "Tigo", color: "#0066cc" },
        { name: "Celcom Pay", code: "Celcom", color: "#1e90ff" },
      ],
    },
    {
      region: "🇸🇳 Sénégal & Ouest",
      countries: "Sénégal, Côte d'Ivoire, Mali, Bénin, Togo",
      networks: [
        { name: "Orange Money", code: "OM", color: "#ff7a00", logo: PaymentLogos.orangeMoney },
        { name: "Wave", code: "Wave", color: "#0066cc", logo: PaymentLogos.wave },
        { name: "Free Money", code: "Free", color: "#ff6b00" },
        { name: "Moov Money", code: "Moov", color: "#0066cc", logo: PaymentLogos.moov },
        { name: "Airtel Money", code: "Airtel", color: "#e60000", logo: PaymentLogos.airtel },
        { name: "MTN Money", code: "MTN", color: "#ffde00", textColor: "#000", logo: PaymentLogos.mtn },
        { name: "Tigo Money", code: "Tigo", color: "#0066cc" },
      ],
    },
    {
      region: "🇨🇲 Cameroun & Gabon",
      countries: "Cameroun, Gabon, Guinée Équatoriale",
      networks: [
        { name: "Orange Money", code: "OM", color: "#ff7a00", logo: PaymentLogos.orangeMoney },
        { name: "MTN Mobile Money", code: "MTN", color: "#ffde00", textColor: "#000", logo: PaymentLogos.mtn },
        { name: "Airtel Money", code: "Airtel", color: "#e60000", logo: PaymentLogos.airtel },
        { name: "Celcom Pay", code: "Celcom", color: "#1e90ff" },
        { name: "Campost Mobile", code: "Campost", color: "#008000" },
        { name: "Flooz", code: "Flooz", color: "#ff0000" },
      ],
    },
    {
      region: "🇪🇦 Afrique de l'Est",
      countries: "Kenya, Tanzanie, Ouganda, Rwanda, Burundi",
      networks: [
        { name: "Safaricom M-Pesa", code: "M-Pesa", color: "#ff0000", logo: PaymentLogos.mPesa },
        { name: "Vodacom M-Pesa", code: "Vodacom", color: "#ff0000", logo: PaymentLogos.vodafone },
        { name: "Equity Bank Equitel", code: "Equitel", color: "#0066cc" },
        { name: "Airtel Money", code: "Airtel", color: "#e60000", logo: PaymentLogos.airtel },
        { name: "MTN Mobile Money", code: "MTN", color: "#ffde00", textColor: "#000", logo: PaymentLogos.mtn },
        { name: "Tigo Pesa", code: "Tigo", color: "#0066cc" },
      ],
    },
    {
      region: "🌍 Passerelles Internationales",
      countries: "Acceptés partout en Afrique",
      networks: [
        { name: "Flutterwave", code: "Flutterwave", color: "#0066ff", logo: PaymentLogos.flutterwave },
        { name: "Paystack", code: "Paystack", color: "#0066ff", logo: PaymentLogos.paystack },
        { name: "Jumia Pay", code: "Jumia", color: "#f5a623", logo: PaymentLogos.jumia },
        { name: "Stripe", code: "Stripe", color: "#0066ff" },
        { name: "PayPal", code: "PayPal", color: "#003087" },
      ],
    },
  ];

  const currentRegion = regions[activeRegion];
  const itemsPerView = 4;
  const maxScroll = Math.max(0, currentRegion.networks.length - itemsPerView);

  const handleScroll = (direction: 'left' | 'right') => {
    if (direction === 'left') {
      setScrollIndex(Math.max(0, scrollIndex - 1));
    } else {
      setScrollIndex(Math.min(maxScroll, scrollIndex + 1));
    }
  };

  const visibleNetworks = currentRegion.networks.slice(
    scrollIndex,
    scrollIndex + itemsPerView
  );

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background via-primary/5 to-background">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Paiement <span className="text-primary">Flexible & Accessible</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Plus de 20 réseaux mobiles et passerelles de paiement. Choisissez votre région et payez avec votre réseau préféré.
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-card border border-border/50 rounded-2xl p-8 shadow-lg overflow-hidden">
          {/* Region Tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {regions.map((region, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setActiveRegion(idx);
                  setScrollIndex(0);
                }}
                className={`px-4 py-2 rounded-full font-medium text-sm transition-all ${
                  activeRegion === idx
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'bg-background border border-border/50 text-muted-foreground hover:border-primary/50'
                }`}
              >
                {region.region}
              </button>
            ))}
          </div>

          {/* Active Region Info */}
          <div className="mb-6 pb-6 border-b border-border/50">
            <h3 className="text-xl font-bold text-foreground mb-1">{currentRegion.region}</h3>
            <p className="text-sm text-muted-foreground">Pays: {currentRegion.countries}</p>
          </div>

          {/* Networks Carousel */}
          <div className="flex items-center gap-4">
            {/* Left Arrow */}
            <button
              onClick={() => handleScroll('left')}
              disabled={scrollIndex === 0}
              className="flex-shrink-0 p-2 rounded-lg bg-background border border-border/50 hover:bg-primary/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </button>

            {/* Networks Grid */}
            <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-3">
              {visibleNetworks.map((network, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center justify-center p-4 rounded-lg bg-gradient-to-br from-background to-background/50 hover:shadow-md border border-border/20 transition-all duration-300 hover:border-primary/30"
                >
                  {network.logo ? (
                    <div className="mb-2 flex items-center justify-center">
                      {network.logo}
                    </div>
                  ) : (
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-xs mb-2 shadow-sm"
                      style={{
                        backgroundColor: network.color,
                        color: network.textColor || '#fff',
                      }}
                    >
                      {network.code}
                    </div>
                  )}
                  <div className="text-center">
                    <div className="text-xs font-semibold text-foreground line-clamp-2">
                      {network.name}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Arrow */}
            <button
              onClick={() => handleScroll('right')}
              disabled={scrollIndex >= maxScroll}
              className="flex-shrink-0 p-2 rounded-lg bg-background border border-border/50 hover:bg-primary/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight className="w-5 h-5 text-foreground" />
            </button>
          </div>

          {/* Scroll Indicator */}
          <div className="mt-4 text-center">
            <div className="inline-flex items-center gap-1">
              {Array.from({ length: Math.ceil(currentRegion.networks.length / itemsPerView) }).map(
                (_, idx) => (
                  <div
                    key={idx}
                    className={`h-2 rounded-full transition-all ${
                      idx === Math.floor(scrollIndex / 1)
                        ? 'w-6 bg-primary'
                        : 'w-2 bg-border/50'
                    }`}
                  />
                )
              )}
            </div>
          </div>
        </div>

        {/* Info Grid */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-card rounded-lg border border-border/50 backdrop-blur-sm">
            <div className="flex items-start gap-3">
              <div className="text-3xl">🔒</div>
              <div>
                <h4 className="font-bold mb-1">Paiement Sécurisé</h4>
                <p className="text-sm text-muted-foreground">
                  Tous les paiements sont chiffrés et traités via Money Fusion, une plateforme certifiée.
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 bg-card rounded-lg border border-border/50 backdrop-blur-sm">
            <div className="flex items-start gap-3">
              <div className="text-3xl">⚡</div>
              <div>
                <h4 className="font-bold mb-1">Accès Instantané</h4>
                <p className="text-sm text-muted-foreground">
                  Recevez l'accès à votre formation dans les 2 minutes après confirmation du paiement.
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 bg-card rounded-lg border border-border/50 backdrop-blur-sm">
            <div className="flex items-start gap-3">
              <div className="text-3xl">🌍</div>
              <div>
                <h4 className="font-bold mb-1">Tous les Pays</h4>
                <p className="text-sm text-muted-foreground">
                  Supporté dans plus de 26 pays africains avec des réseaux locaux.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            Vous avez un problème de paiement ? 
            <span className="text-primary font-semibold"> Contactez notre support WhatsApp</span>
            pour une assistance immédiate.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SupportedPayments;
