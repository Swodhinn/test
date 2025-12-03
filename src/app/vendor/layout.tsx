'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PlusCircle, Users, LogOut } from 'lucide-react';

export default function VendorLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { href: '/vendor/post-job', label: 'Post Job', icon: PlusCircle },
    { href: '/vendor/applications', label: 'Applications', icon: Users },
  ];

  return (
    <div className="flex min-h-screen bg-[#050505] text-white">
      {/* Sidebar */}
      <motion.aside 
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-64 border-r border-white/5 flex flex-col p-6 fixed h-full"
      >
        <div className="mb-12">
          <Link href="/" className="text-2xl font-light tracking-tighter">LUMIÈRE <span className="text-xs font-sans text-white/40 block">Vendor Portal</span></Link>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-white text-black' 
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <Link 
          href="/login" 
          className="flex items-center gap-3 px-4 py-3 text-white/30 hover:text-red-400 transition-colors mt-auto"
        >
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </Link>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8 md:p-12">
        {children}
      </main>
    </div>
  );
}

