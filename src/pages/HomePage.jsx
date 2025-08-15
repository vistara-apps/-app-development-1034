import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Target, FileText, BarChart3, Users, ArrowRight, CheckCircle } from 'lucide-react';

const features = [
  {
    icon: Target,
    title: 'Scientist-led Outbound Campaigns',
    description: 'Domain-credible outreach managed by marketers with biotech expertise. Higher response rates through scientifically informed messaging.',
  },
  {
    icon: FileText,
    title: 'Science-accurate Content Suite',
    description: 'Content production with rigorous scientific grounding. Blog posts, whitepapers, and thought leadership that builds trust.',
  },
  {
    icon: BarChart3,
    title: 'ROI Dashboards & Performance',
    description: 'Clear visibility into marketing ROI with biotech-specific metrics. Track attribution and optimize campaigns effectively.',
  },
  {
    icon: Users,
    title: 'Scientist-vetted Marketer Marketplace',
    description: 'Curated pool of marketing professionals with science backgrounds. Dynamic matching by domain and project scope.',
  },
];

const plans = [
  {
    name: 'Starter',
    price: '$999',
    description: 'Perfect for early-stage biotech startups',
    features: [
      '1 active campaign',
      '5 content pieces/month',
      'Basic ROI dashboard',
      'Email support',
    ],
  },
  {
    name: 'Growth',
    price: '$2,499',
    description: 'For scaling biotech companies',
    features: [
      '3 active campaigns',
      '15 content pieces/month',
      'Advanced analytics',
      'Priority support',
      'CRM integration',
    ],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: '$4,999',
    description: 'For established biotech organizations',
    features: [
      'Unlimited campaigns',
      'Custom content volume',
      'White-label dashboard',
      'Dedicated account manager',
      'API access',
    ],
  },
];

export function HomePage() {
  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center space-y-8"
      >
        <h1 className="text-6xl font-semibold leading-tight">
          <span className="gradient-text">Science-led outreach</span>
          <br />
          and content marketplace
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
          Connect biotech startups with science-literate marketers. Deliver targeted campaigns, 
          science-accurate content, and ROI dashboards at scale.
        </p>
        <div className="flex items-center justify-center space-x-6">
          <Link
            to="/dashboard"
            className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-lg font-medium transition-colors flex items-center space-x-2"
          >
            <span>Start 14-day trial</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
          <button className="border border-white/20 hover:border-white/40 text-white px-8 py-4 rounded-lg font-medium transition-colors">
            Schedule Demo
          </button>
        </div>
      </motion.section>

      {/* Features */}
      <section className="space-y-12">
        <div className="text-center">
          <h2 className="text-4xl font-semibold mb-4">Core Features</h2>
          <p className="text-xl text-gray-300">Everything you need to scale biotech marketing</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-surface border border-white/10 rounded-lg p-8 space-y-4"
              >
                <div className="flex items-center space-x-4">
                  <div className="bg-primary/20 p-3 rounded-lg">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Pricing */}
      <section className="space-y-12">
        <div className="text-center">
          <h2 className="text-4xl font-semibold mb-4">Choose Your Plan</h2>
          <p className="text-xl text-gray-300">Flexible pricing for biotech startups at any stage</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative bg-surface border rounded-lg p-8 space-y-6 ${
                plan.popular 
                  ? 'border-primary shadow-lg shadow-primary/20' 
                  : 'border-white/10'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="space-y-2">
                <h3 className="text-2xl font-semibold">{plan.name}</h3>
                <p className="text-gray-400">{plan.description}</p>
                <div className="flex items-baseline space-x-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-gray-400">/month</span>
                </div>
              </div>
              
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-accent" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-3 rounded-lg font-medium transition-colors ${
                plan.popular
                  ? 'bg-primary hover:bg-primary/90 text-white'
                  : 'border border-white/20 hover:border-white/40 text-white'
              }`}>
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}