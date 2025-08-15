import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Building, CreditCard, Bell, Shield, Globe } from 'lucide-react';

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'company', label: 'Company', icon: Building },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'integrations', label: 'Integrations', icon: Globe },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold">Settings</h1>
        <p className="text-gray-400 mt-2">Manage your account and preferences</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <nav className="space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary/20 text-primary border border-primary/30'
                      : 'text-gray-300 hover:bg-white/5'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-surface border border-white/10 rounded-lg p-6"
          >
            {activeTab === 'profile' && <ProfileSettings />}
            {activeTab === 'company' && <CompanySettings />}
            {activeTab === 'billing' && <BillingSettings />}
            {activeTab === 'notifications' && <NotificationSettings />}
            {activeTab === 'security' && <SecuritySettings />}
            {activeTab === 'integrations' && <IntegrationSettings />}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function ProfileSettings() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Profile Settings</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-300">First Name</label>
          <input
            type="text"
            defaultValue="John"
            className="w-full px-4 py-3 bg-bg border border-white/10 rounded-lg text-white focus:border-primary focus:outline-none"
          />
        </div>
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-300">Last Name</label>
          <input
            type="text"
            defaultValue="Doe"
            className="w-full px-4 py-3 bg-bg border border-white/10 rounded-lg text-white focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-300">Email</label>
        <input
          type="email"
          defaultValue="john@biotechstartup.com"
          className="w-full px-4 py-3 bg-bg border border-white/10 rounded-lg text-white focus:border-primary focus:outline-none"
        />
      </div>

      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-300">Role</label>
        <select className="w-full px-4 py-3 bg-bg border border-white/10 rounded-lg text-white focus:border-primary focus:outline-none">
          <option>CEO/Founder</option>
          <option>CTO</option>
          <option>Head of Marketing</option>
          <option>Business Development</option>
          <option>Other</option>
        </select>
      </div>

      <div className="pt-6 border-t border-white/10">
        <button className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg transition-colors">
          Save Changes
        </button>
      </div>
    </div>
  );
}

function CompanySettings() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Company Information</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-300">Company Name</label>
          <input
            type="text"
            defaultValue="BioTech Innovations Inc."
            className="w-full px-4 py-3 bg-bg border border-white/10 rounded-lg text-white focus:border-primary focus:outline-none"
          />
        </div>
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-300">Industry</label>
          <select className="w-full px-4 py-3 bg-bg border border-white/10 rounded-lg text-white focus:border-primary focus:outline-none">
            <option>Biotechnology</option>
            <option>Pharmaceuticals</option>
            <option>Medical Devices</option>
            <option>Diagnostics</option>
            <option>Digital Health</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-300">Company Stage</label>
          <select className="w-full px-4 py-3 bg-bg border border-white/10 rounded-lg text-white focus:border-primary focus:outline-none">
            <option>Pre-Seed</option>
            <option>Seed</option>
            <option>Series A</option>
            <option>Series B</option>
            <option>Series C+</option>
          </select>
        </div>
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-300">Team Size</label>
          <select className="w-full px-4 py-3 bg-bg border border-white/10 rounded-lg text-white focus:border-primary focus:outline-none">
            <option>1-10</option>
            <option>11-50</option>
            <option>51-200</option>
            <option>201-500</option>
            <option>500+</option>
          </select>
        </div>
      </div>

      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-300">Website</label>
        <input
          type="url"
          defaultValue="https://biotechinnovations.com"
          className="w-full px-4 py-3 bg-bg border border-white/10 rounded-lg text-white focus:border-primary focus:outline-none"
        />
      </div>

      <div className="pt-6 border-t border-white/10">
        <button className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg transition-colors">
          Save Changes
        </button>
      </div>
    </div>
  );
}

