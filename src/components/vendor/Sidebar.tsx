'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, PlusCircle, UserSearch, LogOut, Menu, MessageSquare } from 'lucide-react';

interface VendorSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const VendorSidebar = ({ isOpen, onToggle }: VendorSidebarProps) => {
  const pathname = usePathname();

  const navItems = [
    { href: '/vendor/home', label: 'Home', icon: Home },
    { href: '/vendor/messages', label: 'Messages', icon: MessageSquare },
    { href: '/vendor/post-job', label: 'Post Job', icon: PlusCircle },
    { href: '/vendor/hire', label: 'Hire Talent', icon: UserSearch },
  ];

  return (
    <motion.aside
      initial={false}
      animate={{ width: isOpen ? 288 : 80 }} // 288px (w-72) vs 80px (w-20)
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed top-0 left-0 h-full bg-white border-r border-black/5 z-50 shadow-2xl shadow-black/5 flex flex-col overflow-hidden"
    >
      <div className={`flex items-center h-20 px-6 ${isOpen ? 'justify-between' : 'justify-center'}`}>
         {isOpen && (
           <Link href="/" className="text-2xl font-light tracking-tighter whitespace-nowrap">
             LUMIÈRE
           </Link>
         )}
         
         <button 
           onClick={onToggle} 
           className="p-2 hover:bg-black/5 rounded-full transition-colors"
         >
           <Menu className="w-5 h-5 text-black/60" />
         </button>
      </div>

      <nav className="flex-1 space-y-2 px-4 py-6">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group ${
                isActive 
                  ? 'bg-black text-white shadow-md shadow-black/10' 
                  : 'text-black/50 hover:text-black hover:bg-black/5'
              } ${!isOpen && 'justify-center'}`}
              title={!isOpen ? item.label : undefined}
            >
              <Icon className="w-5 h-5 shrink-0" />
              {isOpen && (
                <motion.span 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  transition={{ delay: 0.1 }}
                  className="font-medium whitespace-nowrap"
                >
                  {item.label}
                </motion.span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        <Link 
          href="/login" 
          className={`flex items-center gap-3 px-3 py-3 text-black/30 hover:text-red-500 transition-colors rounded-xl hover:bg-red-50 ${!isOpen && 'justify-center'}`}
          title={!isOpen ? "Sign Out" : undefined}
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {isOpen && (
             <motion.span 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ delay: 0.1 }}
              className="whitespace-nowrap"
            >
              Sign Out
            </motion.span>
          )}
        </Link>
      </div>
    </motion.aside>
  );
};
