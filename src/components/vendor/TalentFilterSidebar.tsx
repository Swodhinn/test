'use client';

import { motion } from 'framer-motion';
import { Filter, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export const TalentFilterSidebar = () => {
  const [openSection, setOpenSection] = useState<string | null>('role');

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
        <h3 className="font-medium text-sm uppercase tracking-widest">Filter Talent</h3>
      </div>

      {/* Role Type */}
      <div className="space-y-4">
        <button 
          onClick={() => toggleSection('role')}
          className="w-full flex items-center justify-between text-sm font-medium group"
        >
          Role
          <ChevronDown className={`w-4 h-4 transition-transform ${openSection === 'role' ? 'rotate-180' : ''} text-black/40 group-hover:text-black`} />
        </button>
        
        <motion.div 
          initial={false}
          animate={{ height: openSection === 'role' ? 'auto' : 0, opacity: openSection === 'role' ? 1 : 0 }}
          className="overflow-hidden space-y-2"
        >
          {['Designer', 'Developer', 'Product Manager', 'Marketer'].map((role) => (
            <label key={role} className="flex items-center gap-3 text-sm text-black/60 hover:text-black cursor-pointer group">
              <div className="w-4 h-4 border border-black/20 rounded-md flex items-center justify-center group-hover:border-black/40 transition-colors">
              </div>
              {role}
            </label>
          ))}
        </motion.div>
      </div>

      {/* Availability */}
      <div className="space-y-4">
        <button 
          onClick={() => toggleSection('availability')}
          className="w-full flex items-center justify-between text-sm font-medium group"
        >
          Availability
          <ChevronDown className={`w-4 h-4 transition-transform ${openSection === 'availability' ? 'rotate-180' : ''} text-black/40 group-hover:text-black`} />
        </button>
        
        <motion.div 
          initial={false}
          animate={{ height: openSection === 'availability' ? 'auto' : 0, opacity: openSection === 'availability' ? 1 : 0 }}
          className="overflow-hidden space-y-2"
        >
          {['Full-time', 'Part-time', 'Contract', 'Hourly'].map((type) => (
            <label key={type} className="flex items-center gap-3 text-sm text-black/60 hover:text-black cursor-pointer group">
              <div className="w-4 h-4 border border-black/20 rounded-md flex items-center justify-center group-hover:border-black/40 transition-colors">
              </div>
              {type}
            </label>
          ))}
        </motion.div>
      </div>

      {/* Hourly Rate */}
      <div className="space-y-4">
        <button 
          onClick={() => toggleSection('rate')}
          className="w-full flex items-center justify-between text-sm font-medium group"
        >
          Hourly Rate
          <ChevronDown className={`w-4 h-4 transition-transform ${openSection === 'rate' ? 'rotate-180' : ''} text-black/40 group-hover:text-black`} />
        </button>
        
        <motion.div 
          initial={false}
          animate={{ height: openSection === 'rate' ? 'auto' : 0, opacity: openSection === 'rate' ? 1 : 0 }}
          className="overflow-hidden space-y-2"
        >
          {['<$50/hr', '$50 - $100/hr', '$100 - $150/hr', '$150+/hr'].map((range) => (
            <label key={range} className="flex items-center gap-3 text-sm text-black/60 hover:text-black cursor-pointer group">
              <div className="w-4 h-4 border border-black/20 rounded-md flex items-center justify-center group-hover:border-black/40 transition-colors">
              </div>
              {range}
            </label>
          ))}
        </motion.div>
      </div>

      {/* Experience */}
      <div className="space-y-4">
        <button 
          onClick={() => toggleSection('exp')}
          className="w-full flex items-center justify-between text-sm font-medium group"
        >
          Experience
          <ChevronDown className={`w-4 h-4 transition-transform ${openSection === 'exp' ? 'rotate-180' : ''} text-black/40 group-hover:text-black`} />
        </button>
        
        <motion.div 
          initial={false}
          animate={{ height: openSection === 'exp' ? 'auto' : 0, opacity: openSection === 'exp' ? 1 : 0 }}
          className="overflow-hidden space-y-2"
        >
          {['Junior (1-3 yrs)', 'Mid-Level (3-5 yrs)', 'Senior (5-8 yrs)', 'Lead (8+ yrs)'].map((exp) => (
            <label key={exp} className="flex items-center gap-3 text-sm text-black/60 hover:text-black cursor-pointer group">
              <div className="w-4 h-4 border border-black/20 rounded-md flex items-center justify-center group-hover:border-black/40 transition-colors">
              </div>
              {exp}
            </label>
          ))}
        </motion.div>
      </div>
    </motion.aside>
  );
};
