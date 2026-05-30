import React, { useState } from 'react';
import { View } from '../../types';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../../lib/firebase';

interface AuthProps {
  type: 'login' | 'register';
  setCurrentView: (view: View) => void;
}

export default function Auth({ type, setCurrentView }: AuthProps) {
  const [error, setError] = useState<string | null>(null);

  const handleGoogleAuth = async () => {
    try {
        setError(null);
        const provider = new GoogleAuthProvider();
        await signInWithPopup(auth, provider);
    } catch (err: any) {
        setError(err.message || "Une erreur s'est produite lors de la connexion.");
    }
  };

  return (
    <div className="flex-1 min-h-screen flex items-center justify-center bg-[#07070B] px-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-900/10 rounded-full blur-[150px] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-[#0C0C16]/80 backdrop-blur-xl border border-[#2D2A4A] rounded-[2rem] p-8 md:p-10 relative z-10"
      >
        <div className="flex items-center justify-center space-x-3 text-[#E0C895] mb-8">
          <Sparkles size={24} className="text-[#C5A565]" />
          <span className="font-serif text-2xl tracking-wider">Graines d'Étoiles</span>
        </div>

        <h2 className="text-2xl font-serif text-white text-center mb-8">
          {type === 'login' ? 'Bon retour parmi nous' : 'Commencer votre initiation'}
        </h2>

        {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-200 text-sm px-4 py-3 rounded-lg mb-6 text-center">
                {error}
            </div>
        )}

        <div className="space-y-4">
            <button
             onClick={handleGoogleAuth}
             type="button"
             className="w-full flex items-center justify-center space-x-3 bg-white text-black py-4 rounded-xl font-medium hover:bg-slate-100 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.1)]"
            >
              <svg width="24" height="24" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                <path fill="none" d="M0 0h48v48H0z"></path>
              </svg>
              <span>Continuer avec Google</span>
            </button>
        </div>

        <div className="mt-8 text-center">
          <button 
            onClick={() => setCurrentView(type === 'login' ? 'register' : 'login')}
            className="text-sm text-indigo-200/60 hover:text-[#C5A565] transition-colors"
          >
            {type === 'login' 
              ? "Vous n'avez pas de compte ? S'inscrire" 
              : "Vous avez déjà un compte ? Se connecter"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
