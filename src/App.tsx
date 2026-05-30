/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { View, UserProfile } from './types';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth, syncUserProfile, getUserProfile, updateUserProfile } from './lib/firebase';
import Sidebar from './components/Sidebar';
import Dashboard from './views/Dashboard';
import ChatIA from './views/ChatIA';
import IdentityReport from './views/IdentityReport';
import Subscription from './views/Subscription';
import UserProfileModal from './components/UserProfileModal';

// Public Views
import Home from './views/public/Home';
import Auth from './views/public/Auth';
import Contact from './views/public/Contact';
import Legal from './views/public/Legal';
import PublicHeader from './components/PublicHeader';
import PublicFooter from './components/PublicFooter';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home'); // Set initial view to 'home'
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        if (currentUser.email) {
            await syncUserProfile(currentUser.uid, currentUser.email);
        }
        const profile = await getUserProfile(currentUser.uid);
        
        // Merge with local storage if we have local stuff but Firebase is incomplete
        const localSaved = localStorage.getItem('graines_etoiles_profile');
        let merged = profile || {} as UserProfile;
        
        if (localSaved) {
            try {
                const local = JSON.parse(localSaved);
                merged = { ...merged, ...local };
            } catch (e) {}
        }
        
        setUserProfile(merged);
        if (currentView === 'login' || currentView === 'register' || currentView === 'home') {
           setCurrentView('dashboard');
        }
      } else {
        setUserProfile(null);
        if (!['home', 'login', 'register', 'pricing', 'contact', 'legal', 'privacy', 'terms'].includes(currentView)) {
           setCurrentView('home');
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [currentView]);

  const handleSaveProfile = async (profile: UserProfile) => {
    setUserProfile(profile);
    if (user?.uid) {
        // Strip uid, email, subscriptionPlan from simple update
        const { name, birthDate, birthTime, birthCity, birthCountry } = profile;
        await updateUserProfile(user.uid, { name, birthDate, birthTime, birthCity, birthCountry });
    }
  };

  const renderAppView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard setCurrentView={setCurrentView} />;
      case 'chat':
        return <ChatIA />;
      case 'numerology':
      case 'astrology':
      case 'humandesign':
      case 'mission':
      case 'wounds':
      case 'laws':
      case 'relations':
        return <IdentityReport module={currentView} />;
      case 'subscribe':
        return <Subscription />;
      default:
        return (
          <div className="flex items-center justify-center h-full p-8 text-neutral-400">
            <p>Module en construction...</p>
          </div>
        );
    }
  };

  const renderPublicView = () => {
    switch (currentView) {
      case 'home': return <Home setCurrentView={setCurrentView} />;
      case 'login': return <Auth type="login" setCurrentView={setCurrentView} />;
      case 'register': return <Auth type="register" setCurrentView={setCurrentView} />;
      case 'pricing': return <div className="pt-20"><Subscription /></div>;
      case 'contact': return <Contact />;
      case 'legal': return <Legal type="legal" />;
      case 'privacy': return <Legal type="privacy" />;
      case 'terms': return <Legal type="terms" />;
      default: return <Home setCurrentView={setCurrentView} />;
    }
  };

  const isPublicView = ['home', 'login', 'register', 'pricing', 'contact', 'legal', 'privacy', 'terms'].includes(currentView);

  if (isPublicView) {
    return (
      <div className="flex flex-col min-h-screen bg-[#07070B] text-slate-100 font-sans overflow-hidden">
        <PublicHeader currentView={currentView} setCurrentView={setCurrentView} />
        <main className="flex-1 flex flex-col pt-[80px]">
          {renderPublicView()}
        </main>
        <PublicFooter setCurrentView={setCurrentView} />
      </div>
    );
  }

  return (
    <div className="flex bg-[#07070B] min-h-screen text-slate-100 font-sans overflow-hidden">
      <Sidebar 
        currentView={currentView} 
        setCurrentView={(view) => {
          setCurrentView(view);
          setIsSidebarOpen(false);
        }} 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen}
        onOpenProfile={() => setIsProfileModalOpen(true)}
      />
      
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto w-full relative">
        {/* Mobile Header Toggle */}
        <div className="md:hidden flex items-center h-16 px-4 shrink-0 bg-[#0A0B13] border-b border-indigo-900/30 sticky top-0 z-40">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 text-indigo-200 hover:text-white"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </button>
          <div className="ml-4 font-serif text-lg text-[#E0C895] tracking-wide">
            Graines d'Étoiles
          </div>
        </div>
        
        {renderAppView()}
      </main>

      <UserProfileModal 
        isOpen={isProfileModalOpen} 
        onClose={() => setIsProfileModalOpen(false)} 
        onSave={handleSaveProfile} 
      />
    </div>
  );
}
