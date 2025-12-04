'use client';

import Link from 'next/link';
import { ShieldCheck, Pencil, ChevronDown, ChevronRight, ExternalLink, LayoutTemplate, FileText, Bookmark, Settings, User } from 'lucide-react';
import { motion } from 'framer-motion';

export function RightSidebar() {
  return (
    <div className="space-y-6 w-full max-w-xs">
      {/* Profile Card */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border border-black/5 rounded-2xl p-6"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="w-14 h-14 rounded-full bg-black text-white flex items-center justify-center text-xl font-light">
            JM
          </div>
          <div>
            <h3 className="font-medium text-lg underline decoration-black/10 underline-offset-4 hover:decoration-black transition-all cursor-pointer">
              Jane Doe
            </h3>
            <p className="text-sm text-black/40">Senior Product Designer</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-black font-medium underline decoration-green-500/30 hover:decoration-green-500 transition-all cursor-pointer">
              Complete your profile
            </span>
            <span className="text-black/40">70%</span>
          </div>
          <div className="h-1.5 w-full bg-black/5 rounded-full overflow-hidden">
            <div className="h-full bg-black w-[70%] rounded-full" />
          </div>
        </div>
      </motion.div>

      {/* Identity Verification */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white border border-black/5 rounded-2xl p-6"
      >
        <div className="flex items-start gap-3 mb-2">
          <ShieldCheck className="w-5 h-5 text-black" />
          <h3 className="font-medium">Identity verification</h3>
        </div>
        <p className="text-sm text-black/40 mb-4">
          Increase your profile visibility and win more work with a verified badge.
        </p>
        <button className="text-sm font-medium underline decoration-black/10 hover:decoration-black transition-all">
          Get Verified
        </button>
      </motion.div>

      {/* Availability & Promotion */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white border border-black/5 rounded-2xl p-6 space-y-4"
      >
        <div className="flex items-start justify-between group cursor-pointer">
          <div>
            <h3 className="font-medium text-sm mb-1">Availability badge</h3>
            <p className="text-sm text-black/40 group-hover:text-black/60 transition-colors">Available now</p>
          </div>
          <div className="w-8 h-8 rounded-full border border-black/5 flex items-center justify-center group-hover:border-black/20 transition-colors">
            <Pencil className="w-3.5 h-3.5 text-black/40 group-hover:text-black transition-colors" />
          </div>
        </div>

        <div className="w-full h-px bg-black/5" />

        <div className="flex items-start justify-between group cursor-pointer">
          <div>
            <h3 className="font-medium text-sm mb-1">Boost your profile</h3>
            <p className="text-sm text-black/40 group-hover:text-black/60 transition-colors">Off</p>
          </div>
          <div className="w-8 h-8 rounded-full border border-black/5 flex items-center justify-center group-hover:border-black/20 transition-colors">
            <Pencil className="w-3.5 h-3.5 text-black/40 group-hover:text-black transition-colors" />
          </div>
        </div>
      </motion.div>

      {/* Navigation Links */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white border border-black/5 rounded-2xl overflow-hidden"
      >
        <div className="p-4 border-b border-black/5 flex items-center justify-between cursor-pointer hover:bg-black/[0.02] transition-colors group">
          <div className="flex items-center gap-3">
            <FileText className="w-4 h-4 text-black/40 group-hover:text-black transition-colors" />
            <span className="font-medium text-sm">My Applications</span>
          </div>
          <ChevronRight className="w-4 h-4 text-black/20 group-hover:text-black/40 transition-colors" />
        </div>
        <div className="p-4 border-b border-black/5 flex items-center justify-between cursor-pointer hover:bg-black/[0.02] transition-colors group">
          <div className="flex items-center gap-3">
            <Bookmark className="w-4 h-4 text-black/40 group-hover:text-black transition-colors" />
            <span className="font-medium text-sm">Saved Jobs</span>
          </div>
          <ChevronRight className="w-4 h-4 text-black/20 group-hover:text-black/40 transition-colors" />
        </div>
        <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-black/[0.02] transition-colors group">
          <div className="flex items-center gap-3">
            <Settings className="w-4 h-4 text-black/40 group-hover:text-black transition-colors" />
            <span className="font-medium text-sm">Preferences</span>
          </div>
          <ChevronRight className="w-4 h-4 text-black/20 group-hover:text-black/40 transition-colors" />
        </div>
      </motion.div>

      {/* Quick Links Footer */}
      <div className="px-4 py-2">
        <div className="flex flex-col gap-2">
          <Link href="#" className="text-xs text-black/40 hover:text-black hover:underline flex items-center gap-1.5 transition-colors">
            Help Center <ExternalLink className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}


