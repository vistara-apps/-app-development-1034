import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, Target, FileText, Users, DollarSign } from 'lucide-react';

const campaignData = [
  { month: 'Jan', outbound: 45, content: 32, roi: 180 },
  { month: 'Feb', outbound: 52, content: 38, roi: 210 },
  { month: 'Mar', outbound: 48, content: 42, roi: 195 },
  { month: 'Apr', outbound: 61, content: 45, roi: 250 },
  { month: 'May', outbound: 55, content: 48, roi: 230 },
  { month: 'Jun', outbound: 67, content: 52, roi: 290 },
];

const metrics = [
  {
    title: 'Active Campaigns',
    value: '12',
    change: '+23%',
    icon: Target,
    color: 'text-primary',
  },
  {
    title: 'Content Pieces',
    value: '48',
    change: '+12%',
    icon: FileText,
    color: 'text-accent',
  },
  {
    title: 'Marketers Matched',
    value: '8',
    change: '+33%',
    icon: Users,
    color: 'text-yellow-400',
  },
  {
    title: 'Monthly ROI',
    value: '290%',
    change: '+45%',
    icon: DollarSign,
    color: 'text-green-400',
  },
];

const recentCampaigns = [
  {
    name: 'Q2 Biotech Outreach',
    type: 'Outbound',
    status: 'Active',
    responses: 34,
    roi: '245%',
  },
  {
    name: 'Thought Leadership Series',
    type: 'Content',
    status: 'In Review',
    responses: 12,
    roi: '180%',
  },
  {
    name: 'R&D Director Campaign',
    type: 'Outbound',
    status: 'Active',
    responses: 28,
    roi: '320%',
  },
];

export function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Dashboard</h1>
          <p className="text-gray-400 mt-2">Welcome back! Here's your campaign overview.</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-medium transition-colors"
        >
          Create Campaign
        </motion.button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <motion.div
              key={metric.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-surface border border-white/10 rounded-lg p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <Icon className={`h-6 w-6 ${metric.color}`} />
                <span className="text-sm text-green-400">{metric.change}</span>
              </div>
              <div>
                <p className="text-2xl font-bold">{metric.value}</p>
                <p className="text-gray-400 text-sm">{metric.title}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Campaign Performance */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-surface border border-white/10 rounded-lg p-6"
        >
          <h3 className="text-xl font-semibold mb-6">Campaign Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={campaignData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px'
                }} 
              />
              <Bar dataKey="outbound" fill="hsl(210, 90%, 55%)" name="Outbound" />
              <Bar dataKey="content" fill="hsl(160, 70%, 45%)" name="Content" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* ROI Trend */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-surface border border-white/10 rounded-lg p-6"
        >
          <h3 className="text-xl font-semibold mb-6">ROI Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={campaignData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px'
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="roi" 
                stroke="hsl(160, 70%, 45%)" 
                strokeWidth={3}
                dot={{ fill: 'hsl(160, 70%, 45%)', strokeWidth: 2, r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Recent Campaigns */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="bg-surface border border-white/10 rounded-lg p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold">Recent Campaigns</h3>
          <button className="text-primary hover:text-primary/80 text-sm font-medium">
            View All
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-3 text-gray-400 font-medium">Campaign</th>
                <th className="text-left py-3 text-gray-400 font-medium">Type</th>
                <th className="text-left py-3 text-gray-400 font-medium">Status</th>
                <th className="text-left py-3 text-gray-400 font-medium">Responses</th>
                <th className="text-left py-3 text-gray-400 font-medium">ROI</th>
              </tr>
            </thead>
            <tbody>
              {recentCampaigns.map((campaign, index) => (
                <tr key={index} className="border-b border-white/5">
                  <td className="py-4">
                    <div className="font-medium">{campaign.name}</div>
                  </td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      campaign.type === 'Outbound' 
                        ? 'bg-primary/20 text-primary'
                        : 'bg-accent/20 text-accent'
                    }`}>
                      {campaign.type}
                    </span>
                  </td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      campaign.status === 'Active'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {campaign.status}
                    </span>
                  </td>
                  <td className="py-4 text-gray-300">{campaign.responses}</td>
                  <td className="py-4">
                    <div className="flex items-center space-x-1 text-green-400">
                      <TrendingUp className="h-4 w-4" />
                      <span className="font-medium">{campaign.roi}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}