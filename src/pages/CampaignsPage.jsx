import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, Target, FileText, Calendar, Users } from 'lucide-react';
import { CampaignEditor } from '../components/CampaignEditor';

const campaigns = [
  {
    id: 1,
    name: 'Q2 Biotech Outreach',
    type: 'Outbound',
    status: 'Active',
    startDate: '2024-04-01',
    endDate: '2024-06-30',
    budget: 15000,
    responses: 34,
    roi: '245%',
    marketer: 'Dr. Sarah Chen',
    description: 'Targeting R&D directors at Series A biotech companies',
  },
  {
    id: 2,
    name: 'Thought Leadership Series',
    type: 'Content',
    status: 'In Review',
    startDate: '2024-03-15',
    endDate: '2024-05-15',
    budget: 8000,
    responses: 12,
    roi: '180%',
    marketer: 'Dr. Michael Rodriguez',
    description: 'Weekly articles on CRISPR innovations and applications',
  },
  {
    id: 3,
    name: 'R&D Director Campaign',
    type: 'Outbound',
    status: 'Active',
    startDate: '2024-05-01',
    endDate: '2024-07-31',
    budget: 12000,
    responses: 28,
    roi: '320%',
    marketer: 'Dr. Emma Thompson',
    description: 'Personalized outreach to pharmaceutical R&D leaders',
  },
];

export function CampaignsPage() {
  const [showEditor, setShowEditor] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'All' || campaign.type === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Campaigns</h1>
          <p className="text-gray-400 mt-2">Manage your outbound and content campaigns</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowEditor(true)}
          className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>New Campaign</span>
        </motion.button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search campaigns..."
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
            <option value="Outbound">Outbound</option>
            <option value="Content">Content</option>
          </select>
        </div>
      </div>

      {/* Campaigns Grid */}
      <div className="grid gap-6">
        {filteredCampaigns.map((campaign, index) => (
          <motion.div
            key={campaign.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="bg-surface border border-white/10 rounded-lg p-6 space-y-4"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <h3 className="text-xl font-semibold">{campaign.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    campaign.type === 'Outbound' 
                      ? 'bg-primary/20 text-primary'
                      : 'bg-accent/20 text-accent'
                  }`}>
                    {campaign.type}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    campaign.status === 'Active'
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {campaign.status}
                  </span>
                </div>
                <p className="text-gray-400">{campaign.description}</p>
              </div>
              <div className="text-right space-y-1">
                <div className="text-2xl font-bold text-green-400">{campaign.roi}</div>
                <div className="text-sm text-gray-400">ROI</div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-gray-400" />
                <div>
                  <div className="text-sm text-gray-400">Duration</div>
                  <div className="font-medium">
                    {new Date(campaign.startDate).toLocaleDateString()} - {new Date(campaign.endDate).toLocaleDateString()}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Target className="h-5 w-5 text-gray-400" />
                <div>
                  <div className="text-sm text-gray-400">Responses</div>
                  <div className="font-medium">{campaign.responses}</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Users className="h-5 w-5 text-gray-400" />
                <div>
                  <div className="text-sm text-gray-400">Marketer</div>
                  <div className="font-medium">{campaign.marketer}</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <FileText className="h-5 w-5 text-gray-400" />
                <div>
                  <div className="text-sm text-gray-400">Budget</div>
                  <div className="font-medium">${campaign.budget.toLocaleString()}</div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <button className="px-4 py-2 border border-white/20 rounded-lg text-white hover:border-white/40 transition-colors">
                View Details
              </button>
              <button className="px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors">
                Edit Campaign
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Campaign Editor Modal */}
      {showEditor && (
        <CampaignEditor onClose={() => setShowEditor(false)} />
      )}
    </div>
  );
}