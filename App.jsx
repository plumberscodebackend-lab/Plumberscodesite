import React, { useEffect, useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet";
import { useSwipeable } from "react-swipeable";
import { Video, AlertTriangle, Camera, Search, Wrench, FileText, Droplets, Magnet, Smartphone, ShieldCheck, CheckCircle, Menu, X } from "lucide-react";

const SITE = {
  name: "Plumbers Code",
  phoneDisplay: "08006442633",
  phoneHref: "+448006442633",
  email: "info@plumberscode.com",
  logo: "/plumbers-code.png",
};

const Button = ({ children, as = "button", href, onClick, className = "", ...rest }) => {
  const base = "inline-flex items-center justify-center rounded-xl px-3.5 py-2.5 text-sm font-semibold shadow-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white/80";
  const cls = `${base} ${className}`;
  if (as === "a") {
    return (
      <a href={href} className={cls} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button onClick={onClick} className={cls} {...rest}>
      {children}
    </button>
  );
};

function formatDisplayName(full) {
  if (!full) return "";
  const parts = String(full).trim().split(/\s+/);
  if (parts.length === 1) return parts[0];
  return `${parts[0]} ${parts[parts.length - 1][0].toUpperCase()}.`;
}

const StarSVG = ({ variant = "empty", size = 18 }) => {
  const id = useRef(`starClip_${Math.random().toString(36).slice(2)}`).current;
  const path = "M12 .587l3.668 7.431 8.2 1.193-5.934 5.787 1.401 8.168L12 18.897 4.665 23.166l1.401-8.168L.132 9.211l8.2-1.193z";
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <defs>
        <clipPath id={id}>
          <path d={path} />
        </clipPath>
      </defs>
      <path d={path} fill="none" stroke={variant === "empty" ? "currentColor" : "#a3740a"} strokeWidth="1.4" />
      {variant !== "empty" && (
        <rect x="0" y="0" width={variant === "half" ? 12 : 24} height="24" fill="#f5c344" clipPath={`url(#${id})`} />
      )}
    </svg>
  );
};

function Stars({ rating }) {
  const full = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5 && full < 5;
  const nodes = [];
  for (let i = 0; i < full; i++) nodes.push(<StarSVG key={`f-${i}`} variant="full" />);
  if (hasHalf) nodes.push(<StarSVG key="half" variant="half" />);
  while (nodes.length < 5) nodes.push(<StarSVG key={`e-${nodes.length}`} variant="empty" />);
  return (
    <div className="flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
      {nodes}
    </div>
  );
}

function MobileMenu() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  return (
    <div className="relative sm:hidden flex-none">
      <button
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="p-2 rounded-lg border border-white/20 bg-white/10 text-white"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
      {open && (
        <div className="absolute left-0 right-0 top-full mt-2 rounded-xl bg-slate-900/95 border border-white/10 shadow-lg backdrop-blur p-3 z-50">
          <nav className="grid gap-1 text-sm">
            {[
              { href: "#top", label: "Home" },
              { href: "#offer", label: "Offer" },
              { href: "#services", label: "Services" },
              { href: "#how", label: "How it works" },
              { href: "#coverage", label: "Coverage" },
              { href: "#reviews", label: "Reviews" },
              { href: "#pricing", label: "Pricing" },
              { href: "#faq", label: "FAQ" },
              { href: "#blog", label: "Blog" },
              { href: "#book", label: "Booking form" },
            ].map((l) => (
              <a key={l.href} href={l.href} className="px-3 py-2 rounded-lg hover:bg:white/10 hover:bg-white/10" onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}

const Nav = () => (
  <nav className="sticky top-0 z-40 backdrop-blur bg-slate-900/70 text-white">
    <div className="relative max-w-6xl mx-auto px-4 py-2.5 flex items-center justify-between gap-2">
      <a href="#top" className="flex items-center gap-3 min-w-0">
        <img src={SITE.logo} alt={SITE.name} className="h-8 flex-none" />
        <span className="font-bold text-sm sm:text-base truncate">{SITE.name}</span>
      </a>
      <div className="hidden sm:flex gap-5 text-sm">
        <a href="#offer" className="hover:opacity-80">Offer</a>
        <a href="#services" className="hover:opacity-80">Services</a>
        <a href="#coverage" className="hover:opacity-80">Coverage</a>
        <a href="#reviews" className="hover:opacity-80">Reviews</a>
        <a href="#pricing" className="hover:opacity-80">Pricing</a>
        <a href="#faq" className="hover:opacity-80">FAQ</a>
        <a href="#blog" className="hover:opacity-80">Blog</a>
      </div>
      <div className="flex items-center gap-2 flex-none">
        <Button as="a" href="#book" className="bg-cyan-400 text-slate-900 min-w-[90px]">Book</Button>
        <Button as="a" href={`tel:${SITE.phoneHref}`} className="bg-white/10 border border-white/20 min-w-[90px]">📞 Call</Button>
        <MobileMenu />
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section id="top" className="bg-gradient-to-b from-slate-900 to-slate-950 text-white">
    <div className="max-w-6xl mx-auto px-4 py-14 grid lg:grid-cols-2 gap-8 items-center">
      <div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          Emergency plumbers in London — <span className="text-cyan-400">fast, clean, guaranteed</span>.
        </h1>
        <p className="mt-4 text-white/80">
          Built on Standards. Backed by Code. When pipes burst or boilers fail, we’re the calm in your chaos.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button as="a" href="#book" className="bg-cyan-400 text-slate-900">🚨 Get help now</Button>
          <Button as="a" href="#offer" className="bg-white/10 border border-white/20">See our No-Stress Package</Button>
        </div>
        <ul className="mt-6 grid sm:grid-cols-3 gap-3 text-sm text-white/80">
          <li>⏱️ Avg response under 60 min</li>
          <li>🧹 White-glove clean up</li>
          <li>🛡️ Triple guarantee</li>
        </ul>
      </div>
      <div className="bg:white/5 bg-white/5 border border-white/10 rounded-3xl p-6">
        <img src="/hero-plumber.jpg" alt="Plumber fixing a burst pipe" className="rounded-2xl w-full object-cover" />
      </div>
    </div>
  </section>
);

const Offer = () => (
  <section id="offer" className="bg-slate-950 text-white py-14">
    <div className="max-w-6xl mx-auto px-4">
      <header className="mb-6">
        <h2 className="text-3xl font-bold">The No-Stress Emergency Plumbing Package</h2>
        <p className="text-white/70">from {SITE.name}</p>
        <p className="text-white/80">Built on Standards. Backed by Code.</p>
      </header>

      <div className="bg-white/5 border border-white/10 p-6 rounded-2xl mb-6 space-y-2">
        <p>Emergency? We fix it fast, clean, and right — or you don’t pay.</p>
        <p>Plumbing crisis? We get it.</p>
        <p>
          At {SITE.name}, we don’t just respond — we arrive prepared, guarantee our work, and treat your home like our own.
          <br className="hidden sm:block" />
          This isn’t just plumbing — it’s peace of mind.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg:white/5 bg-white/5 border border-white/10 p-6 rounded-2xl">
          <h3 className="font-semibold mb-3">What’s Included</h3>
          <ul className="grid sm:grid-cols-2 gap-3">
            <li className="flex items-start gap-3"><Video className="h-5 w-5 text-cyan-400 mt-0.5" /><span><strong>RapidLook™ 10-Min Video Diagnosis</strong></span></li>
            <li className="flex items-start gap-3"><AlertTriangle className="h-5 w-5 text-cyan-400 mt-0.5" /><span><strong>Emergency Priority Track</strong></span></li>
            <li className="flex items-start gap-3"><Camera className="h-5 w-5 text-cyan-400 mt-0.5" /><span><strong>Plumber ID + Live ETA Tracking</strong></span></li>
            <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-cyan-400 mt-0.5" /><span><strong>White Glove Exit Promise™</strong></span></li>
            <li className="flex items-start gap-3"><Search className="h-5 w-5 text-cyan-400 mt-0.5" /><span><strong>SafeFlow™ Pipe & Boiler Health Check</strong></span></li>
            <li className="flex items-start gap-3"><Wrench className="h-5 w-5 text-cyan-400 mt-0.5" /><span><strong>Free Quick-Fix Add-On (under 5 minutes)</strong></span></li>
          </ul>

          <h3 className="font-semibold mt-6 mb-3">Free Bonuses</h3>
          <ul className="grid sm:grid-cols-2 gap-3">
            <li className="flex items-start gap-3"><FileText className="h-5 w-5 text-cyan-400 mt-0.5" /><span>“Emergency? Here’s What to Do” Cheatsheet</span></li>
            <li className="flex items-start gap-3"><Droplets className="h-5 w-5 text-cyan-400 mt-0.5" /><span>Shut-Off Valve Tag + Location Guide</span></li>
            <li className="flex items-start gap-3"><Magnet className="h-5 w-5 text-cyan-400 mt-0.5" /><span>Emergency Access Card™ (Fridge Magnet)</span></li>
            <li className="flex items-start gap-3"><Smartphone className="h-5 w-5 text-cyan-400 mt-0.5" /><span>24-Hour Follow-Up Text Check-In</span></li>
          </ul>
        </div>

        <aside className="bg-white/5 border border-white/10 p-6 rounded-2xl">
          <h3 className="font-semibold mb-3 flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-cyan-400" /> Our Triple Guarantee</h3>
          <ul className="space-y-2">
            <li className="flex items-start gap-2"><CheckCircle className="h-5 w-5 text-cyan-400 mt-0.5" /> <span>Fixed Right First Time – or we return free</span></li>
            <li className="flex items-start gap-2"><CheckCircle className="h-5 w-5 text-cyan-400 mt-0.5" /> <span>No Mess Left Behind – or it’s free</span></li>
            <li className="flex items-start gap-2"><CheckCircle className="h-5 w-5 text-cyan-400 mt-0.5" /> <span>No Surprise Bills – ever</span></li>
          </ul>
          <div className="mt-6">
            <Button as="a" href="#book" className="w-full bg-cyan-400 text-slate-900">Book the package</Button>
            <p className="text-xs text-white/60 mt-2">Transparent rates. No hidden fees.</p>
          </div>
        </aside>
      </div>
    </div>
  </section>
);

const Services = () => (
  <section id="services" className="bg-slate-900 text-white py-14">
    <div className="max-w-6xl mx-auto px-4">
      <h2 className="text-3xl font-bold mb-6">Emergency services we handle</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {["Burst pipes","Boiler breakdowns","Leaks & drips","Toilet & cistern faults","Radiator & heating","Blocked sinks & drains"].map((s) => (
          <div key={s} className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <p className="font-semibold">{s}</p>
            <p className="text-sm text-white/70 mt-1">Diagnosed and fixed fast, with clean work and clear communication.</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const HowItWorks = () => (
  <section id="how" className="bg-slate-950 text-white py-14">
    <div className="max-w-6xl mx-auto px-4">
      <h2 className="text-3xl font-bold mb-6">How it works</h2>
      <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { t: "Contact us", d: "Call or book online. We confirm details and advise shut-off steps if needed." },
          { t: "RapidLook™", d: "10-minute video diagnosis to prep parts and speed up the fix." },
          { t: "On our way", d: "Track arrival with ID and live ETA. We protect your floors and workspace." },
          { t: "Fixed & tidy", d: "We test, clean, and follow up 24h later. No mess, no surprises." },
        ].map((s, i) => (
          <li key={i} className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <p className="font-semibold">{i + 1}. {s.t}</p>
            <p className="text-sm text-white/70 mt-1">{s.d}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const Coverage = () => (
  <section id="coverage" className="bg-slate-900 text-white py-14">
    <div className="max-w-6xl mx-auto px-4">
      <h2 className="text-3xl font-bold mb-4">Coverage area</h2>
      <p className="text-white/80">We cover all of Greater London with rapid response, including zones like Hackney, Brixton, Camden, Greenwich, and Islington.</p>
      <div className="mt-6 grid lg:grid-cols-2 gap-4">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
          <ul className="grid sm:grid-cols-2 gap-2 text-sm text-white/80">
            {["Central London","North London","East London","South London","West London","Zone 1-4"].map((a) => (
              <li key={a}>• {a}</li>
            ))}
          </ul>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-2">
          <img src="/london-map.png" alt="Map of London coverage" className="rounded-xl w-full object-cover" />
        </div>
      </div>
    </div>
  </section>
);

const Pricing = () => (
  <section id="pricing" className="bg-slate-950 text-white py-14">
    <div className="max-w-6xl mx-auto px-4">
      <h2 className="text-3xl font-bold mb-4">Transparent pricing</h2>
      <p className="text-white/80">Clear hourly rates with capped call-out, parts at cost, and the No-Stress Package for emergencies.</p>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { h: "Weekday call-out", p: "from £X", d: "Includes RapidLook™ and first 30 mins" },
          { h: "Evening/weekend", p: "from £Y", d: "Priority arrival + clean up" },
          { h: "No-Stress Package", p: "fixed £Z", d: "End-to-end emergency care" },
        ].map((c, i) => (
          <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-5">
            <p className="font-semibold">{c.h}</p>
            <p className="text-3xl font-extrabold mt-2">{c.p}</p>
            <p className="text-sm text-white/70 mt-1">{c.d}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FAQ = () => (
  <section id="faq" className="bg-slate-900 text-white py-14">
    <div className="max-w-6xl mx-auto px-4">
      <h2 className="text-3xl font-bold mb-6">Frequently asked questions</h2>
      <div className="grid lg:grid-cols-2 gap-4">
        {[
          { q: "How fast can you get here?", a: "Often under 60 minutes within London, traffic permitting." },
          { q: "Are you insured and certified?", a: "Yes — fully insured, Gas Safe for boilers, and work to standards." },
          { q: "Do you charge call-out fees?", a: "Clear call-out + time on site. No surprises, ever." },
          { q: "What payments do you take?", a: "Cards, bank transfer, and contactless." },
        ].map((f, i) => (
          <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <p className="font-semibold">{f.q}</p>
            <p className="text-sm text-white/70 mt-1">{f.a}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

function Testimonials({ testimonials }) {
  const count = testimonials.length;
  const [index, setIndex] = useState(0);
  const containerRef = useRef(null);
  const [containerW, setContainerW] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (!containerRef.current) return;
      const cw = Math.max(1, Math.round(containerRef.current.getBoundingClientRect().width));
      setContainerW(cw);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener("resize", measure);
    window.addEventListener("orientationchange", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("orientationchange", measure);
    };
  }, []);

  useEffect(() => {
    setIndex((i) => Math.max(0, Math.min(i, Math.max(0, count - 1))));
  }, [count]);

  const go = (dir) =>
    setIndex((i) => {
      const next = i + dir;
      if (next < 0) return 0;
      if (next > count - 1) return count - 1;
      return next;
    });
  const goTo = (i) => setIndex(Math.max(0, Math.min(i, Math.max(0, count - 1))));

  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => (index < count - 1 ? go(1) : void 0),
    onSwipedRight: () => (index > 0 ? go(-1) : void 0),
    trackMouse: true,
    preventScrollOnSwipe: true,
  });

  const translate = -(index * containerW);

  if (!count) return null;
  return (
    <section id="reviews" className="py-12">
      <div className="max-w-5xl mx-auto px-4">
        <header className="flex items-baseline justify-between mb-4">
          <h2 className="text-2xl font-bold">What London homeowners say</h2>
          <span className="text-sm text-white/70 flex items-center gap-1">
            <Stars rating={5} /> <span className="ml-1">5.0</span>
          </span>
        </header>

        <div {...swipeHandlers} role="region" aria-roledescription="carousel" aria-label="Customer reviews" className="relative">
          <div className="flex items-center gap-3 mb-3">
            <Button aria-label="Previous review" onClick={() => go(-1)} disabled={index === 0} className="bg-white/10 border border-white/15 disabled:opacity-40">‹</Button>
            <Button aria-label="Next review" onClick={() => go(1)} disabled={index === count - 1} className="bg-white/10 border border-white/15 disabled:opacity-40">›</Button>
          </div>

          <div ref={containerRef} className="overflow-hidden" style={{ touchAction: "pan-y" }}>
            <div className="flex gap-0 will-change-transform" style={{ transform: `translateX(${translate}px)`, transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)", width: containerW * count }}>
              {testimonials.map((t, i) => (
                <article key={i} className="bg-white/5 border border-white/10 rounded-2xl p-4" style={{ width: containerW, flex: `0 0 ${containerW}px` }}>
                  <p className="font-semibold">{formatDisplayName(t.name)} • {t.location}</p>
                  <p className="text-sm opacity-80">{t.verified ? "✓ Verified • " : ""}{t.type}</p>
                  <div className="mt-1" style={{ height: 22 }}><Stars rating={t.rating} /></div>
                  <p className="mt-2 leading-relaxed">“{t.quote}”</p>
                </article>
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-4">
            {testimonials.slice(0, 10).map((_, i) => (
              <button key={i} onClick={() => goTo(i)} aria-label={`Go to review ${i + 1}`} className={`h-2 w-2 rounded-full ${index === i ? "bg-white" : "bg-white/40"}`} />
            ))}
            {testimonials.length > 10 && <span className="text-xs text-white/60">+{testimonials.length - 10}</span>}
          </div>
        </div>
      </div>
    </section>
  );
}

function BookingForm() {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", service: "", date: "", message: "", company: "" });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState("");

  const digitsOnly = (v = "") => v.replace(/\D/g, "");
  const isValidUkPhone = (value = "") => {
    const d = digitsOnly(value);
    if (d.startsWith("0") && d.length === 11) return true;
    if (d.startsWith("44") && (d.length === 12 || d.length === 13)) return true;
    return false;
  };

  useEffect(() => {
    try {
      console.assert(isValidUkPhone("07700900123") === true, "07700900123 should be valid");
      console.assert(isValidUkPhone("+44 7700 900123") === true, "+44 7700 900123 should be valid");
      console.assert(isValidUkPhone("02012345678") === true, "02012345678 should be valid");
      console.assert(isValidUkPhone("12345") === false, "12345 should be invalid");
      console.assert(digitsOnly("+44 (0)20 1234 5678") === "4402012345678", "digitsOnly should strip non-digits");
      console.assert(isValidUkPhone("+447700900123") === true, "+447700900123 should be valid");
      console.assert(isValidUkPhone("447700900123") === true, "447700900123 should be valid");
      console.assert(isValidUkPhone("00447700900123") === false, "00447700900123 should be invalid");
      console.assert(isValidUkPhone("07123") === false, "07123 should be invalid");
      console.assert(isValidUkPhone("07123456789") === true, "07123456789 should be valid");
      console.assert(isValidUkPhone("4402012345678") === true, "4402012345678 should be valid");
    } catch {}
  }, []);

  const handleChange = (e) => setFormData((s) => ({ ...s, [e.target.name]: e.target.value }));
  const todayStr = useMemo(() => new Date().toISOString().split("T")[0], []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.company) return;
    try {
      setSubmitting(true);
      setStatus("");
      if (!isValidUkPhone(formData.phone)) {
        setStatus("Please enter a valid UK phone number.");
        setSubmitting(false);
        return;
      }
      const zapierURL = "https://hooks.zapier.com/hooks/catch/24130576/u631qut/";
      const payload = { booking: { ...formData, submittedAt: new Date().toISOString() } };
      let ok = false;
      try {
        const res = await fetch(zapierURL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          keepalive: true,
        });
        ok = res.ok;
      } catch {}
      if (!ok) {
        try {
          const form = new URLSearchParams();
          Object.entries(payload.booking).forEach(([k, v]) => form.append(`booking[${k}]`, String(v ?? "")));
          await fetch(zapierURL, { method: "POST", mode: "no-cors", body: form, keepalive: true });
          ok = true;
        } catch {
          ok = false;
        }
      }
      if (!ok) throw new Error("Submit failed");
      setStatus("Booking submitted! We will contact you shortly.");
      setFormData((s) => ({ ...s, name: "", phone: "", email: "", service: "", message: "", date: "" }));
    } catch (err) {
      console.error(err);
      setStatus("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle = { width: "100%", padding: "12px 14px", backgroundColor: "rgba(255,255,255,0.07)", color: "white", border: "1px solid rgba(255,255,255,0.18)", borderRadius: 12, outline: "none" };

  return (
    <section id="book" className="py-14" style={{ backgroundColor: "#0f2231" }}>
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-4 text-white">Book an emergency plumber</h2>
        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 16, marginTop: 24, background: "#0f2231", padding: 24, borderRadius: 12, border: "1px solid #2a4e6c" }}>
          <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required style={inputStyle} />
          <input type="tel" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} required style={inputStyle} />
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required style={inputStyle} />
          <input type="text" name="service" placeholder="Service" value={formData.service} onChange={handleChange} style={inputStyle} />
          <div style={{ display: "grid", gap: 8 }}>
            <label htmlFor="date" style={{ fontWeight: 600, color: "white" }}>Preferred Date (optional)</label>
            <input id="date" type="date" name="date" min={todayStr} placeholder="Preferred date" value={formData.date} onChange={handleChange} style={{ ...inputStyle, WebkitAppearance: "none", MozAppearance: "textfield" }} />
          </div>
          <textarea name="message" placeholder="Message" value={formData.message} onChange={handleChange} rows={4} style={{ ...inputStyle, resize: "vertical" }} />
          <button type="submit" disabled={submitting} style={{ background: "#19b4c6", color: "#042e3a", padding: "12px 16", borderRadius: 8, fontWeight: 700, cursor: "pointer", border: "none" }}>{submitting ? "Submitting..." : "Submit"}</button>
          {status && <p className="text-white">{status}</p>}
        </form>
      </div>
    </section>
  );
}

function Blog({ posts }) {
  const [openPost, setOpenPost] = useState(null);
  return (
    <section id="blog" className="py-12 bg-[#0f2231] text-white">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6">From the Blog</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((post, idx) => (
            <article key={idx} className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col">
              <h3 className="font-semibold text-lg mb-1">{post.title}</h3>
              <p className="text-sm text-white/60 mb-2">{post.category} • {new Date(post.date).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}</p>
              <p className="flex-grow">{post.excerpt}</p>
              {openPost === idx ? (
                <>
                  <p className="mt-3 text-white/90 whitespace-pre-line">{post.content}</p>
                  <button onClick={() => setOpenPost(null)} className="mt-3 text-cyan-400 hover:underline">Close</button>
                </>
              ) : (
                <button onClick={() => setOpenPost(idx)} className="mt-3 text-cyan-400 hover:underline">Read more</button>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const Footer = () => (
  <footer className="bg-slate-900 text-white py-10">
    <div className="max-w-6xl mx-auto px-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
      <div>
        <p className="font-bold">{SITE.name}</p>
        <p className="text-white/70">Built on Standards. Backed by Code.</p>
      </div>
      <div>
        <p className="font-semibold">Hours</p>
        <p className="text-white/70">Emergency: 24/7</p>
      </div>
      <div>
        <p className="font-semibold">Contact</p>
        <p className="text-white/70">📞 <a href={`tel:${SITE.phoneHref}`} className="underline">{SITE.phoneDisplay}</a></p>
        <p className="text-white/70">📧 <a href={`mailto:${SITE.email}`} className="underline">{SITE.email}</a></p>
      </div>
      <div>
        <p className="font-semibold">Legal</p>
        <p className="text-white/70">Privacy • Terms</p>
      </div>
    </div>
    <div className="max-w-6xl mx-auto px-4 mt-6 text-xs text-white/50">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</div>
  </footer>
);

const TESTIMONIALS = [
  { name: "Anna Richmond", location: "Hackney", type: "Emergency Call-Out", verified: true, quote: "Fast, respectful, and clean. I wish all tradespeople worked like Plumbers Code.", rating: 5 },
  { name: "Liam Thompson", location: "Clapham", type: "Pipe Leak", verified: true, quote: "The little touches — the magnet, the guide, the follow-up — made all the difference.", rating: 5 },
  { name: "Sophie Carter", location: "Islington", type: "Boiler Repair", verified: true, quote: "Fixed our boiler and explained the settings so it won’t happen again.", rating: 5 },
  { name: "James Patel", location: "Camden", type: "Bathroom Leak", verified: false, quote: "On time, tidy, and straight to the point.", rating: 4.5 },
  { name: "Emily Zhang", location: "Brixton", type: "Kitchen Pipe", verified: true, quote: "Arrived in under 30 minutes and left the kitchen spotless.", rating: 5 },
  { name: "Omar Hussein", location: "Greenwich", type: "Burst Pipe", verified: true, quote: "Talked me through shutting water off before arrival—calmed me down too.", rating: 5 },
  { name: "Chloe Martins", location: "Kensington", type: "Radiator Issue", verified: true, quote: "Balanced the system properly. House heats evenly now.", rating: 4.5 },
  { name: "Daniela Rossi", location: "Westminster", type: "Leak Detection", verified: true, quote: "Found a pinhole behind the bath panel with minimal cutting.", rating: 5 },
  { name: "Ade Adebayo", location: "Lewisham", type: "Blocked Drain", verified: true, quote: "Sorted a stubborn blockage and disinfected the area.", rating: 5 },
  { name: "Lucas Nguyen", location: "Haringey", type: "Water Heater", verified: false, quote: "Friendly, fast, and the invoice matched the quote.", rating: 5 },
  { name: "Priya Shah", location: "Tower Hamlets", type: "Toilet Fix", verified: true, quote: "Explained options clearly and had the part on the van.", rating: 5 },
  { name: "Miguel Alvarez", location: "Southwark", type: "Radiator Leak", verified: true, quote: "No fuss, no mess—just sorted it.", rating: 5 },
  { name: "Hannah Lewis", location: "Ealing", type: "Boiler Repair", verified: true, quote: "Showed ID, wore covers, and cleaned up after.", rating: 5 },
  { name: "Kwame Boateng", location: "Croydon", type: "Emergency Call-Out", verified: true, quote: "Turned panic into relief at 2am.", rating: 5 },
  { name: "Aisha Khan", location: "Newham", type: "Pipe Burst", verified: true, quote: "Saved our flooring by acting fast.", rating: 5 },
  { name: "Tom Walker", location: "Hounslow", type: "Outdoor Tap", verified: false, quote: "Showed me how to winterise it properly.", rating: 4.5 },
  { name: "Maya Singh", location: "Hammersmith", type: "Leak Detection", verified: true, quote: "Thermal camera found what I couldn’t.", rating: 5 },
  { name: "Oliver White", location: "Fulham", type: "Shower Leak", verified: true, quote: "Came prepared—no second visit needed.", rating: 5 },
  { name: "Nadia Petrov", location: "Hampstead", type: "Blocked Sink", verified: true, quote: "Efficient and courteous. Great tips afterwards.", rating: 5 },
  { name: "Jamal Rahman", location: "Peckham", type: "Burst Pipe", verified: true, quote: "Reassured my mum while getting it fixed fast.", rating: 5 },
  { name: "Elena Popov", location: "Richmond", type: "Radiator Issue", verified: false, quote: "Heat finally reaches the back rooms.", rating: 4.5 },
  { name: "Noah Williams", location: "Wimbledon", type: "Water Heater", verified: true, quote: "Gave clear maintenance advice that actually helps.", rating: 5 },
  { name: "Zara Ahmed", location: "Ilford", type: "Boiler Breakdown", verified: true, quote: "Called at 8, hot water by lunch.", rating: 5 },
  { name: "Jonas Becker", location: "Harrow", type: "Toilet Fix", verified: true, quote: "Smart fix—no needless replacement.", rating: 5 },
  { name: "Catrin Evans", location: "Barnet", type: "Pipe Leak", verified: false, quote: "Respectful team. Transparent pricing.", rating: 5 },
  { name: "Yuki Mori", location: "Camberwell", type: "Blocked Drain", verified: true, quote: "Camera inspection and a clean finish.", rating: 5 },
  { name: "Ravi Desai", location: "Bromley", type: "Leak Under Floor", verified: true, quote: "Minimal damage and they found the source.", rating: 5 },
  { name: "Tanya Ivanova", location: "Enfield", type: "Radiator Issue", verified: true, quote: "House warm again. Air bled from system.", rating: 5 },
  { name: "Peter Osei", location: "Brent", type: "Blocked Shower", verified: false, quote: "Good prevention tips; follow-up text next day.", rating: 5 },
  { name: "Giulia Romano", location: "Battersea", type: "Kitchen Leak", verified: true, quote: "Spotted a tiny valve fault straight away.", rating: 5 },
  { name: "Owen Murphy", location: "Walthamstow", type: "Emergency Call-Out", verified: true, quote: "From chaos to calm in under an hour.", rating: 5 },
  { name: "Sanaa El-Sayed", location: "Lewisham", type: "Radiator Leak", verified: true, quote: "Only did what was needed—no upsell.", rating: 5 },
  { name: "Gabriel Cohen", location: "Golders Green", type: "Boiler Service", verified: false, quote: "Thorough check and clear report.", rating: 4.5 },
  { name: "Fatima Noor", location: "Barking", type: "Pipe Repair", verified: true, quote: "Neat work and careful testing.", rating: 5 },
  { name: "Luca Moretti", location: "Chelsea", type: "Toilet Cistern", verified: true, quote: "Silent now—no more constant filling.", rating: 5 },
];

const BLOG_POSTS = [
  { title: "5 Things to Do Before Your Plumber Arrives in London", date: "2025-08-01", category: "Emergency Tips", excerpt: "Make the most of your emergency visit by preparing your home in advance.", content: `Before your plumber arrives, turn off your water at the stopcock, clear access to the problem area, secure pets, and note down any details about the fault. These steps can save time and reduce costs.` },
  { title: "The True Cost of Emergency Plumbing – London 2025 Guide", date: "2025-07-28", category: "Guides", excerpt: "What you should expect to pay for emergency plumbing services this year.", content: `Emergency plumbing in London varies depending on the time of day, complexity of the job, and parts required. At Plumbers Code, our No-Stress Package guarantees clear, upfront pricing with no hidden extras.` },
  { title: "Why You Should Know Where Your Stopcock Is (and How to Find It)", date: "2025-07-20", category: "Homeowner Tips", excerpt: "Knowing how to shut off your water can save your home from flooding.", content: `Your stopcock is usually located under the kitchen sink, in a utility cupboard, or near the front door. Test it twice a year to make sure it turns easily. In an emergency, quick action is everything.` },
  { title: "Boiler Breakdowns in Winter – How to Stay Ahead", date: "2025-07-15", category: "Seasonal Advice", excerpt: "Keep your home warm and your system running during cold snaps.", content: `Schedule a boiler service in autumn, bleed your radiators, and check for leaks. Plumbers Code can carry out a full winter-readiness check to prevent surprises on the coldest days.` },
  { title: "How Plumbers Code Guarantees a No-Stress Emergency Service", date: "2025-07-10", category: "Behind the Scenes", excerpt: "A closer look at what makes our service stand out.", content: `From our stocked vans to our 30-minute arrival target, we’ve designed every part of our process to minimise disruption and maximise results. Our work is backed by standards – and by code.` },
];

export default function PlumbersCodeSite() {
  const testimonials = useMemo(() => TESTIMONIALS, []);
  const posts = useMemo(() => BLOG_POSTS, []);

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen">
      <Helmet>
        <html lang="en-GB" />
        <title>{SITE.name} — Emergency Plumbers in London</title>
        <meta name="description" content="Emergency plumbers in London. Fast, clean, and guaranteed service by Plumbers Code." />
      </Helmet>

      <Nav />
      <Hero />
      <Offer />
      <Services />
      <HowItWorks />
      <Coverage />
      <Testimonials testimonials={testimonials} />
      <Pricing />
      <FAQ />
      <BookingForm />
      <Blog posts={posts} />
      <Footer />

      <div className="fixed bottom-4 inset-x-4 sm:hidden grid grid-cols-2 gap-3">
        <Button as="a" href="#book" className="bg-cyan-400 text-slate-900">Book</Button>
        <Button as="a" href={`tel:${SITE.phoneHref}`} className="bg-white/10 border border-white/20">📞 Call</Button>
      </div>
    </div>
  );
}
