'use client';

import { motion } from 'framer-motion';
import { Filter, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export const FilterSidebar = () => {
  const [openSection, setOpenSection] = useState<string | null>('type');

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <motion.aside
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full lg:w-64 shrink-0 lg:sticky lg:top-32 h-fit space-y-8"
    >
      <div className="flex items-center gap-2 pb-4 border-b border-black/5">
        <Filter className="w-4 h-4" />
        <h3 className="font-medium text-sm uppercase tracking-widest">Filters</h3>
      </div>

      {/* Job Type */}
      <div className="space-y-4">
        <button 
          onClick={() => toggleSection('type')}
          className="w-full flex items-center justify-between text-sm font-medium group"
        >
          Job Type
          <ChevronDown className={`w-4 h-4 transition-transform ${openSection === 'type' ? 'rotate-180' : ''} text-black/40 group-hover:text-black`} />
        </button>
        
        <motion.div 
          initial={false}
          animate={{ height: openSection === 'type' ? 'auto' : 0, opacity: openSection === 'type' ? 1 : 0 }}
          className="overflow-hidden space-y-2"
        >
          {['Full-time', 'Contract', 'Freelance', 'Internship'].map((type) => (
            <label key={type} className="flex items-center gap-3 text-sm text-black/60 hover:text-black cursor-pointer group">
              <div className="w-4 h-4 border border-black/20 rounded-md flex items-center justify-center group-hover:border-black/40 transition-colors">
                {/* Checkbox visual logic would go here */}
              </div>
              {type}
            </label>
          ))}
        </motion.div>
      </div>

      {/* Location */}
      <div className="space-y-4">
        <button 
          onClick={() => toggleSection('location')}
          className="w-full flex items-center justify-between text-sm font-medium group"
        >
          Location
          <ChevronDown className={`w-4 h-4 transition-transform ${openSection === 'location' ? 'rotate-180' : ''} text-black/40 group-hover:text-black`} />
        </button>
        
        <motion.div 
          initial={false}
          animate={{ height: openSection === 'location' ? 'auto' : 0, opacity: openSection === 'location' ? 1 : 0 }}
          className="overflow-hidden space-y-2"
        >
          {['Remote', 'San Francisco', 'New York', 'London', 'Berlin'].map((loc) => (
            <label key={loc} className="flex items-center gap-3 text-sm text-black/60 hover:text-black cursor-pointer group">
              <div className="w-4 h-4 border border-black/20 rounded-md flex items-center justify-center group-hover:border-black/40 transition-colors">
              </div>
              {loc}
            </label>
          ))}
        </motion.div>
      </div>

      {/* Salary Range */}
      <div className="space-y-4">
        <button 
          onClick={() => toggleSection('salary')}
          className="w-full flex items-center justify-between text-sm font-medium group"
        >
          Salary Range
          <ChevronDown className={`w-4 h-4 transition-transform ${openSection === 'salary' ? 'rotate-180' : ''} text-black/40 group-hover:text-black`} />
        </button>
        
        <motion.div 
          initial={false}
          animate={{ height: openSection === 'salary' ? 'auto' : 0, opacity: openSection === 'salary' ? 1 : 0 }}
          className="overflow-hidden space-y-2"
        >
          {['$50k - $100k', '$100k - $150k', '$150k - $200k', '$200k+'].map((range) => (
            <label key={range} className="flex items-center gap-3 text-sm text-black/60 hover:text-black cursor-pointer group">
              <div className="w-4 h-4 border border-black/20 rounded-md flex items-center justify-center group-hover:border-black/40 transition-colors">
              </div>
              {range}
            </label>
          ))}
        </motion.div>
      </div>
    </motion.aside>
  );
};





