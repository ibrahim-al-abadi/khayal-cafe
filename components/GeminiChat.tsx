
import React, { useState, useRef, useEffect } from 'react';
import { getCafeResponse } from '../services/gemini';

const GeminiChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const botMsg = await getCafeResponse(userMsg);
    setMessages(prev => [...prev, { role: 'bot', text: botMsg }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] font-cairo">
      {isOpen ? (
        <div className="bg-[#FFF9F2] w-80 md:w-96 rounded-2xl shadow-2xl flex flex-col border border-[#E5D5C6] overflow-hidden animate-fade-in">
          <div className="bg-[#C05E41] p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">✨</div>
              <span className="font-bold">مساعد خيال الذكي</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:opacity-70">✕</button>
          </div>
          
          <div ref={scrollRef} className="h-80 overflow-y-auto p-4 space-y-4 bg-texture">
            {messages.length === 0 && (
              <div className="text-center text-[#8B5E3C] py-10">
                <p className="text-sm">مرحباً بك في خيال. كيف يمكنني مساعدتك اليوم؟</p>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                  m.role === 'user' ? 'bg-[#C05E41] text-white rounded-tr-none' : 'bg-white border border-[#E5D5C6] text-[#2D2926] rounded-tl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && <div className="text-xs text-[#C05E41] animate-pulse">خيال يفكر...</div>}
          </div>

          <div className="p-4 border-t border-[#E5D5C6] flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="اسأل عن القهوة أو المكان..."
              className="flex-1 bg-white border border-[#E5D5C6] rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#C05E41]"
            />
            <button 
              onClick={handleSend}
              className="bg-[#C05E41] text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#8B5E3C] transition-colors"
            >
              ➔
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-[#C05E41] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center gap-2 group"
        >
          <span className="hidden group-hover:inline ml-2 text-sm font-bold">اسأل خيال</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
        </button>
      )}
    </div>
  );
};

export default GeminiChat;
