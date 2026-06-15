import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { textVariant, fadeIn } from "../../utils/motion";
import { services } from "../../constants";
import { SectionWrapper } from "../../hoc";

/* ─── Design tokens (matches Hero) ─── */
const T = {
  bg:        "#07050f",
  surface:   "rgba(8,4,20,0.88)",
  border:    "rgba(139,92,246,0.18)",
  borderHov: "rgba(139,92,246,0.42)",
  text:      "rgba(255,255,255,0.88)",
  textMid:   "rgba(255,255,255,0.48)",
  textDim:   "rgba(255,255,255,0.26)",
  accent:    "#a78bfa",
  accentBr:  "#c4b5fd",
  purple:    "#7c3aed",
  glow:      "rgba(109,40,217,0.22)",
};

/* ─── Card meta ─── */
const cardMeta = {
  "Full Stack Software Engineer": { icon: "laptop_mac", desc: "React, Node.js, REST APIs, MongoDB — end to end.", accent: "#a78bfa", glow: "rgba(167,139,250,0.12)" },
  "Data Analyst":           { icon: "bar_chart", desc: "Pandas, SQL, PowerBI, uncovering actionable insights.", accent: "#818cf8", glow: "rgba(129,140,248,0.12)" },
  "Backend Developer":      { icon: "settings", desc: "APIs, auth, databases, deployment pipelines.",       accent: "#22d3ee", glow: "rgba(34,211,238,0.10)" },
  "Problem Solver":         { icon: "psychology", desc: "DSA, competitive programming, clean architecture.",  accent: "#34d399", glow: "rgba(52,211,153,0.10)" },
};

import Tilt from "react-parallax-tilt";

/* ─── 3-D Tilt Card ─── */
const ServiceCard = ({ index, title }) => {
  const meta = cardMeta[title] || { icon: "🔧", desc: "", accent: "#a78bfa", glow: "rgba(167,139,250,0.12)" };

  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.15, 0.65)}
      className="h-full"
    >
      <Tilt
        tiltMaxAngleX={15}
        tiltMaxAngleY={15}
        scale={1.05}
        transitionSpeed={450}
        glareEnable={true}
        glareMaxOpacity={0.2}
        glareColor={meta.accent}
        glarePosition="all"
        className="glass relative group rounded-2xl cursor-default h-full p-6 flex flex-col items-center text-center overflow-hidden"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Ambient glow inside card */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
             style={{ background: `radial-gradient(circle at 50% 0%, ${meta.glow}, transparent 70%)` }} />

        {/* Icon */}
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 shadow-2xl transition-transform duration-300 group-hover:scale-110"
          style={{ background: `${meta.accent}20`, border: `1px solid ${meta.accent}40`, transform: "translateZ(50px)" }}
        >
          <span className="material-symbols-outlined select-none" style={{ fontSize: 32, color: meta.accent, fontVariationSettings: `'FILL' 0,'wght' 300,'GRAD' 0,'opsz' 24` }}>
            {meta.icon}
          </span>
        </div>

        <h3 className="text-[17px] font-bold mb-3 tracking-tight" style={{ color: T.text, transform: "translateZ(40px)", textShadow: "0 2px 10px rgba(0,0,0,0.5)" }}>
          {title}
        </h3>
        
        <p className="text-[13px] leading-relaxed flex-1" style={{ color: T.textMid, transform: "translateZ(25px)" }}>
          {meta.desc}
        </p>

        {/* Bottom accent line */}
        <div className="mt-6 w-full h-[2px] rounded-full opacity-30 group-hover:opacity-100 transition-opacity duration-500"
             style={{ background: `linear-gradient(90deg, transparent, ${meta.accent}, transparent)`, transform: "translateZ(10px)" }} />
      </Tilt>
    </motion.div>
  );
};

