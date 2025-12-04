'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { MapPin, DollarSign, Building2, Clock, ArrowRight, Bookmark } from 'lucide-react';

const RECOMMENDED_JOBS = [
  {
    id: 1,
    title: "Senior Product Designer",
    company: "Linear",
    location: "Remote",
    salary: "$140k - $180k",
    type: "Full-time",
    posted: "2 days ago",
    description: "Leading the design of our core product experience. You'll work closely with engineering and product to define the future of issue tracking."
  },
  {
    id: 2,
    title: "Frontend Engineer",
    company: "Vercel",
    location: "Remote",
    salary: "$150k - $190k",
    type: "Full-time",
    posted: "5 hours ago",
    description: "Building the next generation of web development tools. We're looking for someone who cares deeply about performance and developer experience."
  },
  {
    id: 3,
    title: "Creative Director",
    company: "Apple",
    location: "Cupertino, CA",
    salary: "$200k+",
    type: "Full-time",
    posted: "1 week ago",
    description: "Defining the visual language for our next major product launch. Experience in luxury branding and high-end consumer electronics is required."
  },
  {
    id: 4,
    title: "Brand Designer",
    company: "Airbnb",
    location: "Remote",
    salary: "$130k - $160k",
    type: "Full-time",
    posted: "3 days ago",
    description: "Crafting the story of belonging. You will be responsible for evolving our brand system across digital and physical touchpoints."
  }
];

const JobRow = ({ job }: { job: typeof RECOMMENDED_JOBS[0] }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative bg-white border border-black/5 rounded-2xl p-6 hover:shadow-lg hover:shadow-black/5 transition-all duration-300"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-3 mb-1">
              <div className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center text-sm font-bold text-black">
                {job.company[0]}
              </div>
              <h3 className="text-lg font-medium text-black group-hover:text-black/80 transition-colors">
                {job.title}
              </h3>
            </div>
            <button className="text-black/20 hover:text-black transition-colors">
              <Bookmark className="w-5 h-5" />
            </button>
          </div>

          <p className="text-sm text-black/40 mb-4 line-clamp-2 max-w-3xl">
            {job.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-black/50 font-medium">
            <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#fafafa] border border-black/5">
              <Building2 className="w-3 h-3" /> {job.company}
            </span>
            <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#fafafa] border border-black/5">
              <MapPin className="w-3 h-3" /> {job.location}
            </span>
            <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#fafafa] border border-black/5">
              <DollarSign className="w-3 h-3" /> {job.salary}
            </span>
            <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#fafafa] border border-black/5">
              <Clock className="w-3 h-3" /> {job.posted}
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
  );
};

import { RightSidebar } from '@/components/seeker/RightSidebar';
import { useState } from 'react';
import { Pagination } from '@/components/ui/Pagination';

export default function SeekerHomePage() {
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 3;
  
  const totalPages = Math.ceil(RECOMMENDED_JOBS.length / ITEMS_PER_PAGE);
  const currentJobs = RECOMMENDED_JOBS.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="max-w-7xl mx-auto py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <h1 className="text-3xl font-light tracking-tight text-black mb-2">Welcome back, Jane</h1>
            <p className="text-black/40">Here are some opportunities curated just for you.</p>
          </motion.div>

          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-medium text-black">Jobs you might like</h2>
              <Link href="/seeker/jobs" className="text-sm text-black/40 hover:text-black transition-colors flex items-center gap-1">
                View all <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="space-y-4">
              {currentJobs.map((job) => (
                <JobRow key={job.id} job={job} />
              ))}
            </div>
            
            <Pagination 
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </section>
        </div>

        {/* Right Sidebar */}
        <div className="hidden lg:block lg:col-span-4">
          <RightSidebar />
        </div>
      </div>
    </div>
  );
}



