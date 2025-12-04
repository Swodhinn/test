'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const STATS = [
  { value: "10K+", label: "Elite Candidates" },
  { value: "500+", label: "Global Partners" },
  { value: "$1B+", label: "Salaries Negotiated" },
];

export const Stats = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={ref} className="py-32 bg-[#111] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10" />
      
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <motion.div 
          style={{ y }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center"
        >
          {STATS.map((stat, i) => (
            <div key={i} className="space-y-4">
              <h3 className="text-6xl md:text-8xl font-light tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
                {stat.value}
              </h3>
              <p className="text-lg font-medium text-white/40 tracking-widest uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};





