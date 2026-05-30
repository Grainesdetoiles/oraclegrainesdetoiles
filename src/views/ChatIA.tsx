import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, User, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatIA() {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      content: "Je suis l'Oracle, la voix de votre sagesse intérieure. Quelle question habite votre esprit aujourd'hui ?" 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const savedProfile = localStorage.getItem('graines_etoiles_profile');
      const profile = savedProfile ? JSON.parse(savedProfile) : null;

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: userMessage,
          profile: profile
        }),
      });

      if (!response.ok) throw new Error('Erreur de communication avec l\'Oracle');
      
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.text }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "Une perturbation énergétique m'empêche de vous répondre. Veuillez réessayer dans quelques instants." 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#05050A] relative w-full max-w-5xl mx-auto border-x border-[#1C1F3A]/30">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-900/10 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Header */}
      <div className="shrink-0 p-6 border-b border-[#1C1F3A] bg-[#0A0B13]/80 backdrop-blur-md z-10 flex items-center justify-center relative">
        <Sparkles className="absolute left-6 text-[#C5A565] opacity-50" size={24} />
        <h2 className="text-2xl font-serif text-[#E0C895] tracking-widest uppercase">L'Oracle Spirituel</h2>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-8 z-10">
        <AnimatePresence initial={false}>
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex max-w-[85%] md:max-w-[75%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                
                {/* Avatar */}
                <div className={`shrink-0 flex items-center justify-center w-10 h-10 rounded-full ${
                  msg.role === 'user' 
                    ? 'ml-4 bg-[#1C1F3A] text-slate-300' 
                    : 'mr-4 bg-gradient-to-br from-[#4B0082] to-[#2D2A4A] text-[#E0C895] shadow-[0_0_15px_rgba(75,0,130,0.4)]'
                }`}>
                  {msg.role === 'user' ? <User size={18} /> : <Sparkles size={18} />}
                </div>

                {/* Bubble */}
                <div className={`p-5 rounded-2xl ${
                  msg.role === 'user'
                    ? 'bg-[#1C1F3A] text-slate-200 rounded-tr-sm'
                    : 'bg-transparent border border-[#2D2A4A] text-indigo-100/90 rounded-tl-sm leading-relaxed prose prose-invert prose-p:leading-relaxed prose-a:text-[#C5A565]'
                }`}>
                  {msg.role === 'user' ? (
                    msg.content
                  ) : (
                    <div className="markdown-body font-light">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
               <div className="flex max-w-[80%] flex-row">
                 <div className="shrink-0 flex items-center justify-center w-10 h-10 rounded-full mr-4 bg-gradient-to-br from-[#4B0082] to-[#2D2A4A] text-[#E0C895] shadow-[0_0_15px_rgba(75,0,130,0.4)]">
                    <Sparkles size={18} />
                 </div>
                 <div className="p-5 flex items-center space-x-3 text-indigo-200/50">
                   <Loader2 size={18} className="animate-spin" />
                   <span className="font-light italic text-sm">L'Oracle consulte les archives astrales...</span>
                 </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="shrink-0 p-6 bg-[#07070B] border-t border-[#1C1F3A] z-10 w-full relative">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto relative group">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Posez votre question avec l'esprit ouvert..."
            className="w-full bg-[#11111E] border border-[#2D2A4A] rounded-full py-4 pl-6 pr-16 text-slate-200 placeholder-indigo-200/30 font-light focus:outline-none focus:border-[#4B0082] focus:ring-1 focus:ring-[#4B0082] transition-colors"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-2 bottom-2 aspect-square flex items-center justify-center rounded-full bg-[#1C1F3A] text-[#C5A565] hover:bg-[#3E3172] hover:text-white transition-colors disabled:opacity-50 disabled:hover:bg-[#1C1F3A] disabled:hover:text-[#C5A565]"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}
