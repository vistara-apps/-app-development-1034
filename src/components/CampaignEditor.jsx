import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Target, FileText, Calendar, DollarSign } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

export function CampaignEditor({ onClose }) {
  const [campaignType, setCampaignType] = useState('outbound');
  const [campaignData, setCampaignData] = useState({
    name: '',
    description: '',
    budget: '',
    duration: '30',
    targetAudience: '',
    goals: '',
  });
  
  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!paid) {
      try {
        await createSession();
        setPaid(true);
      } catch (error) {
        console.error('Payment failed:', error);
        return;
      }
    }

    // Process campaign creation
    console.log('Creating campaign:', { type: campaignType, ...campaignData });
    onClose();
  };

  const handleInputChange = (field, value) => {
    setCampaignData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-surface border border-white/10 rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h2 className="text-2xl font-semibold">Create New Campaign</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Campaign Type */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-300">Campaign Type</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setCampaignType('outbound')}
                className={`p-4 border rounded-lg text-left transition-colors ${
                  campaignType === 'outbound'
                    ? 'border-primary bg-primary/20 text-primary'
                    : 'border-white/10 hover:border-white/20'
                }`}
              >
                <Target className="h-6 w-6 mb-2" />
                <div className="font-medium">Outbound Campaign</div>
                <div className="text-sm text-gray-400">Direct outreach to prospects</div>
              </button>
              <button
                type="button"
                onClick={() => setCampaignType('content')}
                className={`p-4 border rounded-lg text-left transition-colors ${
                  campaignType === 'content'
                    ? 'border-accent bg-accent/20 text-accent'
                    : 'border-white/10 hover:border-white/20'
                }`}
              >
                <FileText className="h-6 w-6 mb-2" />
                <div className="font-medium">Content Campaign</div>
                <div className="text-sm text-gray-400">Science-accurate content creation</div>
              </button>
            </div>
          </div>

          {/* Campaign Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-300">Campaign Name</label>
              <input
                type="text"
                value={campaignData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="w-full px-4 py-3 bg-bg border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-primary focus:outline-none"
                placeholder="Enter campaign name"
                required
              />
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-300">Budget (USD)</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="number"
                  value={campaignData.budget}
                  onChange={(e) => handleInputChange('budget', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-bg border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-primary focus:outline-none"
                  placeholder="5000"
                  required
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-300">Description</label>
            <textarea
              value={campaignData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              rows={4}
              className="w-full px-4 py-3 bg-bg border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-primary focus:outline-none resize-none"
              placeholder="Describe your campaign objectives and key messaging"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-300">Duration (days)</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <select
                  value={campaignData.duration}
                  onChange={(e) => handleInputChange('duration', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-bg border border-white/10 rounded-lg text-white focus:border-primary focus:outline-none"
                >
                  <option value="14">14 days</option>
                  <option value="30">30 days</option>
                  <option value="60">60 days</option>
                  <option value="90">90 days</option>
                </select>
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-300">Target Audience</label>
              <input
                type="text"
                value={campaignData.targetAudience}
                onChange={(e) => handleInputChange('targetAudience', e.target.value)}
                className="w-full px-4 py-3 bg-bg border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-primary focus:outline-none"
                placeholder="e.g., R&D Directors, CTOs"
                required
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-300">Campaign Goals</label>
            <textarea
              value={campaignData.goals}
              onChange={(e) => handleInputChange('goals', e.target.value)}
              rows={3}
              className="w-full px-4 py-3 bg-bg border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-primary focus:outline-none resize-none"
              placeholder="What specific outcomes are you looking to achieve?"
              required
            />
          </div>

          {/* Payment Section */}
          {!paid && (
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
              <h3 className="font-medium text-primary mb-2">Campaign Setup Fee</h3>
              <p className="text-sm text-gray-300 mb-4">
                A one-time setup fee of $500 is required to create and launch your campaign.
              </p>
              <div className="text-lg font-semibold">Total: $500</div>
            </div>
          )}

          {paid && (
            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
              <div className="text-green-400 font-medium">✓ Payment Confirmed</div>
              <p className="text-sm text-gray-300">Your campaign is ready to be created.</p>
            </div>
          )}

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
              type="submit"
              className="px-6 py-3 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors"
            >
              {paid ? 'Create Campaign' : 'Pay & Create Campaign'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}