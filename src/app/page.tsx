import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/landing/Hero";
import { TrustedBy } from "@/components/landing/TrustedBy";
import { Process } from "@/components/landing/Process";
import { Features } from "@/components/landing/Features";
import { Stats } from "@/components/landing/Stats";
import { Testimonials } from "@/components/landing/Testimonials";
import { CallToAction } from "@/components/landing/CTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fafafa] selection:bg-black/10">
      <Navbar />
      <Hero />
      <TrustedBy />
      <Features />
      <Process />
      <Stats />
      <Testimonials />
      <CallToAction />
      
      <footer className="py-12 text-center text-black/40 text-sm bg-black text-white/40 border-t border-white/10">
        <p>© 2024 Lumière. All rights reserved.</p>
      </footer>
    </main>
  );
}
