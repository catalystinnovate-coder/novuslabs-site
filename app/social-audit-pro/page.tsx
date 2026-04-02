import Nav from "../components/Nav";
import SocialAuditWaitlistForm from "../components/SocialAuditWaitlistForm";

const marqueeStats = [
  "Built for marketing agencies",
  "AI-generated outreach copy",
  "White-label widget",
  "Scored leads, not just contacts",
  "Multi-platform analysis",
  "Built for marketing agencies",
  "AI-generated outreach copy",
  "White-label widget",
  "Scored leads, not just contacts",
  "Multi-platform analysis",
];

const steps = [
  {
    number: "01",
    title: "Embed",
    description:
      "Add your white-label audit widget to your website or share a direct link with prospects.",
  },
  {
    number: "02",
    title: "Prospect audits",
    description:
      "They self-audit their social media. Our AI scores their performance across all platforms.",
  },
  {
    number: "03",
    title: "You close",
    description:
      "You receive a scored lead with AI-generated outreach copy — personalised and ready to send.",
  },
];

const features = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M7 12h10M7 8h10M7 16h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "White-label widget",
    description: "Fully branded with your agency's logo and colours. Your prospects never see our name.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "AI scoring engine",
    description: "4-pillar scoring across Content, Engagement, Growth and Strategy — for every audit.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "AI outreach copy",
    description: "Personalised outreach copy generated for every lead. Open the email, paste, send.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M3 3h18v18H3zM3 9h18M9 21V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Lead dashboard",
    description: "All leads scored and ranked by opportunity size. Know exactly who to call first.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "Multi-platform",
    description: "Instagram, Facebook, LinkedIn, TikTok and YouTube — all in a single audit.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <polyline points="14,2 14,8 20,8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="16" y1="13" x2="8" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="16" y1="17" x2="8" y2="17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "PDF reports",
    description: "Exportable audit reports for client presentations. Branded, polished, one click.",
  },
];

const pricingTiers = [
  {
    name: "Starter",
    price: "$29",
    period: "/mo",
    description: "For agencies just getting started with lead gen.",
    features: [
      "50 audits/month",
      "Basic performance score",
      "Email support",
    ],
    cta: "Join Waitlist",
    featured: false,
  },
  {
    name: "Professional",
    price: "$149",
    period: "/mo",
    description: "For growing agencies ready to scale.",
    badge: "Most Popular",
    features: [
      "500 audits/month",
      "Full AI strategic reports",
      "Industry benchmarking",
      "White-label widget",
      "PDF export",
    ],
    cta: "Join Waitlist",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "$399",
    period: "/mo",
    description: "For high-volume agencies with custom needs.",
    features: [
      "Unlimited audits",
      "Custom scoring weights",
      "API access",
      "Custom domain",
      "Dedicated support",
    ],
    cta: "Join Waitlist",
    featured: false,
  },
];

