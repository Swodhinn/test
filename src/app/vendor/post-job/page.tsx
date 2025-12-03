'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function PostJobPage() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    alert("Job Posted Successfully (Mock)");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-3xl mx-auto"
    >
      <header className="mb-10">
        <h1 className="text-4xl font-light tracking-tight mb-2 text-black">Create a Position</h1>
        <p className="text-black/40">Craft the details for your next masterpiece.</p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="space-y-6 p-8 rounded-3xl border border-black/5 bg-white shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-black/40 ml-1">Job Title</label>
              <input 
                required
                className="w-full bg-[#fafafa] border border-[#e5e5e5] rounded-xl px-4 py-3 text-black focus:outline-none focus:border-black/20 transition-colors"
                placeholder="e.g. Senior Product Designer"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-black/40 ml-1">Location</label>
              <input 
                required
                className="w-full bg-[#fafafa] border border-[#e5e5e5] rounded-xl px-4 py-3 text-black focus:outline-none focus:border-black/20 transition-colors"
                placeholder="e.g. Remote / Paris"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-black/40 ml-1">Job Description</label>
            <textarea 
              required
              rows={6}
              className="w-full bg-[#fafafa] border border-[#e5e5e5] rounded-xl px-4 py-3 text-black focus:outline-none focus:border-black/20 transition-colors resize-none"
              placeholder="Describe the role and responsibilities..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-black/40 ml-1">Salary Range</label>
              <input 
                className="w-full bg-[#fafafa] border border-[#e5e5e5] rounded-xl px-4 py-3 text-black focus:outline-none focus:border-black/20 transition-colors"
                placeholder="$120k - $150k"
              />
            </div>
             <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-black/40 ml-1">Type</label>
              <select className="w-full bg-[#fafafa] border border-[#e5e5e5] rounded-xl px-4 py-3 text-black focus:outline-none focus:border-black/20 transition-colors appearance-none">
                <option>Full-time</option>
                <option>Contract</option>
                <option>Freelance</option>
              </select>
            </div>
             <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-black/40 ml-1">Experience</label>
              <select className="w-full bg-[#fafafa] border border-[#e5e5e5] rounded-xl px-4 py-3 text-black focus:outline-none focus:border-black/20 transition-colors appearance-none">
                <option>Junior</option>
                <option>Mid-Level</option>
                <option>Senior</option>
                <option>Lead</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button 
            type="submit"
            disabled={loading}
            className="px-10 py-4 bg-black text-white rounded-full font-medium hover:bg-black/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-black/10"
          >
            {loading ? 'Publishing...' : 'Publish Position'}
          </button>
        </div>
      </form>
    </motion.div>
  );
}
