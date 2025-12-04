'use client';

import { motion } from 'framer-motion';
import { MapPin, DollarSign, Users, Clock, Eye, Edit3, Trash2, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { Pagination } from '@/components/ui/Pagination';

const MY_POSTINGS = [
  { 
    id: 1, 
    title: "Senior Product Designer", 
    location: "Remote", 
    type: "Full-time", 
    salary: "$140k - $180k",
    posted: "2 days ago",
    applicants: 124,
    views: 1432,
    status: "Active",
    description: "We are looking for a Senior Product Designer to join our team. You will be responsible for designing intuitive and elegant interfaces for our core product."
  },
  { 
    id: 2, 
    title: "Frontend Engineer", 
    location: "Remote", 
    type: "Full-time", 
    salary: "$150k - $190k",
    posted: "5 hours ago",
    applicants: 45,
    views: 890,
    status: "Active",
    description: "Join our frontend team to build the next generation of web development tools. You will work on high-performance UI components."
  },
  { 
    id: 3, 
    title: "Marketing Manager", 
    location: "New York, NY", 
    type: "Full-time", 
    salary: "$120k - $150k",
    posted: "1 week ago",
    applicants: 89,
    views: 2100,
    status: "Closed",
    description: "Lead our marketing initiatives and brand strategy. Experience in tech B2B marketing is required."
  }
];

export default function VendorHomePage() {
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 2;
  
  const totalPages = Math.ceil(MY_POSTINGS.length / ITEMS_PER_PAGE);
  const currentPostings = MY_POSTINGS.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-6xl mx-auto"
    >
      <header className="mb-10 flex items-end justify-between">
        <div>
          <h1 className="text-4xl font-light tracking-tight mb-2 text-black">Your Job Postings</h1>
          <p className="text-black/40">Manage your active listings and track performance.</p>
        </div>
        <Link 
          href="/vendor/post-job"
          className="px-6 py-3 bg-black text-white rounded-full font-medium hover:bg-black/90 transition-colors shadow-lg shadow-black/10"
        >
          Post New Job
        </Link>
      </header>

      <div className="grid gap-6">
        {currentPostings.map((job, i) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group bg-white border border-black/5 rounded-3xl p-8 hover:shadow-xl hover:shadow-black/5 transition-all duration-300"
          >
            <div className="flex flex-col md:flex-row justify-between gap-8">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-3">
                  <h3 className="text-2xl font-light text-black group-hover:text-black/80 transition-colors">{job.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-widest border ${
                    job.status === 'Active' 
                      ? 'bg-green-50 text-green-600 border-green-200' 
                      : 'bg-gray-50 text-gray-500 border-gray-200'
                  }`}>
                    {job.status}
                  </span>
                </div>
                
                <p className="text-black/60 mb-6 max-w-3xl line-clamp-2">
                  {job.description}
                </p>

                <div className="flex flex-wrap gap-6 text-xs text-black/50 font-medium">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" /> {job.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5" /> {job.salary}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> Posted {job.posted}
                  </span>
                </div>
              </div>

              <div className="flex flex-row md:flex-col items-start md:items-end gap-4 md:gap-2 md:border-l md:border-black/5 md:pl-8 min-w-[200px]">
                <div className="flex items-center gap-6 mb-2 md:mb-auto w-full md:w-auto justify-between md:justify-end">
                  <div className="text-center md:text-right">
                    <div className="flex items-center gap-1.5 text-black font-medium justify-end">
                      <Users className="w-4 h-4 text-black/40" /> {job.applicants}
                    </div>
                    <span className="text-[10px] text-black/40 uppercase tracking-wide">Applicants</span>
                  </div>
                  <div className="text-center md:text-right">
                    <div className="flex items-center gap-1.5 text-black font-medium justify-end">
                      <Eye className="w-4 h-4 text-black/40" /> {job.views}
                    </div>
                    <span className="text-[10px] text-black/40 uppercase tracking-wide">Views</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full md:w-auto">
                  <Link 
                    href={`/vendor/jobs/${job.id}`}
                    className="flex-1 md:flex-none px-4 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-black/90 transition-colors flex items-center justify-center gap-2"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> View Full Post
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <Pagination 
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </motion.div>
  );
}
