'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import Image from 'next/image';

const REVIEWS = [
  {
    text: "Lumière transformed how we hire. The caliber of talent is simply unmatched in the industry.",
    author: "Sarah Jenkins",
    role: "Head of Design, Linear",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop"
  },
  {
    text: "Finally, a platform that respects the craft. I found my dream role at Apple within days.",
    author: "David Chen",
    role: "Senior Engineer, Apple",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop"
  },
  {
    text: "The interface is a work of art itself. It makes the stressful process of job hunting feel luxurious.",
    author: "Elena Rodriguez",
    role: "Product Manager, Airbnb",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1888&auto=format&fit=crop"
  }
];

export const Testimonials = () => {
  return (
    <section className="py-32 bg-white border-y border-black/5">
      <div className="max-w-7xl mx-auto px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-light tracking-tighter text-black mb-6">Voices of Success</h2>
          <p className="text-lg text-black/50">Real stories from our exclusive community.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              className="bg-[#fafafa] p-8 rounded-3xl border border-black/5 flex flex-col justify-between hover:shadow-xl hover:shadow-black/5 transition-all duration-500"
            >
              <div className="mb-8">
                <div className="flex gap-1 text-[#d4af37] mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-lg leading-relaxed text-black/80 font-light">"{review.text}"</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden bg-black/10">
                  <Image 
                    src={review.image} 
                    alt={review.author}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-medium text-black">{review.author}</h4>
                  <p className="text-xs text-black/40 uppercase tracking-wider">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};




