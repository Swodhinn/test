import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/landing/Hero";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-white/20">
      <Navbar />
      <Hero />
      {/* Additional sections can be added here */}
    </main>
  );
}
