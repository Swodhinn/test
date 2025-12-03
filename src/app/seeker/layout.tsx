'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { TopBar } from '@/components/seeker/TopBar';
import { Sidebar } from '@/components/seeker/Sidebar';

export default function SeekerLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#fafafa] text-black flex flex-col">
      <Sidebar isOpen={isSidebarOpen} onToggle={() => setSidebarOpen(!isSidebarOpen)} />
      
      {/* Main content container with margin adjustment logic */}
      <div className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarOpen ? 'ml-72' : 'ml-20'}`}>
        <TopBar />
        
        <main className="flex-1 p-6 bg-[#fafafa]">
          {children}
        </main>
      </div>
    </div>
  );
}
