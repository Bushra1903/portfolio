import { motion } from "framer-motion";
import { textVariant, fadeIn } from "../../utils/motion";
import { projects } from "../../constants";
import { SectionWrapper } from "../../hoc";
import Tilt from "react-parallax-tilt";

/* ─── Design tokens ─── */
const T = {
  surface:  "rgba(8,4,20,0.6)",
  border:   "rgba(167,139,250,0.15)",
  text:     "rgba(255,255,255,0.92)",
  textMid:  "rgba(255,255,255,0.6)",
  textDim:  "rgba(255,255,255,0.3)",
  accent:   "#a78bfa",
};


const ProjectCard = ({ index, name, description, tags, image, source_code_link }) => {
  return (
    <motion.div variants={fadeIn("up", "spring", index * 0.2, 0.75)} className="h-full">
      <Tilt
        tiltMaxAngleX={12}
        tiltMaxAngleY={12}
        scale={1.03}
        transitionSpeed={600}
        glareEnable={true}
        glareMaxOpacity={0.2}
        glareColor="#a78bfa"
        glarePosition="all"
        className="glass rounded-2xl w-full h-full flex flex-col p-5 cursor-pointer group"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Image Container with 3D Pop */}
        <div className="relative w-full h-[220px] rounded-xl overflow-hidden shadow-2xl" style={{ transform: "translateZ(40px)" }}>
          <img 
            src={image} 
            alt={name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(7,5,15,0.8)] to-transparent" />
        </div>

        {/* Content Container */}
        <div className="mt-6 flex-1 flex flex-col" style={{ transform: "translateZ(50px)" }}>
          <h3 className="text-[22px] font-bold mb-3" style={{ color: T.text, textShadow: "0 2px 10px rgba(0,0,0,0.5)" }}>{name}</h3>
          <p className="text-[14px] leading-[1.8] flex-1" style={{ color: T.textMid }}>
            {description}
          </p>
        </div>

        {/* Tags */}
        <div className="mt-5 flex flex-wrap gap-2" style={{ transform: "translateZ(30px)" }}>
          {tags.map((tag) => (
            <span
              key={tag.name}
              className="text-[11.5px] px-3 py-1.5 rounded-full font-medium tracking-wide shadow-lg"
              style={{ background: "rgba(109,40,217,0.15)", border: `1px solid rgba(167,139,250,0.25)`, color: "#c4b5fd" }}
            >
              #{tag.name}
            </span>
          ))}
        </div>
      </Tilt>
    </motion.div>
  );
};

/* ─── Main ─── */
const Works = () => (
  <>
    <motion.div variants={textVariant()} className="mb-6">
      <p className="text-[14px] font-semibold uppercase tracking-[0.2em] mb-2" style={{ color: T.accent }}>
        My Work
      </p>
      <h2 className="font-extrabold tracking-tight" style={{ fontSize: "clamp(40px,6vw,64px)", color: T.text, textShadow: "0 4px 20px rgba(109,40,217,0.3)" }}>
        Projects.
      </h2>
    </motion.div>

    <div className="w-full flex">
      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mb-12 text-[16px] max-w-3xl leading-[1.9]"
        style={{ color: T.textMid }}
      >
        These projects showcase my technical capabilities through real-world applications.
        Each card provides a brief overview alongside links to the respective code repositories and live demos.
        They reflect my passion for building scalable solutions, experimenting with 3D elements, and delivering polished user experiences.
      </motion.p>
    </div>

    {/* Project Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-10">
      {projects.map((project, index) => (
        <ProjectCard key={`project-${index}`} index={index} {...project} />
      ))}
    </div>
  </>
);

export default SectionWrapper(Works, "work");