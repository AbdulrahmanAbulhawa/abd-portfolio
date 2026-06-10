import { services } from "../data/services";

function Services() {
  return (
    <section id="services" className="bg-neutral-950 text-white px-5 py-16 md:px-6 md:py-24">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm uppercase tracking-widest text-neutral-400 mb-8">
          Site essentials
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="group border border-white/10 bg-white/5 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition"
            >
              <div className="w-11 h-11 rounded-xl bg-white text-black flex items-center justify-center font-bold mb-6">
                {String(index + 1).padStart(2, "0")}
              </div>

              <h3 className="text-xl font-semibold mb-3 group-hover:text-white">
                {service.title}
              </h3>

              <p className="text-neutral-300 leading-relaxed">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;