import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { technologies } from "../../constants";
import { SectionWrapper } from "../../hoc";
import { textVariant, fadeIn } from "../../utils/motion";

/* ─── Blinking cursor ─── */
const Cursor = () => (
  <motion.span
    animate={{ opacity: [1, 0] }}
    transition={{ repeat: Infinity, duration: 0.75, ease: "steps(1)" }}
    className="inline-block w-[3px] h-[0.8em] bg-indigo-500 align-middle ml-2 rounded-sm"
  />
);

/* ─── Single tech card ─── */
const TechCard = ({ tech, index }) => {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useSpring(useTransform(my, [-44, 44], [18, -18]), { stiffness: 300, damping: 20 });
  const rotY = useSpring(useTransform(mx, [-44, 44], [-18, 18]), { stiffness: 300, damping: 20 });

  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    mx.set(e.clientX - r.left - r.width / 2);
    my.set(e.clientY - r.top - r.height / 2);
  };
  const leave = () => {
    mx.set(0); my.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 28, scale: 0.88 },
        show:   { opacity: 1, y: 0,  scale: 1 },
      }}
      transition={{
        type: "spring",
        stiffness: 250,
        damping: 20,
        delay: index * 0.04,
      }}
      style={{ perspective: 600 }}
      className="relative flex flex-col items-center gap-2.5 cursor-default"
      aria-label={tech.name}
    >
      <motion.div
        ref={ref}
        onMouseMove={move}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={leave}
        style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
        animate={{ y: hovered ? -7 : 0, scale: hovered ? 1.06 : 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="relative"
      >
      {/* card shell */}
      <div
        className="relative w-[88px] h-[88px] rounded-[18px] flex items-center justify-center overflow-hidden transition-all duration-200"
        style={{
          background: hovered ? "rgba(99,102,241,0.07)" : "rgba(255,255,255,0.03)",
          border: hovered
            ? "1px solid rgba(99,102,241,0.45)"
            : "1px solid rgba(255,255,255,0.1)",
          boxShadow: hovered
            ? "0 12px 32px rgba(99,102,241,0.18), 0 2px 8px rgba(0,0,0,0.2)"
            : "0 2px 8px rgba(0,0,0,0.12)",
        }}
      >
        {/* top shimmer on hover */}
        <div
          className="absolute top-0 left-[8%] right-[8%] h-[1px] rounded-full transition-opacity duration-200"
          style={{
            background: "linear-gradient(to right, transparent, rgba(165,180,252,0.55), transparent)",
            opacity: hovered ? 1 : 0,
          }}
        />

        {/* icon */}
        <div
          className="w-[52px] h-[52px] rounded-xl flex items-center justify-center transition-transform duration-200"
          style={{
            background: hovered ? "rgba(99,102,241,0.1)" : "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.08)",
            transform: hovered ? "scale(1.1)" : "scale(1)",
          }}
        >
          <img
            src={tech.icon}
            alt={tech.name}
            className="w-8 h-8 object-contain"
            loading="lazy"
          />
        </div>
      </div>
      </motion.div>

      {/* label */}
      <p
        className="text-[11.5px] font-semibold text-center leading-tight tracking-wide transition-colors duration-200"
        style={{
          color: hovered ? "#a5b4fc" : "#6b7280",
          maxWidth: 88,
        }}
      >
        {tech.name}
      </p>

      {/* bottom accent bar */}
      <div
        className="h-[2px] rounded-full transition-all duration-250"
        style={{
          width: hovered ? 24 : 0,
          background: "linear-gradient(to right, #6366f1, #818cf8)",
          opacity: hovered ? 1 : 0,
        }}
      />
    </motion.div>
  );
};

/* ─── Section ─── */
const Tech = () => (
  <>
    {/* heading */}
    <motion.div variants={textVariant()} className="mb-2">
      <motion.p
        className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.28em] text-indigo-500 mb-3"
        initial={{ opacity: 0, x: -18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.span
          className="inline-block h-[1.5px] bg-indigo-400 rounded"
          initial={{ width: 0 }}
          animate={{ width: 20 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        />
        My toolkit
      </motion.p>

      <h2 className="text-[38px] sm:text-[52px] font-extrabold text-white tracking-tight leading-[1.06] flex items-center flex-wrap gap-3">
        Technologies<Cursor />
        <motion.span
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.55, type: "spring", stiffness: 280 }}
          className="text-[12px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full align-middle"
          style={{
            background: "rgba(99,102,241,0.12)",
            border: "1px solid rgba(99,102,241,0.3)",
            color: "#818cf8",
            letterSpacing: "0.1em",
          }}
        >
          {technologies.length} tools
        </motion.span>
      </h2>
    </motion.div>

    <motion.p
      variants={fadeIn("", "", 0.1, 0.7)}
      className="mt-4 mb-14 text-gray-500 text-[15px] max-w-lg leading-[1.85]"
    >
      The languages, frameworks, and tools I reach for when building.
    </motion.p>

    {/* grid */}
    <motion.div
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.04, delayChildren: 0.05 } },
      }}
      initial="hidden"
      animate="show"
      className="flex flex-row flex-wrap justify-center gap-x-5 gap-y-8"
    >
      {technologies.map((tech, i) => (
        <TechCard key={tech.name} tech={tech} index={i} />
      ))}
    </motion.div>

    {/* bottom rule */}
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      animate={{ scaleX: 1, opacity: 1 }}
      transition={{ delay: 0.7, duration: 0.9, ease: "easeOut" }}
      className="mt-16 h-px w-full origin-left"
      style={{
        background:
          "linear-gradient(to right, rgba(99,102,241,0.55), rgba(99,102,241,0.1), transparent)",
      }}
    />
  </>
);

export default SectionWrapper(Tech, "");