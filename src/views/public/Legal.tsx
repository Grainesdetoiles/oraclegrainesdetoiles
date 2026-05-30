import React from 'react';
import { motion } from 'motion/react';

interface LegalProps {
  type: 'legal' | 'privacy' | 'terms';
}

export default function Legal({ type }: LegalProps) {
  const content = {
    legal: {
      title: "Mentions Légales",
      body: `Éditeur du site : Graines d'Étoiles SAS.
Capital social : 10 000 €.
Siège social : Paris, France.
Hébergement : Conçu et hébergé en environnement sécurisé.`
    },
    privacy: {
      title: "Politique de Confidentialité",
      body: `Chez Graines d'Étoiles, vos données spirituelles et personnelles sont sacrées.
1. Collecte : Nous ne collectons que ce qui est nécessaire à la génération de vos thèmes.
2. Sécurité : Vos données sont chiffrées.
3. Partage : Nous ne revendons jamais vos informations à des tiers.`
    },
    terms: {
      title: "Conditions Générales",
      body: `En utilisant l'application Graines d'Étoiles, vous acceptez nos conditions d'utilisation.
L'intelligence artificielle spirituelle (Oracle) prodigue des conseils à visée de développement personnel et ne remplace en aucun cas un suivi psychologique, médical ou juridique.`
    }
  };

  const { title, body } = content[type];

  return (
    <div className="flex-1 min-h-screen bg-[#07070B] text-slate-200 px-6 py-24">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl md:text-5xl font-serif text-[#E0C895] mb-12 border-b border-[#1C1F3A] pb-6">{title}</h1>
          <div className="prose prose-invert prose-p:text-indigo-100/70 prose-p:font-light prose-p:leading-relaxed whitespace-pre-line">
            <p>{body}</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
