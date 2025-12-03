'use client';

import { motion } from 'framer-motion';
import { Briefcase, ShieldCheck, Zap, Globe } from 'lucide-react';

const FEATURES = [
  {
    title: "Curated Excellence",
    description: "We vet every opportunity to ensure only the most prestigious roles make it to our platform.",
    icon: ShieldCheck,
  },
  {
    title: "Global Reach",
    description: "Connect with visionary companies and talent from creative hubs around the world.",
    icon: Globe,
  },
  {
    title: "Instant Connections",
    description: "Direct lines of communication to decision-makers, bypassing traditional hurdles.",
    icon: Zap,
  },
];

export const Features = () => {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
         <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-light tracking-tighter text-black mb-6">
            Why Lumière?
          </h2>
          <p className="text-lg text-black/50">
            We are redefining what it means to find work. It's not just about the job; it's about the legacy you build.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {FEATURES.map((feature, i) => {
             const Icon = feature.icon;
             return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: i * 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="group p-8 rounded-3xl bg-[#fafafa] hover:bg-[#f5f5f5] hover:-translate-y-2 transition-all duration-300 border border-black/5 shadow-sm hover:shadow-xl hover:shadow-black/5"
              >
                <div className="w-14 h-14 rounded-2xl bg-black text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-light tracking-tight mb-4 text-black">{feature.title}</h3>
                <p className="text-black/50 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
             );
          })}
        </div>
      </div>
    </section>
  );
};
