import React from 'react';
import { View } from '../types';
import { Sparkles, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PublicHeaderProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

export default function PublicHeader({ currentView, setCurrentView }: PublicHeaderProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const navLinks = [
    { id: 'home', label: 'Accueil' },
    { id: 'pricing', label: 'Tarifs' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#07070B]/80 backdrop-blur-md border-b border-[#1C1F3A]/50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div 
          className="flex items-center space-x-3 text-[#E0C895] cursor-pointer"
          onClick={() => setCurrentView('home')}
        >
          <Sparkles size={24} className="text-[#C5A565]" />
          <span className="font-serif text-xl tracking-wider">Graines d'Étoiles</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => setCurrentView(link.id as View)}
              className={`text-sm tracking-wide transition-colors ${
                currentView === link.id ? 'text-[#C5A565]' : 'text-slate-300 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="w-px h-6 bg-[#1C1F3A]" />
          <button 
            onClick={() => setCurrentView('login')}
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            Connexion
          </button>
          <button 
            onClick={() => setCurrentView('register')}
            className="text-sm font-medium bg-[#C5A565] text-black px-5 py-2 rounded-lg hover:bg-[#E0C895] transition-colors"
          >
            Inscription
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-300" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0A0B13] border-b border-[#1C1F3A]"
          >
            <div className="flex flex-col px-6 py-4 space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    setCurrentView(link.id as View);
                    setIsOpen(false);
                  }}
                  className="text-left text-lg text-slate-300"
                >
                  {link.label}
                </button>
              ))}
              <hr className="border-[#1C1F3A]" />
              <button 
                onClick={() => { setCurrentView('login'); setIsOpen(false); }}
                className="text-left text-lg text-slate-300"
              >
                Connexion
              </button>
              <button 
                onClick={() => { setCurrentView('register'); setIsOpen(false); }}
                className="text-center text-lg bg-[#C5A565] text-black py-3 rounded-xl"
              >
                Inscription
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
