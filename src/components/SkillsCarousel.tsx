"use client";

import { useEffect, useState } from "react";

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "WebGL / Three.js",
  "Node.js",
  "GraphQL",
];

export default function SkillsCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % skills.length), 3500);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="skills" className="w-full bg-black text-white py-24 relative">
      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center">
        <h2 className="text-3xl font-semibold mb-8">Technical Skills</h2>

        <div className="w-full h-56 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl font-bold tracking-tight -mb-2">{skills[index]}</div>
              <p className="text-sm text-white/60 mt-2">Tools, frameworks and technologies I use.</p>
            </div>
          </div>

          <div className="absolute right-6 bottom-4 text-xs text-white/50">
            {index + 1}/{skills.length}
          </div>
        </div>
      </div>
    </section>
  );
}
