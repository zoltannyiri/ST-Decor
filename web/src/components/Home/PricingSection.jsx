const plans = [
  {
    name: "Csoportos workshop",
    price: "35 000 Ft",
    cta: "Kezdés",
    highlighted: false,
  },
  {
    name: "Privát workshop",
    price: "39 900 Ft",
    cta: "Választom",
    highlighted: false,
  },
  {
    name: "Ajándékutalvány",
    price: "35 900 Ft",
    cta: "Választom",
    highlighted: false,
  },
  {
    name: "Felnőttképzés Oroszlányban és Székesfehérváron",
    price: "269 000 Ft",
    cta: "Kapcsolatfelvétel",
    highlighted: false,
  },
];

export function PricingSection() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
          Árak és csomagok
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
        {plans.map((plan, index) => (
          <div
            key={plan.name}
            className={`group flex flex-col justify-between rounded-3xl border p-7 transition-all duration-200 ${
              plan.highlighted
                ? "border-zinc-900 bg-zinc-900 text-white shadow-xl shadow-zinc-900/15"
                : "border-zinc-200 bg-white text-zinc-900 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-lg hover:shadow-zinc-200/60"
            }`}
          >
            <div>
              <span className="text-xs font-medium tracking-widest text-zinc-400">
                0{index + 1}
              </span>
              <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight">
                {plan.name}
              </h3>
            </div>

            <div
              className={`mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-6 ${
                plan.highlighted ? "border-zinc-800" : "border-zinc-100"
              }`}
            >
              <span className="text-2xl font-bold tracking-tight tabular-nums sm:text-3xl">
                {plan.price}
              </span>

              {plan.cta && (
                <button
                  type="button"
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition ${
                    plan.highlighted
                      ? "bg-white text-zinc-900 hover:bg-zinc-100"
                      : "bg-zinc-900 text-white hover:bg-zinc-700"
                  }`}
                >
                  <span>{plan.cta}</span>
                  <svg
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              )}
            </div>
          </div>
        ))}

        {/* 5. kiemelt, teljes szélességű kártya */}
        <div className="group flex flex-col justify-between gap-8 rounded-3xl border border-zinc-900 bg-zinc-900 p-7 text-white shadow-xl shadow-zinc-900/10 md:col-span-2 md:flex-row md:items-center md:p-8">
          <div className="max-w-xl">
            <span className="text-xs font-medium tracking-widest text-zinc-400">
              05
            </span>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">
              Dekorfal
            </h3>
            <p className="mt-1 text-sm font-medium text-zinc-300">
              Minden munka egyedi árajánlatot kap.
            </p>

            <div className="mt-5 flex items-start gap-2.5 border-t border-zinc-800 pt-5 text-sm leading-relaxed text-zinc-400">
              <svg
                className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.976.544l.062.029.018.008.006.003zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z"
                  clipRule="evenodd"
                />
              </svg>
              <p>
                A dekorfal-kivitelezés szolgáltatási területe: Oroszlány és
                100 km-es körzete, többek között Tatabánya, Székesfehérvár, Győr
                és Budapest. A kiszállás díja a távolságtól függ, az árajánlat
                tartalmazza.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-4 border-t border-zinc-800 pt-6 md:items-end md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <div className="md:text-right">
              {/* <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                Irányár
              </span> */}
              <p className="mt-1 text-2xl font-bold tracking-tight tabular-nums sm:text-3xl">
                8-30 000 Ft
                <span className="text-base font-normal text-zinc-400">/m²</span>
              </p>
            </div>

            <button
              type="button"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 transition hover:bg-zinc-200"
            >
              <span>Árajánlatkérés</span>
              <svg
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PricingSection;
