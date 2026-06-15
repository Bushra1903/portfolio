import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { SectionWrapper } from "../../hoc";


const slideIn = (direction, type, delay, duration) => ({
  hidden: {
    x: direction === "left" ? "-100%" : direction === "right" ? "100%" : 0,
    y: direction === "up" ? "100%" : direction === "down" ? "100%" : 0,
  },
  show: {
    x: 0,
    y: 0,
    transition: { type, delay, duration, ease: "easeOut" },
  },
});

/* ── Floating label input ─────────────────────────────────── */
const Field = ({ label, children }) => (
  <label style={fieldWrap}>
    <span style={fieldLabel}>{label}</span>
    {children}
  </label>
);

/* ── Inline styles (kept co-located for portability) ──────── */
const palette = {
  void:    "#08081a",
  card:    "rgba(18,16,48,0.72)",
  border:  "rgba(129,140,248,0.18)",
  borderH: "rgba(129,140,248,0.55)",
  violet:  "#4f46e5",
  glow:    "#818cf8",
  lavender:"#c7d2fe",
  white:   "#f8fafc",
  muted:   "#94a3b8",
  inputBg: "rgba(255,255,255,0.04)",
};

const fieldWrap = {
  display: "flex",
  flexDirection: "column",
  gap: "8px",
};

const fieldLabel = {
  fontFamily: "'Space Grotesk', sans-serif",
  fontSize: "13px",
  fontWeight: 600,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: palette.lavender,
};

