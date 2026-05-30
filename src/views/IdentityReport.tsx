import React, { useState, useEffect } from 'react';
import { View, UserProfile } from '../types';
import { Lock, Crown, ArrowRight, Sparkles, Fingerprint } from 'lucide-react';
import { motion } from 'motion/react';

interface IdentityReportProps {
  module: View;
}

const moduleInfo = {
  mission: { title: "Mission d'Âme", description: "Découvrez la partition que votre âme est venue jouer." },
  numerology: { title: "Numérologie", description: "La vibration secrète des nombres de votre vie." },
  astrology: { title: "Astrologie", description: "La photographie céleste de votre incarnation." },
  humandesign: { title: "Design Humain", description: "Votre matrice énergétique et mécanique d'action." },
  wounds: { title: "Blessures de l'Âme", description: "Les mémoires à transmuter en sagesse." },
  relations: { title: "Relations & Karma", description: "Les contrats d'âme qui tissent votre destinée." },
  laws: { title: "Lois Universelles", description: "Les principes cosmiques régissant notre réalité." },
};

export default function IdentityReport({ module }: IdentityReportProps) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const info = moduleInfo[module as keyof typeof moduleInfo] || { title: "Module", description: "Compréhension de soi." };

  useEffect(() => {
    const saved = localStorage.getItem('graines_etoiles_profile');
    if (saved) {
      try {
        setProfile(JSON.parse(saved));
      } catch (e) { }
    }
  }, []);

  // Numérologie: Calcul du Chemin de Vie
  const calculateLifePath = (dateString?: string): { number: number, description: string } | null => {
    if (!dateString) return null;
    const parts = dateString.split('-');
    if (parts.length !== 3) return null;
    
    const reduceToSingleDigit = (num: number): number => {
      if (num === 11 || num === 22 || num === 33) return num; // Nombres Maîtres
      while (num > 9) {
        num = num.toString().split('').reduce((acc, digit) => acc + parseInt(digit, 10), 0);
        if (num === 11 || num === 22 || num === 33) return num;
      }
      return num;
    };

    const year = reduceToSingleDigit(parseInt(parts[0], 10));
    const month = reduceToSingleDigit(parseInt(parts[1], 10));
    const day = reduceToSingleDigit(parseInt(parts[2], 10));
    const lifePath = reduceToSingleDigit(year + month + day);

    const meanings: Record<number, string> = {
      1: "L'Initiateur. Vous êtes né pour diriger, innover et ouvrir de nouvelles voies en toute indépendance.",
      2: "Le Pacificateur. Votre don céleste est la diplomatie, l'empathie et la création d'harmonie autour de vous.",
      3: "Le Communicateur. Une âme créative, dotée d'une expression joyeuse et d'un talent naturel pour inspirer les foules.",
      4: "Le Bâtisseur. Vous incarnez la stabilité, la persévérance et la capacité ancestrale à matérialiser les idées.",
      5: "L'Explorateur. Votre essence réclame la liberté, le changement et l'expérience de la vie sous toutes ses formes.",
      6: "Le Guérisseur. L'amour, la responsabilité et le dévouement aux autres (et à la beauté) sont vos piliers.",
      7: "Le Chercheur de Vérité. Un esprit analytique et profondément spirituel, en quête perpétuelle de sens.",
      8: "Le Dirigeant. L'abondance, le pouvoir personnel et la maîtrise du monde matériel sont votre destinée.",
      9: "L'Humaniste. La sagesse, la compassion universelle et la mission de clore les cycles avec altruisme.",
      11: "Le Messager (Maître). Une intuition fulgurante, destiné à éclairer spirituellement l'humanité.",
      22: "Le Maître Bâtisseur. La capacité exceptionnelle de transformer les plus grands rêves spirituels en réalités concrètes.",
      33: "Le Maître Enseignant. L'amour inconditionnel et la dévotion totale à l'élévation de la conscience collective."
    };

    return {
      number: lifePath,
      description: meanings[lifePath] || "Un chemin mystérieux et unique."
    };
  };

  const lifePathResult = module === 'numerology' ? calculateLifePath(profile?.birthDate) : null;

  // Astrologie: Calcul basique du Signe Solaire
  const calculateSunSign = (dateString?: string): { sign: string, element: string, description: string } | null => {
    if (!dateString) return null;
    const parts = dateString.split('-');
    if (parts.length !== 3) return null;
    
    const month = parseInt(parts[1], 10);
    const day = parseInt(parts[2], 10);
    
    const signs = [
      { name: "Capricorne", element: "Terre", endMonth: 1, endDay: 19, desc: "Bâtisseur de structures durables, doué de patience et d'ambition." },
      { name: "Verseau", element: "Air", endMonth: 2, endDay: 18, desc: "Visionnaire avant-gardiste, profondément attaché à la liberté et l'innovation." },
      { name: "Poissons", element: "Eau", endMonth: 3, endDay: 20, desc: "Âme mystique et compatissante, en connexion avec l'océan émotionnel cosmique." },
      { name: "Bélier", element: "Feu", endMonth: 4, endDay: 19, desc: "Pionnier audacieux, étincelle de vie et initiateur de nouveaux commencements." },
      { name: "Taureau", element: "Terre", endMonth: 5, endDay: 20, desc: "Force stabilisatrice, amoureux de la beauté et de la sécurité matérielle." },
      { name: "Gémeaux", element: "Air", endMonth: 6, endDay: 20, desc: "Miroir communicatif, en quête perpétuelle de savoir et d'échanges." },
      { name: "Cancer", element: "Eau", endMonth: 7, endDay: 22, desc: "Gardien des mémoires et des émotions, protecteur de l'âme et du foyer." },
      { name: "Lion", element: "Feu", endMonth: 8, endDay: 22, desc: "Rayonnement du cœur, créativité vibrante et leader solaire." },
      { name: "Vierge", element: "Terre", endMonth: 9, endDay: 22, desc: "Maître du discernement, humble serviteur voué à la guérison et l'amélioration." },
      { name: "Balance", element: "Air", endMonth: 10, endDay: 22, desc: "Recherche de l'harmonie parfaite, de la justice et de l'équilibre relationnel." },
      { name: "Scorpion", element: "Eau", endMonth: 11, endDay: 21, desc: "Alchimiste de l'ombre, puissance transformatrice et intensité émotionnelle." },
      { name: "Sagittaire", element: "Feu", endMonth: 12, endDay: 21, desc: "Explorateur de vérité, philosophe optimiste en expansion constante." }
    ];

    let sign = signs[signs.length - 1];
    for (let i = 0; i < signs.length; i++) {
        if (month === signs[i].endMonth && day <= signs[i].endDay) {
            sign = signs[i];
            break;
        }
        if (month === signs[i].endMonth && day > signs[i].endDay) {
            sign = signs[(i + 1) % signs.length];
            break;
        }
    }
    
    return {
      sign: sign.name,
      element: sign.element,
      description: sign.desc
    };
  };

  const sunSignResult = module === 'astrology' ? calculateSunSign(profile?.birthDate) : null;

  // Design Humain: Simulation déterministe via pseudo-hachage pour la Mini Analyse
  const calculateHumanDesign = (prof: UserProfile | null): { type: string, strategy: string, description: string } | null => {
    if (!prof || !prof.name || !prof.birthDate) return null;
    
    const input = prof.name + prof.birthDate;
    let hash = 0;
    for (let i = 0; i < input.length; i++) {
        hash = ((hash << 5) - hash) + input.charCodeAt(i);
        hash |= 0;
    }
    hash = Math.abs(hash);

    const types = [
      { type: "Générateur", strategy: "Répondre", description: "L'énergie vitale inépuisable. Vous êtes ici pour construire et trouver la satisfaction dans ce que vous aimez faire." },
      { type: "Projecteur", strategy: "Attendre l'invitation", description: "Le guide naturel. Vous possédez la capacité de voir profondément l'énergie de l'autre et de la guider." },
      { type: "Manifesteur", strategy: "Informer avant d'agir", description: "L'initiateur. Vous avez une aura d'impact, vous êtes ici pour déclencher de nouveaux mouvements." },
      { type: "Réflecteur", strategy: "Attendre un cycle lunaire", description: "Le miroir cosmique. Vous reflétez finement la santé et la fréquence de votre communauté." },
      { type: "Générateur Manifesteur", strategy: "Répondre, puis informer", description: "La force de vie fulgurante. Capable d'aller vite et de maîtriser plusieurs passions simultanément." }
    ];

    let typeIndex = 0;
    const modulo = hash % 100;
    if (modulo < 35) typeIndex = 0;
    else if (modulo < 70) typeIndex = 4;
    else if (modulo < 90) typeIndex = 1;
    else if (modulo < 99) typeIndex = 2;
    else typeIndex = 3;

    return types[typeIndex];
  };

  const hdResult = module === 'humandesign' ? calculateHumanDesign(profile) : null;

  return (
    <div className="flex-1 overflow-y-auto px-4 py-12 md:p-12 relative w-full h-full flex flex-col items-center justify-center min-h-[80vh]">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-[0.03] pointer-events-none mix-blend-screen" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl w-full bg-[#0C0C16]/80 backdrop-blur-xl border border-[#2D2A4A] rounded-[2rem] p-10 md:p-14 text-center relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C5A565] to-transparent opacity-60" />
        
        <div className="mx-auto w-20 h-20 bg-gradient-to-br from-[#1C1A30] to-[#0A0B13] border border-[#3E3172] rounded-full flex items-center justify-center mb-8 relative">
          <div className="absolute inset-0 rounded-full border border-[#C5A565]/30 animate-pulse" />
          <Lock size={32} className="text-[#C5A565]" />
        </div>

        <h2 className="text-3xl font-serif text-[#E0C895] mb-4 tracking-wide">{info.title}</h2>
        <p className="text-indigo-200/70 font-light mb-10 text-lg leading-relaxed">
          {info.description}
        </p>

        {module === 'numerology' && lifePathResult && (
          <div className="bg-[#1C1F3A]/30 border border-[#4B0082]/30 rounded-2xl p-6 mb-10 text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Fingerprint size={64} className="text-[#C5A565]" />
            </div>
            <h4 className="text-[#E0C895] font-medium text-sm tracking-widest uppercase mb-4 flex items-center">
              <Sparkles size={16} className="mr-2 text-[#4B0082]" /> Mini Analyse (Inclus Gratuitement)
            </h4>
            <div className="flex items-center space-x-6 mb-4">
              <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-[#4B0082] to-[#2D2A4A] flex items-center justify-center border border-[#3E3172] shadow-inner text-4xl font-serif text-white">
                {lifePathResult.number}
              </div>
              <div className="flex-1">
                <h5 className="text-xl text-slate-200 font-medium mb-1">Chemin de Vie {lifePathResult.number}</h5>
                <p className="text-indigo-200/80 font-light text-sm">{lifePathResult.description}</p>
              </div>
            </div>
          </div>
        )}

        {module === 'astrology' && sunSignResult && (
          <div className="bg-[#1C1F3A]/30 border border-[#4B0082]/30 rounded-2xl p-6 mb-10 text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 font-serif text-8xl text-[#C5A565]">
              ✧
            </div>
            <h4 className="text-[#E0C895] font-medium text-sm tracking-widest uppercase mb-4 flex items-center">
              <Sparkles size={16} className="mr-2 text-[#4B0082]" /> Mini Analyse (Inclus Gratuitement)
            </h4>
            <div className="flex items-center space-x-6 mb-4">
              <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-[#4B0082] to-[#2D2A4A] flex items-center justify-center border border-[#3E3172] shadow-inner text-sm font-bold tracking-widest text-[#E0C895] uppercase flex-col">
                <span className="text-2xl">{sunSignResult.sign.charAt(0)}</span>
                <span className="text-[10px] mt-1">{sunSignResult.element}</span>
              </div>
              <div className="flex-1">
                <h5 className="text-xl text-slate-200 font-medium mb-1">Soleil en {sunSignResult.sign}</h5>
                <p className="text-indigo-200/80 font-light text-sm">{sunSignResult.description}</p>
              </div>
            </div>
          </div>
        )}

        {module === 'humandesign' && hdResult && (
          <div className="bg-[#1C1F3A]/30 border border-[#4B0082]/30 rounded-2xl p-6 mb-10 text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-[#C5A565]"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
            </div>
            <h4 className="text-[#E0C895] font-medium text-sm tracking-widest uppercase mb-4 flex items-center">
              <Sparkles size={16} className="mr-2 text-[#4B0082]" /> Mini Analyse (Inclus Gratuitement)
            </h4>
            <div className="flex items-center space-x-6 mb-4">
              <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-[#4B0082] to-[#2D2A4A] flex items-center justify-center border border-[#3E3172] shadow-inner text-center font-bold text-[#E0C895] text-xs">
                {hdResult.type.split(' ').map((t: string) => <div key={t}>{t}</div>)}
              </div>
              <div className="flex-1">
                <h5 className="text-xl text-slate-200 font-medium mb-1">Type: {hdResult.type}</h5>
                <p className="text-[#C5A565] text-xs font-medium uppercase tracking-widest mb-1">Stratégie: {hdResult.strategy}</p>
                <p className="text-indigo-200/80 font-light text-sm">{hdResult.description}</p>
              </div>
            </div>
          </div>
        )}

        <div className="bg-[#11111E] border border-white/5 rounded-2xl p-6 mb-10 text-left">
          <h4 className="text-[#C5A565] font-medium text-sm tracking-widest uppercase mb-4 flex items-center">
            <Crown size={16} className="mr-2" /> Contenu Premium
          </h4>
          <ul className="space-y-4 text-sm text-slate-300 font-light hidden md:block">
            <li className="flex items-start"><ArrowRight size={14} className="mt-1 mr-3 text-[#4B0082] shrink-0" /> Analyse complète et personnalisée</li>
            <li className="flex items-start"><ArrowRight size={14} className="mt-1 mr-3 text-[#4B0082] shrink-0" /> Plan d'évolution et exercices d'intégration</li>
            <li className="flex items-start"><ArrowRight size={14} className="mt-1 mr-3 text-[#4B0082] shrink-0" /> Format PDF exportable de haute qualité</li>
          </ul>
           <p className="md:hidden text-sm text-slate-300 font-light">
             Déverrouillez l'analyse complète, le plan d'évolution et l'export PDF avec un accès premium.
           </p>
        </div>

        <button className="w-full bg-gradient-to-r from-[#C5A565] to-[#B08D45] text-black font-medium text-lg tracking-wide py-4 rounded-xl shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] hover:scale-[1.02]">
          Éveiller ce savoir
        </button>
      </motion.div>
    </div>
  );
}
