'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { ArrowLeft, UploadCloud } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function ApplicationPage() {
  const params = useParams();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Mock API
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    alert("Application Submitted Successfully (Mock)");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-2xl mx-auto"
    >
      <Link href={`/seeker/jobs/${params.id}`} className="inline-flex items-center gap-2 text-black/40 hover:text-black transition-colors mb-8 text-sm">
        <ArrowLeft className="w-4 h-4" /> Back to Job Details
      </Link>

      <header className="mb-10">
        <h1 className="text-4xl font-light tracking-tight mb-2 text-black">Submit Application</h1>
        <p className="text-black/40">Senior Product Designer at Linear</p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="space-y-6 p-8 rounded-3xl border border-black/5 bg-white shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-black/40 ml-1">First Name</label>
              <input 
                required
                className="w-full bg-[#fafafa] border border-[#e5e5e5] rounded-xl px-4 py-3 text-black focus:outline-none focus:border-black/20 transition-colors"
                placeholder="Jane"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-black/40 ml-1">Last Name</label>
              <input 
                required
                className="w-full bg-[#fafafa] border border-[#e5e5e5] rounded-xl px-4 py-3 text-black focus:outline-none focus:border-black/20 transition-colors"
                placeholder="Doe"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-black/40 ml-1">Email</label>
            <input 
              type="email"
              required
              className="w-full bg-[#fafafa] border border-[#e5e5e5] rounded-xl px-4 py-3 text-black focus:outline-none focus:border-black/20 transition-colors"
              placeholder="jane@example.com"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-black/40 ml-1">Portfolio URL</label>
            <input 
              type="url"
              className="w-full bg-[#fafafa] border border-[#e5e5e5] rounded-xl px-4 py-3 text-black focus:outline-none focus:border-black/20 transition-colors"
              placeholder="https://dribbble.com/janedoe"
            />
          </div>

          <div className="space-y-2">
             <label className="text-xs uppercase tracking-wider text-black/40 ml-1">Cover Letter</label>
            <textarea 
              rows={4}
              className="w-full bg-[#fafafa] border border-[#e5e5e5] rounded-xl px-4 py-3 text-black focus:outline-none focus:border-black/20 transition-colors resize-none"
              placeholder="Tell us why you're the perfect fit..."
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-black/40 ml-1">Resume / CV</label>
            <div className="w-full h-32 border-2 border-dashed border-black/10 rounded-xl flex flex-col items-center justify-center text-black/30 hover:border-black/30 hover:text-black/50 transition-all cursor-pointer bg-[#fafafa]">
              <UploadCloud className="w-8 h-8 mb-2" />
              <span className="text-sm">Drag & drop or click to upload</span>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button 
            type="submit"
            disabled={loading}
            className="w-full md:w-auto px-10 py-4 bg-black text-white rounded-full font-medium hover:bg-black/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-black/10"
          >
            {loading ? 'Sending...' : 'Submit Application'}
          </button>
        </div>
      </form>
    </motion.div>
  );
}
