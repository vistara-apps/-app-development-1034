import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, FileText, Wand2, Save, Eye } from 'lucide-react';
import { AgentChat } from './AgentChat';

export function ContentEditor({ onClose }) {
  const [contentType, setContentType] = useState('blog');
  const [contentData, setContentData] = useState({
    title: '',
    content: '',
    tags: '',
    targetAudience: '',
    tone: 'professional',
  });
  const [showAI, setShowAI] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Creating content:', { type: contentType, ...contentData });
    onClose();
  };

  const handleInputChange = (field, value) => {
    setContentData(prev => ({ ...prev, [field]: value }));
  };

  const handleAIGenerate = async (prompt) => {
    // This would integrate with OpenAI API
    const generatedContent = `Generated content based on: ${prompt}\n\nThis is AI-generated content that would be created using the OpenAI API integration.`;
    setContentData(prev => ({ ...prev, content: generatedContent }));
    setShowAI(false);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-surface border border-white/10 rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h2 className="text-2xl font-semibold">Content Editor</h2>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowAI(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-accent hover:bg-accent/90 text-white rounded-lg transition-colors"
            >
              <Wand2 className="h-4 w-4" />
              <span>AI Assistant</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-white transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Content Type */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-300">Content Type</label>
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: 'blog', label: 'Blog Post', desc: 'Thought leadership articles' },
                { value: 'whitepaper', label: 'Whitepaper', desc: 'In-depth research documents' },
                { value: 'case-study', label: 'Case Study', desc: 'Success stories and examples' },
              ].map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => setContentType(type.value)}
                  className={`p-4 border rounded-lg text-left transition-colors ${
                    contentType === type.value
                      ? 'border-primary bg-primary/20 text-primary'
                      : 'border-white/10 hover:border-white/20'
                  }`}
                >
                  <FileText className="h-6 w-6 mb-2" />
                  <div className="font-medium">{type.label}</div>
                  <div className="text-sm text-gray-400">{type.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Content Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-300">Title</label>
              <input
                type="text"
                value={contentData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                className="w-full px-4 py-3 bg-bg border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-primary focus:outline-none"
                placeholder="Enter content title"
                required
              />
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-300">Target Audience</label>
              <input
                type="text"
                value={contentData.targetAudience}
                onChange={(e) => handleInputChange('targetAudience', e.target.value)}
                className="w-full px-4 py-3 bg-bg border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-primary focus:outline-none"
                placeholder="e.g., R&D Directors, CTOs"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-300">Tags</label>
              <input
                type="text"
                value={contentData.tags}
                onChange={(e) => handleInputChange('tags', e.target.value)}
                className="w-full px-4 py-3 bg-bg border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-primary focus:outline-none"
                placeholder="Separate tags with commas"
              />
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-300">Tone</label>
              <select
                value={contentData.tone}
                onChange={(e) => handleInputChange('tone', e.target.value)}
                className="w-full px-4 py-3 bg-bg border border-white/10 rounded-lg text-white focus:border-primary focus:outline-none"
              >
                <option value="professional">Professional</option>
                <option value="academic">Academic</option>
                <option value="conversational">Conversational</option>
                <option value="technical">Technical</option>
              </select>
            </div>
          </div>

          {/* Content Editor */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-300">Content</label>
            <div className="border border-white/10 rounded-lg overflow-hidden">
              <div className="bg-bg/50 border-b border-white/10 px-4 py-2 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-400">Rich Text Editor</span>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    className="p-2 text-gray-400 hover:text-white transition-colors"
                    title="Preview"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <textarea
                value={contentData.content}
                onChange={(e) => handleInputChange('content', e.target.value)}
                rows={15}
                className="w-full px-4 py-3 bg-transparent text-white placeholder-gray-400 focus:outline-none resize-none"
                placeholder="Start writing your content here... You can use the AI assistant to help generate scientific content."
                required
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-4 pt-6 border-t border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-white/20 rounded-lg text-white hover:border-white/40 transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              className="px-6 py-3 border border-white/20 rounded-lg text-white hover:border-white/40 transition-colors flex items-center space-x-2"
            >
              <Save className="h-4 w-4" />
              <span>Save Draft</span>
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors"
            >
              Publish Content
            </button>
          </div>
        </form>

        {/* AI Assistant Modal */}
        {showAI && (
          <AgentChat
            onClose={() => setShowAI(false)}
            onGenerate={handleAIGenerate}
            context={{
              type: contentType,
              title: contentData.title,
              audience: contentData.targetAudience,
              tone: contentData.tone,
            }}
          />
        )}
      </motion.div>
    </div>
  );
}