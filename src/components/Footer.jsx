function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-400 px-6 py-10 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="text-white font-bold text-lg mb-2">
              Abd Web Studio
            </p>

            <p className="text-sm">
              Simple websites for small businesses.
            </p>
          </div>

          <div className="flex flex-wrap gap-5 text-sm">
            <a href="#services" className="hover:text-white transition">
              Site Essentials
            </a>

            <a href="#projects" className="hover:text-white transition">
              Website Examples
            </a>

            <a href="#pricing" className="hover:text-white transition">
              Pricing
            </a>

            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm">
          <p>© 2026 Abd Web Studio. All rights reserved.</p>

          <p>Made by Abd.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;