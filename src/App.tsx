import { useState } from "react";

const nav = [
  { label: "Product", href: "#product" },
  { label: "How it works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const trust = ["NOTION", "LINEAR", "VERCEL", "AIRTABLE", "BREX", "STRIPE", "FIGMA"];

const steps = [
  { n: "Connect", title: "Bring in your numbers", body: "Link a bank feed or drop in 1099s and receipts. Ledgerly reads every line in seconds." },
  { n: "Review", title: "Let the ledger work", body: "Every transaction is sorted, matched to a deduction category, and checked against current IRS rules." },
  { n: "File", title: "Take the report forward", body: "Export a clean, line-by-line summary, ready for your CPA or ready to file yourself." },
];

const features = [
  { title: "Refund Forecast", body: "A running estimate that tightens as more data comes in." },
  { title: "Expense Sorter", body: "Every transaction lands in the right category automatically." },
  { title: "Receipt Reader", body: "Photograph a receipt; the line items are typed out for you." },
  { title: "Deduction Finder", body: "Surfaces write-offs tied to your actual spending history." },
  { title: "Quarterly Planner", body: "Estimated payments scheduled before a deadline sneaks up." },
  { title: "Income Outlook", body: "Projects next year's tax position from this year's trend." },
  { title: "Filing Calendar", body: "Every deadline that applies to you, already on the calendar." },
  { title: "Exposure Check", body: "A plain-language read on what might draw a second look." },
];

const profiles: Record<string, { income: string; expenses: string; deductions: string; refund: string; tax: string; note: string }> = {
  Freelancer: { income: "$78,000", expenses: "$21,000", deductions: "$5,040", refund: "$4,120", tax: "$11,200", note: "Home office, software, and travel captured automatically." },
  "Small Business": { income: "$210,000", expenses: "$96,000", deductions: "$18,300", refund: "$9,600", tax: "$38,400", note: "Payroll, equipment depreciation, and vendor spend reconciled." },
  Employee: { income: "$92,000", expenses: "$3,200", deductions: "$1,150", refund: "$1,980", tax: "$14,700", note: "Withholding checked line by line against your W-2." },
  Investor: { income: "$140,000", expenses: "$8,400", deductions: "$3,900", refund: "$2,750", tax: "$21,300", note: "Capital gains, dividends, and losses reconciled together." },
};

const benefits = [
  { title: "Fewer mistakes", body: "Every entry checked against current tax rules as it's added.", tag: "AI cross-check" },
  { title: "Hours back", body: "What used to take a weekend now takes minutes.", tag: "36h avg / yr" },
  { title: "Bigger refunds", body: "The average user finds deductions their old process missed.", tag: "+$2,900 avg" },
  { title: "Set-and-forget", body: "Receipts sorted and quarterly estimates scheduled, no manual entry.", tag: "Fully automated" },
  { title: "Ready to file", body: "Export a clean report with every line explained.", tag: "One click" },
  { title: "Locked down", body: "Bank-grade encryption on everything you upload.", tag: "256-bit" },
];

const testimonials = [
  { quote: "Ledgerly found deductions my old spreadsheet never caught. Took a weekend task down to an afternoon.", name: "S. Whitman", role: "Freelance Designer" },
  { quote: "It plans my quarterly payments before I'd even think to. No more scrambling in April.", name: "M. Chen", role: "Founder" },
  { quote: "The exposure check is the first thing I look at now. I know what I'm walking into before I file.", name: "E. Rodriguez", role: "Property Investor" },
  { quote: "My refund estimate landed within a few dollars of the real number. Genuinely useful, not just a pretty chart.", name: "J. Carter", role: "Independent Consultant" },
  { quote: "As a creator my income is all over the place. Ledgerly kept it organized without me touching a spreadsheet.", name: "P. Nair", role: "Content Creator" },
];

const plans = [
  { name: "Starter", price: "$0", tag: "For trying it out", cta: "Start free", features: ["1 tax profile", "Refund forecast", "Basic deduction scan", "PDF export"] },
  { name: "Professional", price: "$29", tag: "For freelancers & creators", cta: "Start free trial", popular: true, features: ["5 tax profiles", "Deduction finder", "Receipt reader", "Quarterly planner", "Exposure check", "Filing-ready reports"] },
  { name: "Business", price: "$74", tag: "For teams", cta: "Talk to sales", features: ["Unlimited profiles", "Income outlook", "Multi-member dashboard", "Priority support", "Custom rules"] },
];

const faqs = [
  { q: "Is Ledgerly accurate enough to file with?", a: "Ledgerly checks every entry against current IRS rules and shows the reasoning behind each figure, so you can file directly or hand the report to a CPA." },
  { q: "How does it find deductions I'm missing?", a: "It compares your transaction history against known deduction categories for your profile type and flags anything that qualifies but wasn't claimed." },
  { q: "Is my financial data secure?", a: "Everything is encrypted in transit and at rest, and you can disconnect any linked account at any time." },
  { q: "Does it handle self-employment income?", a: "Yes, 1099 income, quarterly estimates, and self-employment tax are all handled in the Professional and Business plans." },
  { q: "Can I cancel anytime?", a: "Yes, plans are month to month with no lock-in, and you can export your data before you go." },
];

function Ticker() {
  const digits = "4 1 9 2 0 7 5 3 8 6".split(" ");
  return (
    <div className="hidden lg:flex flex-col items-center gap-3 font-mono text-xs text-mute/60 select-none">
      {digits.map((d, i) => (
        <span key={i} style={{ opacity: 1 - i * 0.08 }}>{d}</span>
      ))}
    </div>
  );
}

export default function App() {
  const [profile, setProfile] = useState<keyof typeof profiles>("Freelancer");
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [sent, setSent] = useState(false);
  const p = profiles[profile];

  return (
    <div className="min-h-screen bg-ink text-ivory font-body">
      <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur">
        <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2 font-display text-lg tracking-tight">
            <span className="w-6 h-6 rounded-sm bg-brass text-ink flex items-center justify-center text-xs font-bold">L</span>
            Ledgerly
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm text-mute">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="hover:text-ivory transition-colors">{n.label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-3 text-sm">
            <a href="#contact" className="hidden sm:block text-mute hover:text-ivory transition-colors">Sign in</a>
            <a href="#contact" className="bg-ivory text-ink px-4 py-2 rounded-full font-medium hover:bg-brass transition-colors">Start free</a>
          </div>
        </div>
      </header>

      <section id="top" className="relative border-b border-line overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28 grid md:grid-cols-[1fr_auto] gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-xs tracking-widest text-brass border border-brassDim/60 rounded-full px-3 py-1 uppercase">
              AI tax assistant
            </span>
            <h1 className="font-display font-medium text-5xl md:text-6xl leading-[1.05] mt-6">
              Your taxes,<br />kept like a ledger.
            </h1>
            <p className="text-mute text-lg mt-6 max-w-md">
              Ledgerly reads your income and expenses, finds every deduction you're owed, and turns it into a report you can file with confidence.
            </p>
            <div className="flex items-center gap-4 mt-8">
              <a href="#contact" className="bg-ivory text-ink px-6 py-3 rounded-full font-medium hover:bg-brass transition-colors">Start free</a>
              <a href="#how" className="text-ivory border border-line px-6 py-3 rounded-full hover:border-mute transition-colors">See how it works</a>
            </div>
            <div className="flex items-center gap-6 mt-8 text-xs text-mute">
              <span>IRS-aligned</span>
              <span className="w-1 h-1 rounded-full bg-mute/40" />
              <span>256-bit encrypted</span>
            </div>
          </div>
          <div className="flex items-start gap-6">
            <Ticker />
            <div className="w-[320px] bg-panel border border-line rounded-2xl p-5">
              <p className="text-xs text-mute uppercase tracking-widest mb-1">Live estimate</p>
              <p className="font-display text-lg mb-4">Refund calculator</p>
              <label className="text-xs text-mute">Annual income</label>
              <div className="flex justify-between font-mono text-sm mb-1"><span>$0</span><span className="text-ivory">$85,000</span><span>$500k</span></div>
              <div className="h-1 bg-line rounded-full mb-4"><div className="h-1 bg-brass rounded-full w-1/5" /></div>
              <label className="text-xs text-mute">Business expenses</label>
              <div className="flex justify-between font-mono text-sm mb-1"><span>$0</span><span className="text-ivory">$18,000</span><span>$200k</span></div>
              <div className="h-1 bg-line rounded-full mb-4"><div className="h-1 bg-brass rounded-full w-[10%]" /></div>
              <button className="w-full bg-ivory text-ink rounded-full py-2.5 mt-2 font-medium hover:bg-brass transition-colors">Calculate refund</button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line py-10">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-xs tracking-widest text-mute mb-6">USED BY MODERN INDEPENDENT PROFESSIONALS</p>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 text-mute/50 font-display text-sm tracking-widest">
            {trust.map((t) => <span key={t}>{t}</span>)}
          </div>
        </div>
      </section>

      <section id="how" className="border-b border-line py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs tracking-widest text-brass text-center mb-3">HOW IT WORKS</p>
          <h2 className="font-display text-3xl md:text-4xl text-center mb-14">Three steps from receipts to refund</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((s) => (
              <div key={s.title} className="bg-panel border border-line rounded-2xl p-6">
                <p className="font-mono text-brass text-sm mb-6">{s.n}</p>
                <h3 className="font-display text-xl mb-2">{s.title}</h3>
                <p className="text-mute text-sm leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="product" className="border-b border-line py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs tracking-widest text-brass text-center mb-3">FEATURES</p>
          <h2 className="font-display text-3xl md:text-4xl text-center mb-3">Eight modules, one ledger</h2>
          <p className="text-mute text-center mb-14">Each one runs quietly in the background, working toward the same number.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((f) => (
              <div key={f.title} className="border border-line rounded-xl p-5 hover:border-brassDim/60 transition-colors">
                <h3 className="font-display text-base mb-1.5">{f.title}</h3>
                <p className="text-mute text-sm leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs tracking-widest text-brass text-center mb-3">EXAMPLES</p>
          <h2 className="font-display text-3xl md:text-4xl text-center mb-3">Built for every kind of earner</h2>
          <p className="text-mute text-center mb-10">Switch profiles to see how the ledger adapts.</p>
          <div className="flex justify-center flex-wrap gap-2 mb-10">
            {Object.keys(profiles).map((k) => (
              <button
                key={k}
                onClick={() => setProfile(k as keyof typeof profiles)}
                className={`px-4 py-2 rounded-full text-sm border transition-colors ${
                  profile === k ? "bg-ivory text-ink border-ivory" : "border-line text-mute hover:text-ivory"
                }`}
              >
                {k}
              </button>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div className="bg-panel border border-line rounded-2xl p-6">
              <p className="text-xs text-mute uppercase tracking-widest mb-4">Financial profile</p>
              <dl className="space-y-3 font-mono text-sm">
                <div className="flex justify-between"><dt className="text-mute">Annual income</dt><dd>{p.income}</dd></div>
                <div className="flex justify-between"><dt className="text-mute">Expenses</dt><dd>{p.expenses}</dd></div>
                <div className="flex justify-between"><dt className="text-mute">Deductions found</dt><dd>{p.deductions}</dd></div>
              </dl>
              <p className="text-xs text-mute mt-5 leading-relaxed">{p.note}</p>
            </div>
            <div className="bg-panel border border-line rounded-2xl p-6">
              <p className="text-xs text-mute uppercase tracking-widest mb-1">Estimated refund</p>
              <p className="font-display text-3xl text-brass mb-4">{p.refund}</p>
              <div className="grid grid-cols-2 gap-3">
                <div className="border border-line rounded-lg p-3">
                  <p className="text-xs text-mute">Estimated tax</p>
                  <p className="font-mono text-sm mt-1">{p.tax}</p>
                </div>
                <div className="border border-line rounded-lg p-3">
                  <p className="text-xs text-mute">Deductions</p>
                  <p className="font-mono text-sm mt-1">{p.deductions}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs tracking-widest text-brass text-center mb-3">WHY IT PAYS FOR ITSELF</p>
          <h2 className="font-display text-3xl md:text-4xl text-center mb-14">Outcomes, not just features</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {benefits.map((b) => (
              <div key={b.title} className="bg-panel border border-line rounded-2xl p-6">
                <h3 className="font-display text-lg mb-1.5">{b.title}</h3>
                <p className="text-mute text-sm leading-relaxed mb-4">{b.body}</p>
                <span className="font-mono text-xs text-brass">{b.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs tracking-widest text-brass text-center mb-3">FROM THE LEDGER</p>
          <h2 className="font-display text-3xl md:text-4xl text-center mb-14">Trusted by people who file their own taxes</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {testimonials.map((t) => (
              <div key={t.name} className="border border-line rounded-2xl p-6">
                <p className="text-sm leading-relaxed mb-5">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brass/20 border border-brassDim/40 flex items-center justify-center font-mono text-xs text-brass">
                    {t.name.split(" ").map((s) => s[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm">{t.name}</p>
                    <p className="text-xs text-mute">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="border-b border-line py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs tracking-widest text-brass text-center mb-3">PRICING</p>
          <h2 className="font-display text-3xl md:text-4xl text-center mb-14">Simple plans, no surprises</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((pl) => (
              <div key={pl.name} className={`rounded-2xl p-6 border ${pl.popular ? "border-brass bg-panel relative" : "border-line bg-panel"}`}>
                {pl.popular && (
                  <span className="absolute -top-3 left-6 bg-brass text-ink text-xs px-3 py-1 rounded-full font-medium">Most popular</span>
                )}
                <h3 className="font-display text-xl mb-1">{pl.name}</h3>
                <p className="text-mute text-xs mb-4">{pl.tag}</p>
                <p className="font-display text-4xl mb-6">{pl.price}<span className="text-base text-mute">/mo</span></p>
                <a href="#contact" className={`block text-center rounded-full py-2.5 mb-6 font-medium transition-colors ${pl.popular ? "bg-ivory text-ink hover:bg-brass" : "border border-line hover:border-mute"}`}>
                  {pl.cta}
                </a>
                <ul className="space-y-2.5 text-sm text-mute">
                  {pl.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <span className="text-brass">✓</span>{f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="border-b border-line py-24">
        <div className="mx-auto max-w-2xl px-6">
          <p className="text-xs tracking-widest text-brass text-center mb-3">FAQ</p>
          <h2 className="font-display text-3xl md:text-4xl text-center mb-12">Questions, answered</h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={f.q} className="border border-line rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  className="w-full flex items-center justify-between text-left px-5 py-4 hover:bg-panel transition-colors"
                >
                  <span className="font-display">{f.q}</span>
                  <span className="text-mute text-xl leading-none">{openFaq === i ? "\u2212" : "+"}</span>
                </button>
                {openFaq === i && (
                  <p className="px-5 pb-5 text-mute text-sm leading-relaxed">{f.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="border-b border-line py-24">
        <div className="mx-auto max-w-xl px-6">
          <p className="text-xs tracking-widest text-brass text-center mb-3">CONTACT</p>
          <h2 className="font-display text-3xl md:text-4xl text-center mb-3">Talk to us</h2>
          <p className="text-mute text-center mb-10">Questions about a plan, a feature, or your first import, send it over.</p>
          {sent ? (
            <div className="border border-brassDim/60 bg-panel rounded-2xl p-8 text-center">
              <p className="font-display text-xl mb-1">Message sent</p>
              <p className="text-mute text-sm">We will get back to you within one business day.</p>
            </div>
          ) : (
            <form
              className="bg-panel border border-line rounded-2xl p-6 space-y-4"
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-mute block mb-1.5">Name</label>
                  <input required className="w-full bg-ink border border-line rounded-lg px-3 py-2.5 text-sm outline-none focus:border-brass" />
                </div>
                <div>
                  <label className="text-xs text-mute block mb-1.5">Email</label>
                  <input required type="email" className="w-full bg-ink border border-line rounded-lg px-3 py-2.5 text-sm outline-none focus:border-brass" />
                </div>
              </div>
              <div>
                <label className="text-xs text-mute block mb-1.5">Message</label>
                <textarea required rows={4} className="w-full bg-ink border border-line rounded-lg px-3 py-2.5 text-sm outline-none focus:border-brass resize-none" />
              </div>
              <button type="submit" className="w-full bg-ivory text-ink rounded-full py-3 font-medium hover:bg-brass transition-colors">
                Send message
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="py-12">
        <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row justify-between gap-6 text-sm text-mute">
          <div className="flex items-center gap-2 font-display text-ivory">
            <span className="w-6 h-6 rounded-sm bg-brass text-ink flex items-center justify-center text-xs font-bold">L</span>
            Ledgerly
          </div>
          <p>© 2026 Ledgerly. Independent, original design.</p>
        </div>
      </footer>
    </div>
  );
}
