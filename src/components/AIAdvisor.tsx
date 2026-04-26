import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { MessageSquare, Send, Bot, Sparkles, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const AIAdvisor = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([
    { role: 'bot', text: '¡Hola! Soy tu asistente técnico de BioMedix. ¿En qué equipo o señal médica puedo ayudarte hoy?' }
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!query.trim()) return;

    const userMessage = query;
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setQuery('');
    setLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMessage,
        config: {
          systemInstruction: "Eres un experto en ingeniería biomédica y electromedicina de la plataforma BioMedix. Ayudas a estudiantes a entender fallas en equipos médicos, interpretar señales y conceptos de electrónica médica. Tus respuestas deben ser técnicas pero didácticas. Habla en español.",
        }
      });

      setMessages(prev => [...prev, { role: 'bot', text: response.text || 'No pude procesar esa consulta técnico-médica.' }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', text: 'Error de conexión con el núcleo de BioMedix.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed right-6 bottom-24 w-14 h-14 bg-biomed-accent text-biomed-bg rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(56,189,248,0.4)] z-50 animate-pulse active:scale-90 transition-all border-2 border-biomed-bg"
      >
        <Bot size={24} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed inset-x-4 bottom-24 top-20 bg-biomed-surface shadow-2xl rounded-2xl z-[60] flex flex-col overflow-hidden border border-biomed-border"
          >
            <div className="bg-biomed-bg p-5 text-biomed-text-p flex justify-between items-center border-b border-biomed-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-biomed-accent/10 border border-biomed-accent/40 rounded-xl flex items-center justify-center text-biomed-accent">
                  <Sparkles size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-sm tracking-tight uppercase">AI Terminal // v4.0</h3>
                  <div className="flex items-center gap-1.5 ">
                    <div className="w-1.5 h-1.5 bg-biomed-success rounded-full animate-pulse" />
                    <p className="text-[9px] text-biomed-success font-mono font-bold uppercase tracking-widest">Connected</p>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-biomed-text-s hover:text-biomed-text-p transition-colors p-2">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 p-5 overflow-y-auto space-y-5 no-scrollbar bg-biomed-bg/30">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-xl text-xs leading-relaxed font-medium ${
                    m.role === 'user' 
                      ? 'bg-biomed-accent text-biomed-bg rounded-tr-none' 
                      : 'bg-biomed-surface text-biomed-text-p border border-biomed-border rounded-tl-none'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-biomed-surface border border-biomed-border p-4 rounded-xl rounded-tl-none flex gap-1">
                    <span className="w-1 h-1 bg-biomed-accent rounded-full animate-bounce [animation-delay:0s]" />
                    <span className="w-1 h-1 bg-biomed-accent rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1 h-1 bg-biomed-accent rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-biomed-border bg-biomed-surface/50 backdrop-blur-md">
              <div className="relative flex items-center">
                <input 
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="QUERY INPUT_CMD..."
                  className="w-full bg-biomed-bg border border-biomed-border rounded-xl py-3.5 pl-4 pr-12 text-xs text-biomed-text-p font-mono placeholder:text-biomed-text-s/30 focus:border-biomed-accent outline-none transition-all"
                />
                <button 
                  onClick={handleSend}
                  disabled={loading}
                  className="absolute right-2.5 w-9 h-9 bg-biomed-accent text-biomed-bg rounded-lg flex items-center justify-center disabled:opacity-30 hover:brightness-110"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
