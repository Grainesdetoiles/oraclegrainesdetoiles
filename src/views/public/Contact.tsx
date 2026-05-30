import React from 'react';
import { Mail, MapPin, Send } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  return (
    <div className="flex-1 min-h-screen bg-[#07070B] text-slate-200 px-6 py-24 relative">
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif text-[#E0C895] mb-6">Contactez-nous</h1>
          <p className="text-lg text-indigo-200/70 font-light">
            Une question sur votre évolution, un problème technique ou une demande de partenariat ?
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 bg-[#0C0C16] border border-[#2D2A4A] rounded-3xl p-8 md:p-12">
          <div>
            <h3 className="text-2xl font-serif text-white mb-6">Nos Coordonnées</h3>
            <div className="space-y-6 text-indigo-100/70 font-light">
              <div className="flex items-start space-x-4">
                <Mail className="text-[#C5A565] mt-1" size={20} />
                <div>
                  <p className="font-medium text-slate-300">Email</p>
                  <p>membresgrainesdetoiles@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <MapPin className="text-[#C5A565] mt-1" size={20} />
                <div>
                  <p className="font-medium text-slate-300">Siège Astral</p>
                  <p>75000 Paris, France</p>
                </div>
              </div>
            </div>
          </div>
          
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <input type="text" placeholder="Votre Nom" className="w-full bg-[#11111E] border border-[#2D2A4A] rounded-xl py-3 px-4 text-slate-200 placeholder-indigo-200/30 focus:outline-none focus:border-[#4B0082]" />
            </div>
            <div>
              <input type="email" placeholder="Votre Email" className="w-full bg-[#11111E] border border-[#2D2A4A] rounded-xl py-3 px-4 text-slate-200 placeholder-indigo-200/30 focus:outline-none focus:border-[#4B0082]" />
            </div>
            <div>
              <textarea placeholder="Votre Message" rows={4} className="w-full bg-[#11111E] border border-[#2D2A4A] rounded-xl py-3 px-4 text-slate-200 placeholder-indigo-200/30 focus:outline-none focus:border-[#4B0082] resize-none"></textarea>
            </div>
            <button className="w-full flex items-center justify-center space-x-2 py-4 rounded-xl bg-gradient-to-r from-[#C5A565] to-[#B08D45] text-black font-medium transition-all hover:from-[#E0C895] hover:to-[#C5A565]">
              <Send size={18} />
              <span>Envoyer le message</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