function BillingSettings() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Billing & Subscription</h2>
      
      <div className="bg-bg border border-white/10 rounded-lg p-6">
        <h3 className="text-lg font-medium mb-4">Current Plan</h3>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xl font-bold text-primary">Growth Plan</div>
            <div className="text-gray-400">$2,499/month</div>
          </div>
          <button className="px-4 py-2 border border-white/20 rounded-lg text-white hover:border-white/40 transition-colors">
            Change Plan
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-medium">Payment Method</h3>
        <div className="bg-bg border border-white/10 rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-6 bg-primary rounded"></div>
            <div>
              <div className="font-medium">•••• •••• •••• 4242</div>
              <div className="text-sm text-gray-400">Expires 12/25</div>
            </div>
          </div>
          <button className="text-primary hover:text-primary/80 text-sm">Edit</button>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-medium">Billing History</h3>
        <div className="space-y-3">
          {[
            { date: '2024-03-01', amount: '$2,499', status: 'Paid' },
            { date: '2024-02-01', amount: '$2,499', status: 'Paid' },
            { date: '2024-01-01', amount: '$2,499', status: 'Paid' },
          ].map((invoice, index) => (
            <div key={index} className="bg-bg border border-white/10 rounded-lg p-4 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div>
                  <div className="font-medium">{invoice.date}</div>
                  <div className="text-sm text-gray-400">Growth Plan</div>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="font-medium">{invoice.amount}</div>
                <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">
                  {invoice.status}
                </span>
                <button className="text-primary hover:text-primary/80 text-sm">Download</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function NotificationSettings() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Notification Preferences</h2>
      
      <div className="space-y-6">
        {[
          { title: 'Campaign Updates', desc: 'Get notified when campaigns start, complete, or need attention' },
          { title: 'Content Ready', desc: 'Receive alerts when new content is ready for review' },
          { title: 'Marketer Messages', desc: 'Notifications for messages from assigned marketers' },
          { title: 'ROI Reports', desc: 'Weekly and monthly performance summaries' },
          { title: 'Billing Alerts', desc: 'Payment confirmations and billing reminders' },
        ].map((setting, index) => (
          <div key={index} className="flex items-center justify-between p-4 bg-bg border border-white/10 rounded-lg">
            <div>
              <div className="font-medium">{setting.title}</div>
              <div className="text-sm text-gray-400">{setting.desc}</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}

function SecuritySettings() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Security Settings</h2>
      
      <div className="space-y-6">
        <div className="bg-bg border border-white/10 rounded-lg p-6">
          <h3 className="text-lg font-medium mb-4">Change Password</h3>
          <div className="space-y-4">
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-300">Current Password</label>
              <input
                type="password"
                className="w-full px-4 py-3 bg-surface border border-white/10 rounded-lg text-white focus:border-primary focus:outline-none"
              />
            </div>
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-300">New Password</label>
              <input
                type="password"
                className="w-full px-4 py-3 bg-surface border border-white/10 rounded-lg text-white focus:border-primary focus:outline-none"
              />
            </div>
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-300">Confirm New Password</label>
              <input
                type="password"
                className="w-full px-4 py-3 bg-surface border border-white/10 rounded-lg text-white focus:border-primary focus:outline-none"
              />
            </div>
            <button className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg transition-colors">
              Update Password
            </button>
          </div>
        </div>

        <div className="bg-bg border border-white/10 rounded-lg p-6">
          <h3 className="text-lg font-medium mb-4">Two-Factor Authentication</h3>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">SMS Authentication</div>
              <div className="text-sm text-gray-400">Add an extra layer of security to your account</div>
            </div>
            <button className="px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors">
              Enable
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function IntegrationSettings() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Integrations</h2>
      
      <div className="grid gap-6">
        {[
          { name: 'Salesforce', desc: 'Sync contacts and track campaign attribution', status: 'Connected' },
          { name: 'HubSpot', desc: 'Import leads and monitor engagement metrics', status: 'Not Connected' },
          { name: 'Slack', desc: 'Receive campaign notifications in your workspace', status: 'Connected' },
          { name: 'Google Analytics', desc: 'Track content performance and website traffic', status: 'Not Connected' },
          { name: 'Zapier', desc: 'Connect with 3,000+ apps and automate workflows', status: 'Not Connected' },
        ].map((integration, index) => (
          <div key={index} className="bg-bg border border-white/10 rounded-lg p-6 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                <Globe className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="font-medium">{integration.name}</div>
                <div className="text-sm text-gray-400">{integration.desc}</div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className={`px-3 py-1 rounded-full text-sm ${
                integration.status === 'Connected'
                  ? 'bg-green-500/20 text-green-400'
                  : 'bg-gray-500/20 text-gray-400'
              }`}>
                {integration.status}
              </span>
              <button className={`px-4 py-2 rounded-lg transition-colors ${
                integration.status === 'Connected'
                  ? 'border border-white/20 text-white hover:border-white/40'
                  : 'bg-primary hover:bg-primary/90 text-white'
              }`}>
                {integration.status === 'Connected' ? 'Disconnect' : 'Connect'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}