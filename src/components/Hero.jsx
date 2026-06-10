function Hero() {
  return (
    <section className="bg-neutral-950 text-white px-5 pt-28 pb-16 md:px-6 md:pt-32 md:pb-20 md:min-h-screen md:flex md:items-center">
      <div className="max-w-6xl mx-auto w-full text-center">
        <p className="inline-block text-xs sm:text-sm uppercase tracking-widest text-neutral-300 border border-white/10 bg-white/5 rounded-full px-4 py-2 mb-5">
          Freelance Web Developer
        </p>

        <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight mb-5 max-w-4xl mx-auto">
          Simple websites that make small businesses look professional online.
        </h1>

        <p className="text-neutral-300 text-base md:text-xl leading-relaxed max-w-3xl mx-auto mb-7">
          I build clean, fast, mobile-friendly websites for barbers, dentists,
          clinics, cafés, restaurants, and local businesses that need customers
          to find them and contact them easily.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mb-8 md:mb-12">
          <a
            href="#pricing"
            className="w-full sm:w-auto bg-white text-black px-6 py-3 rounded-xl font-semibold hover:bg-neutral-200 transition"
          >
            View Pricing
          </a>

          <a
            href="#projects"
            className="w-full sm:w-auto border border-white/20 px-6 py-3 rounded-xl font-semibold hover:bg-white/10 transition"
          >
            See Examples
          </a>
        </div>

        <div className="md:hidden flex flex-wrap justify-center gap-2 text-sm text-neutral-300">
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">
            Mobile-friendly
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">
            Easy to contact
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">
            Clean design
          </span>
        </div>

        <div className="hidden md:grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          <div className="border border-white/10 bg-white/5 rounded-2xl p-5 text-left">
            <h3 className="font-semibold mb-2">Mobile-friendly</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Designed to look clean on phones, tablets, and laptops.
            </p>
          </div>

          <div className="border border-white/10 bg-white/5 rounded-2xl p-5 text-left">
            <h3 className="font-semibold mb-2">Clear contact flow</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Customers can quickly find your phone, email, location, and links.
            </p>
          </div>

          <div className="border border-white/10 bg-white/5 rounded-2xl p-5 text-left">
            <h3 className="font-semibold mb-2">Clean business image</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              A website that makes the business look serious, modern, and easy
              to trust.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;    