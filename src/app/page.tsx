import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import Navbar from "@/components/Navbar";
import SkillsCarousel from "@/components/SkillsCarousel";
import ContactBox from "@/components/ContactBox";

export default function Home() {
  return (
    <main className="relative bg-[#0a0f1a] min-h-screen selection:bg-blue-500/30">
      <Navbar />
      {/* 
        The ScrollyCanvas component will define a 500vh container.
        The Overlay component is absolute over it.
      */}
      <div className="relative w-full">
        <ScrollyCanvas />
        <Overlay />
      </div>
      
      {/* 
        After the 500vh scroll container finishes, 
        normal document flow resumes here.
      */}
      <Projects />

      <SkillsCarousel />

      <ContactBox />
      
      {/* Simple footer */}
      <footer className="py-12 text-center text-gray-500 text-sm border-t border-white/5 relative z-20 bg-[#0a0f1a]">
        <p>© {new Date().getFullYear()} Darshil. Built with Next.js & Framer Motion.</p>
      </footer>
    </main>
  );
}
