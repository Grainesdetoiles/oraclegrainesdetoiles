import React from 'react';
import { View } from '../types';
import { motion } from 'motion/react';
import { Sparkles, Star, Fingerprint, Activity, Heart, ArrowRight } from 'lucide-react';

interface DashboardProps {
  setCurrentView: (view: View) => void;
}

export default function Dashboard({ setCurrentView }: DashboardProps) {
  const modules = [
    { id: 'chat', title: 'Oracle Spirituel', description: 'Une intelligence guidant vos questionnements.', icon: <Sparkles className="text-purple-400" size={24} /> },
    { id: 'mission', title: 'Mission d\'Âme', description: 'Découvrez vos talents et défis de vie.', icon: <Star className="text-yellow-400" size={24} /> },
    { id: 'numerology', title: 'Numérologie', description: 'Le murmure caché derrière votre nom et date.', icon: <Fingerprint className="text-cyan-400" size={24} /> },
    { id: 'humandesign', title: 'Design Humain', description: 'Votre empreinte énergétique unique.', icon: <Activity className="text-pink-400" size={24} /> },
    { id: 'astrology', title: 'Astrologie', description: 'La carte céleste de votre incarnation.', icon: <Star className="text-blue-400" size={24} /> },
    { id: 'wounds', title: 'Blessures de l\'Âme', description: 'Pacifier les mémoires passées.', icon: <Heart className="text-red-400" size={24} /> },
  ];

  return (
    <div className="flex-1 overflow-y-auto px-4 py-8 md:p-12 relative">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2094&auto=format&fit=crop')] bg-cover bg-center opacity-5 pointer-events-none mix-blend-screen" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-serif text-[#E0C895] mb-4">Bonjour, Âme Voyageuse.</h1>
          <p className="text-xl text-indigo-200/70 font-light">
            Bienvenue dans votre espace d'évolution. L'univers vous a guidé jusqu'ici pour une raison préçise.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((mod, index) => (
            <motion.div
              key={mod.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setCurrentView(mod.id as View)}
              className="group cursor-pointer rounded-2xl p-[1px] bg-gradient-to-br from-[#2D2A4A]/50 to-[#121124]/50 hover:from-[#4B0082]/60 hover:to-[#D4AF37]/50 transition-all duration-500 overflow-hidden"
            >
              <div className="h-full bg-[#0C0C16] border border-white/[0.05] p-8 rounded-[15px] flex flex-col justify-between transition-transform duration-500 group-hover:bg-[#11111E]">
                <div>
                  <div className="bg-[#1C1F3A] w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-inner ring-1 ring-white/10 group-hover:scale-110 transition-transform duration-300">
                    {mod.icon}
                  </div>
                  <h3 className="text-xl font-medium text-white mb-3 font-serif tracking-wide group-hover:text-[#E0C895] transition-colors">{mod.title}</h3>
                  <p className="text-gray-400 font-light text-sm leading-relaxed">{mod.description}</p>
                </div>
                <div className="mt-8 flex items-center text-xs text-[#C5A565] font-medium uppercase tracking-widest opacity-0 transform translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <span className="mr-2">Explorer</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-20 p-8 rounded-2xl bg-gradient-to-b from-[#1C1A30] to-[#0D0D17] border border-[#2D2A4A] relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C5A565] to-transparent opacity-50" />
          <h2 className="text-2xl font-serif text-[#E0C895] mb-2">Message de l'Univers</h2>
          <p className="text-indigo-200/80 font-light italic leading-relaxed">
            "Le moment de l'éveil n'est pas annoncé par des trompettes, mais par le murmure subtil du cœur qui reconnaît enfin sa propre lumière."
          </p>
        </motion.div>
      </div>
    </div>
  );
}
