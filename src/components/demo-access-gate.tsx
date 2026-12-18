"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, KeyRound, LockKeyhole } from "lucide-react";

export function DemoAccessGate() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/demo-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        setError(result.error ?? "Access could not be verified.");
        return;
      }

      window.location.reload();
    } catch {
      setError("Access could not be verified. Check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="fixed inset-0 z-[200] flex min-h-dvh items-center justify-center overflow-y-auto bg-[#071c12] px-4 py-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(45,138,94,0.28),transparent_35%),radial-gradient(circle_at_90%_90%,rgba(201,162,39,0.16),transparent_35%)]" />

      <section
        aria-labelledby="demo-access-title"
        className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-white/10 bg-white shadow-[0_30px_90px_rgba(0,0,0,0.45)]"
      >
        <div className="bg-aheers-green-dark px-7 pb-7 pt-8 text-white sm:px-9">
          <div className="mb-6 flex items-center justify-between">
            <span className="font-display text-2xl font-semibold">Aheers</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white/85">
              <LockKeyhole className="h-3.5 w-3.5" />
              Private demo
            </span>
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-aheers-gold">
            Demo access
          </p>
          <h1 id="demo-access-title" className="mt-2 font-display text-3xl font-semibold">
            Sorry, this demo session has ended.
          </h1>
          <p className="mt-3 text-sm leading-6 text-white/70">
            Contact the developer for an access code to explore the complete Aheers demo.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 px-7 py-7 sm:px-9 sm:py-8">
          <div>
            <label htmlFor="demo-code" className="text-sm font-semibold text-aheers-charcoal">
              Access code
            </label>
            <div className="relative mt-2">
              <KeyRound
                aria-hidden="true"
                className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-aheers-green"
              />
              <input
                id="demo-code"
                autoComplete="one-time-code"
                autoFocus
                inputMode="numeric"
                maxLength={12}
                onChange={(event) => {
                  setCode(event.target.value);
                  setError("");
                }}
                placeholder="Enter your code"
                required
                type="password"
                value={code}
                className="w-full py-3.5 pl-12 pr-4 text-base tracking-[0.2em]"
              />
            </div>
          </div>

          {error ? (
            <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          ) : null}

          <button
            className="btn-primary w-full py-3.5 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isSubmitting || !code.trim()}
            type="submit"
          >
            {isSubmitting ? "Checking access…" : "Access the demo"}
            {!isSubmitting ? <ArrowRight className="h-4 w-4" /> : null}
          </button>
          <p className="text-center text-xs leading-5 text-gray-500">
            Access is limited to approved demo viewers.
          </p>
        </form>
      </section>
    </main>
  );
}
