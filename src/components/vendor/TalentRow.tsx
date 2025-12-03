'use client';

import { motion } from 'framer-motion';
import { MapPin, DollarSign, Clock, Star, ArrowRight, Bookmark } from 'lucide-react';
import Link from 'next/link';

export interface Talent {
  id: number;
  name: string;
  role: string;
  location: string;
  rate: string;
  availability: string;
  rating: number;
  skills: string[];
  bio: string;
  image: string; // In a real app this would be a URL, we'll use initials/colors for now
}

export const TalentRow = ({ talent }: { talent: Talent }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative bg-white border border-black/5 rounded-2xl p-6 hover:shadow-lg hover:shadow-black/5 transition-all duration-300"
    >
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center text-lg font-medium">
                {talent.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h3 className="text-lg font-medium text-black group-hover:text-black/70 transition-colors">{talent.name}</h3>
                <p className="text-sm text-black/40">{talent.role}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-black/40 text-sm">
              <Star className="w-4 h-4 fill-current text-[#d4af37]" />
              <span className="font-medium text-black">{talent.rating}</span>
            </div>
          </div>

          <p className="text-sm text-black/60 mb-4 line-clamp-2 leading-relaxed">
            {talent.bio}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            {talent.skills.slice(0, 4).map((skill, i) => (
              <span key={i} className="px-2 py-1 rounded-md bg-[#fafafa] border border-black/5 text-[10px] uppercase tracking-wide text-black/60">
                {skill}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-black/50 font-medium">
            <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#fafafa] border border-black/5">
              <MapPin className="w-3 h-3" /> {talent.location}
            </span>
            <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#fafafa] border border-black/5">
              <DollarSign className="w-3 h-3" /> {talent.rate}
            </span>
            <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#fafafa] border border-black/5">
              <Clock className="w-3 h-3" /> {talent.availability}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4 md:border-l md:border-black/5 md:pl-6">
          <Link 
            href={`/vendor/hire/${talent.id}`}
            className="w-full md:w-auto px-6 py-3 bg-black text-white rounded-xl text-sm font-medium hover:bg-black/90 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
          >
            View Profile <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

