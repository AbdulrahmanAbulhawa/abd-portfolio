function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 px-3 pt-3 md:px-4 md:pt-4">
      <nav className="max-w-6xl mx-auto bg-neutral-950/80 backdrop-blur-xl border border-white/10 rounded-2xl px-4 py-3 md:px-5 md:py-4 shadow-2xl">
        <div className="flex items-center justify-between gap-4">
          <a
            href="#"
            className="text-white font-bold text-base md:text-lg tracking-tight whitespace-nowrap"
          >
            Abd Web Studio
          </a>

          <div className="hidden md:flex items-center gap-7 text-sm text-neutral-300">
            <a href="#services" className="hover:text-white transition">
              Site Essentials
            </a>

            <a href="#projects" className="hover:text-white transition">
              Examples
            </a>

            <a href="#pricing" className="hover:text-white transition">
              Pricing
            </a>

            <a
              href="#contact"
              className="bg-white text-black px-4 py-2 rounded-xl text-sm font-semibold hover:bg-neutral-200 transition"
            >
              Contact
            </a>
          </div>
        </div>

        <div className="mt-3 flex md:hidden items-center gap-3 overflow-x-auto text-sm text-neutral-300 pb-1">
          <a href="#services" className="shrink-0 hover:text-white transition">
            Site Essentials
          </a>

          <a href="#projects" className="shrink-0 hover:text-white transition">
            Examples
          </a>

          <a href="#pricing" className="shrink-0 hover:text-white transition">
            Pricing
          </a>

          <a
            href="#contact"
            className="shrink-0 bg-white text-black px-4 py-2 rounded-xl text-sm font-semibold hover:bg-neutral-200 transition"
          >
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;