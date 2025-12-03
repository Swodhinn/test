'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 pointer-events-none"
    >
      <div className="pointer-events-auto bg-white/80 backdrop-blur-md rounded-full px-6 py-2 border border-black/5 shadow-sm">
        <Link href="/" className="text-2xl font-light tracking-tighter text-black">
          LUMIÈRE
        </Link>
      </div>

      <div className="flex items-center gap-4 pointer-events-auto bg-white/80 backdrop-blur-md rounded-full p-2 border border-black/5 shadow-sm">
        <Link href="/jobs" className="px-4 py-2 text-sm font-medium text-black/60 hover:text-black transition-colors">
          Explore Jobs
        </Link>
        <Link href="/login" className="px-4 py-2 text-sm font-medium text-black/60 hover:text-black transition-colors">
          Login
        </Link>
        <Link 
          href="/login" 
          className="px-6 py-2 text-sm font-medium text-white bg-black rounded-full hover:bg-black/80 transition-colors"
        >
          Post a Job
        </Link>
      </div>
    </motion.nav>
  );
};
