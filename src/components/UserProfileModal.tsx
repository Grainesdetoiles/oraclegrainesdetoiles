import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Save, User, MapPin, Calendar, Clock } from 'lucide-react';
import { UserProfile } from '../types';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (profile: UserProfile) => void;
}

export default function UserProfileModal({ isOpen, onClose, onSave }: UserProfileModalProps) {
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    birthDate: '',
    birthTime: '',
    birthCity: '',
    birthCountry: '',
  });

  useEffect(() => {
    const savedProfile = localStorage.getItem('graines_etoiles_profile');
    if (savedProfile) {
      try {
        setProfile(JSON.parse(savedProfile));
      } catch (e) {
        // ignore JSON parse error
      }
    }
  }, [isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('graines_etoiles_profile', JSON.stringify(profile));
    onSave(profile);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-[#0A0B13] border border-[#2D2A4A] rounded-2xl shadow-[0_0_50px_rgba(75,0,130,0.2)] overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C5A565] to-transparent opacity-60" />
            
            <div className="flex items-center justify-between p-6 border-b border-[#1C1F3A]">
              <h2 className="text-2xl font-serif text-[#E0C895] flex items-center">
                <User size={24} className="mr-3" />
                Vos Informations
              </h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <p className="text-sm font-light text-indigo-200/70 mb-2">
                Ces informations nous permettent de personnaliser avec précision vos thèmes astraux, calculs numérologiques et votre design humain.
              </p>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center">
                  <User size={16} className="mr-2 text-[#4B0082]" /> Prénom ou Surnom
                </label>
                <input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  required
                  placeholder="Ex: Éléonore"
                  className="w-full bg-[#11111E] border border-[#2D2A4A] rounded-xl py-3 px-4 text-slate-200 placeholder-indigo-200/30 font-light focus:outline-none focus:border-[#4B0082] focus:ring-1 focus:ring-[#4B0082] transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center">
                    <Calendar size={16} className="mr-2 text-[#4B0082]" /> Date de naissance
                  </label>
                  <input
                    type="date"
                    name="birthDate"
                    value={profile.birthDate}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#11111E] border border-[#2D2A4A] rounded-xl py-3 px-4 text-slate-200 placeholder-indigo-200/30 font-light focus:outline-none focus:border-[#4B0082] focus:ring-1 focus:ring-[#4B0082] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center">
                    <Clock size={16} className="mr-2 text-[#4B0082]" /> Heure
                  </label>
                  <input
                    type="time"
                    name="birthTime"
                    value={profile.birthTime}
                    onChange={handleChange}
                    className="w-full bg-[#11111E] border border-[#2D2A4A] rounded-xl py-3 px-4 text-slate-200 placeholder-indigo-200/30 font-light focus:outline-none focus:border-[#4B0082] focus:ring-1 focus:ring-[#4B0082] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center">
                    <MapPin size={16} className="mr-2 text-[#4B0082]" /> Ville de naissance
                  </label>
                  <input
                    type="text"
                    name="birthCity"
                    value={profile.birthCity}
                    onChange={handleChange}
                    required
                    placeholder="Ex: Paris"
                    className="w-full bg-[#11111E] border border-[#2D2A4A] rounded-xl py-3 px-4 text-slate-200 placeholder-indigo-200/30 font-light focus:outline-none focus:border-[#4B0082] focus:ring-1 focus:ring-[#4B0082] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center">
                    Pays
                  </label>
                  <input
                    type="text"
                    name="birthCountry"
                    value={profile.birthCountry}
                    onChange={handleChange}
                    required
                    placeholder="Ex: France"
                    className="w-full bg-[#11111E] border border-[#2D2A4A] rounded-xl py-3 px-4 text-slate-200 placeholder-indigo-200/30 font-light focus:outline-none focus:border-[#4B0082] focus:ring-1 focus:ring-[#4B0082] transition-colors"
                  />
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full flex items-center justify-center space-x-2 py-4 rounded-xl bg-gradient-to-r from-[#C5A565] to-[#B08D45] text-black font-medium tracking-wide transition-all duration-300 hover:from-[#E0C895] hover:to-[#C5A565] shadow-[0_0_15px_rgba(212,175,55,0.4)]"
                >
                  <Save size={18} />
                  <span>Enregistrer mon Profil</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
