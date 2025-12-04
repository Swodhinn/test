'use client';

import { motion } from 'framer-motion';
import { Pagination } from '@/components/ui/Pagination';
import { TalentFilterSidebar } from '@/components/vendor/TalentFilterSidebar';
import { MapPin, DollarSign, Clock, ArrowRight, Star, ShieldCheck, LayoutGrid, List } from 'lucide-react';
import { useState } from 'react';

const TALENTS = [
  {
    id: 1,
    name: "Alex Morgan",
    role: "Senior Product Designer",
    location: "San Francisco, CA",
    rate: "$120/hr",
    experience: "8 years",
    availability: "20 hrs/week",
    skills: ["Figma", "Prototyping", "Design Systems"],
    verified: true,
    rating: 4.9,
    image: "AM"
  },
  {
    id: 2,
    name: "Sarah Lee",
    role: "Frontend Engineer",
    location: "Remote (London)",
    rate: "$95/hr",
    experience: "5 years",
    availability: "Full-time",
    skills: ["React", "Next.js", "TypeScript"],
    verified: true,
    rating: 5.0,
    image: "SL"
  },
  {
    id: 3,
    name: "James Kim",
    role: "3D Artist",
    location: "Seoul, South Korea",
    rate: "$80/hr",
    experience: "4 years",
    availability: "Project-based",
    skills: ["Blender", "Three.js", "Spline"],
    verified: false,
    rating: 4.7,
    image: "JK"
  },
  {
    id: 4,
    name: "Elena Rodriguez",
    role: "Product Manager",
    location: "New York, NY",
    rate: "$150/hr",
    experience: "10 years",
    availability: "Consulting",
    skills: ["Strategy", "Roadmapping", "Agile"],
    verified: true,
    rating: 4.8,
    image: "ER"
  }
];

export default function HireTalentPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 2;
  
  const totalPages = Math.ceil(TALENTS.length / ITEMS_PER_PAGE);
  const currentTalents = TALENTS.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-[1400px] mx-auto"
    >
      <header className="mb-12 flex items-end justify-between">
        <div>
          <h1 className="text-4xl font-light tracking-tight mb-2 text-black">Find Talents</h1>
          <p className="text-black/40">Discover exceptional professionals for your next project.</p>
        </div>
        
        <div className="flex items-center gap-2 bg-white border border-black/5 p-1 rounded-lg">
          <button 
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-black text-white shadow-sm' : 'text-black/40 hover:text-black hover:bg-black/5'}`}
            title="Grid View"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-md transition-colors ${viewMode === 'list' ? 'bg-black text-white shadow-sm' : 'text-black/40 hover:text-black hover:bg-black/5'}`}
            title="List View"
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </header>

      <div className="flex flex-col lg:flex-row gap-12">
        <TalentFilterSidebar />

        <div className="flex-1">
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {currentTalents.map((talent, i) => (
                <motion.div
                  key={talent.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group relative p-8 rounded-3xl bg-white border border-black/5 hover:shadow-xl hover:shadow-black/5 transition-all duration-300 flex flex-col"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center text-lg font-medium">
                        {talent.image}
                      </div>
                      <div>
                        <h3 className="text-xl font-medium text-black flex items-center gap-2">
                          {talent.name}
                          {talent.verified && <ShieldCheck className="w-4 h-4 text-blue-500" />}
                        </h3>
                        <p className="text-sm text-black/40">{talent.role}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-[#fafafa] px-2 py-1 rounded-md border border-black/5">
                      <Star className="w-3.5 h-3.5 text-[#d4af37] fill-current" />
                      <span className="text-xs font-medium text-black">{talent.rating}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {talent.skills.map((skill) => (
                      <span key={skill} className="px-3 py-1 rounded-full bg-[#fafafa] border border-black/5 text-[10px] text-black/60 font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto">
                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-black/50 font-medium mb-6">
                      <span className="flex items-center gap-1.5">
                        <DollarSign className="w-3.5 h-3.5" /> {talent.rate}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" /> {talent.availability}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" /> {talent.location}
                      </span>
                    </div>

                    <button className="w-full py-3 bg-black text-white rounded-xl text-sm font-medium hover:bg-black/90 transition-all flex items-center justify-center gap-2">
                      View Profile <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {currentTalents.map((talent, i) => (
                <motion.div
                  key={talent.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group relative bg-white border border-black/5 rounded-2xl p-6 hover:shadow-lg hover:shadow-black/5 transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 rounded-full bg-black text-white flex items-center justify-center text-lg font-medium">
                            {talent.image}
                          </div>
                          <div>
                            <h3 className="text-xl font-medium text-black flex items-center gap-2 group-hover:text-black/70 transition-colors">
                              {talent.name}
                              {talent.verified && <ShieldCheck className="w-4 h-4 text-blue-500" />}
                            </h3>
                            <p className="text-sm text-black/40">{talent.role}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 bg-[#fafafa] px-3 py-1.5 rounded-md border border-black/5">
                          <Star className="w-4 h-4 text-[#d4af37] fill-current" />
                          <span className="text-sm font-medium text-black">{talent.rating}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {talent.skills.map((skill) => (
                          <span key={skill} className="px-3 py-1 rounded-full bg-[#fafafa] border border-black/5 text-xs text-black/60 font-medium">
                            {skill}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-black/50 font-medium">
                        <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#fafafa] border border-black/5">
                          <DollarSign className="w-3 h-3" /> {talent.rate}
                        </span>
                        <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#fafafa] border border-black/5">
                          <Clock className="w-3 h-3" /> {talent.availability}
                        </span>
                        <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#fafafa] border border-black/5">
                          <MapPin className="w-3 h-3" /> {talent.location}
                        </span>
                        <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#fafafa] border border-black/5">
                          {talent.experience} exp.
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 md:border-l md:border-black/5 md:pl-6">
                      <button className="w-full md:w-auto px-6 py-3 bg-black text-white rounded-xl text-sm font-medium hover:bg-black/90 transition-all flex items-center justify-center gap-2 whitespace-nowrap">
                        View Profile <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
          
          <Pagination 
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>
    </motion.div>
  );
}
