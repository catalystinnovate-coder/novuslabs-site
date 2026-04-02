"use client";

import { useState } from "react";

export default function SocialAuditWaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    setError("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, product: "social-audit-pro" }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong");
      }

      setStatus("success");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-3">
        <div className="flex items-center gap-3 bg-white/10 border border-white/20 rounded-2xl px-6 py-4">
          <span className="text-white text-xl">✓</span>
          <p className="text-white font-semibold">You&apos;re on the list! We&apos;ll be in touch soon.</p>
        </div>
        <p className="text-white/50 text-sm">No spam. Unsubscribe anytime.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3 w-full max-w-md">
      <form onSubmit={handleSubmit} className="flex w-full gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@agency.com"
          required
          className="flex-1 bg-white/10 border border-white/20 rounded-full px-5 py-3 text-white placeholder-white/40 text-sm focus:outline-none focus:border-white/50 transition-colors"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="bg-white hover:bg-white/90 disabled:opacity-60 text-indigo-600 font-semibold text-sm px-6 py-3 rounded-full transition-colors whitespace-nowrap cursor-pointer"
        >
          {status === "loading" ? "Joining..." : "Join Waitlist"}
        </button>
      </form>
      {error && <p className="text-red-300 text-sm">{error}</p>}
      <p className="text-white/40 text-xs">No spam. Unsubscribe anytime.</p>
    </div>
  );
}
