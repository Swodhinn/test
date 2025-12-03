'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { MapPin, DollarSign, Clock, ArrowLeft, Share2 } from 'lucide-react';

export default function JobViewPage() {
  const params = useParams(); 
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-4xl mx-auto"
    >
      <Link href="/seeker/jobs" className="inline-flex items-center gap-2 text-black/40 hover:text-black transition-colors mb-8 text-sm">
        <ArrowLeft className="w-4 h-4" /> Back to Jobs
      </Link>

      <div className="relative p-8 md:p-12 rounded-3xl bg-white border border-black/5 mb-8 overflow-hidden shadow-sm">
        {/* Decorative Gradient */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-black/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-light tracking-tight text-black mb-2">Senior Product Designer</h1>
              <p className="text-xl text-black/40">Linear • Design Team</p>
            </div>
            <div className="flex gap-3">
               <button className="p-3 rounded-full border border-black/10 text-black/50 hover:text-black hover:bg-black/5 transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
              <Link 
                href={`/seeker/jobs/${params.id}/apply`}
                className="px-8 py-3 bg-black text-white rounded-full font-medium hover:bg-black/90 transition-colors shadow-lg shadow-black/10"
              >
                Apply Now
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 py-6 border-t border-black/5 border-b mb-8">
            <div className="flex items-center gap-2 text-black/60">
              <MapPin className="w-4 h-4" />
              <span>Remote</span>
            </div>
            <div className="flex items-center gap-2 text-black/60">
              <Clock className="w-4 h-4" />
              <span>Full-time</span>
            </div>
            <div className="flex items-center gap-2 text-black/60">
              <DollarSign className="w-4 h-4" />
              <span>$140k - $180k</span>
            </div>
          </div>

          <div className="prose prose-lg max-w-none text-black/80">
            <h3 className="font-light text-black">About the Role</h3>
            <p className="text-black/60">
              We are looking for a Senior Product Designer to join our team. You will be responsible for designing intuitive and elegant interfaces for our core product. You should have a strong portfolio demonstrating your ability to create beautiful and functional designs.
            </p>
            
            <h3 className="font-light text-black mt-8">Requirements</h3>
            <ul className="text-black/60 list-disc pl-4 space-y-2">
              <li>5+ years of experience in product design</li>
              <li>Strong proficiency in Figma and prototyping tools</li>
              <li>Experience with design systems</li>
              <li>Ability to work in a fast-paced environment</li>
            </ul>

             <h3 className="font-light text-black mt-8">Benefits</h3>
            <ul className="text-black/60 list-disc pl-4 space-y-2">
              <li>Competitive salary and equity</li>
              <li>Remote-first culture</li>
              <li>Comprehensive health insurance</li>
              <li>Unlimited PTO</li>
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
