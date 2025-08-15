import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Star, MapPin, Briefcase, Award, Users } from 'lucide-react';

const marketers = [
  {
    id: 1,
    name: 'Dr. Sarah Chen',
    title: 'Biotech Marketing Strategist',
    location: 'San Francisco, CA',
    expertise: ['CRISPR', 'Gene Therapy', 'Regulatory Affairs'],
    experience: '8 years',
    rating: 4.9,
    reviews: 47,
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    hourlyRate: '$150',
    availability: 'Available',
    bio: 'PhD in Molecular Biology with 8+ years in biotech marketing. Specialized in translating complex scientific concepts into compelling marketing narratives.',
    recentProjects: [
      'Led $50M Series B fundraising campaign for gene therapy startup',
      'Developed regulatory communication strategy for FDA approval',
    ],
  },
  {
    id: 2,
    name: 'Dr. Michael Rodriguez',
    title: 'Scientific Content Specialist',
    location: 'Boston, MA',
    expertise: ['Cell Therapy', 'Immunology', 'Clinical Trials'],
    experience: '6 years',
    rating: 4.8,
    reviews: 32,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    hourlyRate: '$120',
    availability: 'Available',
    bio: 'Former research scientist turned marketer. Expert in creating peer-reviewed quality content for biotech companies.',
    recentProjects: [
      'Created whitepaper series that generated 500+ qualified leads',
      'Developed thought leadership content for CAR-T therapy company',
    ],
  },
  {
    id: 3,
    name: 'Dr. Emma Thompson',
    title: 'Regulatory Marketing Expert',
    location: 'Research Triangle, NC',
    expertise: ['FDA Compliance', 'Medical Affairs', 'Pharma'],
    experience: '12 years',
    rating: 5.0,
    reviews: 68,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    hourlyRate: '$200',
    availability: 'Booked until March',
    bio: 'Former FDA reviewer with deep expertise in regulatory pathways. Helps biotech companies navigate complex compliance requirements.',
    recentProjects: [
      'Guided successful IND application for novel therapeutics',
      'Developed regulatory strategy for breakthrough therapy designation',
    ],
  },
];

export function MarketplacePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterExpertise, setFilterExpertise] = useState('All');
  const [selectedMarketer, setSelectedMarketer] = useState(null);

  const filteredMarketers = marketers.filter(marketer => {
    const matchesSearch = marketer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         marketer.expertise.some(exp => exp.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesFilter = filterExpertise === 'All' || marketer.expertise.includes(filterExpertise);
    return matchesSearch && matchesFilter;
  });

  const allExpertise = [...new Set(marketers.flatMap(m => m.expertise))];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Marketer Marketplace</h1>
          <p className="text-gray-400 mt-2">Connect with science-literate marketing professionals</p>
        </div>
        <div className="bg-surface border border-white/10 rounded-lg p-4">
          <div className="text-sm text-gray-400">Available Marketers</div>
          <div className="text-2xl font-bold text-primary">{marketers.filter(m => m.availability === 'Available').length}</div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or expertise..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-surface border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-primary focus:outline-none"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-gray-400" />
          <select
            value={filterExpertise}
            onChange={(e) => setFilterExpertise(e.target.value)}
            className="bg-surface border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none"
          >
            <option value="All">All Expertise</option>
            {allExpertise.map(exp => (
              <option key={exp} value={exp}>{exp}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Marketers Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMarketers.map((marketer, index) => (
          <motion.div
            key={marketer.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="bg-surface border border-white/10 rounded-lg p-6 space-y-4 cursor-pointer hover:border-primary/50 transition-colors"
            onClick={() => setSelectedMarketer(marketer)}
          >
            <div className="flex items-start space-x-4">
              <img
                src={marketer.avatar}
                alt={marketer.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="flex-1">
                <h3 className="text-lg font-semibold">{marketer.name}</h3>
                <p className="text-gray-400 text-sm">{marketer.title}</p>
                <div className="flex items-center space-x-1 mt-1">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-400">{marketer.location}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                <span className="font-medium">{marketer.rating}</span>
                <span className="text-gray-400 text-sm">({marketer.reviews})</span>
              </div>
              <div className="text-sm text-gray-400">
                {marketer.experience} exp.
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-sm text-gray-400">Expertise</div>
              <div className="flex flex-wrap gap-2">
                {marketer.expertise.slice(0, 3).map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-full"
                  >
                    {skill}
                  </span>
                ))}
                {marketer.expertise.length > 3 && (
                  <span className="px-2 py-1 bg-white/5 text-gray-300 text-xs rounded-full">
                    +{marketer.expertise.length - 3} more
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <div>
                <div className="font-medium">{marketer.hourlyRate}/hour</div>
                <div className={`text-sm ${
                  marketer.availability === 'Available' ? 'text-green-400' : 'text-yellow-400'
                }`}>
                  {marketer.availability}
                </div>
              </div>
              <button className="px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors">
                View Profile
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Marketer Detail Modal */}
      {selectedMarketer && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-surface border border-white/10 rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6 space-y-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <img
                    src={selectedMarketer.avatar}
                    alt={selectedMarketer.name}
                    className="w-20 h-20 rounded-full object-cover"
                  />
                  <div>
                    <h2 className="text-2xl font-semibold">{selectedMarketer.name}</h2>
                    <p className="text-gray-400">{selectedMarketer.title}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-400">{selectedMarketer.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="font-medium">{selectedMarketer.rating}</span>
                        <span className="text-gray-400 text-sm">({selectedMarketer.reviews} reviews)</span>
                      </div>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedMarketer(null)}
                  className="p-2 text-gray-400 hover:text-white transition-colors"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center space-x-3">
                  <Briefcase className="h-5 w-5 text-gray-400" />
                  <div>
                    <div className="text-sm text-gray-400">Experience</div>
                    <div className="font-medium">{selectedMarketer.experience}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Award className="h-5 w-5 text-gray-400" />
                  <div>
                    <div className="text-sm text-gray-400">Hourly Rate</div>
                    <div className="font-medium">{selectedMarketer.hourlyRate}</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-semibold">About</h3>
                <p className="text-gray-300 leading-relaxed">{selectedMarketer.bio}</p>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-semibold">Expertise</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedMarketer.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-primary/20 text-primary rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-semibold">Recent Projects</h3>
                <ul className="space-y-2">
                  {selectedMarketer.recentProjects.map((project, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                      <span className="text-gray-300">{project}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex space-x-4 pt-6 border-t border-white/10">
                <button className="flex-1 px-6 py-3 border border-white/20 rounded-lg text-white hover:border-white/40 transition-colors">
                  Send Message
                </button>
                <button className="flex-1 px-6 py-3 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors">
                  Hire for Project
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}