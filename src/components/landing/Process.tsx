'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const STEPS = [
  {
    number: "01",
    title: "The Selection",
    description: "Create a profile that captures your essence. Our AI-driven curation ensures your portfolio reaches only the most relevant eyes."
  },
  {
    number: "02",
    title: "The Connection",
    description: "Engage directly with decision-makers. No intermediaries, just pure professional synergy between talent and opportunity."
  },
  {
    number: "03",
    title: "The Ascension",
    description: "Secure the role that defines your career. We handle the nuances of negotiation so you can focus on your craft."
  }
];

export const Process = () => {
  return (
    <section className="py-32 bg-[#fafafa] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-1/2 h-[600px] relative rounded-3xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-black/10 z-10" />
            <Image 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2301&auto=format&fit=crop"
              alt="Minimalist Office"
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Content Side */}
          <div className="w-full lg:w-1/2 space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl font-light tracking-tighter text-black mb-6">The Journey</h2>
              <p className="text-black/50 text-lg">A refined path to your next milestone.</p>
            </motion.div>

            <div className="space-y-12">
              {STEPS.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, duration: 0.8 }}
                  className="flex gap-6"
                >
                  <span className="text-xs font-mono text-black/30 pt-2">{step.number}</span>
                  <div>
                    <h3 className="text-xl font-medium text-black mb-2">{step.title}</h3>
                    <p className="text-black/50 leading-relaxed max-w-md">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};




