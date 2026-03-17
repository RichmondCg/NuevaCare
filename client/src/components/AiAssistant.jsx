import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Bot, User, Loader2, CheckCircle2, Calendar } from 'lucide-react';
import axios from 'axios';
import BookingForm from './BookingForm';

const AiAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! I am the NuevaCare Clinic assistant. I can help you book an appointment. May I have your full name to start?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [aiEnabled, setAiEnabled] = useState(true);
  const [showManualForm, setShowManualForm] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  useEffect(() => {
    // Check if AI is enabled globally
    const checkAiStatus = async () => {
      try {
        const res = await axios.get('http://localhost:5001/api/settings/ai_enabled');
        if (res.data?.setting) {
          setAiEnabled(res.data.setting.value !== 'false');
        }
      } catch (error) {
        console.error('Failed to fetch AI settings status', error);
      }
    };
    checkAiStatus();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:5001/api/appointments/chat', {
        messages: [...messages, userMessage]
      });

      const { message, extracted_data, is_complete } = response.data;

      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: message }
      ]);

      if (is_complete) {
        setIsSuccess(true);
      }
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: 'Sorry, I encountered an error connecting to our servers. Please try again.' }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Hidden button to be clicked from other components */}
      <button id="ai-chat-trigger" className="hidden" onClick={() => aiEnabled ? setIsOpen(true) : setShowManualForm(true)}></button>

      {/* Manual Booking Form Modal */}
      {showManualForm && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <BookingForm onClose={() => setShowManualForm(false)} />
        </div>
      )}

      {/* Floating Toggle Button */}
      {!isOpen && !showManualForm && (
        <button
          onClick={() => aiEnabled ? setIsOpen(true) : setShowManualForm(true)}
          className="fixed bottom-6 right-6 bg-primary-600 hover:bg-primary-700 text-white p-4 rounded-full shadow-2xl hover:shadow-primary-500/50 transition-all transform hover:-translate-y-1 z-50 flex items-center justify-center animate-fade-in"
        >
          {aiEnabled ? <MessageSquare className="w-7 h-7" /> : <Calendar className="w-7 h-7" />}
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 sm:w-[400px] bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 flex flex-col h-[600px] max-h-[80vh] animate-slide-up overflow-hidden">
          {/* Header */}
          <div className="bg-primary-600 p-4 flex items-center justify-between text-white shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold">NuevaCare Assistant</h3>
                <p className="text-xs text-primary-100">Online | Ready to help</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white transition-colors p-1"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="bg-slate-100 p-2 text-center border-b border-slate-200">
             <span className="text-xs text-slate-500 mr-2">Prefer to book yourself?</span>
             <button 
                onClick={() => { setIsOpen(false); setShowManualForm(true); }}
                className="text-xs font-bold text-primary-600 hover:text-primary-800 underline transition-colors"
              >
                Book Manually
             </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 relative">
            {messages.map((msg, index) => (
              <div 
                key={index} 
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
              >
                <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-slate-200 text-slate-600' : 'bg-primary-100 text-primary-600'}`}>
                    {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                  </div>
                  <div className={`p-3 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-primary-600 text-white rounded-tr-none' 
                      : 'bg-white border border-slate-200 text-slate-700 rounded-tl-none shadow-sm'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex gap-3 max-w-[85%]">
                  <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-600 shrink-0 flex items-center justify-center">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div className="p-4 rounded-2xl bg-white border border-slate-200 rounded-tl-none shadow-sm flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}
            
            {isSuccess && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex flex-col items-center text-center mt-4">
                <CheckCircle2 className="w-10 h-10 text-green-500 mb-2" />
                <h4 className="font-bold text-green-800">Appointment Booked!</h4>
                <p className="text-sm text-green-600 mt-1">We've sent a confirmation email with all the details.</p>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-slate-200 shrink-0">
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                disabled={isLoading || isSuccess}
                className="flex-1 bg-slate-50 border border-slate-200 rounded-full px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim() || isSuccess}
                className="bg-primary-600 hover:bg-primary-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white w-12 h-11 rounded-full flex items-center justify-center transition-colors shrink-0 shadow-md"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5 ml-0.5" />}
              </button>
            </form>
            <div className="text-center mt-2">
              <span className="text-[10px] text-slate-400 font-medium">Powered by NuevaCare AI Secure Booking</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AiAssistant;
