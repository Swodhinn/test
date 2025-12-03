'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<'seeker' | 'vendor'>('seeker');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login
    if (role === 'vendor') {
      router.push('/vendor/home');
    } else {
      router.push('/seeker/home');
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#fafafa] relative overflow-hidden p-4">
       <Link href="/" className="absolute top-8 left-8 text-black/50 hover:text-black transition-colors flex items-center gap-2 z-20">
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </Link>

      {/* Background Ambient */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-100/50 rounded-full blur-[100px]" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md bg-white border border-black/5 shadow-2xl shadow-black/5 rounded-3xl p-8 md:p-12 z-10"
      >
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-light tracking-tighter text-black mb-2">Welcome Back</h2>
          <p className="text-black/40 text-sm">Enter your credentials to access your space</p>
        </div>

        <div className="flex p-1 bg-[#f5f5f5] rounded-full mb-8">
          <button
            onClick={() => setRole('seeker')}
            className={`flex-1 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              role === 'seeker' ? 'bg-white text-black shadow-sm' : 'text-black/40 hover:text-black'
            }`}
          >
            Job Seeker
          </button>
          <button
            onClick={() => setRole('vendor')}
            className={`flex-1 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              role === 'vendor' ? 'bg-white text-black shadow-sm' : 'text-black/40 hover:text-black'
            }`}
          >
            Vendor
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-black/40 ml-1">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#fafafa] border border-[#e5e5e5] rounded-xl px-4 py-3 text-black focus:outline-none focus:border-black/20 transition-colors"
              placeholder="name@example.com"
            />
          </div>
          <div className="space-y-2">
             <label className="text-xs uppercase tracking-wider text-black/40 ml-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#fafafa] border border-[#e5e5e5] rounded-xl px-4 py-3 text-black focus:outline-none focus:border-black/20 transition-colors"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-black text-white rounded-xl py-4 font-medium hover:bg-black/90 transition-colors mt-4 shadow-lg shadow-black/10"
          >
            Sign In
          </button>
        </form>
      </motion.div>
    </div>
  );
}
