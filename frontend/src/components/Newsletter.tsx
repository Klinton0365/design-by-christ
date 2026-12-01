"use client";

import { useState, type FormEvent } from "react";
import { ApiError, subscribeNewsletter } from "@/lib/api";
import AnimatedText from "@/components/AnimatedText";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "error">("idle");
  const [successMessage, setSuccessMessage] = useState("Thanks for subscribing!");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("pending");
    setError(null);

    try {
      await subscribeNewsletter(email);
      setSuccessMessage("Thanks for subscribing!");
      setStatus("success");
    } catch (err) {
      if (err instanceof ApiError && err.errors?.email) {
        setSuccessMessage("You're already on the list — thank you!");
        setStatus("success");
        return;
      }
      setStatus("error");
      setError(
        err instanceof ApiError ? err.message : "Something went wrong. Please try again."
      );
    }
  }

  return (
    <section className="mx-auto max-w-[1200px] px-4 pb-14 sm:px-6 sm:pb-20">
      <div className="glow-gold flex flex-col items-center gap-7 rounded-[34px] bg-dark px-5 py-12 text-center sm:rounded-[50px] sm:px-12 sm:py-16 lg:rounded-[70px] lg:px-24 lg:py-20">
        <div className="flex flex-col items-center gap-3">
          <AnimatedText as="h2" className="font-heading text-[clamp(2rem,6vw,3.125rem)] leading-tight text-white">
            Stay in the Loop
          </AnimatedText>
          <AnimatedText as="p" className="max-w-[450px] font-body text-[16px] text-white sm:text-[20px] lg:text-[22px]">
            New projects, design notes, and the occasional offer — straight to your inbox.
          </AnimatedText>
        </div>

        {status === "success" ? (
          <p className="font-body text-[18px] font-semibold text-gold">{successMessage}</p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex w-full max-w-[480px] flex-col gap-3 sm:flex-row"
          >
            <label className="flex-1">
              <span className="sr-only">Email address</span>
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full min-w-0 rounded-[16px] border border-white/20 bg-white/5 px-4 py-4 font-body text-[15px] text-white placeholder:text-white/50 focus:border-gold focus:outline-none sm:rounded-[18px] sm:px-6 sm:text-[16px]"
              />
            </label>
            <button
              type="submit"
              disabled={status === "pending"}
              className="inline-flex w-full items-center justify-center rounded-[16px] bg-gold px-6 py-4 font-body text-[15px] font-semibold text-white glow-gold transition-opacity hover:opacity-90 disabled:opacity-60 sm:w-auto sm:rounded-[18px] sm:px-8 sm:text-[16px]"
            >
              {status === "pending" ? "Subscribing…" : "Subscribe"}
            </button>
          </form>
        )}

        {status === "error" && (
          <p className="font-body text-[15px] text-red-300">{error}</p>
        )}
      </div>
    </section>
  );
}
