export default function ContactBox() {
  return (
    <section id="contact" className="w-full flex items-center justify-center py-20">
      <div className="w-full max-w-3xl bg-white/5 border border-white/8 backdrop-blur-sm rounded-2xl p-8">
        <h3 className="text-2xl font-semibold text-white mb-2">Let's collaborate</h3>
        <p className="text-sm text-white/70 mb-6">I'm Darshil — if you have a project or idea, share a few details below.</p>

        <form className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <input placeholder="Your name" aria-label="Name" className="p-3 rounded-md bg-white/6 border border-white/6 text-white placeholder:text-white/50" />
          <input placeholder="Email" aria-label="Email" className="p-3 rounded-md bg-white/6 border border-white/6 text-white placeholder:text-white/50" />
          <textarea placeholder="Project details" aria-label="Project details" className="p-3 rounded-md bg-white/6 border border-white/6 text-white placeholder:text-white/50 md:col-span-2" rows={5} />
          <div className="md:col-span-2 flex items-center justify-between">
            <div className="text-sm text-white/60">I'll respond within 48 hours.</div>
            <button type="button" className="bg-white text-black px-4 py-2 rounded-md font-medium">Send</button>
          </div>
        </form>
      </div>
    </section>
  );
}
