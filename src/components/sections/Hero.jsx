import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";


/* ─── Material Symbols ─── */
const MSIcon = ({ name, size = 18, fill = 0, weight = 300, color = "rgba(167,139,250,0.7)", className = "" }) => (
  <span className={`material-symbols-outlined select-none ${className}`}
    style={{ fontSize: size, color, fontVariationSettings: `'FILL' ${fill},'wght' ${weight},'GRAD' 0,'opsz' 24`, lineHeight: 1 }}>
    {name}
  </span>
);

/* ─── Data ─── */
const TECH_BARS = [
  { name: "React",      pct: 92, g: "from-violet-600 to-purple-400"  },
  { name: "Node.js",    pct: 82, g: "from-violet-700 to-violet-400"  },
  { name: "TypeScript", pct: 72, g: "from-indigo-600 to-violet-400"  },
  { name: "MongoDB",    pct: 76, g: "from-violet-600 to-fuchsia-400" },
  { name: "Three.js",   pct: 65, g: "from-purple-700 to-pink-400"    },
];

const STATS = [
  { num: "5+",   label: "Tech Stacks",      g: "from-violet-300 to-fuchsia-400" },
  { num: "10+",  label: "Projects Built",   g: "from-violet-300 to-indigo-300"  },
  { num: "2+",   label: "Years Coding",     g: "from-fuchsia-300 to-violet-300" },
];

const ROLES = ["Full Stack Developer", "Software Engineer", "Data Analyst", "Problem Solver"];

/* ─── Animated stagger helper ─── */
const up = (i, extra = {}) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.58, delay: 0.05 * i, ease: [0.22, 1, 0.36, 1], ...extra },
});

/* ─── 3D Text Reveal ─── */
const textContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
};
const textLetter = {
  hidden: { opacity: 0, y: 30, rotateX: -90 },
  show: { opacity: 1, y: 0, rotateX: 0, transition: { type: "spring", stiffness: 250, damping: 15 } },
};

const AnimatedText = ({ text }) => (
  <motion.div variants={textContainer} initial="hidden" animate="show" style={{ display: "inline-block", perspective: 1000 }}>
    {text.split("").map((char, index) => (
      <motion.span key={index} variants={textLetter} style={{ display: "inline-block", transformOrigin: "bottom" }}>
        {char === " " ? "\u00A0" : char}
      </motion.span>
    ))}
  </motion.div>
);

/* ─── Typewriter role ─── */
const TypeRole = () => {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(p => (p + 1) % ROLES.length), 2800);
    return () => clearInterval(t);
  }, []);
  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={idx}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.35 }}
        className="bg-gradient-to-r from-violet-300 via-purple-400 to-fuchsia-300 bg-clip-text text-transparent"
      >
        {ROLES[idx]}
      </motion.span>
    </AnimatePresence>
  );
};

/* ─── Avatar / profile photo ─── */
const Avatar = () => (
  <motion.div
    whileHover={{ scale: 1.1, rotate: 5 }}
    transition={{ type: "spring", stiffness: 300, damping: 15 }}
    className="relative w-[72px] h-[72px] flex-shrink-0 cursor-pointer"
  >
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      className="absolute inset-0 rounded-full shadow-[0_0_20px_rgba(167,139,250,0.4)]"
      style={{ background: "conic-gradient(from 0deg, #7c3aed, #e879f9, #818cf8, #7c3aed)", padding: 2 }}
    />
    <div className="absolute inset-[2px] rounded-full overflow-hidden" style={{ background: "#0f0c1a" }}>
      <div className="w-full h-full rounded-full flex items-center justify-center text-[22px] font-bold"
        style={{ background: "linear-gradient(135deg,#4c1d95,#7c3aed)", color: "#e9d5ff", letterSpacing: "-0.02em" }}>
        BS
      </div>
    </div>
    <span className="absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full border-2 bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]"
      style={{ borderColor: "#0f0c1a" }} />
  </motion.div>
);

