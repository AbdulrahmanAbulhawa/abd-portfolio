function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-neutral-900 text-white px-5 py-16 md:px-6 md:py-24"
    >
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-sm uppercase tracking-widest text-neutral-400 mb-3">
          Contact
        </p>

        <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-8">
          Need a website for your business?
        </h2>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=abdulrahmantabulhawa@gmail.com"
  target="_blank"
  rel="noreferrer"
  className="w-full sm:w-auto inline-flex justify-center bg-white text-black px-7 py-3 rounded-xl font-semibold hover:bg-neutral-200 transition"
>
  Email Me
</a>

          <a
            href="tel:+962792374687"
            className="w-full sm:w-auto inline-flex justify-center border border-white/20 text-white px-7 py-3 rounded-xl font-semibold hover:bg-white/10 transition"
          >
            Call Me
          </a>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 text-neutral-400 text-sm">
          <a
            href="mailto:abdulrahmantabulhawa@gmail.com"
            className="hover:text-white transition"
          >
            abdulrahmantabulhawa@gmail.com
          </a>

          <span className="hidden sm:block text-neutral-600">•</span>

          <a href="tel:+962792374687" className="hover:text-white transition">
            +962 79 237 4687
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;