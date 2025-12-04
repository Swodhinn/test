'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#fafafa] text-black p-6 overflow-hidden">
      {/* Background Element */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" 
        style={{ 
          backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', 
          backgroundSize: '24px 24px' 
        }} 
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 text-center max-w-md"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="font-light text-[12rem] leading-none tracking-tighter text-black/5 select-none"
        >
          404
        </motion.div>
        
        <div className="-mt-12 relative z-20">
          <h1 className="text-3xl font-light tracking-tight mb-4">Page Not Found</h1>
          <p className="text-black/40 mb-10 leading-relaxed">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => window.history.back()}
              className="w-full sm:w-auto px-8 py-3 rounded-full border border-black/10 text-sm font-medium hover:bg-black/5 transition-colors flex items-center justify-center gap-2 group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Go Back
            </button>
            
            <Link 
              href="/"
              className="w-full sm:w-auto px-8 py-3 rounded-full bg-black text-white text-sm font-medium hover:bg-black/90 transition-all shadow-lg shadow-black/10 flex items-center justify-center gap-2 group"
            >
              <Home className="w-4 h-4" />
              Return Home
            </Link>
          </div>
        </div>
      </motion.div>

      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="absolute bottom-10 text-xs text-black/20 font-medium tracking-widest uppercase"
      >
        Lumière Job Portal
      </motion.footer>
    </div>
  );
}

