import { useState } from "react";

const MAX_LENGTH = 1000;
const INITIAL_FORM = { name: "", email: "", message: "" };

export default function SimpleContactForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle"); // "idle" | "sending" | "sent" | "error"
  const [error, setError] = useState("");
  const [sentTo, setSentTo] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setError("Kérlek, tölts ki minden mezőt.");
      setStatus("error");
      return;
    }

    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("Sikertelen küldés.");
      }

      setSentTo({ name: payload.name, email: payload.email });
      setForm(INITIAL_FORM);
      setStatus("sent");
    } catch {
      setError("Nem sikerült elküldeni az üzenetet. Próbáld újra később, vagy írj emailt!");
      setStatus("error");
    }
  };

  const handleReset = () => {
    setSentTo(null);
    setError("");
    setStatus("idle");
  };

  const isSending = status === "sending";
  const remaining = MAX_LENGTH - form.message.length;

  return (
    <section
      id="contact-simple"
      aria-labelledby="contact-title"
      className="px-4 py-16 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-xl">
        <div className="text-center">
          <h1 id="contact-title" className="text-4xl font-bold text-gray-900">
            Alkossunk együtt valami különlegeset!
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Van egy elképzelésed? Beszéljük át, hogyan varázsolhatunk belőle egy igazán egyedi dekorfalat!
          </p>
        </div>

        {status === "sent" && sentTo ? (
          <div className="mt-12 flex flex-col items-center rounded-3xl bg-neutral-100 p-8 text-center sm:p-10">
            <span className="flex size-11 items-center justify-center rounded-xl bg-green-50 text-green-700 ring-1 ring-green-600/20 ring-inset">
              <svg
                className="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                <path d="m16 19 2 2 4-4" />
              </svg>
            </span>
            <h2 className="mt-6 text-xl font-semibold tracking-tight text-neutral-950">
              Üzenet elküldve
            </h2>
            <p className="mt-2 max-w-sm text-sm text-neutral-600">
              Köszönjük, {sentTo.name}! Hamarosan válaszolunk a(z){" "}
              <span className="font-medium break-all text-neutral-950">
                {sentTo.email}
              </span>{" "}
              címre.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-6 inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-950"
            >
              <svg
                className="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m12 19-7-7 7-7" />
                <path d="M19 12H5" />
              </svg>
              Új üzenet küldése
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-12 grid gap-y-5">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-sm font-medium text-neutral-950"
              >
                Név
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Teljes neved"
                className="block h-10 w-full rounded-lg border border-neutral-200 bg-neutral-100 px-3 text-sm text-neutral-950 placeholder:text-neutral-500 hover:border-neutral-300 focus:border-zinc-950 focus:outline-none focus:ring-1 focus:ring-zinc-950"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-sm font-medium text-neutral-950"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="pelda@gmail.com"
                className="block h-10 w-full rounded-lg border border-neutral-200 bg-neutral-100 px-3 text-sm text-neutral-950 placeholder:text-neutral-500 hover:border-neutral-300 focus:border-zinc-950 focus:outline-none focus:ring-1 focus:ring-zinc-950"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-sm font-medium text-neutral-950"
              >
                Üzenet
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                maxLength={MAX_LENGTH}
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Írd le röviden az elképzelésed..."
                className="block w-full resize-y rounded-lg border border-neutral-200 bg-neutral-100 px-3 py-2 text-sm text-neutral-950 placeholder:text-neutral-500 hover:border-neutral-300 focus:border-zinc-950 focus:outline-none focus:ring-1 focus:ring-zinc-950"
              />
              <p className="mt-1.5 text-right text-xs text-neutral-500 tabular-nums">
                {remaining} karakter maradt
              </p>
            </div>

            {error && (
              <p role="alert" className="text-sm text-red-700">
                {error}
              </p>
            )}

            <div className="pt-1">
              <button
                type="submit"
                disabled={isSending}
                className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-zinc-950 px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSending && (
                  <svg
                    className="size-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                  </svg>
                )}
                <span>{isSending ? "Küldés..." : "Üzenet küldése"}</span>
              </button>

              <p className="mt-6 text-center text-sm text-neutral-600">
                Inkább emailt írnál?{" "}
                <a
                  href="mailto:info@stdecor.hu"
                  className="font-medium text-zinc-950 underline decoration-zinc-950/30 underline-offset-4 hover:decoration-current"
                >
                  info@stdecor.hu
                </a>
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
