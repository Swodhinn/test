'use client';

import { Search, Bell, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

export const VendorTopBar = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 w-full bg-white/80 backdrop-blur-md border-b border-black/5 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-[#fafafa] border border-black/5 rounded-full w-[300px] focus-within:ring-1 focus-within:ring-black/10 transition-all">
          <Search className="w-4 h-4 text-black/40" />
          <input 
            type="text" 
            placeholder="Search candidates, postings..." 
            className="bg-transparent border-none outline-none text-sm w-full placeholder:text-black/30"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="relative p-2 text-black/60 hover:text-black transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </button>

        <div className="relative">
          <button 
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-3 focus:outline-none"
          >
            <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center text-sm font-medium">
              TC
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-black">Tech Corp</p>
              <p className="text-xs text-black/40">Vendor Account</p>
            </div>
            <ChevronDown className={`w-4 h-4 text-black/40 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Dropdown */}
          {isProfileOpen && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-xl shadow-black/5 border border-black/5 py-2 z-50"
            >
              <div className="px-4 py-2 border-b border-black/5 mb-2">
                <p className="text-sm font-medium text-black">Company Settings</p>
              </div>
              {['Profile', 'Billing', 'Team', 'Settings'].map((item) => (
                <button key={item} className="w-full text-left px-4 py-2 text-sm text-black/60 hover:text-black hover:bg-[#fafafa] transition-colors">
                  {item}
                </button>
              ))}
              <div className="border-t border-black/5 mt-2 pt-2">
                <button className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors">
                  Sign Out
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </header>
  );
};




