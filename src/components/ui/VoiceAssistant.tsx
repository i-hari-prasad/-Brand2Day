"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, X, Send, StopCircle } from "lucide-react";

export function VoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState<{ role: "assistant" | "user"; content: string }[]>([
    { role: "assistant", content: "Hey, I'm Nova — BRAND2DAY's assistant. Want a quick tour, or should I connect you with the team?" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (endOfMessagesRef.current) {
      endOfMessagesRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    setMessages(prev => [...prev, { role: "user", content: inputValue }]);
    setInputValue("");
    
    // Fake response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: "assistant", 
        content: "I can definitely help with that. Our strategy team would love to hear more about your vision. Shall I open the booking calendar for you?" 
      }]);
    }, 1500);
  };

  const toggleListen = () => {
    if (isListening) {
      setIsListening(false);
    } else {
      setIsListening(true);
      setTimeout(() => {
        setIsListening(false);
        setMessages(prev => [...prev, { role: "user", content: "(Voice input recorded)" }]);
        setTimeout(() => {
          setMessages(prev => [...prev, { role: "assistant", content: "Got it! Our content team specializes in creating exactly that kind of impact." }]);
        }, 1200);
      }, 3000);
    }
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-[var(--color-electric-blue)] shadow-[0_0_30px_rgba(46,92,255,0.6)] z-[9990] flex items-center justify-center cursor-pointer group"
          >
            {/* Pulsing rings */}
            <motion.div
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 rounded-full border border-white/40"
            />
            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 3, delay: 1, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 rounded-full border border-white/20"
            />
            
            <div className="relative z-10 text-white font-bold tracking-widest text-xs flex flex-col items-center justify-center group-hover:scale-110 transition-transform">
              Nova
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.9 }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="fixed bottom-8 right-8 w-[350px] sm:w-[400px] h-[500px] rounded-2xl bg-black/80 backdrop-blur-2xl border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.8)] z-[9999] flex flex-col overflow-hidden noise-overlay"
          >
            {/* Header */}
            <div className="p-5 border-b border-white/10 flex justify-between items-center bg-white/5 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[var(--color-electric-blue)] flex items-center justify-center relative">
                  <motion.div
                    animate={isListening ? { scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] } : {}}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="absolute inset-0 bg-white/40 rounded-full"
                  />
                  <span className="text-[0.5rem] font-bold text-white tracking-widest">Nova</span>
                </div>
                <div>
                  <h4 className="text-white text-sm font-bold tracking-widest uppercase">Nova Assistant</h4>
                  <p className="text-[var(--color-electric-blue)] text-[0.65rem] uppercase font-bold tracking-widest">
                    {isListening ? "Listening..." : "Online"}
                  </p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/50 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 relative z-10 scrollbar-hide">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === "assistant" ? "justify-start" : "justify-end"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-4 text-sm ${
                      msg.role === "assistant"
                        ? "bg-white/10 text-white rounded-tl-sm border border-white/5"
                        : "bg-[var(--color-electric-blue)] text-white rounded-tr-sm shadow-[0_0_15px_rgba(46,92,255,0.3)]"
                    }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              <div ref={endOfMessagesRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/10 bg-black/40 relative z-10">
              <div className="flex items-center gap-2">
                <button 
                  onClick={toggleListen}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    isListening 
                      ? "bg-red-500/20 text-red-500 border border-red-500/50 animate-pulse" 
                      : "bg-white/5 border border-white/10 text-white/50 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {isListening ? <StopCircle size={18} /> : <Mic size={18} />}
                </button>
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Type your message..."
                    className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 px-4 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[var(--color-electric-blue)]/50 transition-colors"
                  />
                </div>
                <button 
                  onClick={handleSend}
                  disabled={!inputValue.trim()}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                    inputValue.trim()
                      ? "bg-[var(--color-electric-blue)] text-white shadow-[0_0_15px_rgba(46,92,255,0.4)]"
                      : "bg-white/5 text-white/30 border border-white/10 cursor-not-allowed"
                  }`}
                >
                  <Send size={16} className={inputValue.trim() ? "translate-x-0.5" : ""} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
