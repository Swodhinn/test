'use client';

import { useState } from 'react';
import { VendorTopBar } from '@/components/vendor/TopBar';
import { VendorSidebar } from '@/components/vendor/Sidebar';

export default function VendorLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#fafafa] text-black flex flex-col">
      <VendorSidebar isOpen={isSidebarOpen} onToggle={() => setSidebarOpen(!isSidebarOpen)} />
      
      <div className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarOpen ? 'ml-72' : 'ml-20'}`}>
        <VendorTopBar />
        
        <main className="flex-1 p-8 md:p-12 bg-[#fafafa]">
          {children}
        </main>
      </div>
    </div>
  );
}
