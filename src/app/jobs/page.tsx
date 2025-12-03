'use client';

import { motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { FilterSidebar } from '@/components/jobs/FilterSidebar';
import { MapPin, DollarSign, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const PUBLIC_JOBS = [
  { id: 1, title: "Senior Product Designer", company: "Linear", location: "Remote", type: "Full-time", salary: "$140k - $180k" },
  { id: 2, title: "Frontend Engineer", company: "Vercel", location: "Remote", type: "Full-time", salary: "$150k - $190k" },
  { id: 3, title: "Creative Director", company: "Apple", location: "Cupertino, CA", type: "Full-time", salary: "$200k+" },
  { id: 4, title: "3D Artist", company: "Spline", location: "Remote", type: "Contract", salary: "$80/hr" },
  { id: 5, title: "Design Engineer", company: "Stripe", location: "San Francisco", type: "Full-time", salary: "$160k - $210k" },
  { id: 6, title: "Brand Designer", company: "Airbnb", location: "Remote", type: "Full-time", salary: "$130k - $160k" },
];

export default function PublicJobsPage() {
  return (
    <main className="min-h-screen bg-[#fafafa] text-black">
      <Navbar />
      <div className="pt-24 pb-12 px-4 max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h1 className="text-5xl md:text-7xl font-light tracking-tighter mb-4 text-black">Open Positions</h1>
          <p className="text-xl text-black/40 max-w-2xl mx-auto">
            Discover roles that challenge the status quo.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar */}
          <FilterSidebar />

          {/* Job Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PUBLIC_JOBS.map((job, i) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group relative p-8 rounded-3xl bg-white border border-black/5 hover:shadow-xl hover:shadow-black/5 transition-all duration-500 flex flex-col justify-between"
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-black/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
                  
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-8">
                      <div className="w-12 h-12 rounded-full bg-black/5 flex items-center justify-center text-xl font-bold text-black">
                        {job.company[0]}
                      </div>
                      <span className="px-3 py-1 rounded-full border border-black/10 text-[10px] uppercase tracking-widest text-black/40">
                        {job.type}
                      </span>
                    </div>
                    
                    <div>
                      <h3 className="text-2xl font-light text-black mb-2">{job.title}</h3>
                      <p className="text-black/40 font-medium mb-6">{job.company}</p>
                      
                      <div className="flex flex-wrap gap-4 text-xs text-black/40 mb-8">
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {job.location}</span>
                        <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" /> {job.salary}</span>
                      </div>
                    </div>

                    <Link 
                       href="/login" 
                       className="inline-flex items-center gap-2 text-black border-b border-black/20 pb-1 hover:border-black transition-colors mt-auto"
                    >
                      View Details <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
