export type View = 
  | 'home'
  | 'pricing'
  | 'login'
  | 'register'
  | 'contact'
  | 'legal'
  | 'privacy'
  | 'terms'
  | 'dashboard' 
  | 'chat' 
  | 'mission' 
  | 'numerology' 
  | 'astrology' 
  | 'humandesign' 
  | 'wounds' 
  | 'relations' 
  | 'laws'
  | 'settings' 
  | 'subscribe';

export interface UserProfile {
  name: string;
  birthDate: string;
  birthTime: string;
  birthCity: string;
  birthCountry: string;
  uid?: string;
  email?: string;
  subscriptionPlan?: 'free' | 'premium' | 'premium_plus';
}
