import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Bot, AlertCircle } from 'lucide-react';

import { Report } from '../types';

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

interface CivicChatbotProps {
  reports: Report[];
}

export default function CivicChatbot({ reports }: CivicChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: "Namaste! 🙏 I'm your Meerut Cantt Civic Assistant. You can ask me how to file reports, understand civic categories, learn about our leaderboards, or get help with on-site complaints!"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedPrompts = [
    "How to report a pothole?",
    "What is the Civic Health Score?",
    "How do I earn points/badges?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    // Add user message
    const userMsg: ChatMessage = { role: 'user', text: trimmed };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);
    setError(null);

    try {
      // Map previous messages to Gemini format (user vs model)
      // Gemini expects format: { role: 'user' | 'model', parts: [{ text: string }] }
      const apiHistory = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: apiHistory,
          reports: reports
        })
      });

      if (!res.ok) {
        throw new Error('Could not fetch response from Civic Assistant');
      }

      const data = await res.json();
      setMessages(prev => [...prev, { role: 'model', text: data.text || "I'm sorry, I couldn't generate a reply right now." }]);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Connection lost. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      
      {/* Floating Chat Bubble Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 group flex items-center gap-2 cursor-pointer"
          id="civic-chat-button"
        >
          <span className="text-xs font-bold uppercase tracking-wider pl-1 hidden group-hover:inline transition-all duration-200">
            Ask AI Assistant
          </span>
          <MessageSquare className="w-6 h-6" />
        </button>
      )}

      {/* Expandable Chat Window */}
      {isOpen && (
        <div 
          className="bg-white rounded-2xl shadow-2xl border border-slate-100 w-80 sm:w-96 h-[500px] flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200"
          id="civic-chat-window"
        >
          {/* Header */}
          <div className="bg-slate-900 text-white px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold leading-tight flex items-center gap-1">
                  Civic AI Assistant 
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                </h3>
                <span className="text-[10px] text-slate-300 font-semibold block">Meerut Cantonment Division</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white hover:bg-slate-800 p-1 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/50">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-2 max-w-[85%] ${m.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
              >
                {m.role === 'model' && (
                  <div className="w-6 h-6 rounded-md bg-emerald-100 flex items-center justify-center text-emerald-800 shrink-0 text-xs font-bold">
                    AI
                  </div>
                )}
                <div
                  className={`p-3 rounded-2xl text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-emerald-600 text-white rounded-tr-none'
                      : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none shadow-xs'
                  }`}
                >
                  <p className="whitespace-pre-line">{m.text}</p>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-2 max-w-[85%] mr-auto">
                <div className="w-6 h-6 rounded-md bg-emerald-100 flex items-center justify-center text-emerald-800 shrink-0 text-xs font-bold">
                  AI
                </div>
                <div className="bg-white border border-slate-100 p-3 rounded-2xl rounded-tl-none text-xs text-slate-400 flex items-center gap-1 shadow-xs">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                </div>
              </div>
            )}

            {error && (
              <div className="flex items-center gap-1.5 bg-red-50 text-red-700 text-[10px] p-2.5 rounded-xl border border-red-100">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions Tray */}
          {messages.length === 1 && (
            <div className="px-4 py-2 border-t border-slate-100 bg-white">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Try asking:</p>
              <div className="flex flex-col gap-1">
                {suggestedPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => handleSend(prompt)}
                    className="text-left text-[11px] font-semibold text-emerald-800 bg-emerald-50/50 hover:bg-emerald-50 px-2.5 py-1.5 rounded-lg border border-emerald-100/30 transition-all cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Panel */}
          <div className="p-3 border-t border-slate-100 bg-white">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="flex gap-1.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about local reporting, points..."
                className="flex-1 text-xs px-3 py-2 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800 font-medium"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className={`p-2 rounded-xl text-white transition-all ${
                  isLoading || !input.trim()
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    : 'bg-emerald-600 hover:bg-emerald-700 active:scale-95 cursor-pointer'
                }`}
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
