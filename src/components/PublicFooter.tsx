import React from 'react';
import { View } from '../types';
import { Sparkles } from 'lucide-react';

interface PublicFooterProps {
  setCurrentView: (view: View) => void;
}

export default function PublicFooter({ setCurrentView }: PublicFooterProps) {
  return (
    <footer className="bg-[#05050A] border-t border-[#1C1F3A]/50 pt-16 pb-8 px-6 text-indigo-200/50 text-sm font-light">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center space-x-2 text-[#E0C895] mb-4">
            <Sparkles size={20} className="text-[#C5A565]" />
            <span className="font-serif text-lg tracking-wider">Graines d'Étoiles</span>
          </div>
          <p className="max-w-sm mb-6 leading-relaxed">
            L'application de référence francophone dans le domaine de la connaissance de soi, de la transformation intérieure et de l'évolution de la conscience.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-medium mb-4">Navigation</h4>
          <ul className="space-y-3">
            <li><button onClick={() => setCurrentView('home')} className="hover:text-[#C5A565] transition-colors">Accueil</button></li>
            <li><button onClick={() => setCurrentView('pricing')} className="hover:text-[#C5A565] transition-colors">Tarifs</button></li>
            <li><button onClick={() => setCurrentView('contact')} className="hover:text-[#C5A565] transition-colors">Contact</button></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-white font-medium mb-4">Légal</h4>
          <ul className="space-y-3">
            <li><button onClick={() => setCurrentView('terms')} className="hover:text-[#C5A565] transition-colors">Conditions Générales</button></li>
            <li><button onClick={() => setCurrentView('privacy')} className="hover:text-[#C5A565] transition-colors">Politique de Confidentialité</button></li>
            <li><button onClick={() => setCurrentView('legal')} className="hover:text-[#C5A565] transition-colors">Mentions Légales</button></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto border-t border-[#1C1F3A]/30 pt-8 flex flex-col md:flex-row items-center justify-between">
        <p>© {new Date().getFullYear()} Graines d'Étoiles. Tous droits réservés.</p>
        <p className="mt-2 md:mt-0 italic">Éveillez Votre Conscience.</p>
      </div>
    </footer>
  );
}