/* ══════════════════════════════════ HERO ══════════════════════════════════ */
const Hero = () => (
  <section className="relative w-full min-h-screen overflow-hidden flex items-center" style={{ background: "#07050f" }}>
    <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" rel="stylesheet" />

    {/* ambient depth orbs */}
    {[
      { cls: "w-[480px] h-[480px] -top-40 -left-24", c: "#4c1d95", o: 0.2  },
      { cls: "w-[280px] h-[280px] bottom-0 right-12", c: "#5b21b6", o: 0.15 },
    ].map((o, i) => (
      <div key={i} className={`absolute rounded-full pointer-events-none ${o.cls}`}
        style={{ background: o.c, opacity: o.o, filter: "blur(100px)" }} />
    ))}

    {/* grid overlay */}
    <div className="absolute inset-0 pointer-events-none" style={{
      backgroundImage: "linear-gradient(rgba(139,92,246,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(139,92,246,.04) 1px,transparent 1px)",
      backgroundSize: "44px 44px",
    }} />

    {/* ── 2-col layout ── */}
    <div className="relative z-10 w-full max-w-7xl mx-auto sm:px-12 px-5 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center py-20 lg:py-0">

      {/* ══ LEFT: Text & Info ══ */}
      <div className="flex flex-col col-span-1">
        <motion.div {...up(1)} className="flex items-center gap-4 mb-5">
          <Avatar />
          <div>

              <div className="flex gap-2">
                <a href="https://github.com/" target="_blank" rel="noreferrer" className="text-[10.5px] px-2.5 py-1 rounded-full font-medium transition-colors hover:bg-violet-900/30" style={{ border: "1px solid rgba(139,92,246,0.3)", color: "rgba(192,132,252,0.7)", background: "rgba(109,40,217,0.1)" }}>
                  GitHub
                </a>
                <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className="text-[10.5px] px-2.5 py-1 rounded-full font-medium transition-colors hover:bg-violet-900/30" style={{ border: "1px solid rgba(139,92,246,0.3)", color: "rgba(192,132,252,0.7)", background: "rgba(109,40,217,0.1)" }}>
                  LinkedIn
                </a>
              </div>
          </div>
        </motion.div>

        <motion.div {...up(2)} className="flex items-center gap-2.5 mb-2">
          <div className="w-5 h-px" style={{ background: "rgba(167,139,250,0.35)" }} />
          <span className="text-[10.5px] tracking-[0.2em] uppercase font-semibold" style={{ color: "rgba(167,139,250,0.45)" }}>
            Full-Stack Software Engineer & Data Analyst
          </span>
        </motion.div>

        <h1 className="font-bold leading-[1.04] mb-2" style={{ fontSize: "clamp(34px, 4.2vw, 56px)", letterSpacing: "-0.04em", textShadow: "0 0 30px rgba(167,139,250,0.5)" }}>
          <AnimatedText text="Bushra Pathan" />
        </h1>

        <motion.div {...up(4)} className="text-[18px] font-medium mb-4 h-7 flex items-center" style={{ letterSpacing: "-0.02em" }}>
          <TypeRole />
        </motion.div>

        <motion.p {...up(5)} className="text-[14px] leading-[1.82] mb-6 max-w-[420px]" style={{ color: "rgba(255,255,255,0.45)" }}>
          Full-stack Software Engineer & Data Analyst specialising in{" "}
          <span style={{ color: "rgba(192,132,252,0.9)" }}>Web Development & Data Analytics</span>.
          Currently building scalable systems and uncovering insights from complex datasets.
          Passionate about clean architecture, analytics, and delightful UIs.
        </motion.p>

        <motion.div {...up(6)} className="flex flex-wrap items-center gap-3 mb-10">
          <motion.a href="#work" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full text-[13px] font-semibold text-white"
            style={{ background: "linear-gradient(135deg,#5b21b6,#7c3aed)", boxShadow: "0 4px 20px rgba(109,40,217,0.4)" }}>
            <MSIcon name="folder_open" size={16} color="rgba(255,255,255,0.9)" />
            View Projects
          </motion.a>
          <motion.a href="#contact" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full text-[13px] font-semibold"
            style={{ border: "1px solid rgba(139,92,246,0.35)", color: "#c4b5fd", background: "rgba(109,40,217,0.1)" }}>
            <MSIcon name="mail" size={16} color="#c4b5fd" />
            Get in Touch
          </motion.a>
        </motion.div>

        <motion.div {...up(7)} className="flex items-center gap-8 pl-1">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className={`text-[24px] font-bold tracking-tight bg-gradient-to-r ${s.g} bg-clip-text text-transparent`}>
                {s.num}
              </div>
              <div className="text-[11px] mt-0.5" style={{ color: "rgba(255,255,255,0.28)" }}>{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ══ RIGHT: 3D Centerpiece ══ */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
        className="relative h-[400px] lg:h-[600px] w-full flex items-center justify-center cursor-grab active:cursor-grabbing"
      >
        <div className="absolute inset-0 pointer-events-none rounded-full" 
          style={{ background: "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 60%)", filter: "blur(40px)" }} />
        <motion.img
          src="/hero-illustration.png"
          alt="Abstract Tech Illustration"
          className="w-full h-full object-contain pointer-events-none drop-shadow-2xl"
          animate={{ y: [0, -15, 0], rotateZ: [0, 1, -1, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

    </div>

    {/* scroll cue */}
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-10 hidden lg:flex">
      <a href="#about" className="flex flex-col items-center gap-1">
        <div className="w-px h-10 overflow-hidden" style={{ background: "rgba(139,92,246,0.18)" }}>
          <motion.div animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-2/5 rounded-full" style={{ background: "rgba(192,132,252,0.85)" }} />
        </div>
        <MSIcon name="keyboard_arrow_down" size={14} color="rgba(139,92,246,0.38)" />
      </a>
    </div>
  </section>
);

export default Hero;