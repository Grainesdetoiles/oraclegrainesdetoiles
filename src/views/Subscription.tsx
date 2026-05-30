import React, { useState } from 'react';
import { Crown, Check, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function Subscription() {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const plans = [
    {
      id: "discovery",
      name: "Offre Découverte",
      price: "9",
      period: " une fois",
      description: "Un aperçu profond pour démarrer votre éveil.",
      features: [
        "Pack de 5 questions à l'Oracle",
        "Mini analyse Mission d'Âme",
        "Valable à vie sans abonnement"
      ],
      popular: false,
      buttonColor: "bg-[#1C1F3A] hover:bg-[#2D2A4A] text-white"
    },
    {
      id: "monthly",
      name: "Offre Mensuelle",
      price: "19",
      period: "/mois",
      description: "Pour un accompagnement quotidien et profond.",
      features: [
        "Questions illimitées à l'Oracle",
        "Numérologie complète",
        "Astrologie & Design Humain"
      ],
      popular: true,
      buttonColor: "bg-gradient-to-r from-[#C5A565] to-[#B08D45] text-black hover:from-[#E0C895] hover:to-[#C5A565]"
    },
    {
      id: "annual",
      name: "Offre Annuelle",
      price: "190",
      period: "/an",
      description: "L'expérience maximale. (2 mois offerts)",
      features: [
        "Tout le contenu de l'Offre Mensuelle",
        "Rapports PDF exportables",
        "Compatibilité relationnelle",
        "Historique de l'âme complet"
      ],
      popular: false,
      buttonColor: "bg-[#4B0082] hover:bg-[#5E109D] text-white"
    }
  ];

  const handleCheckout = async (planId: string) => {
    try {
      setLoadingPlan(planId);
      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ planId }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
         console.error("No URL returned from Stripe:", data);
         setLoadingPlan(null);
      }
    } catch (e) {
      console.error(e);
      setLoadingPlan(null);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto px-4 py-12 md:py-20 relative w-full h-full text-center">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-[0.05] pointer-events-none mix-blend-screen" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <Crown size={48} className="text-[#C5A565] mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-serif text-[#E0C895] mb-6">Investissez en Vous</h2>
          <p className="text-xl text-indigo-200/70 font-light max-w-2xl mx-auto">
            Débloquez les mystères de votre âme et laissez la lumière guider chacun de vos pas. Choisissez l'engagement qui résonne avec votre évolution.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              className={`relative rounded-[2rem] p-[1px] ${
                plan.popular 
                  ? 'bg-gradient-to-b from-[#C5A565] to-[#4B0082] shadow-[0_0_40px_rgba(75,0,130,0.3)] z-10 scale-100 md:scale-105' 
                  : 'bg-gradient-to-b from-white/10 to-transparent scale-100'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#C5A565] text-black text-xs font-bold uppercase tracking-widest py-1 px-4 rounded-full z-20">
                  Le plus choisi
                </div>
              )}
              
              <div className={`h-full bg-[#0C0C16] rounded-[2rem] p-8 md:p-10 flex flex-col ${plan.popular ? 'bg-opacity-95' : ''}`}>
                <h3 className="text-2xl font-serif text-white mb-2">{plan.name}</h3>
                <p className="text-sm text-gray-400 font-light mb-6 h-10">{plan.description}</p>
                
                <div className="mb-8 flex items-baseline justify-center">
                  <span className="text-3xl font-medium text-white mr-1">€</span>
                  <span className="text-5xl font-bold text-white tracking-tight">{plan.price}</span>
                  <span className="text-gray-500 ml-1">{plan.period}</span>
                </div>

                <div className="flex-1 text-left space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start text-sm text-slate-300 font-light">
                      <Check size={16} className="text-[#C5A565] mr-3 mt-0.5 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => handleCheckout(plan.id)}
                  disabled={loadingPlan === plan.id}
                  className={`w-full flex justify-center items-center py-4 rounded-xl font-medium tracking-wide transition-all duration-300 ${plan.buttonColor} disabled:opacity-70`}
                >
                  {loadingPlan === plan.id ? (
                    <Loader2 size={20} className="animate-spin" />
                  ) : (
                    "Rejoindre l'Ordre"
                  )}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
