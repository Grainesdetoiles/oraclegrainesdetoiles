import React from 'react';
import { View } from '../types';
import { Home, Sparkles, Star, Fingerprint, Activity, Heart, BookOpen, Crown, X, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onOpenProfile: () => void;
}

export default function Sidebar({ currentView, setCurrentView, isOpen, setIsOpen, onOpenProfile }: SidebarProps) {
  const menuItems: { id: View; label: string; icon: React.ReactNode; isPremium?: boolean }[] = [
    { id: 'dashboard', label: 'Mon Chemin', icon: <Home size={18} /> },
    { id: 'chat', label: 'Oracle IA', icon: <Sparkles size={18} />, isPremium: true },
    { id: 'mission', label: "Mission d'Âme", icon: <Star size={18} /> },
    { id: 'numerology', label: 'Numérologie', icon: <Fingerprint size={18} /> },
    { id: 'astrology', label: 'Astrologie', icon: <Star size={18} /> },
    { id: 'humandesign', label: 'Design Humain', icon: <Activity size={18} /> },
    { id: 'wounds', label: 'Blessures', icon: <Heart size={18} /> },
    { id: 'laws', label: 'Lois Universelles', icon: <BookOpen size={18} /> },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0A0B13] border-r border-[#1C1F3A] transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between p-6">
          <div className="flex items-center space-x-3 text-[#E0C895]">
            <Sparkles size={24} className="text-[#C5A565]" />
            <span className="font-serif text-xl tracking-wider">Graines d'Étoiles</span>
          </div>
          <button className="md:hidden text-gray-400" onClick={() => setIsOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 text-sm rounded-xl transition-all duration-300 ${
                currentView === item.id 
                  ? 'bg-gradient-to-r from-[#211B45] to-[#121124] text-[#E0C895] shadow-[0_0_15px_rgba(75,0,130,0.3)] border border-[#3E3172]/50' 
                  : 'text-gray-400 hover:text-gray-200 hover:bg-[#151625]'
              }`}
            >
              <span className={currentView === item.id ? 'text-[#C5A565]' : ''}>{item.icon}</span>
              <span className={`tracking-wide ${currentView === item.id ? 'font-medium' : ''}`}>{item.label}</span>
              {item.isPremium && (
                <Crown size={14} className="ml-auto text-[#C5A565]" />
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-[#1C1F3A] space-y-3">
          <button 
            onClick={onOpenProfile}
            className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-[#11111E] border border-[#2D2A4A] text-slate-300 font-medium tracking-wide rounded-xl transition-all duration-300 hover:bg-[#1C1F3A] hover:text-white"
          >
            <User size={16} className="text-[#C5A565]" />
            <span>Mon Profil</span>
          </button>
          
          <button 
            onClick={() => setCurrentView('subscribe')}
            className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-[#C5A565] to-[#B08D45] text-black font-medium tracking-wide rounded-xl shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all duration-300 hover:from-[#E0C895] hover:to-[#C5A565]"
          >
            <Crown size={16} />
            <span>Passer Premium</span>
          </button>
        </div>
      </div>
    </>
  );
}