const inputBase = {
  background: palette.inputBg,
  border: `1px solid ${palette.border}`,
  borderRadius: "10px",
  padding: "14px 18px",
  color: palette.white,
  fontFamily: "'Inter', sans-serif",
  fontSize: "15px",
  outline: "none",
  transition: "border-color 0.25s, box-shadow 0.25s",
  width: "100%",
  boxSizing: "border-box",
};

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await fetch("https://formsubmit.co/ajax/bushrateam@gmail.com", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
        },
        body: JSON.stringify({
            name: form.name,
            email: form.email,
            message: form.message,
            _subject: `New message from ${form.name} via Portfolio!`
        })
      });
      setSent(true);
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setLoading(false);
      setTimeout(() => setSent(false), 5000);
    }
  };

  const getFocusStyle = (name) =>
    focusedField === name
      ? { ...inputBase, borderColor: palette.glow, boxShadow: `0 0 0 3px rgba(129,140,248,0.15)` }
      : inputBase;

  return (
    <>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&family=Inter:wght@400;500&display=swap');

        .contact-input::placeholder { color: ${palette.muted}; }
        .contact-input:focus { outline: none; }
        .send-btn { cursor: pointer; transition: transform 0.18s, box-shadow 0.18s; }
        .send-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(79,70,229,0.45); }
        .send-btn:active { transform: translateY(0); }
        .send-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
      `}</style>

      <div style={{ display: "flex", gap: "40px", alignItems: "center", flexWrap: "wrap-reverse" }}>

        {/* ── Form Panel ────────────────────────────────── */}
        <motion.div
          variants={slideIn("left", "tween", 0.2, 1)}
          initial="hidden"
          animate="show"
          style={{
            flex: "0 1 520px",
            background: palette.card,
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            border: `1px solid ${palette.border}`,
            borderRadius: "24px",
            padding: "48px 40px",
            boxShadow: "0 24px 64px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.06)",
          }}
        >
          {/* eyebrow */}
          <p style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: palette.glow,
            marginBottom: "8px",
          }}>
            Get in touch
          </p>

          <h3 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(32px, 5vw, 48px)",
            fontWeight: 700,
            color: palette.white,
            lineHeight: 1.1,
            marginBottom: "36px",
          }}>
            Contact<span style={{ color: palette.violet }}>.</span>
          </h3>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "24px" }}
          >
            <Field label="Your Name">
              <input
                className="contact-input"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                onFocus={() => setFocusedField("name")}
                onBlur={() => setFocusedField(null)}
                placeholder="What's your name?"
                required
                style={getFocusStyle("name")}
              />
            </Field>

            <Field label="Your Email">
              <input
                className="contact-input"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
                placeholder="What's your email?"
                required
                style={getFocusStyle("email")}
              />
            </Field>

            <Field label="Your Message">
              <textarea
                className="contact-input"
                rows={6}
                name="message"
                value={form.message}
                onChange={handleChange}
                onFocus={() => setFocusedField("message")}
                onBlur={() => setFocusedField(null)}
                placeholder="What would you like to say?"
                required
                style={{ ...getFocusStyle("message"), resize: "vertical", minHeight: "120px" }}
              />
            </Field>

            <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
              <button
                className="send-btn"
                type="submit"
                disabled={loading}
                style={{
                  background: `linear-gradient(135deg, ${palette.violet} 0%, #6366f1 100%)`,
                  border: "none",
                  borderRadius: "12px",
                  padding: "14px 36px",
                  color: palette.white,
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "15px",
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                  boxShadow: "0 4px 24px rgba(79,70,229,0.35)",
                }}
              >
                {loading ? "Sending…" : "Send Message"}
              </button>

              {sent && (
                <motion.span
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "14px",
                    color: "#86efac",
                  }}
                >
                  ✓ Message sent!
                </motion.span>
              )}
            </div>
          </form>
        </motion.div>

        {/* ── Contact Info Panel ────────────────────────── */}
        <motion.div
          variants={slideIn("right", "tween", 0.2, 1)}
          initial="hidden"
          animate="show"
          style={{
            flex: "1 1 340px",
            display: "flex",
            flexDirection: "column",
            gap: "28px",
          }}
        >
          {/* Illustration card */}
          <div style={{
            background: "rgba(18,16,48,0.72)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            border: `1px solid ${palette.border}`,
            borderRadius: "24px",
            overflow: "hidden",
            boxShadow: "0 24px 64px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06)",
          }}>
            {/* SVG illustration — abstract "reach out" visual */}
            <svg
              viewBox="0 0 480 300"
              xmlns="http://www.w3.org/2000/svg"
              style={{ width: "100%", display: "block" }}
            >
              <defs>
                <radialGradient id="bgGrad" cx="50%" cy="50%" r="70%">
                  <stop offset="0%" stopColor="#1e1b4b" />
                  <stop offset="100%" stopColor="#08081a" />
                </radialGradient>
                <radialGradient id="glowCenter" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#818cf8" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.2" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>

              {/* background */}
              <rect width="480" height="300" fill="url(#bgGrad)" />
              <ellipse cx="240" cy="150" rx="160" ry="120" fill="url(#glowCenter)" />

              {/* grid lines */}
              {[60,120,180,240,300,360,420].map(x => (
                <line key={x} x1={x} y1="0" x2={x} y2="300" stroke="#818cf8" strokeOpacity="0.07" strokeWidth="1"/>
              ))}
              {[50,100,150,200,250].map(y => (
                <line key={y} x1="0" y1={y} x2="480" y2={y} stroke="#818cf8" strokeOpacity="0.07" strokeWidth="1"/>
              ))}

              {/* orbiting rings */}
              <ellipse cx="240" cy="150" rx="130" ry="50" fill="none" stroke="#818cf8" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="6 4"/>
              <ellipse cx="240" cy="150" rx="100" ry="38" fill="none" stroke="#6366f1" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="4 6"/>

              {/* connection lines from center */}
              {[[80,60],[400,55],[420,220],[70,230],[240,20],[240,280]].map(([x,y],i) => (
                <line key={i} x1="240" y1="150" x2={x} y2={y}
                  stroke="url(#lineGrad)" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="3 5"/>
              ))}

              {/* node dots */}
              {[[80,60],[400,55],[420,220],[70,230],[240,20],[240,280]].map(([x,y],i) => (
                <circle key={i} cx={x} cy={y} r="4" fill="#818cf8" fillOpacity="0.6" filter="url(#glow)"/>
              ))}

              {/* center envelope icon */}
              <g filter="url(#glow)" transform="translate(200, 118)">
                <rect x="0" y="0" width="80" height="54" rx="8" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.5" strokeOpacity="0.7"/>
                <polyline points="0,0 40,30 80,0" fill="none" stroke="#818cf8" strokeWidth="1.5" strokeOpacity="0.7"/>
                <line x1="0" y1="54" x2="28" y2="28" stroke="#818cf8" strokeWidth="1.2" strokeOpacity="0.5"/>
                <line x1="80" y1="54" x2="52" y2="28" stroke="#818cf8" strokeWidth="1.2" strokeOpacity="0.5"/>
              </g>

              {/* floating dots */}
              {[[140,80],[340,90],[380,170],[130,190],[260,40],[200,260]].map(([x,y],i) => (
                <circle key={i} cx={x} cy={y} r={i%2===0?2:1.5}
                  fill={i%3===0?"#c7d2fe":"#818cf8"} fillOpacity="0.45"/>
              ))}

              {/* label */}
              <text x="240" y="230" textAnchor="middle"
                fontFamily="'Space Grotesk', sans-serif" fontSize="11"
                fill="#c7d2fe" fillOpacity="0.6" letterSpacing="3">
                LET'S CONNECT
              </text>
            </svg>

            {/* info rows inside card */}
            <div style={{ padding: "24px 28px 28px", display: "flex", flexDirection: "column", gap: "16px" }}>
              {[
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#818cf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  ),
                  label: "Email",
                  value: "bushrateam@gmail.com",
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#818cf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  ),
                  label: "Location",
                  value: "Available Worldwide · Remote",
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#818cf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                  ),
                  label: "Response time",
                  value: "Within 24 hours",
                },
              ].map(({ icon, label, value }) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <div style={{
                    width: "38px", height: "38px", borderRadius: "10px", flexShrink: 0,
                    background: "rgba(129,140,248,0.1)",
                    border: "1px solid rgba(129,140,248,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {icon}
                  </div>
                  <div>
                    <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: palette.muted, marginBottom: "2px" }}>{label}</p>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: palette.white }}>{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Social links row */}
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            {[
              {
                label: "GitHub",
                href: "https://github.com/",
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                  </svg>
                ),
              },
              {
                label: "LinkedIn",
                href: "https://linkedin.com/",
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                ),
              },

            ].map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="social-link"
                style={{
                  display: "flex", alignItems: "center", gap: "8px",
                  background: "rgba(18,16,48,0.72)",
                  backdropFilter: "blur(12px)",
                  border: `1px solid ${palette.border}`,
                  borderRadius: "12px",
                  padding: "10px 18px",
                  color: palette.muted,
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "13px",
                  fontWeight: 600,
                  textDecoration: "none",
                  transition: "color 0.2s, border-color 0.2s, box-shadow 0.2s",
                }}
              >
                {icon}
                {label}
              </a>
            ))}
          </div>

          <style>{`
            .social-link:hover {
              color: #c7d2fe !important;
              border-color: rgba(129,140,248,0.5) !important;
              box-shadow: 0 4px 20px rgba(79,70,229,0.25);
            }
          `}</style>
        </motion.div>
      </div>
    </>
  );
};

export default SectionWrapper(Contact, "contact");