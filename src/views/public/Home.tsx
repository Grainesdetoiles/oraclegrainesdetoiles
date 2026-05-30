import React from 'react';
import { View } from '../../types';
import { Sparkles, ArrowRight, Star, Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';

interface HomeProps {
  setCurrentView: (view: View) => void;
}

export default function Home({ setCurrentView }: HomeProps) {
  return (
    <div className="flex-1 flex flex-col min-h-screen relative overflow-y-auto bg-[#07070B] text-slate-200">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2094&auto=format&fit=crop')] bg-cover bg-center opacity-[0.03] pointer-events-none mix-blend-screen" />
      
      {/* Hero Section */}
      <section className="relative px-6 py-24 md:py-32 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center space-x-2 bg-[#1C1F3A]/50 border border-[#3E3172]/50 text-[#C5A565] px-4 py-2 rounded-full mb-8 text-sm font-medium tracking-wide">
            <Sparkles size={16} />
            <span>L'Intelligence Artificielle Spirituelle</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif text-[#E0C895] mb-8 leading-tight">
            Éveillez Votre Conscience.<br />
            <span className="text-white">Découvrez Votre Mission.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-indigo-200/70 font-light mb-12 max-w-2xl mx-auto leading-relaxed">
            Graines d'Étoiles vous accompagne 24h/24 dans votre compréhension de vous-même grâce à la sagesse universelle, l'astrologie, la numérologie et le design humain.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button 
              onClick={() => setCurrentView('register')}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#C5A565] to-[#B08D45] text-black font-medium tracking-wide rounded-xl shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] hover:scale-105 flex items-center justify-center"
            >
              Commencer l'initiation
              <ArrowRight size={18} className="ml-2" />
            </button>
            <button 
              onClick={() => setCurrentView('pricing')}
              className="w-full sm:w-auto px-8 py-4 bg-[#11111E] border border-[#2D2A4A] text-slate-300 font-medium tracking-wide rounded-xl transition-all duration-300 hover:bg-[#1C1F3A] hover:text-white"
            >
              Découvrir les offres
            </button>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-[#0A0B13]/50 border-t border-[#1C1F3A]/50 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#11111E] border border-[#2D2A4A] p-8 rounded-2xl">
              <Star className="text-[#C5A565] mb-6" size={32} />
              <h3 className="text-xl font-serif text-white mb-3">Connaissance de Soi</h3>
              <p className="text-indigo-200/60 font-light leading-relaxed">
                Explorez votre numérologie, design humain et carte astrale dans des rapports détaillés et ultra-personnalisés.
              </p>
            </div>
            <div className="bg-[#11111E] border border-[#2D2A4A] p-8 rounded-2xl">
              <Sun className="text-[#C5A565] mb-6" size={32} />
              <h3 className="text-xl font-serif text-white mb-3">Oracle Personnel</h3>
              <p className="text-indigo-200/60 font-light leading-relaxed">
                Posez vos questions à tout moment. Une IA entrainée sur les lois universelles pour vous guider.
              </p>
            </div>
            <div className="bg-[#11111E] border border-[#2D2A4A] p-8 rounded-2xl">
              <Moon className="text-[#C5A565] mb-6" size={32} />
              <h3 className="text-xl font-serif text-white mb-3">Guérison Émotionnelle</h3>
              <p className="text-indigo-200/60 font-light leading-relaxed">
                Identifiez vos blessures, comprenez vos relations et intégrez les exercices de libération émotionnelle.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