export default function SocialAuditProPage() {
  return (
    <>
      <Nav light backHref="/" backLabel="← Back to Novus Labs" />

      {/* ─── HERO ─── */}
      <section className="relative min-h-screen bg-[#fafafa] flex flex-col items-center justify-center text-center px-6 overflow-hidden pt-16">
        {/* Purple radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(ellipse at center, rgba(99,102,241,0.08) 0%, rgba(139,92,246,0.04) 50%, transparent 70%)" }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-indigo-400/40 to-transparent" />

        <div className="relative z-10 flex flex-col items-center gap-7 max-w-3xl">
          {/* Logo */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/social-audit-logo.png"
            alt="Social Audit Pro"
            width={180}
            className="object-contain"
          />

          <div className="flex flex-col gap-4">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#0f0f0f] leading-[1.0] tracking-tight">
              Turn social media audits into{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
              >
                agency revenue.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-zinc-500 max-w-2xl mx-auto leading-relaxed">
              Social Audit Pro gives marketing agencies a white-label audit
              engine that generates qualified leads automatically. Your prospects
              self-audit, you get scored leads with AI outreach copy — ready to
              close.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <a
              href="#waitlist"
              className="inline-flex items-center gap-2 text-white font-semibold px-7 py-3.5 rounded-full transition-opacity hover:opacity-90 text-sm"
              style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
            >
              Join the Waitlist
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a
              href="https://audit.novuslabs.co"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-zinc-200 hover:border-zinc-300 bg-white text-zinc-700 font-semibold px-7 py-3.5 rounded-full transition-colors text-sm"
            >
              See it in action
            </a>
          </div>
        </div>
      </section>

      {/* ─── SOCIAL PROOF BAR ─── */}
      <section className="bg-[#f3f4f6] border-y border-zinc-200 py-5 overflow-hidden">
        <div className="flex overflow-hidden">
          <div className="animate-marquee">
            {[...marqueeStats, ...marqueeStats].map((stat, i) => (
              <div key={i} className="flex items-center gap-3 px-8 whitespace-nowrap">
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
                />
                <span className="text-zinc-500 text-sm font-medium">{stat}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span
              className="text-sm font-semibold uppercase tracking-wider bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
            >
              How it works
            </span>
            <h2 className="text-4xl font-extrabold text-[#0f0f0f] mt-3 tracking-tight">
              Three steps to a closed deal
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div
                key={step.number}
                className="relative bg-[#fafafa] rounded-2xl p-8 border border-zinc-100 flex flex-col gap-4"
              >
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 -right-4 z-10">
                    <svg width="32" height="16" viewBox="0 0 32 16" fill="none">
                      <path d="M0 8h28M22 2l6 6-6 6" stroke="#6366f1" strokeOpacity="0.3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
                <span
                  className="text-5xl font-black leading-none bg-clip-text text-transparent"
                  style={{ backgroundImage: "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.2))" }}
                >
                  {step.number}
                </span>
                <h3 className="text-xl font-bold text-[#0f0f0f]">{step.title}</h3>
                <p className="text-zinc-500 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section className="bg-[#fafafa] py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span
              className="text-sm font-semibold uppercase tracking-wider bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
            >
              Features
            </span>
            <h2 className="text-4xl font-extrabold text-[#0f0f0f] mt-3 tracking-tight">
              Everything your agency needs
            </h2>
            <p className="text-zinc-500 mt-4 max-w-md mx-auto">
              Built for agencies that want to close more clients, not just collect data.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-2xl p-6 border border-zinc-100 flex flex-col gap-4 hover:border-indigo-100 hover:shadow-sm transition-all"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-indigo-600"
                  style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.08), rgba(139,92,246,0.08))" }}
                >
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-bold text-[#0f0f0f] mb-1">{feature.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PRICING ─── */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span
              className="text-sm font-semibold uppercase tracking-wider bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
            >
              Pricing
            </span>
            <h2 className="text-4xl font-extrabold text-[#0f0f0f] mt-3 tracking-tight">
              Simple, transparent pricing
            </h2>
            <p className="text-zinc-500 mt-4 max-w-sm mx-auto">
              All plans include a 14-day free trial. No credit card required.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 items-start">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-2xl p-8 flex flex-col gap-6 ${
                  tier.featured
                    ? "border-2 border-indigo-400 shadow-lg shadow-indigo-100"
                    : "border border-zinc-200"
                }`}
              >
                {tier.badge && (
                  <div
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-white text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap"
                    style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
                  >
                    {tier.badge}
                  </div>
                )}

                <div>
                  <h3 className="font-bold text-[#0f0f0f] text-lg">{tier.name}</h3>
                  <p className="text-zinc-400 text-sm mt-1">{tier.description}</p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-[#0f0f0f]">{tier.price}</span>
                  <span className="text-zinc-400 text-sm">{tier.period}</span>
                </div>

                <ul className="flex flex-col gap-2.5">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5">
                      <span
                        className="flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center"
                        style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.12), rgba(139,92,246,0.12))" }}
                      >
                        <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                          <path d="M1 4l2 2 4-4" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                      <span className="text-zinc-600 text-sm">{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#waitlist"
                  className={`inline-flex items-center justify-center font-semibold text-sm px-6 py-3 rounded-full transition-all ${
                    tier.featured
                      ? "text-white hover:opacity-90"
                      : "border border-zinc-200 hover:border-indigo-200 text-zinc-700 hover:text-indigo-600"
                  }`}
                  style={tier.featured ? { background: "linear-gradient(135deg, #6366f1, #8b5cf6)" } : {}}
                >
                  {tier.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WAITLIST ─── */}
      <section
        id="waitlist"
        className="py-24 px-6 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
      >
        {/* Subtle dot overlay */}
        <div className="absolute inset-0 dot-grid opacity-20" />

        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center text-center gap-8">
          <div className="flex flex-col gap-4">
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-white text-sm font-medium w-fit mx-auto">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              Selective early access
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
              Early access for agencies.
            </h2>
            <p className="text-white/70 text-lg max-w-md mx-auto leading-relaxed">
              We&apos;re onboarding select agencies. Join the waitlist and get{" "}
              <span className="text-white font-semibold">60 days free</span>{" "}
              on the Professional plan.
            </p>
          </div>

          <SocialAuditWaitlistForm />
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="bg-dark border-t border-white/5 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 pb-12 border-b border-white/5">
            <div className="flex flex-col gap-4">
              <a href="/" className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-md bg-brand flex items-center justify-center">
                  <span className="text-white font-black text-sm leading-none">N</span>
                </span>
                <span className="text-white font-bold text-lg tracking-tight">Novus Labs</span>
              </a>
              <p className="text-white/40 text-sm leading-relaxed max-w-xs">
                Intelligence tools for the modern business.
              </p>
              <div className="flex items-center gap-3">
                {[
                  { label: "X (Twitter)", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
                  { label: "LinkedIn", path: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z" },
                ].map((s) => (
                  <a key={s.label} href="#" aria-label={s.label}
                    className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-white/50">
                      <path d={s.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="text-white font-semibold text-sm">Products</h4>
              <nav className="flex flex-col gap-3">
                {[
                  { label: "FinBox", href: "/#products" },
                  { label: "Social Audit Pro", href: "/social-audit-pro" },
                ].map((link) => (
                  <a key={link.label} href={link.href}
                    className="text-white/40 hover:text-white/70 text-sm transition-colors">
                    {link.label}
                  </a>
                ))}
              </nav>

              <h4 className="text-white font-semibold text-sm mt-2">Company</h4>
              <nav className="flex flex-col gap-3">
                {[
                  { label: "Terms", href: "/terms" },
                  { label: "Privacy", href: "/privacy" },
                  { label: "Contact", href: "mailto:support@novuslabs.co" },
                ].map((link) => (
                  <a key={link.label} href={link.href}
                    className="text-white/40 hover:text-white/70 text-sm transition-colors">
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="text-white font-semibold text-sm">Get in touch</h4>
              <a href="mailto:support@novuslabs.co"
                className="text-brand hover:text-brand-light text-sm font-medium transition-colors">
                support@novuslabs.co
              </a>
              <p className="text-white/30 text-xs leading-relaxed">
                We&apos;re a small team. We read every email.
              </p>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/25 text-xs">
              © 2026 Novus Labs (Catalyst Innovation Solutions). All rights reserved.
            </p>
            <p className="text-white/20 text-xs">Made in South Africa 🇿🇦</p>
          </div>
        </div>
      </footer>
    </>
  );
}
