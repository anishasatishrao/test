import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Key } from 'lucide-react';
import { createGraph } from '../agent/chatGraph';
import { HumanMessage, AIMessage } from "@langchain/core/messages";

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [inputKey, setInputKey] = useState('');
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  
  const endOfMessagesRef = useRef(null);

  // Load API key from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('openai_api_key');
    if (saved) {
      setApiKey(saved);
      setInputKey(saved);
    }
  }, []);

  // Auto-scroll chat
  useEffect(() => {
    if (endOfMessagesRef.current) {
      endOfMessagesRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  const saveApiKey = () => {
    if (!inputKey.startsWith('sk-')) {
      setErrorMsg("Invalid OpenAI Key format. Must start with 'sk-'");
      return;
    }
    localStorage.setItem('openai_api_key', inputKey);
    setApiKey(inputKey);
    setErrorMsg('');
  };

  const removeApiKey = () => {
    localStorage.removeItem('openai_api_key');
    setApiKey('');
    setInputKey('');
    setMessages([]);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    // Add user message to UI
    const userMsgLocal = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsgLocal]);
    setInput('');
    setIsLoading(true);
    setErrorMsg('');

    try {
      // Reconstruct full Langchain messages array from state
      const lcMessages = messages.map(m => 
        m.role === 'user' ? new HumanMessage(m.content) : new AIMessage(m.content)
      );
      lcMessages.push(new HumanMessage(input));

      // Invoke LangGraph
      const graph = createGraph(apiKey);
      const result = await graph.invoke({ messages: lcMessages });
      
      // Get the last appended message from the result
      const allMsgs = result.messages;
      const aiResponse = allMsgs[allMsgs.length - 1];

      setMessages(prev => [...prev, { role: 'assistant', content: aiResponse.content }]);
    } catch (err) {
      console.error(err);
      if (err.message.includes('401')) {
        setErrorMsg("API Key invalid or unauthorized. Please check your key.");
        removeApiKey();
      } else {
        setErrorMsg("Failed to connect to AI. Check your console for details.");
      }
    } finally {
      setIsLoading(false);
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
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-500/30 z-50 ring-4 ring-slate-900"
          >
            <MessageSquare className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-6 right-6 w-[350px] sm:w-[400px] h-[500px] max-h-[80vh] flex flex-col z-50 glass rounded-2xl overflow-hidden border border-slate-700/60 shadow-2xl bg-slate-900/90"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-800/80 border-b border-slate-700/50">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <h3 className="font-semibold text-slate-100">AI Explorer</h3>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-slate-200 transition-colors p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            {!apiKey ? (
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700 text-slate-400">
                  <Key className="w-8 h-8" />
                </div>
                <h4 className="font-semibold text-lg text-slate-200">Connect to AI</h4>
                <p className="text-sm text-slate-400">
                  This chatbot runs fully locally in your browser via LangGraph. To power responses, enter an OpenAI API Key. It is stored securely in your browser's localStorage.
                </p>
                <div className="w-full mt-4 space-y-2">
                  <input
                    type="password"
                    placeholder="sk-..."
                    value={inputKey}
                    onChange={(e) => setInputKey(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-1 focus:ring-blue-500 outline-none"
                  />
                  <button 
                    onClick={saveApiKey}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium text-sm py-2 rounded-lg transition-colors"
                  >
                    Save Key & Start
                  </button>
                  {errorMsg && <p className="text-red-400 text-xs mt-2">{errorMsg}</p>}
                </div>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.length === 0 && (
                    <div className="text-center text-slate-500 text-sm mt-8 border border-slate-800/50 bg-slate-800/20 rounded-xl p-4">
                      Ask me anything about GitHub Use Cases! e.g., "What is the best use case for DevOps?"
                      <button onClick={removeApiKey} className="text-blue-400 mt-2 block w-full hover:underline text-xs">Reset API Key</button>
                    </div>
                  )}

                  {messages.map((msg, idx) => (
                    <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div 
                        className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm whitespace-pre-wrap ${
                          msg.role === 'user' 
                            ? 'bg-blue-600 text-white rounded-br-none' 
                            : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-bl-none leading-relaxed'
                        }`}
                      >
                        {msg.content}
                      </div>
                    </div>
                  ))}
                  
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="max-w-[85%] rounded-2xl px-4 py-2 text-sm bg-slate-800 text-slate-400 border border-slate-700 rounded-bl-none flex items-center gap-1">
                        <span className="animate-bounce">.</span>
                        <span className="animate-bounce" style={{ animationDelay: '0.2s'}}> .</span>
                        <span className="animate-bounce" style={{ animationDelay: '0.4s'}}> .</span>
                      </div>
                    </div>
                  )}
                  {errorMsg && (
                    <div className="text-xs text-red-400 text-center">{errorMsg}</div>
                  )}
                  <div ref={endOfMessagesRef} />
                </div>

                {/* Input Area */}
                <form onSubmit={handleSend} className="p-3 bg-slate-800/50 border-t border-slate-700/50 flex gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about use cases..."
                    className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-2 text-sm text-white focus:ring-1 focus:ring-blue-500 outline-none"
                    disabled={isLoading}
                  />
                  <button 
                    type="submit"
                    disabled={!input.trim() || isLoading}
                    className="bg-blue-500 hover:bg-blue-600 disabled:bg-slate-700 disabled:text-slate-500 text-white rounded-xl w-10 flex flex-shrink-0 items-center justify-center transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
