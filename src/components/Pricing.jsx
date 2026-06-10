import { pricing } from "../data/pricing";

function Pricing() {
  return (
    <section id="pricing" className="bg-neutral-950 text-white px-5 py-16 md:px-6 md:py-24">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-sm uppercase tracking-[0.35em] text-neutral-400">
            Pricing
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {pricing.map((plan, index) => {
            const isHighlighted = index === 1;

            return (
              <article
                key={plan.name}
                className={`rounded-3xl p-6 md:p-8 border transition ${
                  isHighlighted
                    ? "bg-white text-black border-white"
                    : "bg-white/5 text-white border-white/10 hover:bg-white/10 hover:border-white/20"
                }`}
              >
                {isHighlighted && (
                  <p className="w-fit text-xs uppercase tracking-widest bg-black text-white px-3 py-1 rounded-full mb-5">
                    Most Useful
                  </p>
                )}

                <h3 className="text-2xl font-semibold mb-3">{plan.name}</h3>

                <p className="text-3xl md:text-4xl font-bold mb-4">{plan.price}</p>

                <p
                  className={`leading-relaxed mb-6 ${
                    isHighlighted ? "text-neutral-700" : "text-neutral-300"
                  }`}
                >
                  {plan.description}
                </p>

                <div className="grid sm:grid-cols-2 gap-3">
                  {plan.features.map((feature) => (
                    <div
                      key={feature}
                      className={`rounded-xl px-4 py-3 text-sm leading-snug border ${
                        isHighlighted
                          ? "border-black/10 bg-black/5 text-neutral-800"
                          : "border-white/10 bg-white/5 text-neutral-300"
                      }`}
                    >
                      <span className="font-semibold">✓</span> {feature}
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-xl font-semibold mb-3">Need something bigger?</h3>

          <p className="text-neutral-300 leading-relaxed">
            Extra pages, online stores, payment systems, full booking systems,
            dashboards, login systems, or custom features are quoted separately.
          </p>

          <p className="text-neutral-400 text-sm mt-4">
            Basic hosting setup is included. Domain name and any paid hosting
            costs are separate if needed.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Pricing;