'use client';

import { motion } from 'framer-motion';

const COMPANIES = [
  "Vogue", "Tesla", "Airbnb", "Linear", "Stripe", "Apple", "Nike", "Google"
];

export const TrustedBy = () => {
  return (
    <section className="py-20 border-b border-black/5 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-8 mb-12 text-center">
        <p className="text-sm font-medium text-black/40 tracking-[0.2em] uppercase">
          Trusted by the world's visionaries
        </p>
      </div>
      
      <div className="relative flex overflow-x-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ 
            repeat: Infinity, 
            ease: "linear", 
            duration: 20 
          }}
          className="flex gap-20 whitespace-nowrap py-4 items-center"
        >
          {[...COMPANIES, ...COMPANIES, ...COMPANIES].map((company, i) => (
            <span 
              key={i} 
              className="text-3xl md:text-4xl font-serif text-black/20 select-none"
            >
              {company}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};




