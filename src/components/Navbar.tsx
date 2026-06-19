export default function Navbar() {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-5xl">
      <div className="backdrop-blur-md bg-white/6 border border-white/10 rounded-xl px-6 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-white/60 to-white/20 flex items-center justify-center">
            <span className="font-semibold text-black/70">D</span>
          </div>
          <div>
            <div className="text-white font-semibold">Darshil</div>
            <div className="text-xs text-white/60">Frontend Engineer</div>
          </div>
        </div>

        <div className="flex items-center gap-6 text-sm text-white/80">
          <a href="#skills" className="hover:text-white">Skills</a>
          <a href="#projects" className="hover:text-white">Projects</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>
      </div>
    </nav>
  );
}
