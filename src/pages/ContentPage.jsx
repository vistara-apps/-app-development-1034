import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, FileText, Eye, Download, Calendar } from 'lucide-react';
import { ContentEditor } from '../components/ContentEditor';

const contentAssets = [
  {
    id: 1,
    title: 'CRISPR Gene Editing: Latest Breakthroughs in 2024',
    type: 'Blog Post',
    status: 'Published',
    author: 'Dr. Sarah Chen',
    publishDate: '2024-03-15',
    views: 1247,
    downloads: 89,
    tags: ['CRISPR', 'Gene Editing', 'Biotech'],
  },
  {
    id: 2,
    title: 'Regulatory Pathways for Novel Cell Therapies',
    type: 'Whitepaper',
    status: 'In Review',
    author: 'Dr. Michael Rodriguez',
    publishDate: '2024-03-20',
    views: 892,
    downloads: 156,
    tags: ['Regulation', 'Cell Therapy', 'FDA'],
  },
  {
    id: 3,
    title: 'Success Story: From Lab to Market in 18 Months',
    type: 'Case Study',
    status: 'Published',
    author: 'Dr. Emma Thompson',
    publishDate: '2024-03-10',
    views: 2134,
    downloads: 234,
    tags: ['Case Study', 'Success Story', 'Startup'],
  },
];

export function ContentPage() {
  const [showEditor, setShowEditor] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');

  const filteredContent = contentAssets.filter(content => {
    const matchesSearch = content.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'All' || content.type === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Content Library</h1>
          <p className="text-gray-400 mt-2">Science-accurate content assets and thought leadership</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowEditor(true)}
          className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Create Content</span>
        </motion.button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search content..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-surface border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-primary focus:outline-none"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-gray-400" />
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="bg-surface border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none"
          >
            <option value="All">All Types</option>
            <option value="Blog Post">Blog Posts</option>
            <option value="Whitepaper">Whitepapers</option>
            <option value="Case Study">Case Studies</option>
          </select>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid gap-6">
        {filteredContent.map((content, index) => (
          <motion.div
            key={content.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="bg-surface border border-white/10 rounded-lg p-6 space-y-4"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-2 flex-1">
                <div className="flex items-center space-x-3">
                  <h3 className="text-xl font-semibold">{content.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    content.type === 'Blog Post' 
                      ? 'bg-blue-500/20 text-blue-400'
                      : content.type === 'Whitepaper'
                      ? 'bg-purple-500/20 text-purple-400'
                      : 'bg-green-500/20 text-green-400'
                  }`}>
                    {content.type}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    content.status === 'Published'
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {content.status}
                  </span>
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-gray-400">
                  <span>by {content.author}</span>
                  <span>•</span>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(content.publishDate).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {content.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-white/5 text-gray-300 text-xs rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center space-x-3">
                <Eye className="h-5 w-5 text-gray-400" />
                <div>
                  <div className="text-sm text-gray-400">Views</div>
                  <div className="font-medium">{content.views.toLocaleString()}</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Download className="h-5 w-5 text-gray-400" />
                <div>
                  <div className="text-sm text-gray-400">Downloads</div>
                  <div className="font-medium">{content.downloads}</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <FileText className="h-5 w-5 text-gray-400" />
                <div>
                  <div className="text-sm text-gray-400">Type</div>
                  <div className="font-medium">{content.type}</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className={`h-3 w-3 rounded-full ${
                  content.status === 'Published' ? 'bg-green-400' : 'bg-yellow-400'
                }`} />
                <div>
                  <div className="text-sm text-gray-400">Status</div>
                  <div className="font-medium">{content.status}</div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <button className="px-4 py-2 border border-white/20 rounded-lg text-white hover:border-white/40 transition-colors flex items-center space-x-2">
                <Eye className="h-4 w-4" />
                <span>Preview</span>
              </button>
              <button className="px-4 py-2 border border-white/20 rounded-lg text-white hover:border-white/40 transition-colors flex items-center space-x-2">
                <Download className="h-4 w-4" />
                <span>Download</span>
              </button>
              <button className="px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors">
                Edit
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Content Editor Modal */}
      {showEditor && (
        <ContentEditor onClose={() => setShowEditor(false)} />
      )}
    </div>
  );
}