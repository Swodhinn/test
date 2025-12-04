'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import { MapPin, DollarSign, ArrowRight, LayoutGrid, List, Clock, Building2 } from 'lucide-react';
import { Pagination } from '@/components/ui/Pagination';
import { FilterSidebar } from '@/components/jobs/FilterSidebar';

const JOBS = [
  { 
    id: 1, 
    title: "Senior Product Designer", 
    company: "Linear", 
    location: "Remote", 
    type: "Full-time", 
    salary: "$140k - $180k",
    description: "We are looking for a Senior Product Designer to join our team. You will be responsible for designing intuitive and elegant interfaces for our core product. You should have a strong portfolio demonstrating your ability to create beautiful and functional designs." 
  },
  { 
    id: 2, 
    title: "Frontend Engineer", 
    company: "Vercel", 
    location: "Remote", 
    type: "Full-time", 
    salary: "$150k - $190k",
    description: "Join our frontend team to build the next generation of web development tools. You will work on high-performance UI components and ensure a seamless developer experience." 
  },
  { 
    id: 3, 
    title: "Creative Director", 
    company: "Apple", 
    location: "Cupertino, CA", 
    type: "Full-time", 
    salary: "$200k+",
    description: "Lead the creative vision for our marketing campaigns. We are seeking a visionary director with a proven track record in luxury branding and high-end consumer electronics." 
  },
  { 
    id: 4, 
    title: "3D Artist", 
    company: "Spline", 
    location: "Remote", 
    type: "Contract", 
    salary: "$80/hr",
    description: "Create stunning 3D assets and animations for our web platform. You should be proficient in Spline, Blender, or Cinema 4D and have an eye for interactive web design." 
  },
  { 
    id: 5, 
    title: "Design Engineer", 
    company: "Stripe", 
    location: "San Francisco", 
    type: "Full-time", 
    salary: "$160k - $210k",
    description: "Bridge the gap between design and engineering. You will prototype new features, polish UI interactions, and maintain our design system." 
  },
  { 
    id: 6, 
    title: "Brand Designer", 
    company: "Airbnb", 
    location: "Remote", 
    type: "Full-time", 
    salary: "$130k - $160k",
    description: "Evolve the Airbnb brand across digital and physical touchpoints. We are looking for a storyteller who can translate our values into compelling visual narratives." 
  },
];

export default function JobSeekerJobsPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 4;
  
  const totalPages = Math.ceil(JOBS.length / ITEMS_PER_PAGE);
  const currentJobs = JOBS.slice(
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
          <h1 className="text-4xl font-light tracking-tight mb-2 text-black">Explore Opportunities</h1>
          <p className="text-black/40">Curated positions for exceptional talent.</p>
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
        <FilterSidebar />

        <div className="flex-1">
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentJobs.map((job, i) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group relative p-8 rounded-3xl bg-white border border-black/5 hover:shadow-xl hover:shadow-black/5 transition-all duration-300 flex flex-col h-full"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center text-lg font-bold text-black">
                      {job.company[0]}
                    </div>
                    <span className="px-3 py-1 rounded-full border border-black/10 text-[10px] uppercase tracking-widest text-black/40">
                      {job.type}
                    </span>
                  </div>
                  
                  <div className="mb-auto">
                    <h3 className="text-2xl font-light text-black mb-2 group-hover:text-black/70 transition-colors">{job.title}</h3>
                    <p className="text-black/40 font-medium mb-4">{job.company}</p>
                    <p className="text-sm text-black/60 mb-6 line-clamp-3 leading-relaxed">
                      {job.description}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-4 text-xs text-black/40 mb-8">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {job.location}</span>
                      <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" /> {job.salary}</span>
                    </div>

                    <Link 
                      href={`/seeker/jobs/${job.id}`}
                      className="absolute bottom-8 right-8 w-10 h-10 rounded-full bg-black text-white flex items-center justify-center opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 shadow-lg shadow-black/20"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {currentJobs.map((job, i) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group relative bg-white border border-black/5 rounded-2xl p-6 hover:shadow-lg hover:shadow-black/5 transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center text-lg font-bold text-black">
                            {job.company[0]}
                          </div>
                          <div>
                             <h3 className="text-xl font-medium text-black group-hover:text-black/70 transition-colors">{job.title}</h3>
                             <p className="text-sm text-black/40">{job.company}</p>
                          </div>
                        </div>
                         <span className="hidden md:inline-block px-3 py-1 rounded-full border border-black/10 text-[10px] uppercase tracking-widest text-black/40">
                            {job.type}
                          </span>
                      </div>

                      <p className="text-sm text-black/60 mb-4 line-clamp-2 leading-relaxed max-w-3xl mt-4 md:mt-2">
                        {job.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-black/50 font-medium">
                        <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#fafafa] border border-black/5">
                          <MapPin className="w-3 h-3" /> {job.location}
                        </span>
                        <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#fafafa] border border-black/5">
                          <DollarSign className="w-3 h-3" /> {job.salary}
                        </span>
                        <span className="md:hidden flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#fafafa] border border-black/5">
                           {job.type}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 md:border-l md:border-black/5 md:pl-6">
                      <Link 
                        href={`/seeker/jobs/${job.id}`}
                        className="w-full md:w-auto px-6 py-3 bg-black text-white rounded-xl text-sm font-medium hover:bg-black/90 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                      >
                        View Details <ArrowRight className="w-4 h-4" />
                      </Link>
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
