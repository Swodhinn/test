'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, MapPin, DollarSign, Clock, Eye, Users, Search, Star, ShieldCheck, UserPlus, Check, X } from 'lucide-react';

type TabType = 'details' | 'invite' | 'proposals' | 'hired';

const MOCK_RECENT_HIRES = [
  { id: 1, name: "Marcus Chen", role: "Designer", avatar: "MC" },
  { id: 2, name: "Lisa Park", role: "Developer", avatar: "LP" },
];

const MOCK_PROPOSALS = [
  { id: 1, name: "Alex Morgan", role: "Senior Product Designer", rate: "$120/hr", experience: "8 years", status: "pending", avatar: "AM" },
  { id: 2, name: "Sarah Lee", role: "Senior Product Designer", rate: "$110/hr", experience: "6 years", status: "pending", avatar: "SL" },
  { id: 3, name: "David Kim", role: "Senior Product Designer", rate: "$95/hr", experience: "5 years", status: "rejected", avatar: "DK" },
];

const MOCK_HIRED = [
  { id: 1, name: "Elena Rodriguez", role: "Senior Product Designer", rate: "$125/hr", hiredDate: "Nov 28, 2024", avatar: "ER" },
];

export default function VendorJobViewPage() {
  const params = useParams();
  const [activeTab, setActiveTab] = useState<TabType>('details');

  const tabs = [
    { id: 'details' as TabType, label: 'Job Details' },
    { id: 'invite' as TabType, label: 'Invite' },
    { id: 'proposals' as TabType, label: 'Review Proposals' },
    { id: 'hired' as TabType, label: 'Hired' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-6xl mx-auto"
    >
      <Link href="/vendor/home" className="inline-flex items-center gap-2 text-black/40 hover:text-black transition-colors mb-8 text-sm">
        <ArrowLeft className="w-4 h-4" /> Back to Postings
      </Link>

      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-4xl font-light tracking-tight text-black mb-2">Senior Product Designer</h1>
            <div className="flex items-center gap-4 text-sm text-black/50">
              <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> Posted 2 days ago</span>
              <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5" /> {MOCK_PROPOSALS.filter(p => p.status === 'pending').length} proposals</span>
              <span className="flex items-center gap-1.5"><Eye className="w-3.5 h-3.5" /> 1,432 views</span>
            </div>
          </div>
          <span className="px-4 py-2 rounded-full bg-green-50 text-green-600 border border-green-200 text-xs font-medium uppercase tracking-widest">
            Active
          </span>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-black/5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 text-sm font-medium transition-all relative ${
                activeTab === tab.id 
                  ? 'text-black' 
                  : 'text-black/40 hover:text-black'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-black"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="mt-8">
        {activeTab === 'details' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white border border-black/5 rounded-3xl p-8"
          >
            <div className="space-y-6">
              <div className="flex flex-wrap gap-6 pb-6 border-b border-black/5">
                <div className="flex items-center gap-2 text-black/60">
                  <MapPin className="w-4 h-4" />
                  <span>Remote</span>
                </div>
                <div className="flex items-center gap-2 text-black/60">
                  <DollarSign className="w-4 h-4" />
                  <span>$140k - $180k</span>
                </div>
                <div className="flex items-center gap-2 text-black/60">
                  <Clock className="w-4 h-4" />
                  <span>Full-time</span>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-medium text-black mb-4">Description</h3>
                <p className="text-black/60 leading-relaxed">
                  We are looking for a Senior Product Designer to join our team. You will be responsible for designing intuitive and elegant interfaces for our core product. You should have a strong portfolio demonstrating your ability to create beautiful and functional designs.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-medium text-black mb-4">Requirements</h3>
                <ul className="text-black/60 list-disc pl-5 space-y-2">
                  <li>5+ years of experience in product design</li>
                  <li>Strong proficiency in Figma and prototyping tools</li>
                  <li>Experience with design systems</li>
                  <li>Ability to work in a fast-paced environment</li>
                </ul>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'invite' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <div className="bg-white border border-black/5 rounded-3xl p-8">
              <h3 className="text-xl font-medium text-black mb-4">Search & Invite Talent</h3>
              <div className="flex items-center gap-3 px-4 py-3 bg-[#fafafa] border border-black/5 rounded-xl focus-within:ring-1 focus-within:ring-black/10 transition-all">
                <Search className="w-4 h-4 text-black/40" />
                <input 
                  type="text" 
                  placeholder="Search by name, skills, or role..." 
                  className="bg-transparent border-none outline-none text-sm w-full placeholder:text-black/30"
                />
              </div>
            </div>

            <div className="bg-white border border-black/5 rounded-3xl p-8">
              <h3 className="text-xl font-medium text-black mb-6">Your Recent Hires</h3>
              <div className="space-y-4">
                {MOCK_RECENT_HIRES.map((hire) => (
                  <div key={hire.id} className="flex items-center justify-between p-4 rounded-xl border border-black/5 bg-[#fafafa] hover:bg-white transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center text-sm font-medium">
                        {hire.avatar}
                      </div>
                      <div>
                        <p className="font-medium text-black">{hire.name}</p>
                        <p className="text-xs text-black/40">{hire.role}</p>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-black text-white rounded-lg text-xs font-medium hover:bg-black/90 transition-colors flex items-center gap-2">
                      <UserPlus className="w-3.5 h-3.5" /> Invite
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'proposals' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white border border-black/5 rounded-3xl p-8"
          >
            <h3 className="text-xl font-medium text-black mb-6">Submitted Proposals</h3>
            <div className="space-y-4">
              {MOCK_PROPOSALS.map((proposal) => (
                <div key={proposal.id} className="flex items-center justify-between p-6 rounded-xl border border-black/5 hover:bg-[#fafafa] transition-colors">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center text-lg font-medium">
                      {proposal.avatar}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-black">{proposal.name}</h4>
                      <p className="text-sm text-black/40">{proposal.role} • {proposal.experience} exp.</p>
                      <p className="text-xs text-black/50 mt-1">{proposal.rate}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {proposal.status === 'pending' ? (
                      <>
                        <button className="p-3 rounded-full border border-black/10 text-black/40 hover:text-green-600 hover:border-green-600/30 hover:bg-green-50 transition-all" title="Accept">
                          <Check className="w-5 h-5" />
                        </button>
                        <button className="p-3 rounded-full border border-black/10 text-black/40 hover:text-red-500 hover:border-red-500/30 hover:bg-red-50 transition-all" title="Reject">
                          <X className="w-5 h-5" />
                        </button>
                      </>
                    ) : (
                      <span className="px-4 py-1 rounded-full text-xs font-medium border border-red-500/20 text-red-500 bg-red-50">
                        Rejected
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'hired' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white border border-black/5 rounded-3xl p-8"
          >
            <h3 className="text-xl font-medium text-black mb-6">Hired Talent</h3>
            {MOCK_HIRED.length > 0 ? (
              <div className="space-y-4">
                {MOCK_HIRED.map((hire) => (
                  <div key={hire.id} className="flex items-center justify-between p-6 rounded-xl border border-green-200 bg-green-50">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center text-lg font-medium">
                        {hire.avatar}
                      </div>
                      <div>
                        <h4 className="font-medium text-black">{hire.name}</h4>
                        <p className="text-sm text-black/40">{hire.role} • {hire.rate}</p>
                        <p className="text-xs text-green-600 mt-1">Hired on {hire.hiredDate}</p>
                      </div>
                    </div>
                    <button className="px-4 py-2 border border-black/10 rounded-lg text-sm font-medium hover:bg-black/5 transition-colors">
                      View Contract
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-black/40">
                <p>No talent hired yet for this position.</p>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}




