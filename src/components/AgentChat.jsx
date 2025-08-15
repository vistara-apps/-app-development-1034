import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Send, Wand2, Copy } from 'lucide-react';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export function AgentChat({ onClose, onGenerate, context }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: `Hi! I'm your AI content assistant. I can help you create science-accurate content for biotech audiences. 

Based on your current project:
- Type: ${context.type}
- Title: ${context.title || 'Not specified'}
- Audience: ${context.audience || 'Not specified'}
- Tone: ${context.tone}

What would you like me to help you with?`,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: `You are a specialized AI assistant for creating science-accurate biotech content. You have deep knowledge of biotechnology, pharmaceuticals, life sciences, and regulatory frameworks. Always provide scientifically rigorous and credible content that would be appropriate for biotech professionals, investors, and stakeholders.

Context for this session:
- Content Type: ${context.type}
- Target Audience: ${context.audience}
- Tone: ${context.tone}
- Current Title: ${context.title}

Guidelines:
1. Ensure all scientific claims are accurate and evidence-based
2. Use appropriate technical terminology for the biotech industry
3. Consider regulatory and compliance aspects when relevant
4. Structure content appropriately for the specified type
5. Match the requested tone while maintaining scientific credibility`,
          },
          ...messages,
          userMessage,
        ],
        temperature: 0.7,
        max_tokens: 1000,
      });

      const assistantMessage = {
        role: 'assistant',
        content: response.choices[0].message.content,
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('OpenAI API error:', error);
      const errorMessage = {
        role: 'assistant',
        content: 'I apologize, but I encountered an error. Please check your API configuration and try again.',
      };
      setMessages(prev => [...prev, errorMessage]);
    }

    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const copyToEditor = (content) => {
    onGenerate(content);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-surface border border-white/10 rounded-lg w-full max-w-2xl h-[80vh] flex flex-col"
      >
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center space-x-3">
            <Wand2 className="h-6 w-6 text-accent" />
            <h2 className="text-xl font-semibold">AI Content Assistant</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-4 rounded-lg ${
                  message.role === 'user'
                    ? 'bg-primary text-white'
                    : 'bg-bg border border-white/10'
                }`}
              >
                <div className="whitespace-pre-wrap">{message.content}</div>
                {message.role === 'assistant' && index > 0 && (
                  <button
                    onClick={() => copyToEditor(message.content)}
                    className="mt-3 flex items-center space-x-2 text-sm text-accent hover:text-accent/80 transition-colors"
                  >
                    <Copy className="h-4 w-4" />
                    <span>Use this content</span>
                  </button>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-bg border border-white/10 p-4 rounded-lg">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="p-6 border-t border-white/10">
          <div className="flex space-x-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me to generate content, explain concepts, or refine your writing..."
              className="flex-1 px-4 py-3 bg-bg border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-primary focus:outline-none"
              disabled={loading}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || loading}
              className="px-6 py-3 bg-primary hover:bg-primary/90 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg transition-colors flex items-center space-x-2"
            >
              <Send className="h-4 w-4" />
              <span>Send</span>
            </button>
          </div>
          <p className="text-xs text-gray-400 mt-2">
            Tip: Try "Generate a 500-word introduction about CRISPR applications" or "Explain regulatory pathways for cell therapy"
          </p>
        </div>
      </motion.div>
    </div>
  );
}