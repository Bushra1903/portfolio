import { motion } from "framer-motion";
import { styles } from "../../utils/motion";
import { testimonials } from "../../constants";
import { SectionWrapper } from "../../hoc";

/* ── Animation helpers ────────────────────────────────────── */
const textVariant = (delay = 0) => ({
  hidden: { y: -32, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { type: "spring", duration: 1.25, delay } },
});

const fadeIn = (direction, type, delay, duration) => ({
  hidden: {
    x: direction === "left" ? 80 : direction === "right" ? -80 : 0,
    y: direction === "up" ? 80 : direction === "down" ? -80 : 0,
    opacity: 0,
  },
  show: {
    x: 0, y: 0, opacity: 1,
    transition: { type, delay, duration, ease: "easeOut" },
  },
});

/* ── Palette ──────────────────────────────────────────────── */
const p = {
  void:    "#08081a",
  deep:    "#0e0c2a",
  card:    "rgba(22,18,58,0.82)",
  header:  "#12103a",
  border:  "rgba(129,140,248,0.15)",
  violet:  "#4f46e5",
  glow:    "#818cf8",
  lavender:"#c7d2fe",
  white:   "#f8fafc",
  muted:   "#94a3b8",
  quote:   "rgba(129,140,248,0.25)",
};

/* ── Star particle (pure CSS, no extra deps) ──────────────── */
const Stars = () => (
  <div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: "20px", pointerEvents: "none" }}>
    {Array.from({ length: 40 }).map((_, i) => (
      <div
        key={i}
        style={{
          position: "absolute",
          width: i % 5 === 0 ? "2px" : "1px",
          height: i % 5 === 0 ? "2px" : "1px",
          borderRadius: "50%",
          background: i % 7 === 0 ? p.lavender : p.glow,
          opacity: 0.25 + (i % 4) * 0.12,
          top: `${(i * 37 + 11) % 100}%`,
          left: `${(i * 53 + 7) % 100}%`,
          animation: `twinkle ${2 + (i % 4)}s ease-in-out ${(i % 6) * 0.4}s infinite alternate`,
        }}
      />
    ))}
    <style>{`
      @keyframes twinkle { from { opacity: 0.15; } to { opacity: 0.7; } }
    `}</style>
  </div>
);

/* ── Single card ──────────────────────────────────────────── */
const FeedbackCard = ({ index, testimonial, name, designation, company, image }) => (
  <motion.div
    variants={fadeIn("", "spring", index * 0.45, 0.8)}
    whileHover={{ y: -6, transition: { duration: 0.2 } }}
    style={{
      background: p.card,
      backdropFilter: "blur(14px)",
      WebkitBackdropFilter: "blur(14px)",
      border: `1px solid ${p.border}`,
      borderRadius: "20px",
      padding: "36px 32px 28px",
      width: "clamp(280px, 320px, 100%)",
      boxShadow: "0 16px 48px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.05)",
      position: "relative",
      overflow: "hidden",
    }}
  >
    {/* decorative quote glyph */}
    <div style={{
      position: "absolute",
      top: "18px",
      right: "24px",
      fontFamily: "Georgia, serif",
      fontSize: "88px",
      lineHeight: 1,
      color: p.quote,
      userSelect: "none",
      pointerEvents: "none",
    }}>
      "
    </div>

    {/* violet accent bar */}
    <div style={{
      position: "absolute",
      top: 0,
      left: "28px",
      width: "40px",
      height: "3px",
      borderRadius: "0 0 4px 4px",
      background: `linear-gradient(90deg, ${p.violet}, ${p.glow})`,
    }} />

    {/* testimonial text */}
    <p style={{
      fontFamily: "'Inter', sans-serif",
      fontSize: "15px",
      lineHeight: 1.7,
      color: "rgba(248,250,252,0.88)",
      marginBottom: "28px",
      marginTop: "12px",
      position: "relative",
    }}>
      {testimonial}
    </p>

    {/* author row */}
    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
      <div style={{ position: "relative", flexShrink: 0 }}>
        <img
          src={image}
          alt={`${name}`}
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "50%",
            objectFit: "cover",
            border: `2px solid ${p.glow}`,
          }}
        />
        <div style={{
          position: "absolute",
          inset: "-3px",
          borderRadius: "50%",
          background: `conic-gradient(${p.violet}, ${p.glow}, ${p.violet})`,
          zIndex: -1,
          opacity: 0.5,
        }} />
      </div>

      <div>
        <p style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 700,
          fontSize: "15px",
          color: p.white,
          marginBottom: "2px",
        }}>
          <span style={{ color: p.glow }}>@</span> {name}
        </p>
        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "12px",
          color: p.muted,
          letterSpacing: "0.02em",
        }}>
          {designation} — {company}
        </p>
      </div>
    </div>
  </motion.div>
);

/* ── Section ──────────────────────────────────────────────── */
const Feedbacks = () => (
  <>
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&family=Inter:wght@400;500&display=swap');
    `}</style>

    <div style={{
      marginTop: "48px",
      background: p.deep,
      border: `1px solid ${p.border}`,
      borderRadius: "24px",
      overflow: "hidden",
      boxShadow: "0 32px 80px rgba(0,0,0,0.5)",
    }}>

      {/* header band */}
      <div style={{
        background: p.header,
        padding: "56px 48px 80px",
        position: "relative",
        borderBottom: `1px solid ${p.border}`,
      }}>
        <Stars />
        <motion.div variants={textVariant()} style={{ position: "relative", zIndex: 1 }}>
          <p style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: p.glow,
            marginBottom: "10px",
          }}>
            What others say
          </p>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(34px, 5vw, 52px)",
            fontWeight: 700,
            color: p.white,
            lineHeight: 1.1,
          }}>
            Testimonials<span style={{ color: p.violet }}>.</span>
          </h2>
        </motion.div>
      </div>

      {/* cards strip — overlaps header with negative margin */}
      <div style={{
        marginTop: "-52px",
        padding: "0 40px 56px",
        display: "flex",
        flexWrap: "wrap",
        gap: "24px",
        justifyContent: "center",
      }}>
        {testimonials.map((t, i) => (
          <FeedbackCard key={t.name} index={i} {...t} />
        ))}
      </div>
    </div>
  </>
);

export default SectionWrapper(Feedbacks, "");