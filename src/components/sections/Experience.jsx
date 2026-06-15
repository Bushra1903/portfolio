import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState, useRef } from "react";
import { textVariant, fadeIn } from "../../utils/motion";
import { SectionWrapper } from "../../hoc";

/* ─── Design tokens (matches Hero) ─── */
const T = {
  bg:       "#07050f",
  surface:  "rgba(8,4,20,0.88)",
  border:   "rgba(139,92,246,0.18)",
  text:     "rgba(255,255,255,0.88)",
  textMid:  "rgba(255,255,255,0.48)",
  textDim:  "rgba(255,255,255,0.26)",
  accent:   "#a78bfa",
  accentBr: "#c4b5fd",
  label:    "rgba(167,139,250,0.4)",
};

/* ─── SVG Icons ─── */
const IconTerminal = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
    <polyline points="4 17 10 11 4 5" /><line x1="12" y1="19" x2="20" y2="19" />
  </svg>
);
const IconCode = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
  </svg>
);
const IconBriefcase = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    <path d="M2 12h20" />
  </svg>
);
const IconCalendar = ({ size = 12, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);
const IconCheck = ({ size = 14, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke="none">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5l-4-4 1.41-1.41L10 13.67l6.59-6.59L18 8.5l-8 8z"/>
  </svg>
);

const getRoleIcon = (title = "", accent) => {
  const t = title.toLowerCase();
  if (t.includes("freelan"))                        return <IconBriefcase color={accent} />;
  if (t.includes("full") || t.includes("stack"))    return <IconCode color={accent} />;
  if (t.includes("software") || t.includes("engineer")) return <IconTerminal color={accent} />;
  return <IconCode color={accent} />;
};

/* ─── Experiences data ─── */
const allExperiences = [
  {
    title: "Software Engineer Intern",
    company_name: "Pronttera",
    date: "Jan 2025 – Present",
    accent: "#a78bfa",
    accentMid: "#c4b5fd",
    points: [
      "Developed and maintained scalable web application features using React.js and Node.js in a fast-paced startup environment.",
      "Collaborated with cross-functional teams to design RESTful APIs and integrate third-party services.",
      "Improved frontend performance by 35% through code splitting, lazy loading, and caching strategies.",
      "Participated in agile sprints, daily standups, and code reviews, shipping features every two weeks.",
      "Wrote unit and integration tests using Jest and React Testing Library, maintaining 85%+ coverage.",
    ],
    stats: [{ label: "Perf Boost", value: "35%" }, { label: "Test Coverage", value: "85%+" }],
  },
  {
    title: "Full Stack Developer Intern",
    company_name: "ExcelR Solutions",
    date: "Jun 2024 – Dec 2024",
    accent: "#22d3ee",
    accentMid: "#67e8f9",
    points: [
      "Built full-stack web applications using the MERN stack for real client projects.",
      "Designed and implemented a role-based authentication system with JWT and bcrypt.",
      "Created dynamic dashboards and data visualization components consumed by 500+ end users.",
      "Optimized MongoDB queries and introduced indexing strategies that reduced API response times by 40%.",
      "Mentored junior trainees and documented internal development processes and API schemas.",
    ],
    stats: [{ label: "API Speedup", value: "40%" }, { label: "End Users", value: "500+" }],
  },
  {
    title: "Freelance Web Developer",
    company_name: "Self-Employed",
    date: "Jan 2024 – May 2024",
    accent: "#34d399",
    accentMid: "#6ee7b7",
    points: [
      "Designed and delivered custom websites and web apps for 8+ clients across e-commerce, portfolio, and SaaS domains.",
      "Built responsive, accessible UIs using React.js, Tailwind CSS, and Figma-to-code workflows.",
      "Integrated payment gateways (Razorpay, Stripe) and third-party APIs for real-world client requirements.",
      "Managed full project lifecycle — from requirements gathering and wireframing to deployment on Vercel and Netlify.",
      "Maintained ongoing client relationships with post-launch support and feature iterations.",
    ],
    stats: [{ label: "Clients", value: "8+" }, { label: "On-time Delivery", value: "100%" }],
  },
  {
    title: "Data Analyst",
    company_name: "Freelance",
    date: "2023 – Present",
    accent: "#f472b6",
    accentMid: "#fbcfe8",
    points: [
      "Analyzed complex datasets using Pandas, NumPy, and SQL to derive actionable business insights.",
      "Developed interactive dashboards in PowerBI to visualize key performance indicators.",
      "Built machine learning models to predict trends and optimize data-driven decision making.",
    ],
    stats: [{ label: "Dashboards", value: "10+" }, { label: "Data Processed", value: "5M+ Rows" }],
  },
];

/* ─── Blinking cursor ─── */
const Cursor = () => (
  <motion.span
    animate={{ opacity: [1, 0] }}
    transition={{ repeat: Infinity, duration: 0.75, ease: "steps(1)" }}
    className="inline-block w-[3px] h-[0.8em] align-middle ml-2 rounded-sm"
    style={{ background: T.accent }}
  />
);

/* ─── Timeline dot ─── */
const Dot = ({ accent, active }) => (
  <motion.div
    animate={{
      scale: active ? 1.35 : 1,
      backgroundColor: active ? accent : "transparent",
      boxShadow: active ? `0 0 0 4px ${accent}28, 0 0 16px ${accent}40` : "none",
    }}
    transition={{ duration: 0.3, ease: "easeOut" }}
    className="w-[13px] h-[13px] rounded-full border-2 z-10 flex-shrink-0"
    style={{ borderColor: accent }}
  />
);

/* ─── Spine line ─── */
const SpineLine = ({ accent, index }) => (
  <motion.div
    className="w-px flex-1 mt-2 min-h-[2rem]"
    style={{ background: `linear-gradient(to bottom, ${accent}60, transparent)` }}
    initial={{ scaleY: 0, originY: 0 }}
    animate={{ scaleY: 1 }}
    transition={{ delay: index * 0.15 + 0.4, duration: 0.6, ease: "easeOut" }}
  />
);

/* ─── Stat chip ─── */
const StatChip = ({ label, value, accent }) => (
  <div
    className="flex flex-col items-center justify-center px-4 py-2.5 rounded-xl"
    style={{
      background: `${accent}12`,
      border: `1px solid ${accent}30`,
    }}
  >
    <span className="text-[15px] font-extrabold tracking-tight" style={{ color: accent }}>{value}</span>
    <span className="text-[10px] font-semibold uppercase tracking-wider mt-0.5" style={{ color: T.textDim }}>{label}</span>
  </div>
);

/* ─── Experience Card ─── */
const ExperienceCard = ({ experience, index, isLast }) => {
  const [open, setOpen] = useState(false);
  const { accent, accentMid } = experience;
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useSpring(useTransform(my, [-80, 80], [3, -3]), { stiffness: 250, damping: 24 });
  const rotY = useSpring(useTransform(mx, [-300, 300], [-2.5, 2.5]), { stiffness: 250, damping: 24 });

  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    mx.set(e.clientX - r.left - r.width / 2);
    my.set(e.clientY - r.top - r.height / 2);
  };
  const leave = () => { mx.set(0); my.set(0); setOpen(false); };

  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.2, 0.65)}
      className="flex gap-4 md:gap-6"
    >
      {/* spine */}
      <div className="flex flex-col items-center flex-shrink-0 pt-5">
        <Dot accent={accent} active={open} />
        {!isLast && <SpineLine accent={accent} index={index} />}
      </div>

      {/* card */}
      <div className="flex-1 pb-8" style={{ perspective: 1000 }}>
        {/* year tag */}
        <p className="text-[11px] font-semibold tracking-widest uppercase mb-2 ml-0.5" style={{ color: accentMid }}>
          {experience.date.split("–")[0].trim()}
        </p>

        <motion.div
          ref={ref}
          onMouseMove={move}
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={leave}
          style={{
            rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d",
          }}
          animate={{ y: open ? -4 : 0, scale: open ? 1.01 : 1 }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
          className="group relative cursor-default rounded-2xl overflow-hidden"
        >
          {/* card shell */}
          <div
            className="absolute inset-0 rounded-2xl pointer-events-none transition-all duration-300"
            style={{
              background: T.surface,
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: open ? `1px solid ${accent}40` : `1px solid ${T.border}`,
              borderLeft: `3px solid ${accent}`,
              boxShadow: open
                ? `0 16px 40px ${accent}20, 0 4px 16px rgba(0,0,0,0.35), inset 0 0 0 1px ${accent}15`
                : "0 2px 12px rgba(0,0,0,0.3)",
            }}
          />

          {/* subtle top glow on hover */}
          <motion.div
            className="absolute inset-0 rounded-2xl pointer-events-none"
            animate={{ opacity: open ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            style={{ background: `radial-gradient(400px circle at 50% -20%, ${accent}0e, transparent 60%)` }}
          />

          {/* header */}
          <div className="relative flex items-start justify-between gap-3 px-5 py-4">
            <div className="flex items-center gap-3 min-w-0">
              {/* icon badge */}
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${accent}18`, border: `1.5px solid ${accent}38` }}
              >
                {getRoleIcon(experience.title, accent)}
              </div>
              <div className="min-w-0">
                <h3 className="text-[14.5px] font-bold leading-snug" style={{ color: T.text }}>
                  {experience.title}
                </h3>
                <p className="text-[12px] font-semibold mt-0.5" style={{ color: accent }}>
                  {experience.company_name}
                </p>
              </div>
            </div>

            {/* date pill */}
            <span
              className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1.5 rounded-full flex-shrink-0"
              style={{
                background: "rgba(139,92,246,0.08)",
                border: "1px solid rgba(139,92,246,0.18)",
                color: T.textDim,
              }}
            >
              <IconCalendar color={T.accent} />
              {experience.date}
            </span>
          </div>

          {/* mobile date */}
          <div className="sm:hidden relative px-5 pb-1 flex items-center gap-1.5 text-[11px] font-medium -mt-1" style={{ color: T.textDim }}>
            <IconCalendar color={T.accent} />{experience.date}
          </div>

          {/* expandable body */}
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                key="body"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.38, ease: [0.32, 0.72, 0, 1] }}
                className="overflow-hidden relative"
              >
                <div className="px-5 pb-5 pt-1">
                  {/* stat chips */}
                  <div className="flex gap-3 mb-4 flex-wrap">
                    {experience.stats.map((s, si) => (
                      <motion.div
                        key={si}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: si * 0.07, duration: 0.25 }}
                      >
                        <StatChip label={s.label} value={s.value} accent={accent} />
                      </motion.div>
                    ))}
                  </div>

                  <div className="h-px mb-4" style={{ background: "rgba(139,92,246,0.12)" }} />

                  {/* bullet points */}
                  <div className="space-y-3">
                    {experience.points.map((pt, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06, duration: 0.26 }}
                        className="flex items-start gap-3"
                      >
                        <span className="mt-[2px] flex-shrink-0">
                          <IconCheck color={accent} size={15} />
                        </span>
                        <p className="text-[13px] leading-relaxed" style={{ color: T.textMid }}>{pt}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
};

/* ─── Main Section ─── */
const Experience = () => (
  <>
    <motion.div variants={textVariant()} className="mb-3">
      <motion.p
        className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.28em] mb-3"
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
        What I have done so far
      </motion.p>

      <h2
        className="font-extrabold tracking-tight leading-[1.06]"
        style={{ fontSize: "clamp(34px,5vw,52px)", color: T.text }}
      >
        Work Experience<Cursor />
      </h2>
    </motion.div>

    <motion.p
      variants={fadeIn("", "", 0.1, 0.7)}
      className="mt-4 mb-12 text-[15px] max-w-lg leading-[1.85]"
      style={{ color: T.textMid }}
    >
      A timeline of roles that shaped how I think, build, and ship.
    </motion.p>

    <div className="flex flex-col">
      {allExperiences.map((exp, i) => (
        <ExperienceCard key={i} experience={exp} index={i} isLast={i === allExperiences.length - 1} />
      ))}
    </div>
  </>
);

export default SectionWrapper(Experience, "work");