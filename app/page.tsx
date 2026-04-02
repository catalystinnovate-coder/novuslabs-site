import Nav from "./components/Nav";
import WaitlistForm from "./components/WaitlistForm";
import FAQ from "./components/FAQ";

const stats = [
  "500+ businesses on the waitlist",
  "Built for SA & global markets",
  "Free to start",
  "SARS-compliant logbook",
  "500+ businesses on the waitlist",
  "Built for SA & global markets",
  "Free to start",
  "SARS-compliant logbook",
];

const features = [
  "AI-powered receipt scanning (OCR)",
  "SARS-compliant travel logbook",
  "QuickBooks, Xero & Sage integrations",
  "Accountant portal",
  "Gmail import",
  "PDF & ZIP export for tax season",
];

const steps = [
  {
    number: "01",
    title: "Capture",
    description:
      "Upload or photograph your financial documents — invoices, receipts, slips and travel logs.",
  },
  {
    number: "02",
    title: "Organise",
    description:
      "AI extracts and categorises everything automatically. Structured, searchable, always ready.",
  },
  {
    number: "03",
    title: "Export",
    description:
      "Share with your accountant or sync directly to your accounting software in one click.",
  },
];

function FinBoxMockup() {
  return (
    <div className="relative w-full max-w-sm mx-auto">
      <div className="absolute inset-0 bg-brand/10 blur-3xl rounded-3xl" />
      <div className="relative bg-[#111] border border-white/8 rounded-2xl overflow-hidden shadow-2xl">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
          </div>
          <span className="flex-1 text-center text-white/20 text-xs">FinBox — Financial Inbox</span>
        </div>

        <div className="p-4 flex flex-col gap-3">
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Documents", value: "142" },
              { label: "This month", value: "R 48k" },
              { label: "Pending", value: "3" },
            ].map((item) => (
              <div key={item.label} className="bg-white/4 rounded-xl p-3">
                <p className="text-white/40 text-[10px] mb-1">{item.label}</p>
                <p className="text-white font-bold text-base">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-1.5">
            <p className="text-white/30 text-[10px] uppercase tracking-wider px-1">Recent</p>
            {[
              { name: "Uber Eats Receipt", type: "Receipt", amount: "R 185", status: "Logged" },
              { name: "Woolworths Invoice", type: "Invoice", amount: "R 1,240", status: "Logged" },
              { name: "Cape Town Trip", type: "Travel", amount: "320 km", status: "Logged" },
              { name: "AWS Invoice", type: "Invoice", amount: "R 890", status: "Pending" },
            ].map((doc) => (
              <div
                key={doc.name}
                className="flex items-center justify-between bg-white/3 rounded-xl px-3 py-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-brand/15 flex items-center justify-center">
                    <span className="text-brand text-[10px] font-bold">
                      {doc.type[0]}
                    </span>
                  </div>
                  <div>
                    <p className="text-white text-xs font-medium leading-none mb-0.5">
                      {doc.name}
                    </p>
                    <p className="text-white/30 text-[10px]">{doc.type}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-0.5">
                  <span className="text-white text-xs font-semibold">{doc.amount}</span>
                  <span
                    className={`text-[10px] font-medium ${
                      doc.status === "Logged" ? "text-emerald-400" : "text-amber-400"
                    }`}
                  >
                    {doc.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="w-full bg-brand/90 text-white text-xs font-semibold py-2.5 rounded-xl text-center">
            + Add Document
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Nav />

      {/* ─── HERO ─── */}
      <section className="relative min-h-screen bg-dark flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-60" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-brand/60 to-transparent" />

        <div className="relative z-10 flex flex-col items-center gap-6 max-w-4xl">
          <div className="inline-flex items-center gap-2 bg-brand/10 border border-brand/20 rounded-full px-4 py-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
            <span className="text-brand text-sm font-medium">Now in beta · 500+ on the waitlist</span>
          </div>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold text-white leading-[0.95] tracking-tight">
            Business intelligence,{" "}
            <span className="text-brand">built for you.</span>
          </h1>

          <p className="text-lg sm:text-xl text-white/50 max-w-2xl leading-relaxed font-medium">
            Novus Labs builds tools that give founders, freelancers and growing
            businesses the financial clarity they deserve.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <a
              href="#waitlist"
              className="inline-flex items-center gap-2 bg-brand hover:bg-brand-light text-white font-semibold px-7 py-3.5 rounded-full transition-colors text-sm"
            >
              Join the FinBox Waitlist
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a
              href="#products"
              className="inline-flex items-center gap-2 border border-white/15 hover:border-white/30 text-white font-semibold px-7 py-3.5 rounded-full transition-colors text-sm"
            >
              See our products
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent" />
          <div className="w-4 h-6 border border-white/15 rounded-full flex justify-center pt-1">
            <div className="w-0.5 h-2 bg-white/30 rounded-full" />
          </div>
        </div>
      </section>

      {/* ─── SOCIAL PROOF BAR ─── */}
      <section className="bg-dark-2 border-y border-white/5 py-5 overflow-hidden">
        <div className="flex overflow-hidden">
          <div className="animate-marquee">
            {[...stats, ...stats].map((stat, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-8 whitespace-nowrap"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-brand flex-shrink-0" />
                <span className="text-white/60 text-sm font-medium">{stat}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FINBOX FEATURE SECTION ─── */}
      <section id="about" className="bg-white py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col gap-6">
            <div className="inline-flex">
              <span className="bg-brand/8 text-brand text-xs font-semibold px-3 py-1.5 rounded-full uppercase tracking-wider">
                Our flagship product
              </span>
            </div>

            <div>
              <h2 className="text-6xl font-extrabold text-brand leading-none tracking-tight">
                FinBox
              </h2>
              <p className="text-2xl font-bold text-zinc-900 mt-2 leading-tight">
                The financial inbox for modern SA businesses.
              </p>
            </div>

            <p className="text-zinc-500 text-lg leading-relaxed">
              Capture invoices, receipts and slips. Log business travel.
              Connect your accounting software. All in one place — built for
              SARS, not HMRC.
            </p>

            <ul className="flex flex-col gap-3">
              {features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-brand/10 flex items-center justify-center">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  <span className="text-zinc-700 font-medium text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <a
              href="#waitlist"
              className="inline-flex items-center gap-2 bg-brand hover:bg-brand-light text-white font-semibold px-7 py-3.5 rounded-full transition-colors text-sm w-fit"
            >
              Join the FinBox Waitlist
            </a>
          </div>

          <div className="flex justify-center items-center">
            <FinBoxMockup />
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="bg-surface py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-brand text-sm font-semibold uppercase tracking-wider">
              How it works
            </span>
            <h2 className="text-4xl font-extrabold text-zinc-900 mt-3 tracking-tight">
              From chaos to clarity in 3 steps
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div
                key={step.number}
                className="relative bg-white rounded-2xl p-8 border border-zinc-100 flex flex-col gap-4"
              >
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 -right-4 z-10">
                    <svg width="32" height="16" viewBox="0 0 32 16" fill="none">
                      <path d="M0 8h28M22 2l6 6-6 6" stroke="#EA580C" strokeOpacity="0.3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
                <span className="text-5xl font-black text-brand/15 leading-none">
                  {step.number}
                </span>
                <h3 className="text-xl font-bold text-zinc-900">{step.title}</h3>
                <p className="text-zinc-500 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PRODUCTS ─── */}
      <section id="products" className="bg-white py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-brand text-sm font-semibold uppercase tracking-wider">
              Our portfolio
            </span>
            <h2 className="text-4xl font-extrabold text-zinc-900 mt-3 tracking-tight">
              What we&apos;re building
            </h2>
            <p className="text-zinc-500 mt-4 max-w-md mx-auto">
              Focused tools for real business problems. No bloat, no fluff.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative border-2 border-brand/30 bg-gradient-to-br from-brand/3 to-transparent rounded-2xl p-8 flex flex-col gap-6">
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-2">
                  <span className="inline-flex bg-brand text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide w-fit">
                    Flagship Product
                  </span>
                  <h3 className="text-3xl font-extrabold text-zinc-900">FinBox</h3>
                </div>
                <div className="w-12 h-12 bg-brand/10 rounded-xl flex items-center justify-center">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <polyline points="14,2 14,8 20,8" stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <line x1="16" y1="13" x2="8" y2="13" stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round"/>
                    <line x1="16" y1="17" x2="8" y2="17" stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
              </div>

              <p className="text-zinc-600 leading-relaxed">
                The financial inbox for modern SA businesses. Capture invoices,
                receipts and slips. Log business travel. Connect your accounting
                software. Built for SARS.
              </p>

              <div className="flex flex-wrap gap-2">
                {["OCR scanning", "Travel logbook", "SARS-compliant", "Free plan"].map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium text-brand bg-brand/8 px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href="#waitlist"
                className="inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-light text-white font-semibold px-6 py-3 rounded-full transition-colors text-sm w-full"
              >
                Join Waitlist — It&apos;s Free
              </a>
            </div>

            <div className="border border-zinc-200 rounded-2xl p-8 flex flex-col gap-6">
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-2">
                  <span className="inline-flex bg-zinc-100 text-zinc-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide w-fit">
                    For Agencies
                  </span>
                  <h3 className="text-3xl font-extrabold text-zinc-900">
                    Social Audit Pro
                  </h3>
                </div>
                <div className="w-12 h-12 bg-zinc-100 rounded-xl flex items-center justify-center">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M18 20V10M12 20V4M6 20v-6" stroke="#71717A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>

              <p className="text-zinc-600 leading-relaxed">
                AI-powered social media audits for marketing agencies. Generate
                comprehensive client reports in minutes — not hours. Analyse
                performance, benchmark competitors, and deliver polished audits
                automatically.
              </p>

              <div className="flex flex-wrap gap-2">
                {["AI reports", "Competitor analysis", "Client-ready", "Multi-platform"].map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium text-zinc-500 bg-zinc-100 px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href="https://audit.novuslabs.co"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 text-zinc-700 font-semibold px-6 py-3 rounded-full transition-colors text-sm w-full"
              >
                Learn More
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── WAITLIST ─── */}
      <section id="waitlist" className="bg-dark py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-40" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-brand/40 to-transparent" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-t from-brand/20 to-transparent" />

        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center text-center gap-8">
          <div className="flex flex-col gap-4">
            <span className="inline-flex items-center gap-2 bg-brand/10 border border-brand/20 rounded-full px-4 py-1.5 text-brand text-sm font-medium w-fit mx-auto">
              <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
              Limited early access
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
              Be first.{" "}
              <span className="text-brand">Get early access.</span>
            </h2>
            <p className="text-white/50 text-lg max-w-md mx-auto leading-relaxed">
              Join the waitlist for FinBox and get{" "}
              <span className="text-white font-semibold">3 months free</span>{" "}
              when we launch.
            </p>
          </div>

          <WaitlistForm />
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-brand text-sm font-semibold uppercase tracking-wider">
              FAQ
            </span>
            <h2 className="text-4xl font-extrabold text-zinc-900 mt-3 tracking-tight">
              Common questions
            </h2>
          </div>
          <FAQ />
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="bg-dark border-t border-white/5 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 pb-12 border-b border-white/5">
            <div className="flex flex-col gap-4">
              <a href="#" className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-md bg-brand flex items-center justify-center">
                  <span className="text-white font-black text-sm leading-none">N</span>
                </span>
                <span className="text-white font-bold text-lg tracking-tight">
                  Novus Labs
                </span>
              </a>
              <p className="text-white/40 text-sm leading-relaxed max-w-xs">
                Intelligence tools for the modern business.
              </p>
              <div className="flex items-center gap-3">
                {[
                  { label: "X (Twitter)", viewBox: "0 0 24 24", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
                  { label: "LinkedIn", viewBox: "0 0 24 24", path: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href="#"
                    aria-label={social.label}
                    className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                  >
                    <svg width="14" height="14" viewBox={social.viewBox} fill="currentColor" className="text-white/50">
                      <path d={social.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="text-white font-semibold text-sm">Company</h4>
              <nav className="flex flex-col gap-3">
                {[
                  { label: "Products", href: "#products" },
                  { label: "Terms", href: "/terms" },
                  { label: "Privacy", href: "/privacy" },
                  { label: "Contact", href: "mailto:support@novuslabs.co" },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-white/40 hover:text-white/70 text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="text-white font-semibold text-sm">Get in touch</h4>
              <a
                href="mailto:support@novuslabs.co"
                className="text-brand hover:text-brand-light text-sm font-medium transition-colors"
              >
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
            <p className="text-white/20 text-xs">
              Made in South Africa 🇿🇦
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