/* ─── Stat pill ─── */
const Stat = ({ value, label, accent, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.85, y: 12 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
  >
    <Tilt
      tiltMaxAngleX={10}
      tiltMaxAngleY={10}
      scale={1.05}
      transitionSpeed={400}
      glareEnable={true}
      glareMaxOpacity={0.1}
      glareColor={accent}
      className="flex flex-col items-center px-6 py-4 rounded-2xl cursor-default glass"
      style={{
        border: `1px solid ${accent}30`,
        boxShadow: `0 4px 20px ${accent}10`,
        transformStyle: "preserve-3d"
      }}
    >
      <span className="text-[26px] font-bold tracking-tight" style={{ color: accent, transform: "translateZ(20px)" }}>{value}</span>
      <span className="text-[10px] mt-0.5 uppercase tracking-widest font-medium" style={{ color: T.textDim, transform: "translateZ(10px)" }}>{label}</span>
    </Tilt>
  </motion.div>
);

/* ─── Blinking cursor ─── */
const Cursor = () => (
  <motion.span
    animate={{ opacity: [1, 0] }}
    transition={{ repeat: Infinity, duration: 0.7, ease: "steps(1)" }}
    className="inline-block w-[3px] h-[0.85em] align-middle ml-2 rounded-sm"
    style={{ background: T.accent }}
  />
);

/* ─── Tag chip ─── */
const Tag = ({ label, delay }) => (
  <motion.span
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay, duration: 0.35, ease: "easeOut" }}
    whileHover={{ scale: 1.07, borderColor: "rgba(167,139,250,0.45)" }}
    className="text-[12px] font-medium px-3 py-1.5 rounded-full cursor-default select-none"
    style={{
      background: "rgba(109,40,217,0.12)",
      border: "1px solid rgba(139,92,246,0.25)",
      color: T.accentBr,
    }}
  >
    {label}
  </motion.span>
);

/* ─── Main ─── */
const About = () => (
  <>
    {/* Label */}
    <motion.div variants={textVariant()} className="mb-3">
      <motion.p
        className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] mb-3"
        style={{ color: T.accent }}
        initial={{ opacity: 0, x: -18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.span
          className="inline-block h-[1.5px] rounded"
          style={{ background: T.accent }}
          initial={{ width: 0 }}
          animate={{ width: 20 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        />
        Introduction
      </motion.p>

      <h2
        className="font-extrabold tracking-tight leading-[1.05]"
        style={{ fontSize: "clamp(36px,5vw,54px)", color: T.text }}
      >
        Overview
        <Cursor />
      </h2>
    </motion.div>

    {/* Bio */}
    <motion.div variants={fadeIn("", "", 0.1, 0.8)} className="mt-5 max-w-2xl">
      <p className="text-[15px] leading-[1.9]" style={{ color: T.textMid }}>
        I'm a{" "}
        <span className="font-semibold" style={{ color: T.accentBr }}>full-stack developer</span> and{" "}
        <span className="font-semibold" style={{ color: T.accentBr }}>data analyst</span>. I specialize in React, Node.js,
        and building fast, scalable web apps — from{" "}
        <span style={{ color: T.text, fontWeight: 500 }}>data visualization dashboards</span> to{" "}
        <span style={{ color: T.text, fontWeight: 500 }}>production e-commerce storefronts</span>.
        Let's build something great together.
      </p>

      {/* tech tags */}
      <div className="mt-5 flex flex-wrap gap-2">
        {["React", "Node.js", "MongoDB", "React Native", "REST APIs", "TypeScript"].map((t, i) => (
          <Tag key={t} label={t} delay={0.3 + i * 0.07} />
        ))}
      </div>
    </motion.div>

    {/* Stats */}
    <div className="mt-10 flex flex-wrap gap-3">
      <Stat value="2+"  label="Years exp."  accent="#a78bfa" delay={0.35} />
      <Stat value="15+" label="Projects"    accent="#818cf8" delay={0.45} />
      <Stat value="5+"  label="Tech stacks" accent="#22d3ee" delay={0.55} />
    </div>

    {/* Cards */}
    <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
      {services.map((s, i) => (
        <ServiceCard key={s.title} index={i} {...s} />
      ))}
    </div>
  </>
);

export default SectionWrapper(About, "about");